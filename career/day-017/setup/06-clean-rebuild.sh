# Reference Linux shell: fail on the first failed assertion/command.
set -e
touch build/stale.marker
test -f build/stale.marker; echo 'Stale marker present before rebuild'
make compile JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main'
test ! -e build/stale.marker; echo 'Stale marker removed by compile'
test -f build/packaged/main/com/atsj/survey/cli/ManifestImportDemo.class; echo 'Production class rebuilt'
test -f build/packaged/test/com/atsj/survey/service/ManifestImportTest.class; echo 'Test class rebuilt separately'
test ! -e build/packaged/main/com/atsj/survey/service/ManifestImportTest.class; echo 'Test class absent from production root'
test -f build/historical/SurveyValidationTest.class; echo 'Historical class rebuilt separately'
make clean
test ! -e build; echo 'Generated build tree removed'
test -f packaged/src/main/java/com/atsj/survey/cli/ManifestImportDemo.java; echo 'Production source retained'
test -f packaged/fixtures/manifest/mixed.tsv; echo 'Manifest fixture retained'
