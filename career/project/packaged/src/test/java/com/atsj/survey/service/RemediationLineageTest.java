package com.atsj.survey.service;

import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.FileAlreadyExistsException;
import java.time.Instant;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;
import com.atsj.survey.service.ManifestValidationReport.Row;
import com.atsj.survey.service.ManifestValidationReport.Status;
import com.atsj.survey.service.ManifestValidationReport.Comparison;
import com.atsj.survey.service.RemediationLineage.*;
import com.atsj.survey.service.RemediationSession.*;
import com.atsj.survey.service.RemediationWorkItem.*;

public final class RemediationLineageTest {
    private static int checks;
    private static final Instant AT = Instant.parse("2026-12-17T09:00:00Z");
    @FunctionalInterface private interface Try { void run() throws Exception; }
    private static void check(boolean ok, String label) {
        if (!ok) throw new AssertionError(label);
        checks++; System.out.println("PASS " + label);
    }
    private static void reject(Code code, Try attempt, String label) throws Exception {
        try { attempt.run(); }
        catch (LineageException ex) { check(ex.code() == code, label + " (" + ex.code() + ")"); return; }
        throw new AssertionError("Expected " + code + ": " + label);
    }
    private static RemediationSession initial(String scope, boolean flags, int limit) {
        var report = new ManifestValidationReport(List.of(
                new Row(2,Status.REJECTED,ManifestValidationReport.Code.REQUEST_PATH_POLICY,Optional.empty()),
                new Row(3,Status.MISMATCH,ManifestValidationReport.Code.NONE,Optional.of(new Comparison(flags,true,false)))));
        return RemediationSession.open(scope,RemediationReview.from(report,limit));
    }
    private static Command cmd(int line,int rev,Action action,String reason) {
        return new Command(new Key("R51",line),rev,new Decision(action,"qa",reason,AT.plusSeconds(rev)));
    }
    private static RemediationSession apply(RemediationSession s, Command... cmds) {
        return ((Applied)s.applyBatch(List.of(cmds))).session();
    }
    private static Entry next(Entry parent, RemediationSession child) {
        return RemediationLineage.successor(parent,parent.fingerprint(),child);
    }
    private static String text(Entry e) { return new String(e.bytes(),StandardCharsets.UTF_8); }
    private static Entry decode(String s) { return RemediationLineage.decode(s.getBytes(StandardCharsets.UTF_8)); }
    private static Entry forged(Entry parent, RemediationSession child) {
        return decode(RemediationLineage.VERSION+"\nparent="+parent.fingerprint()+"\n"
                +new String(RemediationSnapshotCodec.encode(child),StandardCharsets.UTF_8));
    }

    private static void envelope() throws Exception {
        var root=RemediationLineage.root(initial("R51",true,2));
        check(root.parent().equals("ROOT"),"Root sentinel");
        check(text(root).startsWith("ATSJ-LINEAGE/1\nparent=ROOT\nATSJ-SESSION/1\n"),"Exact envelope header");
        check(root.fingerprint().matches("[0-9a-f]{64}"),"Canonical SHA-256 text");
        check(root.fingerprint().equals(RemediationLineage.decode(root.bytes()).fingerprint()),"Fingerprint stable on restore");
        check(Arrays.equals(root.bytes(),RemediationLineage.decode(root.bytes()).bytes()),"Canonical full envelope byte parity");
        var copy=root.bytes(); copy[0]=0;
        check(root.bytes()[0]=='A',"Defensive array copy");
        var original=apply(root.session(),cmd(2,0,Action.BEGIN_REVIEW,"Original reason"),cmd(3,0,Action.BEGIN_REVIEW,"Inspect mismatch"));
        var child=next(root,original);
        check(child.parent().equals(root.fingerprint()),"Child binds exact full parent fingerprint");
        check(!child.fingerprint().equals(root.fingerprint()),"New entry has new fingerprint");
        check(RemediationLineage.verify(root,child)==2,"Root to child verified");
        check(RemediationLineage.verify(root,RemediationLineage.decode(child.bytes()))==2,"Restored child edge verified");
        var end=next(child,apply(child.session(),cmd(2,1,Action.COMPLETE_REVIEW,"Done")));
        check(RemediationLineage.verify(child,end)==1,"One item advances while other history remains");
        check(end.session().items().getLast().history().equals(child.session().items().getLast().history()),"Unchanged item full history preserved");
        check(child.session().items().getFirst().state()==State.IN_REVIEW,"Immutable parent state unchanged");
        var sibling=next(root,apply(root.session(),cmd(2,0,Action.BEGIN_REVIEW,"Different reason"),cmd(3,0,Action.BEGIN_REVIEW,"Inspect mismatch")));
        check(sibling.session().items().getFirst().history().size()==child.session().items().getFirst().history().size(),"Divergent siblings share revision");
        check(!sibling.fingerprint().equals(child.fingerprint()),"Same revision different history yields different fingerprint");
        check(RemediationLineage.verify(root,sibling)==2,"Explicit sibling allowed");
        reject(Code.PARENT_MISMATCH,()->RemediationLineage.requireParent(sibling,child.fingerprint()),"Substituted sibling blocked");
        reject(Code.PARENT_MISMATCH,()->RemediationLineage.verify(sibling,end),"Child not attached to sibling");
        reject(Code.PARENT_FORMAT,()->RemediationLineage.requireParent(child,"ROOT"),"Expected digest cannot be root sentinel");
        reject(Code.PARENT_FORMAT,()->RemediationLineage.requireParent(child,"AA".repeat(32)),"Uppercase expected digest rejected");
        reject(Code.ROOT_HISTORY,()->RemediationLineage.root(child.session()),"Root with history rejected");
        var empty=RemediationLineage.root(initial("R51",true,0));
        check(empty.session().items().isEmpty(),"Root may have zero selection");
        reject(Code.EMPTY_BATCH,()->next(empty,empty.session()),"Empty selection cannot create successor");
        reject(Code.EMPTY_BATCH,()->next(root,root.session()),"No-op batch rejected");
    }

