package com.atsj.survey.service;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.NoSuchFileException;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import com.atsj.survey.service.DecisionCommandFile.*;
import com.atsj.survey.service.DecisionCommandApplication.*;
import com.atsj.survey.service.ManifestValidationReport.Status;
import com.atsj.survey.service.ManifestValidationReport.Code;
import com.atsj.survey.service.RemediationWorkItem.*;

public final class DecisionCommandFileTest {
    private static int checks;
    private static final String PREFIX = DecisionCommandFile.VERSION + "\n" + DecisionCommandFile.HEADER + "\n";
    private static final String AT = "2026-12-17T09:00:00Z";
    @FunctionalInterface private interface Attempt { void run() throws Exception; }
    private static void check(boolean condition, String label) {
        if (!condition) throw new AssertionError(label);
        checks++;
        System.out.println("PASS " + label);
    }
    private static void rejects(Class<? extends Exception> type, Attempt attempt, String label) throws Exception {
        try { attempt.run(); }
        catch (Exception ex) { check(type.isInstance(ex), label + " (" + ex.getClass().getSimpleName() + ")"); return; }
        throw new AssertionError("Expected rejection: " + label);
    }
    private static ParseResult parse(String value) {
        return DecisionCommandFile.parse(value.getBytes(StandardCharsets.UTF_8));
    }
    private static String row(String scope, String line, String rev, String action, String actor, String time, String reason) {
        return String.join("\t",scope,line,rev,action,actor,time,reason);
    }
    private static String begin(int line) { return row("R49",Integer.toString(line),"0","BEGIN_REVIEW","qa",AT,"Inspect"); }
    private static Parsed parsed(String... rows) { return (Parsed) parse(PREFIX + String.join("\n",rows)); }
    private static Invalid invalid(String row, RowCode expected, String label) {
        var result = parsed(row).rows().getFirst();
        check(result instanceof Invalid r && r.line() == 3 && r.code() == expected,label);
        return (Invalid) result;
    }
    private static void malformed(ParseResult result, FileCode expected, String label) {
        check(result instanceof Malformed m && m.code() == expected,label);
    }

