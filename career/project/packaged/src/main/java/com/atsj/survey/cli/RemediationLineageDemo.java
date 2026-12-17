package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.Path;
import com.atsj.survey.service.RemediationLineage;
import com.atsj.survey.service.RemediationLineage.Entry;
import com.atsj.survey.service.RemediationLineage.LineageException;
import com.atsj.survey.service.RemediationSnapshotCodec;
import com.atsj.survey.service.DecisionCommandApplication;
import com.atsj.survey.service.DecisionCommandApplication.*;
import com.atsj.survey.service.DecisionCommandFile;

public final class RemediationLineageDemo {
    private static void print(Entry e) {
        System.out.println("fingerprint=" + e.fingerprint());
        System.out.println("parent=" + e.parent());
        System.out.println("scope=" + e.session().reviewId());
        for (var item : e.session().items())
            System.out.println("item=" + item.key().line() + " state=" + item.state()
                    + " revision=" + item.history().size());
    }
    private static void requireArgs(String[] args, int expected) {
        if (args.length != expected) throw new IllegalArgumentException("LINEAGE_ARGUMENTS");
    }
    public static void main(String[] args) throws IOException {
        if (args.length == 0) throw new IllegalArgumentException("root, inspect, advance or verify");
        try {
            switch (args[0]) {
                case "root" -> {
                    requireArgs(args, 3);
                    var initial = RemediationSnapshotCodec.read(Path.of(args[1]));
                    RemediationLineage.publishRoot(initial, Path.of(args[2]));
                    System.out.println("result=ROOT_CREATED");
                    print(RemediationLineage.root(initial));
                }
                case "inspect" -> {
                    requireArgs(args, 2);
                    var entry = RemediationLineage.read(Path.of(args[1]));
                    System.out.println("result=LOCAL_VALID");
                    print(entry);
                }
                case "verify" -> {
                    requireArgs(args, 4);
                    var parent = RemediationLineage.read(Path.of(args[1]));
                    RemediationLineage.requireParent(parent, args[2]);
                    var child = RemediationLineage.read(Path.of(args[3]));
                    System.out.println("result=EDGE_VERIFIED added=" + RemediationLineage.verify(parent, child));
                    print(child);
                }
                case "advance" -> {
                    requireArgs(args, 5);
                    var parent = RemediationLineage.read(Path.of(args[1]));
                    RemediationLineage.requireParent(parent, args[2]);
                    var parsed = DecisionCommandFile.read(Path.of(args[3]));
                    var result = DecisionCommandApplication.apply(parent.session(), parsed);
                    switch (result) {
                        case Applied a -> {
                            var child = RemediationLineage.successor(parent, args[2], a.session());
                            RemediationLineage.publishSuccessor(parent, args[2], a.session(), Path.of(args[4]));
                            System.out.println("result=CHILD_CREATED added=" + a.count());
                            print(child);
                        }
                        case FileRejected e -> { System.out.println("result=FILE_REJECTED code=" + e.code()); System.exit(2); }
                        case RowsRejected e -> {
                            System.out.println("result=ROWS_REJECTED count=" + e.rows().size());
                            for (var row : e.rows()) System.out.println("line=" + row.line() + " code=" + row.code());
                            System.exit(2);
                        }
                        case BatchRejected e -> {
                            System.out.println("result=BATCH_REJECTED line=" + e.physicalLine() + " reason=" + e.reason());
                            System.exit(2);
                        }
                    }
                }
                default -> throw new IllegalArgumentException("LINEAGE_UNKNOWN_OPERATION");
            }
        } catch (LineageException ex) {
            System.out.println("result=LINEAGE_REJECTED code=" + ex.code());
            System.exit(2);
        }
    }
}
