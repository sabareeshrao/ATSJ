package com.atsj.survey.service;

import java.io.IOException;
import java.nio.file.FileAlreadyExistsException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;
import com.atsj.survey.service.RemediationOperatorWorkflow.*;

public final class RemediationOperatorWorkflowTest {
    private static int checks;
    private static void check(boolean ok, String label) {
        if (!ok) throw new AssertionError(label);
        checks++; System.out.println("PASS " + label);
    }
    @FunctionalInterface private interface Try { void run() throws Exception; }
    private static void throwsType(Class<? extends Exception> expected, Try action, String label) throws Exception {
        try { action.run(); }
        catch (Exception ex) { check(expected.isInstance(ex), label + " (" + ex.getClass().getSimpleName()+")"); return; }
        throw new AssertionError("Expected "+expected.getSimpleName()+": "+label);
    }
    private static Path commands(Path path, String... rows) throws IOException {
        Files.writeString(path, DecisionCommandFile.VERSION+"\n"+DecisionCommandFile.HEADER+"\n"
                +(rows.length==0?"":String.join("\n",rows)+"\n"));
        return path;
    }
    private static String row(int line,int revision,String action,String at,String reason) {
        return String.join("\t","TEST-53",Integer.toString(line),Integer.toString(revision),action,"qa",at,reason);
    }
    private static long entries(Path dir) throws IOException {
        try (var paths=Files.list(dir)) { return paths.filter(p->p.getFileName().toString().endsWith(".entry")).count(); }
    }
    private static Path entry(Path dir, Verified result) { return dir.resolve(result.entry().fingerprint()+".entry"); }
    private static void boundary(Outcome result, Code code, String digest) {
        check(result instanceof BoundaryRejected r && r.code()==code && r.fingerprint().equals(digest),"Boundary "+code);
    }
    private static void ancestry(Outcome result, RemediationAncestry.Code code, int suffix) {
        check(result instanceof AncestryRejected r && r.failure().code()==code && r.failure().verifiedEdges()==suffix,
                "Ancestry "+code+" suffix="+suffix);
    }