    private static void grammar() throws Exception {
        var ok = (Parsed) parse(PREFIX + row("R49","2","0","BEGIN_REVIEW","qa",AT,"Inspect, \"source\" తెలుగు 😀") + "\n");
        var accepted = (Accepted) ok.rows().getFirst();
        check(accepted.line() == 3 && accepted.command().key().line() == 2,"Physical command line distinct from item line");
        check(accepted.command().decision().reason().equals("Inspect, \"source\" తెలుగు 😀"),"Exact Unicode comma quote reason");
        check(accepted.command().decision().at().equals(Instant.parse(AT)) && accepted.command().decision().action() == Action.BEGIN_REVIEW,"Typed timestamp and action");
        check(((Parsed) parse((PREFIX + begin(2) + "\n").replace("\n","\r\n"))).rows().size() == 1,"CRLF accepted");
        check(parsed(begin(2)).rows().size() == 1,"No final newline accepted");
        check(parsed().rows().isEmpty() && ((Parsed) parse(PREFIX.stripTrailing())).rows().isEmpty(),"Both header-only forms");
        check(((Parsed) parse(PREFIX + begin(2) + "\n\n")).rows().getLast() instanceof Invalid,"Second terminal newline is blank row");
        malformed(parse("ATSJ-DECISIONS/2\n" + DecisionCommandFile.HEADER),FileCode.VERSION,"Unknown version rejected");
        malformed(parse("\uFEFF" + PREFIX),FileCode.VERSION,"BOM not part of grammar");
        malformed(parse(DecisionCommandFile.VERSION),FileCode.HEADER,"Missing header");
        malformed(parse(DecisionCommandFile.VERSION + "\nwrong"),FileCode.HEADER,"Wrong header");
        malformed(DecisionCommandFile.parse(new byte[]{(byte)0xc3,0x28}),FileCode.INVALID_UTF8,"Malformed UTF-8 rejected");
        malformed(DecisionCommandFile.parse(new byte[65537]),FileCode.TOO_LARGE,"One byte beyond bound rejected");
        var bounded = PREFIX + row("R49","2","0","BEGIN_REVIEW","qa",AT,"");
        bounded += "x".repeat(65536 - bounded.getBytes(StandardCharsets.UTF_8).length);
        check(((Parsed) parse(bounded)).rows().getFirst() instanceof Invalid i && i.code() == RowCode.REASON,"Exact byte bound reaches row diagnostics");
        invalid("a\tb",RowCode.COLUMNS,"Wrong number of columns");
        invalid(begin(2) + "\textra",RowCode.COLUMNS,"Extra tab rejected");
        for (String bad : List.of("1","258","02","+2","-2","2147483648","٢")) {
            invalid(row("R49",bad,"0","BEGIN_REVIEW","qa",AT,"Inspect"),RowCode.ITEM_LINE,"Reject item line " + bad);
        }
        invalid(row("lower","2","0","BEGIN_REVIEW","qa",AT,"Inspect"),RowCode.REVIEW_ID,"Malformed scope");
        for (String bad : List.of("-1","00","+0","2147483648","٠")) {
            invalid(row("R49","2",bad,"BEGIN_REVIEW","qa",AT,"Inspect"),RowCode.REVISION,"Reject revision " + bad);
        }
        invalid(row("R49","2","0","begin_review","qa",AT,"Inspect"),RowCode.ACTION,"Action case sensitive");
        invalid(row("R49","2","0","BEGIN_REVIEW","bad actor",AT,"Inspect"),RowCode.ACTOR,"Actor validation");
        invalid(row("R49","2","0","BEGIN_REVIEW","qa","not-time","Inspect"),RowCode.TIMESTAMP,"Malformed timestamp");
        invalid(row("R49","2","0","BEGIN_REVIEW","qa","2026-12-17T09:00:00+00:00","Inspect"),RowCode.TIMESTAMP,"Noncanonical time rejected");
        for (String bad : List.of(""," padded ","x".repeat(241),"bad\rtext","bad\u0000text")) {
            invalid(row("R49","2","0","BEGIN_REVIEW","qa",AT,bad),RowCode.REASON,"Reject invalid reason length/padding/control " + bad.length());
        }
        check(((Accepted) parsed(row("R49","257","2147483647","BEGIN_REVIEW","qa",AT,"😀".repeat(240))).rows().getFirst()).command().expectedRevision() == Integer.MAX_VALUE,"Maximum typed revision and Unicode reason");
        var multiple = parsed(begin(2),"broken",row("R49","3","0","BAD","qa",AT,"Inspect"));
        check(multiple.rows().stream().map(Row::line).toList().equals(List.of(3,4,5)),"Mixed rows retain all physical lines");
        rejects(UnsupportedOperationException.class, () -> multiple.rows().clear(),"Parsed rows immutable");
        rejects(IllegalArgumentException.class, () -> new Parsed(List.of(new Invalid(4,RowCode.COLUMNS))),"Forged noncontiguous row rejected");
    }

