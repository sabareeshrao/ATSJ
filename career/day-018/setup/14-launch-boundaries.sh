# Run each command independently; negative cases deliberately exit 2.
java -jar build/dist/atsj-manifest.jar
java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/wrong-header.tsv
java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/header-only.tsv