    private static void corrupt() throws Exception {
        var root=RemediationLineage.root(initial("R51",true,2));
        var child=next(root,apply(root.session(),cmd(2,0,Action.BEGIN_REVIEW,"Original reason")));
        var end=next(child,apply(child.session(),cmd(2,1,Action.COMPLETE_REVIEW,"Done")));
        var modified=decode(text(end).replace("Original reason","Rewritten reason"));
        check(!modified.fingerprint().equals(end.fingerprint()),"Locally valid history mutation changes fingerprint");
        reject(Code.HISTORY,()->RemediationLineage.verify(child,modified),"Rewritten accepted history rejected by edge");
        reject(Code.HISTORY,()->RemediationLineage.verify(root,forged(root,end.session())),"Skipping more than one revision rejected");
        reject(Code.HISTORY,()->RemediationLineage.verify(child,forged(child,root.session())),"History deletion rejected");
        reject(Code.METADATA,()->RemediationLineage.verify(root,forged(root,initial("OTHER",true,2))),"Different scope rejected");
        reject(Code.METADATA,()->RemediationLineage.verify(root,forged(root,initial("R51",true,1))),"Different selection rejected");
        reject(Code.METADATA,()->RemediationLineage.verify(root,forged(root,initial("R51",false,2))),"Different original evidence rejected");
        reject(Code.HEADER,()->decode(text(root).replace("ATSJ-LINEAGE/1","ATSJ-LINEAGE/2")),"Unsupported envelope version rejected");
        reject(Code.PARENT_FORMAT,()->decode(text(child).replace(root.fingerprint(),"0".repeat(63))),"Short parent hash rejected");
        reject(Code.HEADER,()->decode(text(child).replace(root.fingerprint(),"0".repeat(65))),"Overlong parent field rejected");
        reject(Code.HEADER,()->decode("ATSJ-LINEAGE/1\nparent=ROOT"),"Truncated header rejected");
        reject(Code.ROOT_HISTORY,()->decode(text(child).replace(root.fingerprint(),"ROOT")),"Forged root history rejected");
        reject(Code.SIZE,()->RemediationLineage.decode(new byte[RemediationLineage.MAX_BYTES+1]),"Envelope byte cap");
        try { decode(text(child).replace("\tIN_REVIEW\t","\tREVIEWED\t")); throw new AssertionError("Expected invalid payload"); }
        catch (RemediationSnapshotCodec.SnapshotException e) { check(e.code()==RemediationSnapshotCodec.ErrorCode.STATE,"Embedded snapshot validation retained"); }
    }

    private static void publish() throws Exception {
        var dir=Files.createTempDirectory("atsj-lineage-test-");
        try {
            var r=dir.resolve("root.entry"); var c=dir.resolve("child.entry"); var missing=dir.resolve("rejected.entry");
            RemediationLineage.publishRoot(initial("R51",true,2),r);
            var root=RemediationLineage.read(r);
            var candidate=apply(root.session(),cmd(2,0,Action.BEGIN_REVIEW,"Evidence"));
            byte[] rootBytes=Files.readAllBytes(r);
            reject(Code.PARENT_MISMATCH,()->RemediationLineage.publishSuccessor(root,"0".repeat(64),candidate,missing),"Wrong expected parent fails before publish");
            check(!Files.exists(missing),"Rejected successor absent");
            RemediationLineage.publishSuccessor(root,root.fingerprint(),candidate,c);
            var child=RemediationLineage.read(c);
            check(RemediationLineage.verify(root,child)==1,"Published child edge valid");
            byte[] childBytes=Files.readAllBytes(c);
            try { RemediationLineage.publishSuccessor(root,root.fingerprint(),candidate,c); throw new AssertionError("Expected collision"); }
            catch (FileAlreadyExistsException ex) { check(true,"CREATE collision rejected"); }
            check(Arrays.equals(childBytes,Files.readAllBytes(c)),"Existing child unmodified");
            check(Arrays.equals(rootBytes,Files.readAllBytes(r)),"Parent file unmodified");
            reject(Code.EMPTY_BATCH,()->RemediationLineage.publishSuccessor(child,child.fingerprint(),child.session(),missing),"No-op publication rejected");
            check(!Files.exists(missing),"No-op successor absent");
            try (var paths=Files.list(dir)) { check(paths.count()==2,"No abandoned staging files"); }
        } finally {
            try (var paths=Files.walk(dir)) {
                for (var path:paths.sorted(java.util.Comparator.reverseOrder()).toList()) Files.delete(path);
            }
        }
    }
    public static void main(String[] args) throws Exception {
        envelope(); corrupt(); publish();
        System.out.println(checks+" checks passed");
    }
}
