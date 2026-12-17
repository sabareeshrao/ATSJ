java -cp build/packaged/main com.atsj.survey.cli.InventoryZipExportDemo packaged/fixtures/manifest/mixed.tsv 5 build/zip-exports/mixed.zip REPLACE
python3 ../day-038/setup/verify-zip.py filtered build/zip-exports/mixed.zip
java -cp build/packaged/main com.atsj.survey.cli.InventoryZipExportDemo packaged/fixtures/manifest/mixed.tsv 100 build/zip-exports/empty.zip CREATE
python3 ../day-038/setup/verify-zip.py empty build/zip-exports/empty.zip
