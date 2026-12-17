package com.atsj.survey.service;

import java.nio.charset.StandardCharsets;
import java.nio.file.FileAlreadyExistsException;
import java.nio.file.Files;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;
import com.atsj.survey.service.ManifestValidationReport.*;
import com.atsj.survey.service.RemediationSession.*;
import com.atsj.survey.service.RemediationSnapshotCodec.*;
import com.atsj.survey.service.RemediationWorkItem.*;

public final class RemediationSnapshotTest {
    private static int checks;
    private static final Instant AT = Instant.parse("2026-12-17T09:00:00Z");
    @FunctionalInterface private interface Attempt { void run() throws Exception; }
    private static void check(boolean condition, String label) {
        if (!condition) throw new AssertionError(label);
        checks++;
        System.out.println("PASS " + label);
    }
    private static void malformed(ErrorCode code, Attempt attempt, String label) throws Exception {
        try { attempt.run(); }
        catch (SnapshotException ex) { check(ex.code() == code,label + " (" + ex.code() + ")"); return; }
        throw new AssertionError("Expected rejection: " + label);
    }
    private static RemediationSession open() {
        var report = new ManifestValidationReport(List.of(
                new Row(2,Status.ARTIFACT_IO_ERROR,Code.ARTIFACT_IO_ERROR,Optional.empty()),
                new Row(3,Status.MISMATCH,Code.NONE,Optional.of(new Comparison(true,true,false))),
                new Row(4,Status.REJECTED,Code.REQUEST_PATH_POLICY,Optional.empty())));
        return RemediationSession.open("R50",RemediationReview.from(report,2));
    }
    private static Command command(int line,int revision,Action action,String reason,Instant at) {
        return new Command(new Key("R50",line),revision,new Decision(action,"qa",reason,at));
    }
    private static RemediationSession apply(RemediationSession s,Command... commands) {
        return ((Applied) s.applyBatch(List.of(commands))).session();
    }
    private static RemediationSession started(RemediationSession s) {
        return apply(s,command(4,0,Action.BEGIN_REVIEW,"Inspect, \"source\" తెలుగు 😀",AT),
                command(3,0,Action.BEGIN_REVIEW,"Inspect mismatch",AT));
    }
    private static RemediationSession progressed(RemediationSession s) {
        return apply(started(s),command(4,1,Action.COMPLETE_REVIEW,"Disposition",AT.plusSeconds(1)),
                command(3,1,Action.DEFER,"Wait",AT.plusSeconds(1)));
    }
    private static byte[] bytes(String text) { return text.getBytes(StandardCharsets.UTF_8); }
    private static String text(RemediationSession s) { return new String(RemediationSnapshotCodec.encode(s),StandardCharsets.UTF_8); }
    private static RemediationSession decode(String text) { return RemediationSnapshotCodec.decode(bytes(text)); }

