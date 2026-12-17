printf abc > build/digests/abc.bin
: > build/digests/empty.bin
java -cp build/packaged/main com.atsj.survey.cli.ArtifactDigestDemo hash build/digests/abc.bin > build/digests/abc.sha256
python3 ../day-039/setup/verify-digest.py build/digests/abc.bin build/digests/abc.sha256
java -cp build/packaged/main com.atsj.survey.cli.ArtifactDigestDemo hash build/digests/empty.bin > build/digests/empty.sha256
python3 ../day-039/setup/verify-digest.py build/digests/empty.bin build/digests/empty.sha256
