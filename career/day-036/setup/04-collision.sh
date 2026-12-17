java -cp build/packaged/main com.atsj.survey.cli.InventoryCsvFileDemo packaged/fixtures/manifest/mixed.tsv 5 build/published/mixed.csv CREATE
python3 ../day-035/setup/verify-csv.py mixed build/published/mixed.csv
