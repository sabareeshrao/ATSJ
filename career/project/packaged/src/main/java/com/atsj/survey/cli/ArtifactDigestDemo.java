package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.Path;
import com.atsj.survey.service.ArtifactSha256;

public final class ArtifactDigestDemo {
    public static void main(String[] args) throws IOException {
        if (args.length == 2 && args[0].equals("hash")) {
            System.out.println(ArtifactSha256.digest(Path.of(args[1])));
            return;
        }
        if (args.length == 3 && args[0].equals("verify")) {
            var result = ArtifactSha256.verify(Path.of(args[1]), args[2]);
            System.out.println("Expected=" + result.expected());
            System.out.println("Actual=" + result.actual());
            System.out.println("Match=" + result.matches());
            if (!result.matches()) System.exit(2);
            return;
        }
        throw new IllegalArgumentException("Usage: hash artifact | verify artifact expected-lowercase-sha256");
    }
}
