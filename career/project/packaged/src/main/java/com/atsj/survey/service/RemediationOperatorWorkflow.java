package com.atsj.survey.service;

import java.io.IOException;
import java.nio.file.Path;
import java.nio.file.Files;
import java.util.Objects;
import java.util.regex.Pattern;
import com.atsj.survey.service.RemediationLineage.Entry;
import com.atsj.survey.service.RemediationAncestry.Complete;

public final class RemediationOperatorWorkflow {
    private static final Pattern HASH = Pattern.compile("[0-9a-f]{64}");
    private RemediationOperatorWorkflow() {}

    public sealed interface Outcome permits Verified, BoundaryRejected, AncestryRejected, CommandRejected {}
    public record Verified(Entry entry, Complete proof) implements Outcome {
        public String root() { return proof.fingerprints().getFirst(); }
        public RemediationSessionSummary summary() { return RemediationSessionSummary.from(entry.session()); }
    }
    public enum Code { TIP_MISSING, DEPTH_LIMIT, EMPTY_BATCH }
    public record BoundaryRejected(Code code, String fingerprint) implements Outcome {}
    public record AncestryRejected(RemediationAncestry.Rejected failure) implements Outcome {}
    public record CommandRejected(DecisionCommandApplication.Result failure) implements Outcome {}

    private static Path checkedDirectory(Path directory) {
        Objects.requireNonNull(directory, "directory");
        if (!Files.isDirectory(directory)) throw new IllegalArgumentException("OPERATOR_DIRECTORY");
        return directory;
    }
    private static String hash(String value) {
        if (value == null || !HASH.matcher(value).matches())
            throw new IllegalArgumentException("OPERATOR_FINGERPRINT");
        return value;
    }
    private static Path destination(Path directory, String fingerprint) {
        return directory.resolve(hash(fingerprint) + ".entry");
    }
    private static void budget(int maxEdges) {
        if (maxEdges < 0 || maxEdges > RemediationAncestry.MAX_EDGES)
            throw new IllegalArgumentException("OPERATOR_EDGE_BUDGET");
    }

    public static Verified start(Path trustedRoot, Path manifest, String reviewId, int limit, Path directory)
            throws IOException {
        checkedDirectory(directory);
        new RemediationWorkItem.Key(reviewId, 2);
        RemediationReview.validateLimit(limit);
        var report = ManifestValidationReport.validate(manifest, trustedRoot);
        var session = RemediationSession.open(reviewId, RemediationReview.from(report, limit));
        var root = RemediationLineage.root(session);
        var proof = (Complete) RemediationAncestry.walk(root, root.fingerprint(), root.fingerprint(),
                0, RemediationAncestry.directory(directory));
        RemediationLineage.publishRoot(session, destination(directory, root.fingerprint()));
        return new Verified(root, proof);
    }

    public static Outcome inspect(Path directory, String expectedTip, String expectedRoot, int maxEdges)
            throws IOException {
        checkedDirectory(directory);
        hash(expectedTip);
        hash(expectedRoot);
        budget(maxEdges);
        var resolver = RemediationAncestry.directory(directory);
        var tip = resolver.resolve(expectedTip);
        if (tip.isEmpty()) return new BoundaryRejected(Code.TIP_MISSING, expectedTip);
        return switch (RemediationAncestry.walk(tip.get(), expectedTip, expectedRoot, maxEdges, resolver)) {
            case Complete proof -> new Verified(tip.get(), proof);
            case RemediationAncestry.Rejected failure -> new AncestryRejected(failure);
        };
    }

    public static Outcome advance(Path directory, String expectedTip, String expectedRoot, int maxEdges,
                                  Path commandFile) throws IOException {
        var current = inspect(directory, expectedTip, expectedRoot, maxEdges);
        if (!(current instanceof Verified parent)) return current;
        if (parent.proof().edges() == maxEdges)
            return new BoundaryRejected(Code.DEPTH_LIMIT, expectedTip);
        // Do not open commands until the retained ancestry is complete and room remains for a successor.
        var applied = DecisionCommandApplication.apply(parent.entry().session(), DecisionCommandFile.read(commandFile));
        if (!(applied instanceof DecisionCommandApplication.Applied accepted)) return new CommandRejected(applied);
        if (accepted.count() == 0) return new BoundaryRejected(Code.EMPTY_BATCH, expectedTip);

        var child = RemediationLineage.successor(parent.entry(), expectedTip, accepted.session());
        var check = RemediationAncestry.walk(child, child.fingerprint(), expectedRoot, maxEdges,
                RemediationAncestry.directory(directory));
        if (check instanceof RemediationAncestry.Rejected failure) return new AncestryRejected(failure);
        RemediationLineage.publishSuccessor(parent.entry(), expectedTip, accepted.session(),
                destination(directory, child.fingerprint()));
        return new Verified(child, (Complete) check);
    }

    public static Outcome audit(Path directory, String expectedTip, String expectedRoot, int maxEdges,
                                Path output) throws IOException {
        var current = inspect(directory, expectedTip, expectedRoot, maxEdges);
        if (current instanceof Verified verified) {
            RemediationAuditCsv.publish(verified.entry().session(), output);
        }
        return current;
    }
}
