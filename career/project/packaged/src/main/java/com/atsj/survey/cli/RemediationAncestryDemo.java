package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.Path;
import com.atsj.survey.service.RemediationAncestry;
import com.atsj.survey.service.RemediationAncestry.*;
import com.atsj.survey.service.RemediationLineage;

public final class RemediationAncestryDemo {
    public static void main(String[] args) {
        if (args.length != 5) {
            System.out.println("usage: <tip.entry> <expectedTip> <expectedRoot> <maxEdges> <parentDirectory>");
            System.exit(2);
        }
        try {
            var tip = RemediationLineage.read(Path.of(args[0]));
            var result = RemediationAncestry.walk(tip, args[1], args[2],
                    Integer.parseInt(args[3]), RemediationAncestry.directory(Path.of(args[4])));
            switch (result) {
                case Complete c -> {
                    System.out.println("result=ANCESTRY_VERIFIED edges=" + c.edges() + " decisions=" + c.acceptedDecisions());
                    for (int i = 0; i < c.fingerprints().size(); i++)
                        System.out.println("generation=" + i + " fingerprint=" + c.fingerprints().get(i));
                }
                case Rejected r -> {
                    System.out.println("result=ANCESTRY_REJECTED code=" + r.code() + " verifiedEdges=" + r.verifiedEdges());
                    System.out.println("fingerprint=" + r.fingerprint() + " detail=" + r.detail());
                    System.exit(2);
                }
            }
        } catch (IOException ex) {
            System.out.println("result=ANCESTRY_READ_FAILURE type=" + ex.getClass().getSimpleName());
            System.exit(2);
        } catch (IllegalArgumentException ex) {
            System.out.println("result=ANCESTRY_INPUT_REJECTED " + ex.getMessage());
            System.exit(2);
        }
    }
}
