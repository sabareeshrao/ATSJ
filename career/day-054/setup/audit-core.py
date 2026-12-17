"""Evidence gate for the currently executed local Core Java build; not a code coverage tool."""
from pathlib import Path
import re
import sys

project, log_file, archive_file, visibility_file = map(Path, sys.argv[1:])
log = log_file.read_text(encoding="utf-8")
archive = archive_file.read_text(encoding="utf-8")
visibility = visibility_file.read_text(encoding="utf-8")
sections = re.split(r"^=== (.+?) ===\s*$", log, flags=re.M)
pairs = [(name.rsplit(".", 1)[-1], body) for name, body in zip(sections[1::2], sections[2::2])]
tests = dict(pairs)
expected = {p.stem for p in (project/"src").glob("*Test.java")}
expected.update(p.stem for p in (project/"packaged/src/test/java/com/atsj/survey/service").glob("*.java"))
assert len(tests) == len(pairs) and set(tests) == expected, "Configured test execution mismatch"
assert "All configured test entry points completed successfully." in log
assert "Packaged build/dist/atsj-manifest.jar" in log
counts = {}
for name, body in tests.items():
    if name == "ManifestParserProbe":
        assert "Trailing empty longitude code: INVALID_NUMERIC_FIELD" in body
        assert "Numeric cause preserved: true" in body
    else:
        match = re.findall(r"^(\d+) checks passed$", body, flags=re.M)
        assert len(match) == 1 and int(match[0]) > 0, f"No actual passing count: {name}"
        counts[name] = int(match[0])

def require(test, *markers):
    lines = set(tests[test].splitlines())
    for marker in markers:
        assert marker in lines, f"Missing acceptance evidence in {test}: {marker}"

def accepted(mid, coverage):
    print(f"{mid} ACCEPTED | {coverage}")

require("SurveyValidationTest", "PASS zero count -> INVALID_COUNT", "PASS negative count -> INVALID_COUNT",
        "PASS negative bytes -> INVALID_BYTES", "PASS lower boundaries -> VALID", "PASS upper boundaries -> VALID",
        "PASS latitude outside -> INVALID_LATITUDE", "PASS longitude outside -> INVALID_LONGITUDE",
        "PASS NaN latitude -> INVALID_LATITUDE", "PASS infinite longitude -> INVALID_LONGITUDE")
accepted("M01", "count/bytes/coordinate boundaries, NaN and infinity")
require("SurveyBatchTest", "PASS mixed accepted", "PASS mixed rejected", "PASS empty accepted",
        "PASS first invalid", "PASS all invalid rejected")
require("FullSurveyBatchTest", "PASS missing record", "PASS mixed totals", "PASS first invalid index",
        "PASS empty batch", "PASS null array contract")
accepted("M02", "mixed counts, first-invalid index, null and empty handling")
require("AcceptedSurveyTest", "PASS all accessor values", "PASS MISSING_RECORD", "PASS INVALID_ID",
        "PASS INVALID_COUNT", "PASS INVALID_BYTES", "PASS INVALID_LATITUDE", "PASS INVALID_LONGITUDE")
assert "public final class com.atsj.survey.domain.AcceptedSurvey" in visibility
assert "private com.atsj.survey.domain.AcceptedSurvey(" in visibility
assert all(f"private final {field};" in visibility for field in (
    "java.lang.String id","int count","long bytes","double latitude","double longitude"))
assert "public static com.atsj.survey.domain.AcceptedSurvey from(" in visibility
accepted("M03", "controlled construction, immutable fields, accessors and rejected raw records")
require("SubmissionTest", "PASS constructor default", "PASS constructor explicit", "PASS overload defaults agree")
require("BatchSubmissionTest", "PASS zero arguments", "PASS one argument default", "PASS multiple arguments", "PASS array order")
require("TypedSubmissionTest", "PASS three categories", "PASS default", "PASS UNKNOWN_SOURCE", "PASS legacy contract unchanged")
accepted("M04", "defaults, varargs and typed categories with unknown source rejection")
require("RoutePolicyTest", "PASS statement parity MANUAL", "PASS statement parity IMPORT",
        "PASS statement parity PARTNER", "PASS import below threshold", "PASS import at threshold")
require("RoutingServiceTest", "PASS manual review", "PASS import bulk", "PASS partner check",
        "PASS import 99 normal", "PASS import 100 high")
accepted("M05", "all routing categories, corrected statement parity and inclusive threshold")
assert re.search(r"^final class com\.atsj\.survey\.service\.RoutePolicy\b", visibility, flags=re.M)
assert re.search(r"^public final class com\.atsj\.survey\.service\.RoutingService\b", visibility, flags=re.M)
assert "Compiling " in log and "packaged production sources" in log and "historical sources" in log
assert re.search(r"^Exact production class set: [1-9]\d*$", archive, flags=re.M)
assert "No extra non-class payload (no Java source or TSV fixture)" in archive
require("RoutingServiceTest", "PASS internal policy accessible in service package")
accepted("M06", "source/test build, public facade, internal visibility and production-only JAR")
require("SurveyRegistryTest", "PASS duplicate refused by ID value", "PASS snapshot mutation refused")
require("SurveyInterfaceTest", "PASS register through interface", "PASS report accepts a different snapshot implementation")
require("SurveyUpdateEqualityTest", "PASS equal values have equal hashes", "PASS HashMap finds equal value key")
require("ManifestImportTest", "PASS missing file propagates IOException without writes", "PASS invalid UTF-8 propagates file-level IOException",
        "PASS borrowed reader not closed by importer")
require("SurveyNumericReviewTest", "PASS long byte overflow rejected", "PASS empty averages not fabricated")
require("RemediationOperatorWorkflowTest", "PASS Full ancestry before two successors", "PASS Rejections preserve exact accepted entries",
        "PASS Audit and source artifacts unchanged; no repair")
accepted("M07", "collections, interfaces, equality, exceptions/file input, boundaries and integrated operator")
print(f"Executed test mains={len(tests)}; assertion-reporting mains={len(counts)}; Java assertions={sum(counts.values())}")
print("Core acceptance evidence: 7/7; no line or branch coverage percentage measured")
