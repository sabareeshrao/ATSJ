# Reuse the previous published feature's real fixtures (clean package created build/packaged/main).
sh -e ../day-050/setup/02-save-restore.sh
head -n 1 ../day-050/setup/03-successor-revision.sh | sh -e
java -cp build/packaged/main com.atsj.survey.cli.RemediationSnapshotDemo apply build/snapshot/active.session build/snapshot/next.tsv build/snapshot/finished.session
sh -e ../day-051/setup/02-publish-chain.sh
mkdir -p build/ancestry/complete build/ancestry/incomplete build/ancestry/substitute
for name in root active sibling; do hash=$(sha256sum "build/lineage/$name.entry" | cut -d' ' -f1); cp "build/lineage/$name.entry" "build/ancestry/complete/$hash.entry"; done
cp "build/lineage/active.entry" "build/ancestry/incomplete/$(sha256sum build/lineage/active.entry | cut -d' ' -f1).entry"
find build/ancestry/incomplete -type f
java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo verify build/lineage/active.entry "$(sha256sum build/lineage/active.entry | cut -d' ' -f1)" build/lineage/finished.entry
test ! -e "build/ancestry/incomplete/$(sha256sum build/lineage/root.entry | cut -d' ' -f1).entry" && echo 'DEFECT: immediate edge verifies but the trusted root is unavailable; complete ancestry not established'
