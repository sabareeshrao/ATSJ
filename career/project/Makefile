# GNU Make / POSIX shell; JDK 21. Run from career/project.
.DEFAULT_GOAL := test
JAVA ?= java
JAVAC ?= javac
JAVAC_FLAGS := -source 21 -target 21 -encoding UTF-8
MAIN_SOURCES := $(sort $(wildcard packaged/src/main/java/com/atsj/survey/*/*.java))
TEST_SOURCES := $(sort $(wildcard packaged/src/test/java/com/atsj/survey/service/*.java packaged/src/test/java/com/atsj/survey/cli/*.java))
HISTORICAL_SOURCES := $(sort $(wildcard src/*.java))
PACKAGED_CP := build/packaged/main:build/packaged/test
PACKAGED_TESTS := com.atsj.survey.service.ManifestImportTest \
    com.atsj.survey.service.ManifestParserProbe \
    com.atsj.survey.service.SurveyInterfaceTest \
    com.atsj.survey.service.SurveyUpdateEqualityTest \
    com.atsj.survey.service.SurveyRegistryTest \
    com.atsj.survey.service.RoutingServiceTest \
    com.atsj.survey.service.ExternalIntakeServiceTest
HISTORICAL_TESTS := AcceptedSurveyTest BatchSubmissionTest FullSurveyBatchTest \
    RoutePolicyTest SubmissionTest SurveyBatchTest SurveyValidationTest TypedSubmissionTest

.PHONY: clean compile test-packaged test-historical test demo
clean:
	rm -rf build

compile: clean
	mkdir -p build/packaged/main build/packaged/test build/historical
	@echo "Compiling $(words $(MAIN_SOURCES)) packaged production sources"
	@$(JAVAC) $(JAVAC_FLAGS) -d build/packaged/main $(MAIN_SOURCES)
	@echo "Compiling $(words $(TEST_SOURCES)) packaged test sources"
	@$(JAVAC) $(JAVAC_FLAGS) -cp build/packaged/main -d build/packaged/test $(TEST_SOURCES)
	@echo "Compiling $(words $(HISTORICAL_SOURCES)) historical sources"
	@$(JAVAC) $(JAVAC_FLAGS) -d build/historical $(HISTORICAL_SOURCES)

test-packaged: compile
	@set -e; for test in $(PACKAGED_TESTS); do \
	    echo "=== $$test ==="; \
	    $(JAVA) -cp "$(PACKAGED_CP)" "$$test"; \
	done

test-historical: compile
	@set -e; for test in $(HISTORICAL_TESTS); do \
	    echo "=== $$test ==="; \
	    $(JAVA) -cp build/historical "$$test"; \
	done

test: test-packaged test-historical
	@echo "All configured test entry points completed successfully."

demo: compile
	$(JAVA) -cp build/packaged/main com.atsj.survey.cli.ManifestImportDemo packaged/fixtures/manifest/mixed.tsv

# Day 018 — executable, production-only JAR after successful regression tests.
JAR ?= jar
ARTIFACT := build/dist/atsj-manifest.jar
APP_MAIN := com.atsj.survey.cli.ManifestImportDemo

.PHONY: package
package: test
	mkdir -p build/dist
	$(JAR) --create --file "$(ARTIFACT)" --main-class "$(APP_MAIN)" -C build/packaged/main .
	@test -s "$(ARTIFACT)"
	@echo "Packaged $(ARTIFACT)"

# Day 019 — add the reusable page regression main to the configured suite.
PACKAGED_TESTS += com.atsj.survey.service.PageTest

# Day 020 — sorted-view and comparator regression main.
PACKAGED_TESTS += com.atsj.survey.service.OrderedViewsTest

# Day 021 — functional filter and composition regression main.
PACKAGED_TESTS += com.atsj.survey.service.FilteredViewsTest

# Day 022 — stream review and lifecycle regression main.
PACKAGED_TESTS += com.atsj.survey.service.SurveyStreamReviewTest

# Day 023 — primitive stream reductions and overflow-safe numeric reporting.
PACKAGED_TESTS += com.atsj.survey.service.SurveyNumericReviewTest

# Day 024 — grouped and partitioned numeric collector regression.
PACKAGED_TESTS += com.atsj.survey.service.SurveyGroupedReviewTest

# Day 025 — strict ID projection, representative merge and grouped-ID ownership.
PACKAGED_TESTS += com.atsj.survey.service.SurveyMapReviewTest

# Day 026 — optional absence, lazy fallback, validation and compatibility.
PACKAGED_TESTS += com.atsj.survey.service.SurveyOptionalReviewTest

# Day 027 — record value contracts, defensive ownership and typed review projections.
PACKAGED_TESTS += com.atsj.survey.service.SurveyRecordReviewTest

# Day 028 — sealed outcome dispatch, selection parity and failure propagation.
PACKAGED_TESTS += com.atsj.survey.service.SurveyOutcomeReviewTest

# Day 029 — injected clock, explicit zones and timestamped outcomes.
PACKAGED_TESTS += com.atsj.survey.service.SurveyTimestampReviewTest

# Day 030 — half-open time windows, calendar/elapsed contracts and immutable filtering.
PACKAGED_TESTS += com.atsj.survey.service.SurveyReviewWindowTest

# Day 031 — exact decimal cost contracts and deferred rounding.
PACKAGED_TESTS += com.atsj.survey.service.SurveyCostEstimatorTest

# Day 032 — structured processing references and draft compatibility.
PACKAGED_TESTS += com.atsj.survey.service.ProcessingReferenceTest

# Day 033 — exact composable inventory totals and checked legacy conversion.
PACKAGED_TESTS += com.atsj.survey.service.SurveyExactInventoryTest

# Day 034 — per-call text builders and exact escaped inventory reports.
PACKAGED_TESTS += com.atsj.survey.service.SurveyInventoryTextReportTest

# Day 035 — independent structured CSV export contract.
PACKAGED_TESTS += com.atsj.survey.service.SurveyCsvExportTest

# Day 036 — controlled NIO publication regression.
PACKAGED_TESTS += com.atsj.survey.service.CsvFilePublisherTest

# Day 037 — streaming Writer and shared staged publication regression.
PACKAGED_TESTS += com.atsj.survey.service.StreamingSurveyCsvTest

# Day 038 — layered ZIP export and archive verification regression.
PACKAGED_TESTS += com.atsj.survey.service.ZipCsvPublisherTest

# Day 039 — streaming SHA-256 verification regression.
PACKAGED_TESTS += com.atsj.survey.service.ArtifactSha256Test

# Day 040 — immutable artifact receipt and coherent measurement regression.
PACKAGED_TESTS += com.atsj.survey.service.ArtifactReceiptTest

# Day 041 — canonical bounded versioned receipt codec regression.
PACKAGED_TESTS += com.atsj.survey.service.ArtifactReceiptCodecTest

# Day 042 — typed per-artifact batch validation regression.
PACKAGED_TESTS += com.atsj.survey.service.ArtifactReceiptBatchTest

# Day 043 — bounded request manifest and controlled path policy regression.
PACKAGED_TESTS += com.atsj.survey.service.BatchRequestManifestTest

# Day 044 — immutable validation report and structured CSV regression.
PACKAGED_TESTS += com.atsj.survey.service.ManifestValidationReportTest

# Day 045 — bounded prioritized remediation review regression.
PACKAGED_TESTS += com.atsj.survey.service.RemediationReviewTest

# Day 046 — immutable remediation work-item lifecycle regression.
PACKAGED_TESTS += com.atsj.survey.service.RemediationWorkItemTest

# Day 047 — immutable multi-item review session and batch decision regression.
PACKAGED_TESTS += com.atsj.survey.service.RemediationSessionTest

# Day 048 — immutable review-session summary and decision audit regression.
PACKAGED_TESTS += com.atsj.survey.service.RemediationAuditTest

# Day 049 — versioned decision-command file and all-or-nothing application regression.
PACKAGED_TESTS += com.atsj.survey.service.DecisionCommandFileTest

# Day 050 — canonical remediation session snapshot and validated restoration regression.
PACKAGED_TESTS += com.atsj.survey.service.RemediationSnapshotTest

# Day 051 — fingerprint-bound local single-batch lineage and guarded publication regression.
PACKAGED_TESTS += com.atsj.survey.service.RemediationLineageTest

# Day 052 — bounded anchored ancestry verification regression.
PACKAGED_TESTS += com.atsj.survey.service.RemediationAncestryTest

# Day 053 — integrated operator workflow regression.
PACKAGED_TESTS += com.atsj.survey.service.RemediationOperatorWorkflowTest

# Day 056 — mixed stable-ID registry batch and ordered publication regression.
PACKAGED_TESTS += com.atsj.survey.service.BatchSurveyStoreTest

# Day 057 — application-owned batch port and real/recording adapter contract regression.
PACKAGED_TESTS += com.atsj.survey.service.SurveyBatchIntakeTest

# Day 058 — bounded file intake and independent parallel validation.
PACKAGED_TESTS += com.atsj.survey.service.ParallelManifestIntakeTest

# Day 059 — expose the existing inventories for the dependency-managed build parity gate.
.PHONY: list-packaged-tests list-historical-tests
list-packaged-tests:
	@printf '%s\n' $(PACKAGED_TESTS)
list-historical-tests:
	@printf '%s\n' $(HISTORICAL_TESTS)

# Day 061 — bounded competing writers and consistent immutable snapshots.
PACKAGED_TESTS += com.atsj.survey.service.ConcurrentBatchSurveyStoreTest

# Day 062 — versioned snapshots and conditional publication regressions.
PACKAGED_TESTS += com.atsj.survey.service.VersionedBatchSurveyStoreTest
PACKAGED_TESTS += com.atsj.survey.service.ConditionalParallelManifestIntakeTest
PACKAGED_TESTS += com.atsj.survey.service.ManifestIntakeReceiptTest

PACKAGED_TESTS += com.atsj.survey.cli.VersionedManifestOperatorTest

PACKAGED_TESTS += com.atsj.survey.cli.ManifestIntakeConfigurationTest

PACKAGED_TESTS += com.atsj.survey.service.ManifestIntakeUseCaseTest
