mkdir -p build/lineage
java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/RemediationLineage.java packaged/src/main/java/com/atsj/survey/cli/RemediationLineageDemo.java
sed 's/Inspect mismatch/Different mismatch reason/' build/snapshot/begin.tsv > build/lineage/sibling.tsv
java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo root build/snapshot/initial.session build/lineage/root.entry
java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo advance build/lineage/root.entry "$(sha256sum build/lineage/root.entry | cut -d' ' -f1)" build/snapshot/begin.tsv build/lineage/active.entry
java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo advance build/lineage/root.entry "$(sha256sum build/lineage/root.entry | cut -d' ' -f1)" build/lineage/sibling.tsv build/lineage/sibling.entry
java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo advance build/lineage/active.entry "$(sha256sum build/lineage/active.entry | cut -d' ' -f1)" build/snapshot/next.tsv build/lineage/finished.entry
java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo verify build/lineage/root.entry "$(sha256sum build/lineage/root.entry | cut -d' ' -f1)" build/lineage/active.entry
java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo verify build/lineage/active.entry "$(sha256sum build/lineage/active.entry | cut -d' ' -f1)" build/lineage/finished.entry
python3 ../day-051/setup/verify-lineage.py build/lineage/root.entry build/lineage/active.entry build/lineage/sibling.entry build/lineage/finished.entry build/snapshot/initial.session build/snapshot/active.session build/snapshot/finished.session
cat build/lineage/finished.entry
