java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv
sh -e ../day-052/setup/01-prepare-incomplete.sh
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationAncestryDemo build/lineage/finished.entry "$(sha256sum build/lineage/finished.entry | cut -d' ' -f1)" "$(sha256sum build/lineage/root.entry | cut -d' ' -f1)" 2 build/ancestry/complete > build/ancestry/artifact.txt
cat build/ancestry/artifact.txt
python3 ../day-052/setup/verify-walk.py build/lineage/root.entry build/lineage/active.entry build/lineage/finished.entry build/ancestry/artifact.txt
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationAncestryDemo build/lineage/finished.entry "$(sha256sum build/lineage/finished.entry | cut -d' ' -f1)" "$(sha256sum build/lineage/root.entry | cut -d' ' -f1)" 2 build/ancestry/incomplete
sh ../day-018/setup/11-verify-archive.sh