    private static RemediationSession open() {
        var report = new ManifestValidationReport(List.of(
                new ManifestValidationReport.Row(2,Status.REJECTED,Code.REQUEST_PATH_POLICY,Optional.empty()),
                new ManifestValidationReport.Row(3,Status.REJECTED,Code.REQUEST_ROW_COLUMNS,Optional.empty()),
                new ManifestValidationReport.Row(4,Status.ARTIFACT_IO_ERROR,Code.ARTIFACT_IO_ERROR,Optional.empty())));
        return RemediationSession.open("R49",RemediationReview.from(report,2));
    }
    private static void unchanged(RemediationSession session, String label) {
        check(session.items().stream().allMatch(x -> x.state() == State.OPEN && x.history().isEmpty()),label);
    }
    private static void rejected(RemediationSession s, Parsed p, int physical, RemediationSession.Rejection reason, String label) {
        var prior = s.items();
        var r = DecisionCommandApplication.apply(s,p);
        check(r instanceof BatchRejected b && b.physicalLine() == physical && b.reason() == reason
                && b.key().equals(((Accepted)p.rows().get(physical-3)).command().key()),label + " exact physical line/key/reason");
        check(s.items().equals(prior),label + " original unchanged");
    }
    private static void application() {
        var original = open();
        var mixed = DecisionCommandApplication.apply(original,parsed(begin(2),"broken",begin(3)));
        check(mixed instanceof RowsRejected r && r.rows().equals(List.of(new Invalid(4,RowCode.COLUMNS))),"Any invalid row rejects whole file");
        unchanged(original,"Valid subset not applied");
        check(DecisionCommandApplication.apply(original,parse("bad")) instanceof FileRejected f && f.code() == FileCode.VERSION,"File diagnostic propagated");
        unchanged(original,"File rejection retains prior");
        var success = (Applied) DecisionCommandApplication.apply(original,parsed(begin(3),begin(2)));
        check(success.count() == 2 && success.session().items().stream().allMatch(x -> x.history().size() == 1 && x.state() == State.IN_REVIEW),"Both valid rows applied");
        check(success.session().items().stream().map(x -> x.key().line()).toList().equals(List.of(2,3)),"Priority order preserved");
        unchanged(original,"Successful new session retains original");
        var noop = (Applied) DecisionCommandApplication.apply(original,parsed());
        check(noop.count() == 0 && noop.session() == original,"Header only no-op");
        rejected(original,parsed(begin(2),row("R49","3","1","BEGIN_REVIEW","qa",AT,"Stale")),4,RemediationSession.Rejection.REVISION_CONFLICT,"Stale revision");
        rejected(original,parsed(begin(2),begin(2)),4,RemediationSession.Rejection.DUPLICATE_KEY,"Duplicate key");
        rejected(original,parsed(begin(2),row("OTHER","3","0","BEGIN_REVIEW","qa",AT,"Inspect")),4,RemediationSession.Rejection.FOREIGN_SCOPE,"Foreign key");
        rejected(original,parsed(begin(2),begin(4)),4,RemediationSession.Rejection.UNKNOWN_KEY,"Unselected key");
        rejected(original,parsed(begin(2),row("R49","3","0","COMPLETE_REVIEW","qa",AT,"Skip")),4,RemediationSession.Rejection.INVALID_TRANSITION,"Illegal action");
        var seeded = ((Applied) DecisionCommandApplication.apply(original,parsed(begin(3)))).session();
        rejected(seeded,parsed(begin(2),row("R49","3","1","DEFER","qa","2026-12-17T08:59:59Z","Backdated")),4,RemediationSession.Rejection.BACKDATED_DECISION,"Backdated");
        check(seeded.find(new Key("R49",2)).orElseThrow().state() == State.OPEN,"Staged update discarded after backdated rejection");
    }

    private static void limitsAndIo() throws Exception {
        var rows = new ArrayList<String>();
        var report = new ArrayList<ManifestValidationReport.Row>();
        for (int line=2;line<=257;line++) {
            rows.add(begin(line));
            report.add(new ManifestValidationReport.Row(line,Status.REJECTED,Code.REQUEST_PATH_POLICY,Optional.empty()));
        }
        var p = parsed(rows.toArray(String[]::new));
        check(p.rows().size() == 256 && p.rows().getLast().line() == 258,"Maximum rows and exact final physical line");
        var original = RemediationSession.open("R49",RemediationReview.from(new ManifestValidationReport(report),256));
        var applied = (Applied) DecisionCommandApplication.apply(original,p);
        check(applied.count() == 256 && applied.session().items().stream().allMatch(x -> x.history().size() == 1),"Maximum distinct commands applied");
        unchanged(original,"Maximum original unchanged");
        rows.add(begin(2));
        malformed(parse(PREFIX + String.join("\n",rows)),FileCode.TOO_MANY_ROWS,"257 rows rejected");
        var dir = Files.createTempDirectory("atsj-command-test-");
        var file = dir.resolve("commands.tsv");
        try {
            Files.writeString(file,PREFIX+begin(2),StandardCharsets.UTF_8);
            check(DecisionCommandFile.read(file) instanceof Parsed r && r.rows().size() == 1,"File read delegates to parser");
            Files.write(file,new byte[65537]);
            malformed(DecisionCommandFile.read(file),FileCode.TOO_LARGE,"Bounded file read rejects extra byte");
            rejects(NoSuchFileException.class, () -> DecisionCommandFile.read(dir.resolve("missing")),"Missing file propagates I/O failure");
        } finally {
            Files.deleteIfExists(file);
            Files.deleteIfExists(dir);
        }
    }
    public static void main(String[] args) throws Exception {
        grammar();
        application();
        limitsAndIo();
        System.out.println(checks + " checks passed");
    }
}
