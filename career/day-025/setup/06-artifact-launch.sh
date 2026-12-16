java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OrderedReviewDemo packaged/fixtures/manifest/mixed.tsv
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.FilteredReviewDemo packaged/fixtures/manifest/mixed.tsv
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.StreamReviewDemo packaged/fixtures/manifest/mixed.tsv
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.NumericReviewDemo packaged/fixtures/manifest/mixed.tsv
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.GroupedReviewDemo packaged/fixtures/manifest/mixed.tsv
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.MapReviewDemo packaged/fixtures/manifest/mixed.tsv
sh ../day-018/setup/11-verify-archive.sh
