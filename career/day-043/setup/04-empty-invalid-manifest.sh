printf 'artifact\treceipt\n' > build/request-manifest/empty.tsv
java -cp build/packaged/main com.atsj.survey.cli.ReceiptManifestDemo build/request-manifest/root build/request-manifest/empty.tsv > build/request-manifest/empty.txt
cat build/request-manifest/empty.txt
python3 ../day-043/setup/verify-manifest-summary.py empty build/request-manifest/empty.txt
printf 'bad\theader\n' > build/request-manifest/bad.tsv
java -cp build/packaged/main com.atsj.survey.cli.ReceiptManifestDemo build/request-manifest/root build/request-manifest/bad.tsv
