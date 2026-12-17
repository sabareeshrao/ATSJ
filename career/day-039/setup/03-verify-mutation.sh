java -cp build/packaged/main com.atsj.survey.cli.ArtifactDigestDemo verify build/digests/original.zip "$(cat build/digests/original.sha256)"
java -cp build/packaged/main com.atsj.survey.cli.ArtifactDigestDemo verify build/digests/changed.zip "$(cat build/digests/original.sha256)"
java -cp build/packaged/main com.atsj.survey.cli.ArtifactDigestDemo hash build/digests/changed.zip > build/digests/changed.sha256
cat build/digests/changed.sha256
python3 ../day-039/setup/verify-digest.py build/digests/changed.zip build/digests/changed.sha256
