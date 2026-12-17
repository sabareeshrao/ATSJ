printf 'artifact\treceipt\ninventory.zip\tgood.receipt\ninventory.zip\tgood.receipt\n' > build/lifecycle/valid.tsv
java -cp build/packaged/main com.atsj.survey.cli.RemediationLifecycleDemo build/lifecycle/root build/lifecycle/valid.tsv REVIEW-46 walkthrough > build/lifecycle/valid.txt
cat build/lifecycle/valid.txt
python3 ../day-046/setup/verify-lifecycle.py empty build/lifecycle/valid.txt
printf 'artifact\treceipt\n' > build/lifecycle/empty.tsv
java -cp build/packaged/main com.atsj.survey.cli.RemediationLifecycleDemo build/lifecycle/root build/lifecycle/empty.tsv REVIEW-46 walkthrough > build/lifecycle/empty.txt
cat build/lifecycle/empty.txt
python3 ../day-046/setup/verify-lifecycle.py empty build/lifecycle/empty.txt