    private static void verifyWorkflow(Path temp) throws Exception {
        var artifacts=Files.createDirectory(temp.resolve("artifacts"));
        var changed=Files.createDirectory(artifacts.resolve("changed"));
        var good=Files.writeString(artifacts.resolve("inventory.zip"),"abc");
        var wrong=Files.writeString(changed.resolve("inventory.zip"),"abd");
        var receipt=artifacts.resolve("good.receipt");
        ArtifactReceiptCodec.publish(receipt,ArtifactReceiptService.observe(good,
                Clock.fixed(Instant.parse("2026-12-17T08:00:00Z"),ZoneOffset.UTC)),CsvFilePublisher.Mode.CREATE);
        var receiptBytes=Files.readAllBytes(receipt);
        var manifest=Files.writeString(temp.resolve("mixed.tsv"),
                "artifact\treceipt\n../outside.zip\tgood.receipt\nchanged/inventory.zip\tgood.receipt\nmissing.zip\tgood.receipt\ninventory.zip\tgood.receipt\n");
        var store=Files.createDirectory(temp.resolve("entries"));
        var inbox=Files.createDirectory(temp.resolve("commands"));
        var begin=commands(inbox.resolve("begin.tsv"),row(2,0,"BEGIN_REVIEW","2026-12-17T09:00:00Z","Inspect path"),
                row(3,0,"BEGIN_REVIEW","2026-12-17T09:01:00Z","Inspect, \"source\""));
        var finish=commands(inbox.resolve("finish.tsv"),row(2,1,"COMPLETE_REVIEW","2026-12-17T10:00:00Z","Done"),
                row(3,1,"DEFER","2026-12-17T10:01:00Z","Await context"));
        var empty=commands(inbox.resolve("empty.tsv"));
        var invalid=commands(inbox.resolve("bad.tsv"),row(3,2,"UNKNOWN","2026-12-17T11:00:00Z","bad"));
        var resume=commands(inbox.resolve("resume.tsv"),row(3,2,"RESUME","2026-12-17T11:00:00Z","Context received"));
        var badFile=Files.writeString(inbox.resolve("malformed.tsv"),"wrong schema");
        var r=RemediationOperatorWorkflow.start(artifacts,manifest,"TEST-53",2,store);
        String root=r.root();
        check(root.equals(r.entry().fingerprint()) && r.proof().edges()==0,"Intake creates retained root proof");
        check(r.summary().totalIssues()==3 && r.summary().selected()==2 && r.summary().omitted()==1,"Selection reconciles all issues");
        check(entries(store)==1 && Arrays.equals(Files.readAllBytes(entry(store,r)),r.entry().bytes()),"Exact fingerprint-named root");
        throwsType(FileAlreadyExistsException.class,()->RemediationOperatorWorkflow.start(artifacts,manifest,"TEST-53",2,store),"Root create collision");
        boundary(RemediationOperatorWorkflow.inspect(store,"0".repeat(64),root,2),Code.TIP_MISSING,"0".repeat(64));
        throwsType(IllegalArgumentException.class,()->RemediationOperatorWorkflow.inspect(store,"../file",root,2),"Invalid tip path rejected");
        var a=(Verified)RemediationOperatorWorkflow.advance(store,root,root,3,begin);
        var tip=(Verified)RemediationOperatorWorkflow.advance(store,a.entry().fingerprint(),root,3,finish);
        String digest=tip.entry().fingerprint();
        check(tip.proof().fingerprints().equals(List.of(root,a.entry().fingerprint(),digest)),"Full ancestry before two successors");
        check(tip.summary().acceptedDecisions()==4 && tip.proof().acceptedDecisions()==4,"Reconciled accepted decisions");
        check(entries(store)==3 && Arrays.equals(Files.readAllBytes(entry(store,tip)),tip.entry().bytes()),"Three immutable content-named entries");
        check(r.entry().session().items().stream().allMatch(item->item.history().isEmpty()),"Previous object unchanged");
        var inspected=(Verified)RemediationOperatorWorkflow.inspect(store,digest,root,2);
        check(inspected.proof().edges()==2 && inspected.entry().fingerprint().equals(digest),"Retained anchors inspected at exact bound");
        var audit=temp.resolve("audit.csv");
        check(RemediationOperatorWorkflow.audit(store,digest,root,2,audit) instanceof Verified,"Verified audit succeeds");
        byte[] auditBytes=Files.readAllBytes(audit);
        check(Files.readAllLines(audit).size()==5 && Files.readString(audit).contains("\"Inspect, \"\"source\"\"\""),"Four CSV audit decisions and quote escaping");

        var incomplete=Files.createDirectory(temp.resolve("incomplete"));
        Files.copy(entry(store,a),entry(incomplete,a)); Files.copy(entry(store,tip),entry(incomplete,tip));
        var absent=inbox.resolve("absent.tsv");
        ancestry(RemediationOperatorWorkflow.advance(incomplete,digest,root,3,absent),RemediationAncestry.Code.MISSING_PARENT,1);
        var rejectedAudit=temp.resolve("unverified.csv");
        ancestry(RemediationOperatorWorkflow.audit(incomplete,digest,root,3,rejectedAudit),RemediationAncestry.Code.MISSING_PARENT,1);
        check(!Files.exists(rejectedAudit) && entries(incomplete)==2,"Incomplete history changes no outputs");
        boundary(RemediationOperatorWorkflow.advance(store,digest,root,2,absent),Code.DEPTH_LIMIT,digest);
        ancestry(RemediationOperatorWorkflow.inspect(store,digest,"1".repeat(64),3),RemediationAncestry.Code.ROOT_MISMATCH,2);
        var stale=RemediationOperatorWorkflow.advance(store,digest,root,3,begin);
        check(stale instanceof CommandRejected c && c.failure() instanceof DecisionCommandApplication.BatchRejected b
                && b.physicalLine()==3 && b.reason()==RemediationSession.Rejection.REVISION_CONFLICT,"Stale revision retains exact command diagnostic");
        check(RemediationOperatorWorkflow.advance(store,digest,root,3,invalid) instanceof CommandRejected c
                && c.failure() instanceof DecisionCommandApplication.RowsRejected,"Invalid command rows rejected");
        check(RemediationOperatorWorkflow.advance(store,digest,root,3,badFile) instanceof CommandRejected c
                && c.failure() instanceof DecisionCommandApplication.FileRejected,"Malformed command file rejected");
        boundary(RemediationOperatorWorkflow.advance(store,digest,root,3,empty),Code.EMPTY_BATCH,digest);
        throwsType(FileAlreadyExistsException.class,()->RemediationOperatorWorkflow.advance(store,a.entry().fingerprint(),root,3,finish),"Duplicate successor create collision");
        throwsType(FileAlreadyExistsException.class,()->RemediationOperatorWorkflow.audit(store,digest,root,2,audit),"Existing audit create collision");
        check(entries(store)==3 && Arrays.equals(Files.readAllBytes(entry(store,r)),r.entry().bytes())
                && Arrays.equals(Files.readAllBytes(entry(store,a)),a.entry().bytes())
                && Arrays.equals(Files.readAllBytes(entry(store,tip)),tip.entry().bytes()),"Rejections preserve exact accepted entries");
        check(Arrays.equals(auditBytes,Files.readAllBytes(audit)) && Arrays.equals(receiptBytes,Files.readAllBytes(receipt))
                && Files.readString(good).equals("abc") && Files.readString(wrong).equals("abd"),"Audit and source artifacts unchanged; no repair");
        var resumed=(Verified)RemediationOperatorWorkflow.advance(store,digest,root,3,resume);
        check(resumed.proof().edges()==3 && resumed.summary().acceptedDecisions()==5 && entries(store)==4,"Valid later decision at exact successor limit");
    }
    public static void main(String[] args) throws Exception {
        var temp=Files.createTempDirectory("atsj-operator-");
        try { verifyWorkflow(temp); }
        finally { try(var paths=Files.walk(temp)) { for(var p:paths.sorted(Comparator.reverseOrder()).toList())Files.delete(p); } }
        System.out.println(checks+" checks passed");
    }
}
