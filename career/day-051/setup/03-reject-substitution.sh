sha256sum build/lineage/*.entry > build/lineage/before.sha256
java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo advance build/lineage/sibling.entry "$(sha256sum build/lineage/active.entry | cut -d' ' -f1)" build/snapshot/next.tsv build/lineage/wrong-parent.entry
test ! -e build/lineage/wrong-parent.entry && echo 'No substituted-parent successor'
java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo advance build/lineage/active.entry "$(sha256sum build/lineage/active.entry | cut -d' ' -f1)" build/snapshot/begin.tsv build/lineage/stale.entry
test ! -e build/lineage/stale.entry && echo 'No stale-revision successor'
head -n 2 build/snapshot/begin.tsv > build/lineage/empty.tsv
java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo advance build/lineage/active.entry "$(sha256sum build/lineage/active.entry | cut -d' ' -f1)" build/lineage/empty.tsv build/lineage/empty.entry
test ! -e build/lineage/empty.entry && echo 'No empty-batch successor'
java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo advance build/lineage/active.entry "$(sha256sum build/lineage/active.entry | cut -d' ' -f1)" build/snapshot/next.tsv build/lineage/finished.entry
sha256sum -c build/lineage/before.sha256
test -z "$(find build/lineage -name '.atsj-export-*' -print)" && echo 'No abandoned staging file'