    private static void roundTrip() {
        var original = open();
        var current = progressed(original);
        var raw = RemediationSnapshotCodec.encode(current);
        var restored = RemediationSnapshotCodec.decode(raw);
        check(restored != current && restored.reviewId().equals("R50"),"New restored immutable session");
        check(restored.totalIssues() == 3 && restored.items().size() == 2 && restored.omitted() == 1,"Selected and omitted metadata retained");
        check(restored.items().stream().map(x -> x.key().line()).toList().equals(List.of(4,3)),"Priority order retained");
        for (int i=0;i<2;i++) {
            var a = current.items().get(i);
            var b = restored.items().get(i);
            check(a.key().equals(b.key()) && a.issue().equals(b.issue()),"Exact issue evidence and scoped key " + i);
            check(a.state() == b.state() && a.history().equals(b.history()),"Derived state and full transition history " + i);
        }
        check(restored.items().getLast().issue().row().comparison().orElseThrow().equals(new Comparison(true,true,false)),"Exact comparison flags");
        check(restored.items().getFirst().history().getFirst().decision().reason().equals("Inspect, \"source\" తెలుగు 😀"),"Round-trip Unicode reason");
        check(Arrays.equals(raw,RemediationSnapshotCodec.encode(restored)),"Exact canonical round-trip bytes");
        check(Arrays.equals(raw,RemediationSnapshotCodec.encode(current)),"Same snapshot deterministic");
        var resumed = (Applied) restored.applyBatch(List.of(command(3,2,Action.RESUME,"Continue",AT.plusSeconds(2))));
        check(resumed.session().items().getLast().state() == State.IN_REVIEW && resumed.session().items().getLast().history().size() == 3,"Restored revision continues lifecycle");
        check(restored.items().getLast().state() == State.DEFERRED && restored.items().getLast().history().size() == 2,"Earlier restored snapshot unchanged");
        var stale = restored.applyBatch(List.of(command(3,0,Action.BEGIN_REVIEW,"Stale",AT)));
        check(stale instanceof Rejected r && r.reason() == Rejection.REVISION_CONFLICT,"Stale revision rejected after restoration");
        check(original.items().stream().allMatch(x -> x.state() == State.OPEN && x.history().isEmpty()),"Original source unchanged");
        var empty = RemediationSession.open("R50",RemediationReview.from(new ManifestValidationReport(List.of()),0));
        check(text(empty).equals("ATSJ-SESSION/1\nscope=R50\ntotalIssues=0\nselected=0\nEND\n"),"Exact empty snapshot");
        check(decode(text(empty)).items().isEmpty(),"Empty snapshot restored");
        var omitted = RemediationSession.open("R50",RemediationReview.from(new ManifestValidationReport(List.of(
                new Row(2,Status.REJECTED,Code.REQUEST_PATH_POLICY,Optional.empty()))),0));
        check(decode(text(omitted)).omitted() == 1,"Zero selection retains omission");
    }

    private static void corruptions() throws Exception {
        String active = text(started(open()));
        malformed(ErrorCode.STATE,() -> decode(active.replace("\tIN_REVIEW\t1\n","\tREVIEWED\t1\n")),"Claimed state cannot bypass lifecycle");
        malformed(ErrorCode.HISTORY,() -> decode(active.replace("D\t1\t","D\t2\t")),"Noncontiguous revision rejected");
        malformed(ErrorCode.HISTORY,() -> decode(active.replace("BEGIN_REVIEW","COMPLETE_REVIEW")),"Illegal first transition rejected");
        malformed(ErrorCode.HISTORY,() -> decode(active.replace("\tqa\t","\tbad actor\t")),"Invalid actor rejected");
        malformed(ErrorCode.HISTORY,() -> decode(active.replace("09:00:00Z","09:00:00+00:00")),"Noncanonical timestamp rejected");
        malformed(ErrorCode.HISTORY,() -> decode(active.replace("Inspect mismatch"," Inspect mismatch")),"Noncanonical reason rejected");
        String finished = text(progressed(open()));
        malformed(ErrorCode.HISTORY,() -> decode(finished.replace("09:00:01Z","08:59:59Z")),"Backdated replay rejected");
        malformed(ErrorCode.ITEM,() -> decode(active.replace("\t110\t","\t111\t")),"Mismatched row cannot claim all comparison flags");
        malformed(ErrorCode.ITEM,() -> decode(active.replace("PATH_REVIEW","ARTIFACT_REVIEW")),"Inconsistent issue category rejected");
        malformed(ErrorCode.COUNT,() -> decode(active.replace("totalIssues=3","totalIssues=1")),"Selected cannot exceed total");
        malformed(ErrorCode.COUNT,() -> decode(active.replace("selected=2","selected=02")),"Noncanonical count rejected");
        malformed(ErrorCode.VERSION,() -> decode(active.replace("ATSJ-SESSION/1","ATSJ-SESSION/2")),"Unknown version rejected");
        malformed(ErrorCode.STRUCTURE,() -> decode(active+"extra\n"),"Trailing data rejected");
        malformed(ErrorCode.STRUCTURE,() -> decode(active.stripTrailing()),"Missing final LF rejected");
        malformed(ErrorCode.VERSION,() -> decode(active.replace("\n","\r\n")),"CRLF not canonical snapshot");
        malformed(ErrorCode.UTF8,() -> RemediationSnapshotCodec.decode(new byte[]{(byte)0xc3,0x28}),"Malformed UTF-8 rejected");
        malformed(ErrorCode.SIZE,() -> RemediationSnapshotCodec.decode(new byte[RemediationSnapshotCodec.MAX_BYTES+1]),"One byte beyond bound rejected");
        var initial = text(open());
        String[] lines = initial.split("\n",-1);
        String duplicate = String.join("\n",lines[0],lines[1],lines[2],lines[3],lines[4],lines[4],lines[6],lines[7]);
        malformed(ErrorCode.SELECTION,() -> decode(duplicate),"Duplicate item key rejected");
        String reverse = String.join("\n",lines[0],lines[1],lines[2],lines[3],lines[5],lines[4],lines[6],lines[7]);
        malformed(ErrorCode.SELECTION,() -> decode(reverse),"Reversed priority order rejected");
        malformed(ErrorCode.SELECTION,() -> decode(active.replace("scope=R50","scope=bad")),"Invalid scope rejected");
        malformed(ErrorCode.COUNT,() -> decode(active.replace("\tIN_REVIEW\t1\n","\tIN_REVIEW\t65\n")),"Item history bound enforced before replay");
    }

