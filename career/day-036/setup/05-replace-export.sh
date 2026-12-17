java -cp build/packaged/main com.atsj.survey.cli.InventoryCsvFileDemo packaged/fixtures/manifest/mixed.tsv 5 build/published/mixed.csv REPLACE
python3 ../day-035/setup/verify-csv.py filtered build/published/mixed.csv
java -cp build/packaged/main com.atsj.survey.cli.InventoryCsvFileDemo packaged/fixtures/manifest/large-totals.tsv 0 build/published/big.csv CREATE
python3 ../day-035/setup/verify-csv.py big build/published/big.csv
java -cp build/packaged/main com.atsj.survey.cli.InventoryCsvFileDemo packaged/fixtures/manifest/mixed.tsv 100 build/published/empty.csv CREATE
python3 ../day-035/setup/verify-csv.py empty build/published/empty.csv
find build/published -maxdepth 1 -name ".atsj-export-*" -print
