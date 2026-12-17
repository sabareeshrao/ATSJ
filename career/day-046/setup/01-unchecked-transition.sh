mkdir -p build/lifecycle/root/changed build/lifecycle-probes
printf abc > build/lifecycle/root/inventory.zip
printf abd > build/lifecycle/root/changed/inventory.zip
java -cp build/packaged/main com.atsj.survey.cli.ArtifactReceiptFileDemo observe build/lifecycle/root/inventory.zip build/lifecycle/root/good.receipt CREATE
printf 'artifact\treceipt\nmissing.zip\tgood.receipt\nchanged/inventory.zip\tgood.receipt\n../outside.zip\tgood.receipt\ninventory.zip\tgood.receipt\n' > build/lifecycle/mixed.tsv
java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/lifecycle-probes packaged/fixtures/remediationlifecycle/UncheckedLifecycleProbe.java
java -cp build/packaged/main:build/lifecycle-probes UncheckedLifecycleProbe build/lifecycle/root build/lifecycle/mixed.tsv
