mkdir -p build/digest-probes build/digests
java -cp build/packaged/main com.atsj.survey.cli.InventoryZipExportDemo packaged/fixtures/manifest/mixed.tsv 0 build/digests/original.zip CREATE
java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -d build/digest-probes packaged/fixtures/digest/SizeOnlyDefectProbe.java
java -cp build/digest-probes SizeOnlyDefectProbe build/digests/original.zip build/digests/changed.zip
