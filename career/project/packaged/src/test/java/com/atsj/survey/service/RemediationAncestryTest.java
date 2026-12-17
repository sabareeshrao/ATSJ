package com.atsj.survey.service;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.time.Instant;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicInteger;
import com.atsj.survey.service.ManifestValidationReport.Row;
import com.atsj.survey.service.ManifestValidationReport.Status;
import com.atsj.survey.service.ManifestValidationReport.Comparison;
import com.atsj.survey.service.RemediationAncestry.*;
import com.atsj.survey.service.RemediationLineage.Entry;
import com.atsj.survey.service.RemediationSession.Command;
import com.atsj.survey.service.RemediationSession.Applied;
import com.atsj.survey.service.RemediationWorkItem.*;

public final class RemediationAncestryTest {
    private static int checks;
    private static final Instant AT = Instant.parse("2026-12-17T09:00:00Z");
    private static void check(boolean ok, String label) {
        if (!ok) throw new AssertionError(label);
        checks++; System.out.println("PASS " + label);
    }
    @FunctionalInterface private interface Try { void run() throws Exception; }
    private static void throwsType(Class<? extends Exception> expected, Try action, String label) throws Exception {
        try { action.run(); }
        catch (Exception ex) { check(expected.isInstance(ex), label + " (" + ex.getClass().getSimpleName() + ")"); return; }
        throw new AssertionError("Expected " + expected.getSimpleName() + ": " + label);
    }
    private static Entry root(String scope) {
        var report = new ManifestValidationReport(List.of(
            new Row(2,Status.REJECTED,ManifestValidationReport.Code.REQUEST_PATH_POLICY,Optional.empty()),
            new Row(3,Status.MISMATCH,ManifestValidationReport.Code.NONE,Optional.of(new Comparison(true,true,false)))));
        return RemediationLineage.root(RemediationSession.open(scope,RemediationReview.from(report,2)));
    }
    private static Entry next(Entry parent, int line, int rev, Action action, String reason) {
        var cmd = new Command(new Key(parent.session().reviewId(),line),rev,new Decision(action,"qa",reason,AT.plusSeconds(rev)));
        var result = (Applied) parent.session().applyBatch(List.of(cmd));
        return RemediationLineage.successor(parent,parent.fingerprint(),result.session());
    }
    private static Entry forged(Entry parent, Entry state) {
        return RemediationLineage.decode((RemediationLineage.VERSION+"\nparent="+parent.fingerprint()+"\n"
                +new String(RemediationSnapshotCodec.encode(state.session()),StandardCharsets.UTF_8)).getBytes(StandardCharsets.UTF_8));
    }
    private static Resolver resolver(Entry... entries) {
        Map<String,Entry> store = new HashMap<>();
        for (var e : entries) store.put(e.fingerprint(),e);
        return h -> Optional.ofNullable(store.get(h));
    }
    private static Rejected reject(Result result, Code code, int edges, String fingerprint) {
        check(result instanceof Rejected, "Expected rejection " + code);
        var r = (Rejected)result;
        check(r.code()==code && r.verifiedEdges()==edges && r.fingerprint().equals(fingerprint),
                "Exact diagnostics " + code + " suffix=" + edges);
        return r;
    }

