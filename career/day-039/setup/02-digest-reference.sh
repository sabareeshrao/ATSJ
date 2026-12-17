java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/ArtifactSha256.java packaged/src/main/java/com/atsj/survey/cli/ArtifactDigestDemo.java
java -cp build/packaged/main com.atsj.survey.cli.ArtifactDigestDemo hash build/digests/original.zip > build/digests/original.sha256
cat build/digests/original.sha256
python3 ../day-039/setup/verify-digest.py build/digests/original.zip build/digests/original.sha256
