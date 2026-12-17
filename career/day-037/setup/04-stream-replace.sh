java -cp build/packaged/main com.atsj.survey.cli.InventoryStreamingCsvDemo packaged/fixtures/manifest/mixed.tsv 5 build/streamed/mixed.csv REPLACE
python3 ../day-035/setup/verify-csv.py filtered build/streamed/mixed.csv
java -cp build/packaged/main com.atsj.survey.cli.InventoryStreamingCsvDemo packaged/fixtures/manifest/mixed.tsv 100 build/streamed/empty.csv CREATE
python3 ../day-035/setup/verify-csv.py empty build/streamed/empty.csv