    private static void completeAndReject() throws Exception {
        var r = root("R52");
        var active = next(r,2,0,Action.BEGIN_REVIEW,"Inspect");
        var end = next(active,2,1,Action.COMPLETE_REVIEW,"Done");
        var sibling = next(r,2,0,Action.BEGIN_REVIEW,"Different");
        var other = root("OTHER");
        var calls = new AtomicInteger();
        Resolver store = h -> { calls.incrementAndGet(); return resolver(r,active,sibling).resolve(h); };
        var complete = (Complete)RemediationAncestry.walk(end,end.fingerprint(),r.fingerprint(),2,store);
        check(complete.edges()==2 && complete.acceptedDecisions()==2,"Both edges and accepted decisions counted");
        check(complete.fingerprints().equals(List.of(r.fingerprint(),active.fingerprint(),end.fingerprint())),"Root-to-tip order");
        check(calls.get()==2,"Two exact resolver requests");
        throwsType(UnsupportedOperationException.class,()->complete.fingerprints().clear(),"Immutable result list");
        calls.set(0);
        var zero=(Complete)RemediationAncestry.walk(r,r.fingerprint(),r.fingerprint(),0,store);
        check(zero.edges()==0 && zero.acceptedDecisions()==0 && calls.get()==0,"Root-only needs no resolver");
        check(((Complete)RemediationAncestry.walk(sibling,sibling.fingerprint(),r.fingerprint(),1,store)).edges()==1,"Sibling valid against common root");
        calls.set(0);
        reject(RemediationAncestry.walk(end,end.fingerprint(),r.fingerprint(),1,store),Code.DEPTH_LIMIT,1,r.fingerprint());
        check(calls.get()==1,"Budget check precedes next lookup");
        reject(RemediationAncestry.walk(end,end.fingerprint(),r.fingerprint(),0,store),Code.DEPTH_LIMIT,0,active.fingerprint());
        reject(RemediationAncestry.walk(end,end.fingerprint(),r.fingerprint(),2,resolver(active)),Code.MISSING_PARENT,1,r.fingerprint());
        reject(RemediationAncestry.walk(end,end.fingerprint(),r.fingerprint(),2,resolver(r)),Code.MISSING_PARENT,0,active.fingerprint());
        reject(RemediationAncestry.walk(end,end.fingerprint(),r.fingerprint(),2,h->Optional.of(sibling)),Code.PARENT_CONTENT_MISMATCH,0,active.fingerprint());
        calls.set(0);
        reject(RemediationAncestry.walk(end,sibling.fingerprint(),r.fingerprint(),2,store),Code.TIP_MISMATCH,0,sibling.fingerprint());
        check(calls.get()==0,"Wrong tip rejects without reads");
        reject(RemediationAncestry.walk(end,end.fingerprint(),other.fingerprint(),2,store),Code.ROOT_MISMATCH,2,r.fingerprint());
        var skip = forged(r,end);
        var later = next(skip,3,0,Action.BEGIN_REVIEW,"Other item");
        var result=reject(RemediationAncestry.walk(later,later.fingerprint(),r.fingerprint(),2,resolver(skip,r)),
                Code.INVALID_EDGE,1,skip.fingerprint());
        check(result.detail().equals("HISTORY"),"Exact earlier invalid-edge detail");
        throwsType(IllegalArgumentException.class,()->RemediationAncestry.walk(end,"ROOT",r.fingerprint(),2,store),"Non-digest tip input rejected");
        throwsType(IllegalArgumentException.class,()->RemediationAncestry.walk(end,end.fingerprint(),"../entry",2,store),"Non-digest root input rejected");
        throwsType(IllegalArgumentException.class,()->RemediationAncestry.walk(end,end.fingerprint(),r.fingerprint(),-1,store),"Negative budget rejected");
        throwsType(IllegalArgumentException.class,()->RemediationAncestry.walk(end,end.fingerprint(),r.fingerprint(),129,store),"Excessive budget rejected");
        throwsType(IOException.class,()->RemediationAncestry.walk(end,end.fingerprint(),r.fingerprint(),2,h->{throw new IOException("read failed");}),"Resolver IO error not reported as missing");
    }

    private static void maximumAndFiles() throws Exception {
        var r=root("MAX52");
        var map=new HashMap<String,Entry>();
        var current=r;
        for (int line : List.of(2,3)) {
            for (int rev=0;rev<64;rev++) {
                map.put(current.fingerprint(),current);
                current=next(current,line,rev,rev==0?Action.BEGIN_REVIEW:rev%2==1?Action.DEFER:Action.RESUME,"Review "+rev);
            }
        }
        var tip=current;
        var calls=new AtomicInteger();
        Resolver store=h->{calls.incrementAndGet();return Optional.ofNullable(map.get(h));};
        var complete=(Complete)RemediationAncestry.walk(tip,tip.fingerprint(),r.fingerprint(),128,store);
        check(complete.edges()==128 && complete.acceptedDecisions()==128 && complete.fingerprints().size()==129,"Exact hard-limit chain");
        check(calls.get()==128 && complete.fingerprints().getFirst().equals(r.fingerprint()),"Exact hard-limit lookup count and anchor");
        calls.set(0);
        reject(RemediationAncestry.walk(tip,tip.fingerprint(),r.fingerprint(),127,store),Code.DEPTH_LIMIT,127,r.fingerprint());
        check(calls.get()==127,"One-below-limit stops before root read");
        var dir=Files.createTempDirectory("atsj-ancestry-");
        var path=dir.resolve(r.fingerprint()+".entry");
        try {
            Resolver disk=RemediationAncestry.directory(dir);
            check(disk.resolve(r.fingerprint()).isEmpty(),"Missing exact path");
            Files.write(path,r.bytes());
            check(disk.resolve(r.fingerprint()).orElseThrow().fingerprint().equals(r.fingerprint()),"Exact file bytes decoded");
            Files.writeString(path,"malformed");
            throwsType(IllegalArgumentException.class,()->disk.resolve(r.fingerprint()),"Malformed bytes fail rather than missing");
            throwsType(IllegalArgumentException.class,()->disk.resolve("../x"),"Non-fingerprint file request rejected");
        } finally { Files.deleteIfExists(path); Files.delete(dir); }
    }
    public static void main(String[] args) throws Exception {
        completeAndReject();
        maximumAndFiles();
        System.out.println(checks+" checks passed");
    }
}