    private static RemediationSession many(int itemCount,int historyCount,String reason) {
        var report = new ArrayList<Row>();
        for (int line=2;line<2+itemCount;line++) report.add(new Row(line,Status.REJECTED,Code.REQUEST_PATH_POLICY,Optional.empty()));
        var session = RemediationSession.open("R50",RemediationReview.from(new ManifestValidationReport(report),itemCount));
        for (int r=0;r<historyCount;r++) {
            Action action = r==0 ? Action.BEGIN_REVIEW : r%2==1 ? Action.DEFER : Action.RESUME;
            var commands = new ArrayList<Command>();
            for (int line=2;line<2+itemCount;line++) commands.add(command(line,r,action,reason,AT));
            session = ((Applied) session.applyBatch(commands)).session();
        }
        return session;
    }

    private static void storage() throws Exception {
        var current = progressed(open());
        var dir = Files.createTempDirectory("atsj-session-test-");
        var path = dir.resolve("session.txt");
        try {
            check(RemediationSnapshotCodec.publish(current,path).equals(path.toAbsolutePath()),"Published new file");
            byte[] original = Files.readAllBytes(path);
            check(Arrays.equals(original,RemediationSnapshotCodec.encode(RemediationSnapshotCodec.read(path))),"File read and canonical byte parity");
            try {
                RemediationSnapshotCodec.publish(open(),path);
                throw new AssertionError("Expected collision");
            } catch (FileAlreadyExistsException ex) { check(true,"No-clobber collision"); }
            check(Arrays.equals(original,Files.readAllBytes(path)),"Existing file unchanged");
            try (var entries=Files.list(dir)) { check(entries.toList().equals(List.of(path)),"No abandoned staging file"); }
            Files.write(path,new byte[RemediationSnapshotCodec.MAX_BYTES+1]);
            malformed(ErrorCode.SIZE,() -> RemediationSnapshotCodec.read(path),"Bounded file read");
        } finally { Files.deleteIfExists(path); Files.deleteIfExists(dir); }
        var maxItems=many(256,1,"Inspect");
        check(RemediationSnapshotCodec.decode(RemediationSnapshotCodec.encode(maxItems)).items().size()==256,"Maximum 256 selected items restored");
        var maxHistory=many(16,64,"Review");
        check(RemediationSessionSummary.from(RemediationSnapshotCodec.decode(RemediationSnapshotCodec.encode(maxHistory))).acceptedDecisions()==1024,"Maximum 1024 decisions and 64 per item restored");
        malformed(ErrorCode.COUNT,() -> RemediationSnapshotCodec.encode(many(1,65,"Review")),"Encode rejects item beyond storage history limit");
        malformed(ErrorCode.COUNT,() -> RemediationSnapshotCodec.encode(many(17,64,"Review")),"Encode rejects total beyond storage history limit");
        malformed(ErrorCode.SIZE,() -> RemediationSnapshotCodec.encode(many(5,64,"😀".repeat(240))),"Encode rejects byte limit even when history counts valid");
    }
    public static void main(String[] args) throws Exception {
        roundTrip();
        corruptions();
        storage();
        System.out.println(checks + " checks passed");
    }
}
