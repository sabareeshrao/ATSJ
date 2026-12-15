window.DEEPRESEARCH_SOURCE_PARTS={
  "career/day-001/01-orientation.md": {
    "text": "# Day 001 — Graduate software developer\nTeam: Aerial Survey Engineering\nAssignment: prepare a Java workspace and run a survey diagnostic.\nScope: local development only.\nDeliverable: JDK verification, IDE project, executable Java class and setup notes.\n"
  },
  "career/day-001/02-system-overview.md": {
    "text": "Aerial imagery → storage → processing → metadata → REST API → web map\nExample project: SUR-101 (sample data)\nEngineering team builds the services and user-facing application.\nFirst task: local Java diagnostic only.\n"
  },
  "career/day-001/03-java-platform.md": {
    "text": "Java: static typing, JVM portability, mature ecosystem and tooling.\nTrade-offs: memory footprint, startup time, runtime tuning and verbosity.\nSpring Boot and distributed services will be introduced later.\nDay 001 needs only plain Java.\n"
  },
  "career/day-001/setup/01-check-java.ps1": {
    "text": "Get-Command java,javac -ErrorAction SilentlyContinue\njava -version\njavac -version\nwhere.exe java\nwhere.exe javac\n"
  },
  "career/day-001/04-jdk-jvm.md": {
    "text": "JDK = compiler, development tools and runtime components\njavac: .java → .class (bytecode)\nJVM: loads, verifies and executes bytecode\nRuntime environment: JVM and supporting libraries\nCompatible JVM implementations exist for different platforms.\nSeparate JRE packaging varies by Java distribution.\n"
  },
  "career/day-001/setup/02-select-jdk.ps1": {
    "text": "# Install JDK 21 from a trusted distribution first.\n# Replace the example with the actual installation directory.\n$env:JAVA_HOME = 'C:\\Program Files\\Java\\jdk-21'\n$env:Path = \"$env:JAVA_HOME\\bin;$env:Path\"\nTest-Path \"$env:JAVA_HOME\\bin\\javac.exe\"\njava -version\njavac -version\nwhere.exe java\n"
  },
  "career/day-001/setup/03-ide.md": {
    "text": "New Project → Java\nProject name: atsj-local\nLocation: career/project\nBuild system: IntelliJ (no Maven yet)\nJDK: installed JDK 21\nSource folder: src\nProject Structure → Project SDK → 21\nVerify terminal: java -version\n"
  },
  "career/day-001/setup/04-navigation.md": {
    "text": "Windows / Linux default keymap examples:\nShift twice — Search Everywhere\nCtrl+Shift+N — Go to File\nCtrl+Alt+L — Reformat Code\nCtrl+/ — Toggle line comment\nAlt+Enter — Context actions / quick fixes\nUse Settings → Keymap to check local mappings.\n"
  },
  "career/day-001/setup/05-create-workspace.ps1": {
    "text": "# From the repository root\nNew-Item -ItemType Directory -Force -Path career/project/src\nSet-Location career/project\nNew-Item -ItemType Directory -Force -Path out\nGet-ChildItem\n"
  },
  "career/project/src/SurveyDiagnostic.java": {
    "text": "public class SurveyDiagnostic {\n    public static void main(String[] args) {\n        System.out.println(\"ATSJ local diagnostic\");\n        System.out.println(\"Survey ID: SUR-101\");\n        System.out.println(\"Environment: READY\");\n    }\n}\n"
  },
  "career/day-001/setup/06-compile.ps1": {
    "text": "# From career/project\njavac -d out src/SurveyDiagnostic.java\nGet-ChildItem out\njavap -classpath out -c SurveyDiagnostic\n"
  },
  "career/day-001/setup/07-run.ps1": {
    "text": "# From career/project\njava -cp out SurveyDiagnostic\n"
  },
  "career/day-001/setup/08-debug-classpath.ps1": {
    "text": "# Intentional typo (extra s)\njava -cp out SurveyDiagnostics\n# Correct class name\njava -cp out SurveyDiagnostic\n"
  },
  "career/day-001/setup/09-ide-run.md": {
    "text": "Open src/SurveyDiagnostic.java.\nUse the gutter Run action beside main.\nChoose the JDK 21 run configuration.\nCompare Run tool-window output with java -cp out SurveyDiagnostic.\nInspect the module SDK and output directory if results differ.\n"
  },
  "career/day-001/05-practice.md": {
    "text": "Without copying the solution first:\n1. Create a separate class named SurveyCheck.\n2. Print a different survey ID.\n3. Compile into out and run the class.\n4. Introduce a wrong class name and diagnose the error.\n5. Explain JDK, JVM and classpath in your own words.\nAcceptance: observed output and corrected failure.\n"
  },
  "career/day-001/06-handover.md": {
    "text": "Delivered: SurveyDiagnostic.java and reproducible compile/run steps.\nVerified reference: JDK 21 Linux compile, bytecode inspection and class-name error recovery.\nPending learner evidence: Windows setup, IntelliJ execution, independent task.\nNext: Java variables, types and survey identifiers.\nReview the linked interview questions after attempting the task.\n"
  },
  "career/day-002/01-assignment.md": {
    "text": "# Day 002 — Survey information\nYesterday: verified the local Java diagnostic.\nToday: represent a survey ID, imagery count, total bytes, location and review state.\nAcceptance: compile and display survey details; investigate data-type errors.\nUse sample data only. No external system connection.\n"
  },
  "career/day-002/02-types.md": {
    "text": "String surveyId = \"SUR-101\";\nint imageCount = 120;\nlong totalBytes = 3_500_000_000L;\ndouble latitude = 17.3850;\ndouble longitude = 78.4867;\nboolean reviewed = false;\nchar zone = 'A';\n\nPrimitive types: byte, short, int, long, float, double, char, boolean.\nString is a reference type, not a primitive.\n"
  },
  "career/day-002/03-literals.md": {
    "text": "int decimal = 120;\nint hexadecimal = 0x78;\nint binary = 0b1111000;\nint octal = 0170;\nlong bytes = 3_500_000_000L;\nfloat scale = 1.25F;\ndouble latitude = 17.3850;\nchar zone = 'A';\nString id = \"SUR-101\";\nboolean reviewed = false;\nString note = null;\n"
  },
  "career/project/src/SurveyDetails.java": {
    "text": "public class SurveyDetails {\n    public static void main(String[] args) {\n        final String surveyId = \"SUR-101\";\n        int imageCount = 120;\n        long totalBytes = 3_500_000_000L;\n        double latitude = 17.3850;\n        double longitude = 78.4867;\n        boolean reviewed = false;\n        char zone = 'A';\n        double averageBytes = (double) totalBytes / imageCount;\n        System.out.println(surveyId + \" | \" + zone + \" | \" + reviewed);\n        System.out.println(\"Images: \" + imageCount + \", bytes: \" + totalBytes);\n        System.out.println(\"Location: \" + latitude + \", \" + longitude);\n        System.out.printf(java.util.Locale.ROOT, \"Average: %.2f bytes%n\", averageBytes);\n    }\n}\n"
  },
  "career/day-002/setup/01-run-details.ps1": {
    "text": "# From career/project\njavac -d out src/SurveyDetails.java\njava -cp out SurveyDetails\n"
  },
  "career/day-002/04-conversions.md": {
    "text": "int count = 120;\nlong widened = count;            // implicit widening\ndouble resolution = 12.75;\nint narrowed = (int) resolution; // explicit narrowing\nbyte a = 40, b = 50;\nint promoted = a + b;            // binary numeric promotion\n\n// byte invalid = a + b;         // int result requires conversion\n// int invalid = resolution;     // explicit cast required\n"
  },
  "career/day-002/05-nullability.md": {
    "text": "int imageCount = 0;          // known count\nInteger optionalCount = null; // unknown count\n// int invalid = null;       // compile-time error\n// int crash = optionalCount;// unboxing null throws NullPointerException\n\n"
  },
  "career/day-002/setup/02-negative-compile.md": {
    "text": "Create a temporary file outside the project:\nclass InvalidPrimitive { int count = null; }\n\nRun javac InvalidPrimitive.java.\nExpected: compilation failure.\nDelete the temporary file; keep the project build clean.\n"
  },
  "career/day-002/06-overflow-parsing.md": {
    "text": "String text = Integer.toString(120);\nint parsed = Integer.parseInt(text);\nint overflow = Integer.MAX_VALUE + 1;\n// Integer.parseInt(\"SUR-101\") throws NumberFormatException.\n// Math.addExact(Integer.MAX_VALUE, 1) throws ArithmeticException.\n"
  },
  "career/project/src/SurveyTypeChecks.java": {
    "text": "public class SurveyTypeChecks {\n    public static void main(String[] args) {\n        int count = 120;\n        long widened = count;\n        double resolution = 12.75;\n        int narrowed = (int) resolution;\n        byte a = 40, b = 50;\n        int promoted = a + b;\n        Integer optionalCount = null;\n        System.out.println(\"Widened: \" + widened + \", narrowed: \" + narrowed);\n        System.out.println(\"Promoted: \" + promoted + \", optional: \" + optionalCount);\n        System.out.println(\"Bases: \" + 120 + \", \" + 0x78 + \", \" + 0b1111000 + \", \" + 0170);\n        System.out.println(\"Overflow: \" + (Integer.MAX_VALUE + 1));\n        String text = Integer.toString(count);\n        System.out.println(\"Parsed: \" + Integer.parseInt(text));\n        try {\n            Integer.parseInt(\"SUR-101\");\n        } catch (NumberFormatException e) {\n            System.out.println(\"Invalid integer: NumberFormatException\");\n        }\n    }\n}\n"
  },
  "career/day-002/setup/03-run-checks.ps1": {
    "text": "# From career/project\njavac -d out src/SurveyDetails.java src/SurveyTypeChecks.java\njava -cp out SurveyTypeChecks\n"
  },
  "career/day-002/07-practice.md": {
    "text": "Create SurveyPractice.java in your own workspace.\nUse SUR-102, 75 images, 4_200_000_000L bytes, a location and a boolean status.\nCalculate the mean image size with fractional precision.\nExplain why long and double are used.\nRepeat with a malformed numeric input and document the error.\nDo not change the existing reference classes.\n"
  },
  "career/day-002/08-handover.md": {
    "text": "Delivered: SurveyDetails.java and SurveyTypeChecks.java.\nVerified: compilation, reference output, numeric conversions, overflow and primitive-null rejection.\nPending: local learner practice and independent explanations.\nNext: arithmetic, comparisons and conditional survey validation.\n"
  },
  "career/day-003/01-assignment.md": {
    "text": "# ATSJ-003 — Validate survey metadata\nYesterday: local Java survey fields and numeric conversions.\nRules: count > 0; bytes >= 0; latitude in [-90, 90]; longitude in [-180, 180].\nBoundary values are accepted. Return the first validation error.\nScope: plain Java, no external connection.\n"
  },
  "career/day-003/02-arithmetic.md": {
    "text": "int count = 2;\nlong bytes = 5L;\nlong truncated = bytes / count;  // 2\ndouble average = (double) bytes / count; // 2.5\nlong remainder = bytes % count;  // 1\nint a = 2 + 3 * 4;               // 14\nint b = (2 + 3) * 4;             // 20\nint c = 10 - 3 - 2;              // 5\n// Validate count before division.\n"
  },
  "career/day-003/03-comparisons.md": {
    "text": "boolean countOk = count > 0;\nboolean bytesOk = bytes >= 0;\nboolean latOk = latitude >= -90 && latitude <= 90;\nboolean lonOk = longitude >= -180 && longitude <= 180;\nboolean allOk = countOk && bytesOk && latOk && lonOk;\n// Equality: == and !=. Relational: <, <=, >, >=.\n"
  },
  "career/day-003/04-short-circuit.md": {
    "text": "boolean safe = count > 0 && bytes / count >= 0;\n// When count is zero, && skips the division.\nboolean invalid = count <= 0 || bytes < 0;\n// When count is invalid, || skips its second operand.\n// Boolean & and | evaluate both operands.\nString label = count > 0 ? \"PRESENT\" : \"MISSING\";\n"
  },
  "career/project/src/SurveyValidationDraft.java": {
    "text": "public class SurveyValidationDraft {\n    public static boolean valid(int count, long bytes, double latitude, double longitude) {\n        return count > 0 && bytes >= 0\n            && !(latitude < -90 || latitude > 90)\n            && !(longitude < -180 || longitude > 180);\n    }\n    public static void main(String[] args) {\n        System.out.println(\"Normal: \" + valid(120, 3500000000L, 17.385, 78.4867));\n        System.out.println(\"NaN: \" + valid(120, 3500000000L, Double.NaN, 78.4867));\n    }\n}\n"
  },
  "career/day-003/setup/01-run-draft.ps1": {
    "text": "# From career/project\njavac -d out src/SurveyValidationDraft.java\njava -cp out SurveyValidationDraft\n"
  },
  "career/day-003/05-qa-feedback.md": {
    "text": "QA finding: NaN latitude was accepted.\nExpected: reject NaN and positive/negative infinity for both coordinates.\nKeep inclusive endpoints. Return the first failed rule.\nPreserve draft for reproduction; use SurveyValidator for corrected behavior.\n"
  },
  "career/day-003/06-control-flow.md": {
    "text": "if (count <= 0) return \"INVALID_COUNT\";\nif (bytes < 0) return \"INVALID_BYTES\";\nif (!Double.isFinite(latitude) || latitude < -90 || latitude > 90) {\n    return \"INVALID_LATITUDE\";\n}\n// First failed rule returns immediately.\nreturn \"VALID\"; // excerpt; longitude check added in final class\n"
  },
  "career/project/src/SurveyValidator.java": {
    "text": "public class SurveyValidator {\n    public static String validate(int count, long bytes, double latitude, double longitude) {\n        if (count <= 0) return \"INVALID_COUNT\";\n        if (bytes < 0) return \"INVALID_BYTES\";\n        if (!Double.isFinite(latitude) || latitude < -90 || latitude > 90) {\n            return \"INVALID_LATITUDE\";\n        }\n        if (!Double.isFinite(longitude) || longitude < -180 || longitude > 180) {\n            return \"INVALID_LONGITUDE\";\n        }\n        return \"VALID\";\n    }\n    public static double averageBytes(int count, long bytes) {\n        if (count <= 0 || bytes < 0) return Double.NaN;\n        return (double) bytes / count;\n    }\n}\n"
  },
  "career/project/src/SurveyValidationTest.java": {
    "text": "public class SurveyValidationTest {\n    private static void check(String label, String expected, String actual) {\n        if (!expected.equals(actual)) throw new AssertionError(label + \": \" + actual);\n        System.out.println(\"PASS \" + label + \" -> \" + actual);\n    }\n    public static void main(String[] args) {\n        check(\"normal\", \"VALID\", SurveyValidator.validate(120, 3500000000L, 17.385, 78.4867));\n        check(\"zero count\", \"INVALID_COUNT\", SurveyValidator.validate(0, 0, 0, 0));\n        check(\"negative count\", \"INVALID_COUNT\", SurveyValidator.validate(-1, 0, 0, 0));\n        check(\"negative bytes\", \"INVALID_BYTES\", SurveyValidator.validate(1, -1, 0, 0));\n        check(\"lower boundaries\", \"VALID\", SurveyValidator.validate(1, 0, -90, -180));\n        check(\"upper boundaries\", \"VALID\", SurveyValidator.validate(1, 0, 90, 180));\n        check(\"latitude outside\", \"INVALID_LATITUDE\", SurveyValidator.validate(1, 0, 90.01, 0));\n        check(\"longitude outside\", \"INVALID_LONGITUDE\", SurveyValidator.validate(1, 0, 0, -180.01));\n        check(\"NaN latitude\", \"INVALID_LATITUDE\", SurveyValidator.validate(1, 0, Double.NaN, 0));\n        check(\"infinite longitude\", \"INVALID_LONGITUDE\", SurveyValidator.validate(1, 0, 0, Double.POSITIVE_INFINITY));\n        if (SurveyValidator.averageBytes(2, 5) != 2.5) throw new AssertionError(\"fractional average\");\n        if (!Double.isNaN(SurveyValidator.averageBytes(0, 5))) throw new AssertionError(\"zero count guard\");\n        System.out.println(\"PASS fractional average and zero count guard\");\n        System.out.println(\"12 checks passed\");\n    }\n}\n"
  },
  "career/day-003/setup/02-run-regression.ps1": {
    "text": "# From career/project\njavac -d out src/SurveyValidator.java src/SurveyValidationTest.java\njava -cp out SurveyValidationTest\n"
  },
  "career/day-003/07-practice.md": {
    "text": "Add independent checks for negative infinity and NaN longitude.\nVerify priority when both count and bytes are invalid.\nExplain why !(latitude < -90 || latitude > 90) accepts NaN.\nCompare && and & with a zero-count guard.\nRecord your output without changing the reference tests.\n"
  },
  "career/day-003/08-handover.md": {
    "text": "Delivered: draft validator, corrected validator, regression test harness.\nReference execution: draft defect reproduced; 12 checks passed.\nLearner verification: pending.\nNext: repeated survey records, loops and batch validation.\n"
  },
  "career/day-004/01-assignment.md": {
    "text": "# ATSJ-004 — Batch survey validation\nReuse SurveyValidator from Day 003.\nProcess a sample sequence of image counts.\nOther metadata uses known valid fixtures: bytes=0, latitude=0, longitude=0.\nReport accepted and rejected counts and the first invalid index.\nEmpty batches return zero totals and index -1.\nScope: local count-focused batch experiment; full survey records come later.\n"
  },
  "career/day-004/02-indexed-loop.md": {
    "text": "int[] counts = {120, 0, 75, -1, 42};\nfor (int i = 0; i < counts.length; i++) {\n    System.out.println(i + \": \" + counts[i]);\n}\n// Array indices run from 0 to length - 1.\n// i is local to the loop.\n"
  },
  "career/day-004/03-enhanced-for.md": {
    "text": "int accepted = 0;\nfor (int count : counts) {\n    if (count > 0) accepted++;\n}\n// Enhanced for traverses array elements directly.\n// Reassigning count does not modify the array element.\n"
  },
  "career/day-004/04-while.md": {
    "text": "int i = 0;\nwhile (i < 3) {\n    i++;\n}\nint attempts = 0;\ndo {\n    attempts++;\n} while (attempts < 0);\n// while can execute zero times; do-while executes at least once.\n// Ensure the condition can become false.\n"
  },
  "career/day-004/05-control.md": {
    "text": "for (int count : counts) {\n    if (count <= 0) continue;\n    System.out.println(count);\n}\nfor (int count : counts) {\n    if (count <= 0) break;\n    System.out.println(count);\n}\n// continue skips the remainder of this iteration.\n// break exits the nearest loop.\n// return exits the entire method.\n"
  },
  "career/day-004/06-increment.md": {
    "text": "int n = 2;\nint before = n++; // before=2, n=3\nint after = ++n;  // after=4, n=4\nint old = n--;    // old=4, n=3\nint next = --n;   // next=2, n=2\n// Standalone n++ and ++n both increment n once.\n"
  },
  "career/project/src/SurveyBatch.java": {
    "text": "public class SurveyBatch {\n    public static int[] summarize(int[] counts) {\n        int accepted = 0, rejected = 0;\n        for (int count : counts) {\n            String status = SurveyValidator.validate(count, 0L, 0.0, 0.0);\n            if (!status.equals(\"VALID\")) {\n                rejected++;\n                continue;\n            }\n            accepted++;\n        }\n        return new int[]{accepted, rejected};\n    }\n    public static int firstInvalid(int[] counts) {\n        for (int i = 0; i < counts.length; i++) {\n            if (counts[i] <= 0) return i;\n        }\n        return -1;\n    }\n    public static void main(String[] args) {\n        int[] counts = {120, 0, 75, -1, 42};\n        int[] result = summarize(counts);\n        System.out.println(\"Accepted: \" + result[0] + \", rejected: \" + result[1]);\n        System.out.println(\"First invalid index: \" + firstInvalid(counts));\n    }\n}\n"
  },
  "career/day-004/setup/01-run-batch.ps1": {
    "text": "# From career/project\njavac -d out src/SurveyValidator.java src/SurveyBatch.java\njava -cp out SurveyBatch\n"
  },
  "career/day-004/07-qa-cases.md": {
    "text": "QA checklist:\n- Empty array: [0, 0], first invalid = -1.\n- All invalid: accepted 0, rejected equal to length.\n- Mixed: accepted + rejected = length.\n- First invalid: zero-based index; all valid returns -1.\n- Null array is outside today's input contract; document it rather than silently masking it.\n"
  },
  "career/project/src/SurveyBatchTest.java": {
    "text": "public class SurveyBatchTest {\n    private static void check(String label, int expected, int actual) {\n        if (expected != actual) throw new AssertionError(label + \": \" + actual);\n        System.out.println(\"PASS \" + label);\n    }\n    public static void main(String[] args) {\n        int[] mixed = SurveyBatch.summarize(new int[]{120, 0, 75, -1, 42});\n        check(\"mixed accepted\", 3, mixed[0]);\n        check(\"mixed rejected\", 2, mixed[1]);\n        int[] empty = SurveyBatch.summarize(new int[]{});\n        check(\"empty accepted\", 0, empty[0]);\n        check(\"empty rejected\", 0, empty[1]);\n        int[] invalid = SurveyBatch.summarize(new int[]{0, -1});\n        check(\"all invalid accepted\", 0, invalid[0]);\n        check(\"all invalid rejected\", 2, invalid[1]);\n        check(\"first invalid\", 1, SurveyBatch.firstInvalid(new int[]{3, 0, -1}));\n        check(\"all valid\", -1, SurveyBatch.firstInvalid(new int[]{1, 2}));\n        check(\"empty search\", -1, SurveyBatch.firstInvalid(new int[]{}));\n        System.out.println(\"9 checks passed\");\n    }\n}\n"
  },
  "career/project/src/LoopChecks.java": {
    "text": "public class LoopChecks {\n    public static void main(String[] args) {\n        int i = 0;\n        while (i < 3) i++;\n        System.out.println(\"While count: \" + i);\n        int attempts = 0;\n        do { attempts++; } while (attempts < 0);\n        System.out.println(\"Do-while attempts: \" + attempts);\n        int n = 2;\n        System.out.println(\"Postfix: \" + n++ + \", now: \" + n);\n        System.out.println(\"Prefix: \" + ++n + \", now: \" + n);\n        System.out.println(\"Post-decrement: \" + n-- + \", now: \" + n);\n        System.out.println(\"Pre-decrement: \" + --n + \", now: \" + n);\n        int visited = 0;\n        for (int count : new int[]{3, 0, 5}) {\n            if (count == 0) break;\n            visited++;\n        }\n        System.out.println(\"Visited before break: \" + visited);\n    }\n}\n"
  },
  "career/day-004/setup/02-regression.ps1": {
    "text": "# From career/project\njavac -d out src/SurveyValidator.java src/SurveyBatch.java src/SurveyBatchTest.java src/LoopChecks.java\njava -cp out SurveyBatchTest\njava -cp out LoopChecks\n"
  },
  "career/day-004/08-practice.md": {
    "text": "Use counts {5, -2, 8, 0, 9}.\nPredict summary and first invalid index before executing.\nWrite a while-loop equivalent of the indexed traversal.\nExplain break versus continue using the same array.\nAdd a test for an invalid first element.\nKeep the reference implementation unchanged.\n"
  },
  "career/day-004/09-handover.md": {
    "text": "Delivered: SurveyBatch, SurveyBatchTest and LoopChecks.\nReference: 9 batch assertions passed; loop experiments executed.\nScope: count-focused batches with valid fixture metadata; null arrays outside contract.\nLearner assessment: pending.\nNext: arrays, methods and complete survey record modelling.\nOpen My Experience to review today's competencies and record independent progress.\n"
  },
  "career/day-005/01-assignment.md": {
    "text": "# ATSJ-005 — Full survey record modelling\nReplace count-only batches with records carrying id, count, bytes, latitude and longitude.\nAn absent record is MISSING_RECORD; a null or blank ID is INVALID_ID.\nReuse SurveyValidator for numeric metadata.\nReturn named accepted/rejected totals and first invalid index.\nAn empty array is valid; a null array is a caller error.\n"
  },
  "career/project/src/SurveyRecord.java": {
    "text": "public class SurveyRecord {\n    public final String id;\n    public final int count;\n    public final long bytes;\n    public final double latitude;\n    public final double longitude;\n\n    public SurveyRecord(String id, int count, long bytes, double latitude, double longitude) {\n        this.id = id;\n        this.count = count;\n        this.bytes = bytes;\n        this.latitude = latitude;\n        this.longitude = longitude;\n    }\n}\n"
  },
  "career/project/src/RecordArrayDemo.java": {
    "text": "public class RecordArrayDemo {\n    public static void main(String[] args) {\n        SurveyRecord[] records = new SurveyRecord[3];\n        System.out.println(\"Initial slot: \" + records[0]);\n        records[0] = new SurveyRecord(\"SUR-201\", 120, 3500000000L, 17.385, 78.4867);\n        records[1] = new SurveyRecord(\"SUR-202\", 75, 4200000000L, 91.0, 78.0);\n        System.out.println(\"Length: \" + records.length);\n        System.out.println(\"First ID: \" + records[0].id);\n        System.out.println(\"Second latitude: \" + records[1].latitude);\n        System.out.println(\"Third slot: \" + records[2]);\n    }\n}\n"
  },
  "career/project/src/ReferenceDemo.java": {
    "text": "public class ReferenceDemo {\n    static void replace(SurveyRecord record) {\n        record = new SurveyRecord(\"SUR-999\", 1, 0L, 0, 0);\n        System.out.println(\"Inside method: \" + record.id);\n    }\n    public static void main(String[] args) {\n        SurveyRecord first = new SurveyRecord(\"SUR-201\", 120, 3500000000L, 17.385, 78.4867);\n        SurveyRecord alias = first;\n        System.out.println(\"Same reference: \" + (first == alias));\n        replace(first);\n        System.out.println(\"Caller ID: \" + first.id);\n    }\n}\n"
  },
  "career/day-005/setup/01-run-records.ps1": {
    "text": "# From career/project\njavac -d out src/SurveyRecord.java src/RecordArrayDemo.java src/ReferenceDemo.java\njava -cp out RecordArrayDemo\njava -cp out ReferenceDemo\n"
  },
  "career/project/src/RecordBatchDraft.java": {
    "text": "public class RecordBatchDraft {\n    public static void main(String[] args) {\n        SurveyRecord[] records = {new SurveyRecord(\"SUR-201\", 120, 3500000000L, 17.385, 78.4867), null};\n        for (SurveyRecord record : records) {\n            System.out.println(record.id + \": \" + SurveyValidator.validate(record.count, record.bytes, record.latitude, record.longitude));\n        }\n    }\n}\n"
  },
  "career/day-005/setup/02-reproduce-null.ps1": {
    "text": "# From career/project\njavac -d out src/SurveyRecord.java src/SurveyValidator.java src/RecordBatchDraft.java\njava -cp out RecordBatchDraft\n"
  },
  "career/project/src/BatchResult.java": {
    "text": "public class BatchResult {\n    public final int accepted;\n    public final int rejected;\n    public final int firstInvalidIndex;\n\n    public BatchResult(int accepted, int rejected, int firstInvalidIndex) {\n        this.accepted = accepted;\n        this.rejected = rejected;\n        this.firstInvalidIndex = firstInvalidIndex;\n    }\n}\n"
  },
  "career/project/src/FullSurveyBatch.java": {
    "text": "public class FullSurveyBatch {\n    public static String status(SurveyRecord record) {\n        if (record == null) return \"MISSING_RECORD\";\n        if (record.id == null || record.id.isBlank()) return \"INVALID_ID\";\n        return SurveyValidator.validate(record.count, record.bytes, record.latitude, record.longitude);\n    }\n    public static BatchResult summarize(SurveyRecord[] records) {\n        if (records == null) throw new IllegalArgumentException(\"records must not be null\");\n        int accepted = 0, rejected = 0, firstInvalid = -1;\n        for (int i = 0; i < records.length; i++) {\n            if (status(records[i]).equals(\"VALID\")) {\n                accepted++;\n            } else {\n                rejected++;\n                if (firstInvalid == -1) firstInvalid = i;\n            }\n        }\n        return new BatchResult(accepted, rejected, firstInvalid);\n    }\n}\n"
  },
  "career/project/src/FullSurveyDemo.java": {
    "text": "public class FullSurveyDemo {\n    public static void main(String[] args) {\n        SurveyRecord[] records = {\n            new SurveyRecord(\"SUR-201\", 120, 3500000000L, 17.385, 78.4867),\n            new SurveyRecord(\"SUR-202\", 75, 4200000000L, 91.0, 78.0),\n            null,\n            new SurveyRecord(\" \", 5, 20L, 0, 0),\n            new SurveyRecord(\"SUR-205\", 42, 500L, -90, 180)\n        };\n        for (int i = 0; i < records.length; i++) {\n            System.out.println(i + \": \" + FullSurveyBatch.status(records[i]));\n        }\n        BatchResult result = FullSurveyBatch.summarize(records);\n        System.out.println(\"Accepted: \" + result.accepted + \", rejected: \" + result.rejected);\n        System.out.println(\"First invalid index: \" + result.firstInvalidIndex);\n    }\n}\n"
  },
  "career/project/src/FullSurveyBatchTest.java": {
    "text": "public class FullSurveyBatchTest {\n    private static void check(String label, boolean ok) {\n        if (!ok) throw new AssertionError(label);\n        System.out.println(\"PASS \" + label);\n    }\n    public static void main(String[] args) {\n        SurveyRecord good = new SurveyRecord(\"SUR-201\", 120, 3500000000L, 17.385, 78.4867);\n        SurveyRecord bad = new SurveyRecord(\"SUR-202\", 75, 4200000000L, 91, 78);\n        check(\"valid record\", FullSurveyBatch.status(good).equals(\"VALID\"));\n        check(\"invalid latitude\", FullSurveyBatch.status(bad).equals(\"INVALID_LATITUDE\"));\n        check(\"missing record\", FullSurveyBatch.status(null).equals(\"MISSING_RECORD\"));\n        check(\"blank ID\", FullSurveyBatch.status(new SurveyRecord(\" \", 1, 0L, 0, 0)).equals(\"INVALID_ID\"));\n        check(\"null ID\", FullSurveyBatch.status(new SurveyRecord(null, 1, 0L, 0, 0)).equals(\"INVALID_ID\"));\n        BatchResult mixed = FullSurveyBatch.summarize(new SurveyRecord[]{good, bad, null, good});\n        check(\"mixed totals\", mixed.accepted == 2 && mixed.rejected == 2);\n        check(\"first invalid index\", mixed.firstInvalidIndex == 1);\n        BatchResult empty = FullSurveyBatch.summarize(new SurveyRecord[0]);\n        check(\"empty batch\", empty.accepted == 0 && empty.rejected == 0 && empty.firstInvalidIndex == -1);\n        check(\"all valid\", FullSurveyBatch.summarize(new SurveyRecord[]{good}).firstInvalidIndex == -1);\n        boolean rejectedNull = false;\n        try {\n            FullSurveyBatch.summarize(null);\n        } catch (IllegalArgumentException e) {\n            rejectedNull = e.getMessage().equals(\"records must not be null\");\n        }\n        check(\"null array contract\", rejectedNull);\n        System.out.println(\"10 checks passed\");\n    }\n}\n"
  },
  "career/day-005/setup/03-run-regression.ps1": {
    "text": "# From career/project\njavac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/FullSurveyDemo.java src/FullSurveyBatchTest.java\njava -cp out FullSurveyDemo\njava -cp out FullSurveyBatchTest\n"
  },
  "career/day-005/02-practice.md": {
    "text": "Create your own SurveyRecord array with a valid record, a null ID, a negative byte count and an absent record.\nPredict each status, totals and first-invalid index before running.\nAdd independent tests for a null record at index zero and a zero-length array.\nExplain reference aliasing without changing the reference implementation.\nCapture actual output and compare with prediction.\n"
  },
  "career/day-005/03-handover.md": {
    "text": "Delivered: SurveyRecord, object-array and reference experiments, BatchResult, FullSurveyBatch, integration example and ten regression checks.\nReference failure: RecordBatchDraft null dereference reproduced.\nCorrected output: accepted 2, rejected 3, first invalid index 1.\nReference assertions: 10 passed. Learner assessment: pending.\nNext: encapsulation, accessor methods and stronger record contracts.\n"
  },
  "career/day-006/01-contract.md": {
    "text": "# ATSJ-006 — Accepted survey contract\nKeep SurveyRecord as the raw input type; invalid input must remain representable.\nAdd AcceptedSurvey with private final fields, read-only accessors and controlled construction.\nReject invalid records using existing validation status codes.\nExpose average bytes as an operation on accepted data.\nCollect accepted objects in input order; return a compact array with no null padding.\nPreserve all previous code and regression cases.\n"
  },
  "career/project/src/AcceptedSurvey.java": {
    "text": "public final class AcceptedSurvey {\n    private final String id;\n    private final int count;\n    private final long bytes;\n    private final double latitude;\n    private final double longitude;\n\n    private AcceptedSurvey(SurveyRecord raw) {\n        String status = FullSurveyBatch.status(raw);\n        if (!status.equals(\"VALID\")) throw new IllegalArgumentException(status);\n        this.id = raw.id;\n        this.count = raw.count;\n        this.bytes = raw.bytes;\n        this.latitude = raw.latitude;\n        this.longitude = raw.longitude;\n    }\n    public static AcceptedSurvey from(SurveyRecord raw) {\n        return new AcceptedSurvey(raw);\n    }\n    public String getId() { return id; }\n    public int getCount() { return count; }\n    public long getBytes() { return bytes; }\n    public double getLatitude() { return latitude; }\n    public double getLongitude() { return longitude; }\n    public double averageBytes() { return SurveyValidator.averageBytes(count, bytes); }\n}\n"
  },
  "career/project/fixtures/PrivateAccessDraft.java": {
    "text": "public class PrivateAccessDraft {\n    public static void main(String[] args) {\n        AcceptedSurvey survey = AcceptedSurvey.from(new SurveyRecord(\"SUR-301\", 2, 5L, 0, 0));\n        System.out.println(survey.id);\n    }\n}\n"
  },
  "career/day-006/setup/01-private-check.ps1": {
    "text": "# From career/project; create out first if it does not exist.\njavac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java\nls out/AcceptedSurvey.class\njavac -cp out -d out fixtures/PrivateAccessDraft.java\n"
  },
  "career/project/src/AcceptedSurveyDemo.java": {
    "text": "public class AcceptedSurveyDemo {\n    public static void main(String[] args) {\n        AcceptedSurvey survey = AcceptedSurvey.from(new SurveyRecord(\"SUR-301\", 2, 5L, 0, 0));\n        System.out.println(\"ID: \" + survey.getId());\n        System.out.println(\"Count: \" + survey.getCount());\n        System.out.println(\"Bytes: \" + survey.getBytes());\n        System.out.println(\"Coordinates: \" + survey.getLatitude() + \", \" + survey.getLongitude());\n        System.out.println(\"Average: \" + survey.averageBytes());\n    }\n}\n"
  },
  "career/day-006/setup/02-run-accessors.ps1": {
    "text": "# From career/project; the model has been compiled.\njavac -cp out -d out src/AcceptedSurveyDemo.java\njava -cp out AcceptedSurveyDemo\n"
  },
  "career/project/src/AcceptedSurveyImport.java": {
    "text": "import java.util.Arrays;\n\npublic final class AcceptedSurveyImport {\n    public static AcceptedSurvey[] collect(SurveyRecord[] records) {\n        if (records == null) throw new IllegalArgumentException(\"records must not be null\");\n        AcceptedSurvey[] accepted = new AcceptedSurvey[records.length];\n        int size = 0;\n        for (SurveyRecord raw : records) {\n            if (FullSurveyBatch.status(raw).equals(\"VALID\")) {\n                accepted[size] = AcceptedSurvey.from(raw);\n                size++;\n            }\n        }\n        return Arrays.copyOf(accepted, size);\n    }\n}\n"
  },
  "career/project/src/AcceptedImportDemo.java": {
    "text": "public class AcceptedImportDemo {\n    public static void main(String[] args) {\n        SurveyRecord[] records = {\n            new SurveyRecord(\"SUR-301\", 2, 5L, 0, 0),\n            null,\n            new SurveyRecord(\"SUR-302\", 3, 9L, 91, 0),\n            new SurveyRecord(\"SUR-303\", 4, 10L, -90, 180)\n        };\n        AcceptedSurvey[] accepted = AcceptedSurveyImport.collect(records);\n        System.out.println(\"Accepted array length: \" + accepted.length);\n        for (AcceptedSurvey survey : accepted) {\n            System.out.println(survey.getId() + \" | average bytes: \" + survey.averageBytes());\n        }\n        try {\n            AcceptedSurvey.from(records[2]);\n        } catch (IllegalArgumentException e) {\n            System.out.println(\"Direct construction rejected: \" + e.getMessage());\n        }\n    }\n}\n"
  },
  "career/project/src/AcceptedSurveyTest.java": {
    "text": "public class AcceptedSurveyTest {\n    private static void check(String label, boolean ok) {\n        if (!ok) throw new AssertionError(label);\n        System.out.println(\"PASS \" + label);\n    }\n    private static void rejects(String expected, SurveyRecord raw) {\n        try {\n            AcceptedSurvey.from(raw);\n            throw new AssertionError(\"Expected rejection: \" + expected);\n        } catch (IllegalArgumentException e) {\n            check(expected, expected.equals(e.getMessage()));\n        }\n    }\n    public static void main(String[] args) {\n        SurveyRecord good = new SurveyRecord(\"SUR-301\", 2, 5L, -90, 180);\n        AcceptedSurvey a = AcceptedSurvey.from(good);\n        check(\"all accessor values\", a.getId().equals(\"SUR-301\") && a.getCount() == 2\n                && a.getBytes() == 5L && a.getLatitude() == -90 && a.getLongitude() == 180);\n        check(\"fractional average\", a.averageBytes() == 2.5);\n        rejects(\"MISSING_RECORD\", null);\n        rejects(\"INVALID_ID\", new SurveyRecord(\" \", 2, 5L, 0, 0));\n        rejects(\"INVALID_COUNT\", new SurveyRecord(\"X\", 0, 5L, 0, 0));\n        rejects(\"INVALID_BYTES\", new SurveyRecord(\"X\", 2, -1L, 0, 0));\n        rejects(\"INVALID_LATITUDE\", new SurveyRecord(\"X\", 2, 5L, Double.NaN, 0));\n        rejects(\"INVALID_LONGITUDE\", new SurveyRecord(\"X\", 2, 5L, 0, 181));\n        SurveyRecord next = new SurveyRecord(\"SUR-303\", 4, 10L, 0, 0);\n        AcceptedSurvey[] collected = AcceptedSurveyImport.collect(new SurveyRecord[]{good, null, next});\n        check(\"compact array and order\", collected.length == 2 && collected[0].getId().equals(\"SUR-301\")\n                && collected[1].getId().equals(\"SUR-303\"));\n        check(\"empty import\", AcceptedSurveyImport.collect(new SurveyRecord[0]).length == 0);\n        check(\"all invalid import\", AcceptedSurveyImport.collect(new SurveyRecord[]{null}).length == 0);\n        boolean rejectedNull = false;\n        try { AcceptedSurveyImport.collect(null); }\n        catch (IllegalArgumentException e) { rejectedNull = \"records must not be null\".equals(e.getMessage()); }\n        check(\"null import contract\", rejectedNull);\n        System.out.println(\"12 checks passed\");\n    }\n}\n"
  },
  "career/day-006/setup/03-regression.ps1": {
    "text": "# From career/project; model and old dependencies are compiled.\njavac -cp out -d out src/AcceptedSurveyImport.java src/AcceptedImportDemo.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java\njava -cp out AcceptedImportDemo\njava -cp out AcceptedSurveyTest\njava -cp out FullSurveyBatchTest\n"
  },
  "career/day-006/02-practice.md": {
    "text": "Create a new caller using AcceptedSurvey.from and the read-only accessors.\nTry an input with a null ID and another with infinite longitude.\nPredict exact rejection messages, then run and capture them.\nCollect an all-valid batch and a mixed batch with a missing first slot; check order and length.\nIn a separate temporary source file, try accessing a private field or reassigning a final variable; capture the compiler error.\nKeep temporary invalid code out of src/ and do not change the reference implementation.\n"
  },
  "career/day-006/03-handover.md": {
    "text": "Delivered: AcceptedSurvey, accessor demo, compact accepted-object import, integration example and tests.\nReference evidence: private field access rejected at compile time; accessor correction executed successfully.\nTwelve new assertions passed; ten prior Day 005 assertions passed again.\nRaw model and older source files preserved. Valid imports are checked twice; returned arrays remain mutable.\nLearner assessment pending.\nNext: method and constructor overloading, explicit defaults and reusable API design.\n"
  },
  "career/day-007/01-contract.md": {
    "text": "# ATSJ-007 — Overloaded submission API\nKeep SurveyRecord, AcceptedSurvey and previous validators unchanged.\nA submission contains one AcceptedSurvey and a source label.\nIf omitted, source defaults to MANUAL. An explicit source must be non-null and non-blank.\nNever invent missing coordinates or numeric survey metadata.\nProvide one-argument and two-argument constructors and prepare methods.\nUse isolated overload-resolution fixtures, then run regression suites.\n"
  },
  "career/project/src/SurveySubmission.java": {
    "text": "public final class SurveySubmission {\n    private final AcceptedSurvey survey;\n    private final String source;\n\n    public SurveySubmission(AcceptedSurvey survey) {\n        this(survey, \"MANUAL\");\n    }\n    public SurveySubmission(AcceptedSurvey survey, String source) {\n        if (survey == null) throw new IllegalArgumentException(\"MISSING_ACCEPTED_SURVEY\");\n        if (source == null || source.isBlank()) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n        this.survey = survey;\n        this.source = source;\n    }\n    public AcceptedSurvey getSurvey() { return survey; }\n    public String getSource() { return source; }\n}\n"
  },
  "career/project/src/SubmissionService.java": {
    "text": "public final class SubmissionService {\n    public static SurveySubmission prepare(SurveyRecord raw) {\n        return new SurveySubmission(AcceptedSurvey.from(raw));\n    }\n    public static SurveySubmission prepare(SurveyRecord raw, String source) {\n        return new SurveySubmission(AcceptedSurvey.from(raw), source);\n    }\n}\n"
  },
  "career/project/src/SubmissionDemo.java": {
    "text": "public class SubmissionDemo {\n    public static void main(String[] args) {\n        SurveyRecord raw = new SurveyRecord(\"SUR-401\", 4, 9L, 17.385, 78.4867);\n        SurveySubmission manual = SubmissionService.prepare(raw);\n        SurveySubmission imported = SubmissionService.prepare(raw, \"IMPORT\");\n        System.out.println(manual.getSurvey().getId() + \" | \" + manual.getSource());\n        System.out.println(imported.getSurvey().getId() + \" | \" + imported.getSource());\n        System.out.println(\"Average: \" + imported.getSurvey().averageBytes());\n        System.out.println(\"Latitude: \" + imported.getSurvey().getLatitude());\n    }\n}\n"
  },
  "career/day-007/setup/01-run-submissions.ps1": {
    "text": "# From career/project; out directory available.\njavac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java src/SurveySubmission.java src/SubmissionService.java src/SubmissionDemo.java\nls out/SubmissionService.class out/SurveySubmission.class\njava -cp out SubmissionDemo\n"
  },
  "career/project/src/OverloadResolution.java": {
    "text": "public class OverloadResolution {\n    static String select(int value) { return \"int\"; }\n    static String select(long value) { return \"long\"; }\n    static String select(Integer value) { return \"Integer\"; }\n    static String widen(long value) { return \"long\"; }\n    static String widen(Integer value) { return \"Integer\"; }\n    static String describe(Object value) { return \"Object\"; }\n    static String describe(String value) { return \"String\"; }\n\n    public static void main(String[] args) {\n        short small = 4;\n        Integer boxed = 4;\n        Object text = \"SUR-401\";\n        System.out.println(\"int literal: \" + select(4));\n        System.out.println(\"long literal: \" + select(4L));\n        System.out.println(\"short: \" + select(small));\n        System.out.println(\"wrapper: \" + select(boxed));\n        System.out.println(\"widen or box: \" + widen(4));\n        System.out.println(\"null: \" + describe(null));\n        System.out.println(\"Object variable: \" + describe(text));\n    }\n}\n"
  },
  "career/day-007/setup/02-run-resolution.ps1": {
    "text": "# From career/project; out directory available.\njavac -cp out -d out src/OverloadResolution.java\njava -cp out OverloadResolution\n"
  },
  "career/project/fixtures/ReturnOnlyDraft.java": {
    "text": "public class ReturnOnlyDraft {\n    static int count() { return 1; }\n    static long count() { return 1L; }\n}\n"
  },
  "career/project/fixtures/AmbiguousNullDraft.java": {
    "text": "public class AmbiguousNullDraft {\n    static String label(String value) { return \"String\"; }\n    static String label(Integer value) { return \"Integer\"; }\n    public static void main(String[] args) {\n        System.out.println(label(null));\n    }\n}\n"
  },
  "career/day-007/setup/03-reproduce-errors.ps1": {
    "text": "# From career/project; out directory available.\njavac -cp out -d out fixtures/ReturnOnlyDraft.java\njavac -cp out -d out fixtures/AmbiguousNullDraft.java\n"
  },
  "career/project/src/ReturnTypeDemo.java": {
    "text": "public class ReturnTypeDemo {\n    static int count() { return 1; }\n    static long countAsLong() { return 1L; }\n    public static void main(String[] args) {\n        System.out.println(\"int result: \" + count());\n        System.out.println(\"long result: \" + countAsLong());\n    }\n}\n"
  },
  "career/project/src/ExplicitNullDemo.java": {
    "text": "public class ExplicitNullDemo {\n    static String label(String value) { return \"String\"; }\n    static String label(Integer value) { return \"Integer\"; }\n    public static void main(String[] args) {\n        System.out.println(label((String) null));\n        System.out.println(label((Integer) null));\n    }\n}\n"
  },
  "career/day-007/setup/04-verify-corrections.ps1": {
    "text": "# From career/project; out directory available.\njavac -cp out -d out src/ReturnTypeDemo.java src/ExplicitNullDemo.java\njava -cp out ReturnTypeDemo\njava -cp out ExplicitNullDemo\n"
  },
  "career/project/src/SubmissionTest.java": {
    "text": "public class SubmissionTest {\n    private static void check(String label, boolean ok) {\n        if (!ok) throw new AssertionError(label);\n        System.out.println(\"PASS \" + label);\n    }\n    private static void checkRejection(String expected, SurveyRecord raw, String source) {\n        try {\n            SubmissionService.prepare(raw, source);\n            throw new AssertionError(\"Expected rejection: \" + expected);\n        } catch (IllegalArgumentException e) {\n            check(expected, expected.equals(e.getMessage()));\n        }\n    }\n    public static void main(String[] args) {\n        SurveyRecord raw = new SurveyRecord(\"SUR-401\", 4, 9L, 17.385, 78.4867);\n        AcceptedSurvey survey = AcceptedSurvey.from(raw);\n        check(\"constructor default\", new SurveySubmission(survey).getSource().equals(\"MANUAL\"));\n        check(\"constructor explicit\", new SurveySubmission(survey, \"IMPORT\").getSource().equals(\"IMPORT\"));\n        SurveySubmission implicit = SubmissionService.prepare(raw);\n        SurveySubmission explicit = SubmissionService.prepare(raw, \"MANUAL\");\n        check(\"overload defaults agree\", implicit.getSource().equals(explicit.getSource()));\n        check(\"explicit source preserved\", SubmissionService.prepare(raw, \"IMPORT\").getSource().equals(\"IMPORT\"));\n        check(\"coordinate preserved\", implicit.getSurvey().getLatitude() == 17.385);\n        check(\"fractional average\", implicit.getSurvey().averageBytes() == 2.25);\n        checkRejection(\"INVALID_SOURCE\", raw, \" \");\n        checkRejection(\"INVALID_SOURCE\", raw, null);\n        boolean missing = false;\n        try { new SurveySubmission(null); }\n        catch (IllegalArgumentException e) { missing = \"MISSING_ACCEPTED_SURVEY\".equals(e.getMessage()); }\n        check(\"missing accepted survey\", missing);\n        checkRejection(\"INVALID_LATITUDE\", new SurveyRecord(\"X\", 1, 0L, 91, 0), \"MANUAL\");\n        System.out.println(\"10 checks passed\");\n    }\n}\n"
  },
  "career/day-007/setup/05-run-regression.ps1": {
    "text": "# From career/project; out directory available.\njavac -cp out -d out src/AcceptedSurveyImport.java src/SubmissionTest.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java\njava -cp out SubmissionTest\njava -cp out AcceptedSurveyTest\njava -cp out FullSurveyBatchTest\n"
  },
  "career/day-007/02-practice.md": {
    "text": "Create a separate caller for a new valid survey with count 8 and bytes 11.\nCompare prepare(raw) with prepare(raw, \"MANUAL\") and prepare(raw, \"PARTNER\").\nTest an explicit empty source and a raw record with an invalid coordinate.\nPredict overload selection for a byte variable, an int literal and an Object variable.\nCreate two temporary unrelated-reference overloads and reproduce a null ambiguity.\nKeep negative fixtures out of src/; capture command, actual output, exit code and interpretation.\n"
  },
  "career/day-007/03-handover.md": {
    "text": "Delivered: SurveySubmission, SubmissionService, runnable overload examples and negative compiler fixtures.\nDefault MANUAL applies only to source omission; raw numeric metadata stays mandatory.\nObserved two expected compiler failures and corrected executions.\n10 new assertions and 22 prior regression assertions passed.\nNo existing source changed; learner assessment pending.\nNext: variable-arity methods, fixed-arity precedence and batch API convenience.\n"
  },
  "career/day-008/01-contract.md": {
    "text": "# ATSJ-008 — Batch submission convenience\nSupport zero, one, many survey arguments and an existing SurveyRecord array.\nUse MANUAL only when the source is omitted.\nValidate explicit source even for empty batches. Reject null arrays separately from null records.\nPreserve input order, metadata and existing single-record validation.\nReturn all prepared submissions or throw; no persistence or partial success response.\nKeep earlier filtering import behavior separate.\n"
  },
  "career/project/src/VarargsDemo.java": {
    "text": "public class VarargsDemo {\n    static int total(int... counts) {\n        int sum = 0;\n        for (int count : counts) sum += count;\n        return sum;\n    }\n    static String choose(int count) { return \"fixed\"; }\n    static String choose(int... counts) { return \"varargs\"; }\n    public static void main(String[] args) {\n        int[] counts = {4, 6, 8};\n        System.out.println(\"Zero: \" + total());\n        System.out.println(\"One: \" + total(4));\n        System.out.println(\"Many: \" + total(4, 6, 8));\n        System.out.println(\"Array: \" + total(counts));\n        System.out.println(\"Choose one: \" + choose(4));\n        System.out.println(\"Choose many: \" + choose(4, 6));\n        System.out.println(\"Choose array: \" + choose(counts));\n    }\n}\n"
  },
  "career/day-008/setup/01-run-varargs.ps1": {
    "text": "# From career/project; out directory available.\njavac -d out src/VarargsDemo.java\njava -cp out VarargsDemo\n"
  },
  "career/project/fixtures/VarargsOrderDraft.java": {
    "text": "public class VarargsOrderDraft {\n    static void report(int... counts, String source) { }\n}\n"
  },
  "career/day-008/setup/02-reproduce-order-error.ps1": {
    "text": "# From career/project; out directory available.\njavac -d out fixtures/VarargsOrderDraft.java\n"
  },
  "career/project/src/VarargsOrderDemo.java": {
    "text": "public class VarargsOrderDemo {\n    static void report(String source, int... counts) {\n        System.out.println(source + \": \" + counts.length);\n    }\n    public static void main(String[] args) {\n        report(\"IMPORT\", 4, 6);\n        report(\"MANUAL\");\n    }\n}\n"
  },
  "career/day-008/setup/03-verify-order-fix.ps1": {
    "text": "# From career/project; out directory available.\njavac -d out src/VarargsOrderDemo.java\njava -cp out VarargsOrderDemo\n"
  },
  "career/project/src/BatchSubmissionService.java": {
    "text": "public final class BatchSubmissionService {\n    public static SurveySubmission[] prepareAll(SurveyRecord... records) {\n        return prepareAllFrom(\"MANUAL\", records);\n    }\n    public static SurveySubmission[] prepareAllFrom(String source, SurveyRecord... records) {\n        if (source == null || source.isBlank()) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n        if (records == null) throw new IllegalArgumentException(\"MISSING_ARRAY\");\n        SurveySubmission[] result = new SurveySubmission[records.length];\n        for (int i = 0; i < records.length; i++) {\n            result[i] = SubmissionService.prepare(records[i], source);\n        }\n        return result;\n    }\n}\n"
  },
  "career/project/src/BatchSubmissionDemo.java": {
    "text": "public class BatchSubmissionDemo {\n    public static void main(String[] args) {\n        SurveyRecord a = new SurveyRecord(\"SUR-501\", 4, 9L, 17.385, 78.4867);\n        SurveyRecord b = new SurveyRecord(\"SUR-502\", 2, 7L, -90, 180);\n        SurveyRecord[] inputs = {a, b};\n        for (SurveySubmission item : BatchSubmissionService.prepareAllFrom(\"IMPORT\", inputs)) {\n            System.out.println(item.getSurvey().getId() + \" | \" + item.getSource());\n        }\n        System.out.println(\"Default: \" + BatchSubmissionService.prepareAll(a)[0].getSource());\n        System.out.println(\"Empty: \" + BatchSubmissionService.prepareAll().length);\n        try { BatchSubmissionService.prepareAll((SurveyRecord[]) null); }\n        catch (IllegalArgumentException e) { System.out.println(\"Null array: \" + e.getMessage()); }\n        try { BatchSubmissionService.prepareAll(a, (SurveyRecord) null); }\n        catch (IllegalArgumentException e) { System.out.println(\"Null element: \" + e.getMessage()); }\n    }\n}\n"
  },
  "career/day-008/setup/04-run-batch.ps1": {
    "text": "# From career/project; out directory available.\njavac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java src/SurveySubmission.java src/SubmissionService.java src/BatchSubmissionService.java src/BatchSubmissionDemo.java\nls out/BatchSubmissionService.class out/BatchSubmissionDemo.class\njava -cp out BatchSubmissionDemo\n"
  },
  "career/project/src/BatchSubmissionTest.java": {
    "text": "public class BatchSubmissionTest {\n    private static void check(String label, boolean ok) {\n        if (!ok) throw new AssertionError(label);\n        System.out.println(\"PASS \" + label);\n    }\n    private static void rejects(String expected, String source, SurveyRecord... records) {\n        try {\n            BatchSubmissionService.prepareAllFrom(source, records);\n            throw new AssertionError(\"Expected rejection: \" + expected);\n        } catch (IllegalArgumentException e) {\n            check(expected, expected.equals(e.getMessage()));\n        }\n    }\n    public static void main(String[] args) {\n        SurveyRecord a = new SurveyRecord(\"SUR-501\", 4, 9L, 17.385, 78.4867);\n        SurveyRecord b = new SurveyRecord(\"SUR-502\", 2, 7L, -90, 180);\n        SurveyRecord[] inputs = {a, b};\n        SurveySubmission[] result = BatchSubmissionService.prepareAllFrom(\"IMPORT\", inputs);\n        check(\"zero arguments\", BatchSubmissionService.prepareAll().length == 0);\n        check(\"one argument default\", BatchSubmissionService.prepareAll(a)[0].getSource().equals(\"MANUAL\"));\n        check(\"multiple arguments\", BatchSubmissionService.prepareAll(a, b).length == 2);\n        check(\"array order\", result.length == 2 && result[0].getSurvey().getId().equals(\"SUR-501\")\n                && result[1].getSurvey().getId().equals(\"SUR-502\"));\n        check(\"explicit source\", result[0].getSource().equals(\"IMPORT\") && result[1].getSource().equals(\"IMPORT\"));\n        check(\"input unchanged\", inputs[0] == a && inputs[1] == b);\n        check(\"coordinate preserved\", result[0].getSurvey().getLatitude() == 17.385);\n        rejects(\"INVALID_SOURCE\", \" \");\n        rejects(\"INVALID_SOURCE\", null, a);\n        rejects(\"MISSING_ARRAY\", \"IMPORT\", (SurveyRecord[]) null);\n        rejects(\"MISSING_RECORD\", \"IMPORT\", a, (SurveyRecord) null);\n        rejects(\"INVALID_LATITUDE\", \"IMPORT\", a, new SurveyRecord(\"X\", 1, 0L, 91, 0));\n        System.out.println(\"12 checks passed\");\n    }\n}\n"
  },
  "career/day-008/setup/05-regression.ps1": {
    "text": "# From career/project; out directory available.\njavac -cp out -d out src/BatchSubmissionTest.java src/AcceptedSurveyImport.java src/SubmissionTest.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java\njava -cp out BatchSubmissionTest\njava -cp out SubmissionTest\njava -cp out AcceptedSurveyTest\njava -cp out FullSurveyBatchTest\n"
  },
  "career/day-008/02-practice.md": {
    "text": "Use new valid records with distinct IDs and coordinates.\nPredict then execute prepareAll(), prepareAll(a), prepareAll(a,b,c), and prepareAll(existingArray).\nCompare typed null array with a one-element array containing null.\nTry empty and blank source with zero records.\nCreate a separate varargs declaration with a required trailing argument, then fix its order.\nAdd an independent test that a valid first element followed by an invalid second element throws without returning an array.\nCapture actual outputs and exit codes.\n"
  },
  "career/day-008/03-handover.md": {
    "text": "Delivered: VarargsDemo, negative order fixture, corrected order example, BatchSubmissionService, demo and tests.\nVerified: seven invocation results, compiler diagnostic and correction, null-array vs null-record output, twelve new checks and thirty-two previous checks.\nDesign: strict fail-fast local preparation; explicit source required for prepareAllFrom; no database or external side effects.\nNext: enums and controlled source categories.\nLearner assessment pending.\n"
  },
  "career/day-009/01-contract.md": {
    "text": "# ATSJ-009 — Controlled source categories\nNew typed API accepts MANUAL, IMPORT and PARTNER only.\nOmitted source defaults to MANUAL. Explicit null or blank text gives INVALID_SOURCE. Unknown or incorrectly cased text gives UNKNOWN_SOURCE.\nThe external text boundary uses exact enum names; no silent trimming or case normalization.\nKeep earlier free-text APIs and source files unchanged.\nPreserve strict batch order, numeric validation and empty/null distinctions.\n"
  },
  "career/project/src/SourceCategory.java": {
    "text": "public enum SourceCategory {\n    MANUAL(\"Manual entry\"),\n    IMPORT(\"File import\"),\n    PARTNER(\"Partner feed\");\n\n    private final String label;\n\n    SourceCategory(String label) {\n        this.label = label;\n    }\n    public String getLabel() { return label; }\n\n    public static SourceCategory fromExternal(String text) {\n        if (text == null || text.isBlank()) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n        try {\n            return SourceCategory.valueOf(text);\n        } catch (IllegalArgumentException e) {\n            throw new IllegalArgumentException(\"UNKNOWN_SOURCE\", e);\n        }\n    }\n}\n"
  },
  "career/project/src/SourceCategoryDemo.java": {
    "text": "public class SourceCategoryDemo {\n    public static void main(String[] args) {\n        for (SourceCategory category : SourceCategory.values()) {\n            System.out.println(category.name() + \" | \" + category.getLabel());\n        }\n        SourceCategory parsed = SourceCategory.fromExternal(\"IMPORT\");\n        System.out.println(\"Same constant: \" + (parsed == SourceCategory.IMPORT));\n        try {\n            SourceCategory.fromExternal(\"import\");\n        } catch (IllegalArgumentException e) {\n            System.out.println(\"Lowercase: \" + e.getMessage());\n        }\n    }\n}\n"
  },
  "career/day-009/setup/01-enum-demo.ps1": {
    "text": "# From career/project; out directory available.\njavac -d out src/SourceCategory.java src/SourceCategoryDemo.java\njava -cp out SourceCategoryDemo\n"
  },
  "career/project/src/TypedSubmission.java": {
    "text": "public final class TypedSubmission {\n    private final AcceptedSurvey survey;\n    private final SourceCategory source;\n\n    public TypedSubmission(AcceptedSurvey survey, SourceCategory source) {\n        if (survey == null) throw new IllegalArgumentException(\"MISSING_ACCEPTED_SURVEY\");\n        if (source == null) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n        this.survey = survey;\n        this.source = source;\n    }\n    public AcceptedSurvey getSurvey() { return survey; }\n    public SourceCategory getSource() { return source; }\n}\n"
  },
  "career/project/src/TypedSubmissionService.java": {
    "text": "public final class TypedSubmissionService {\n    public static TypedSubmission[] prepareAll(SurveyRecord... records) {\n        return prepareAllFrom(SourceCategory.MANUAL, records);\n    }\n    public static TypedSubmission[] prepareAllFrom(SourceCategory source, SurveyRecord... records) {\n        if (source == null) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n        SurveySubmission[] legacy = BatchSubmissionService.prepareAllFrom(source.name(), records);\n        TypedSubmission[] result = new TypedSubmission[legacy.length];\n        for (int i = 0; i < legacy.length; i++) {\n            result[i] = new TypedSubmission(legacy[i].getSurvey(), source);\n        }\n        return result;\n    }\n    public static TypedSubmission[] prepareExternal(String source, SurveyRecord... records) {\n        return prepareAllFrom(SourceCategory.fromExternal(source), records);\n    }\n}\n"
  },
  "career/project/fixtures/EnumStringDraft.java": {
    "text": "public class EnumStringDraft {\n    public static void main(String[] args) {\n        TypedSubmissionService.prepareAllFrom(\"IMPORT\");\n    }\n}\n"
  },
  "career/day-009/setup/02-type-check.ps1": {
    "text": "# From career/project; out directory available.\njavac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java src/SurveySubmission.java src/SubmissionService.java src/BatchSubmissionService.java src/SourceCategory.java src/TypedSubmission.java src/TypedSubmissionService.java\njavac -cp out -d out fixtures/EnumStringDraft.java\n"
  },
  "career/project/src/TypedSubmissionDemo.java": {
    "text": "public class TypedSubmissionDemo {\n    public static void main(String[] args) {\n        SurveyRecord a = new SurveyRecord(\"SUR-601\", 4, 9L, 17.385, 78.4867);\n        SurveyRecord b = new SurveyRecord(\"SUR-602\", 2, 7L, -90, 180);\n        TypedSubmission[] result = TypedSubmissionService.prepareAllFrom(SourceCategory.IMPORT, a, b);\n        for (TypedSubmission item : result) {\n            System.out.println(item.getSurvey().getId() + \" | \" + item.getSource().name());\n        }\n        System.out.println(\"Default: \" + TypedSubmissionService.prepareAll(a)[0].getSource());\n        System.out.println(\"External: \" + TypedSubmissionService.prepareExternal(\"PARTNER\", b)[0].getSource());\n        try { TypedSubmissionService.prepareExternal(\"EMAIL\", a); }\n        catch (IllegalArgumentException e) { System.out.println(\"Unknown: \" + e.getMessage()); }\n    }\n}\n"
  },
  "career/day-009/setup/03-run-typed.ps1": {
    "text": "# From career/project; out directory available.\njavac -cp out -d out src/TypedSubmissionDemo.java\njava -cp out TypedSubmissionDemo\n"
  },
  "career/project/src/TypedSubmissionTest.java": {
    "text": "public class TypedSubmissionTest {\n    private static void check(String label, boolean ok) {\n        if (!ok) throw new AssertionError(label);\n        System.out.println(\"PASS \" + label);\n    }\n    private static void rejects(String expected, String source, SurveyRecord... records) {\n        try {\n            TypedSubmissionService.prepareExternal(source, records);\n            throw new AssertionError(\"Expected rejection: \" + expected);\n        } catch (IllegalArgumentException e) {\n            check(expected, expected.equals(e.getMessage()));\n        }\n    }\n    public static void main(String[] args) {\n        SurveyRecord a = new SurveyRecord(\"SUR-601\", 4, 9L, 17.385, 78.4867);\n        SurveyRecord b = new SurveyRecord(\"SUR-602\", 2, 7L, -90, 180);\n        check(\"three categories\", SourceCategory.values().length == 3);\n        check(\"enum identity\", SourceCategory.fromExternal(\"IMPORT\") == SourceCategory.IMPORT);\n        check(\"display label\", SourceCategory.IMPORT.getLabel().equals(\"File import\"));\n        check(\"default\", TypedSubmissionService.prepareAll(a)[0].getSource() == SourceCategory.MANUAL);\n        TypedSubmission[] result = TypedSubmissionService.prepareAllFrom(SourceCategory.IMPORT, a, b);\n        check(\"order and typed source\", result.length == 2 && result[0].getSurvey().getId().equals(\"SUR-601\")\n                && result[1].getSurvey().getId().equals(\"SUR-602\") && result[0].getSource() == SourceCategory.IMPORT\n                && result[1].getSource() == SourceCategory.IMPORT);\n        check(\"metadata preserved\", result[0].getSurvey().getLatitude() == 17.385 && result[0].getSurvey().averageBytes() == 2.25);\n        check(\"external partner\", TypedSubmissionService.prepareExternal(\"PARTNER\", b)[0].getSource() == SourceCategory.PARTNER);\n        check(\"empty batch\", TypedSubmissionService.prepareAll().length == 0);\n        rejects(\"UNKNOWN_SOURCE\", \"EMAIL\", a);\n        rejects(\"UNKNOWN_SOURCE\", \"import\");\n        rejects(\"INVALID_SOURCE\", \" \");\n        rejects(\"INVALID_SOURCE\", null);\n        rejects(\"MISSING_ARRAY\", \"IMPORT\", (SurveyRecord[]) null);\n        rejects(\"MISSING_RECORD\", \"IMPORT\", a, (SurveyRecord) null);\n        rejects(\"INVALID_LATITUDE\", \"IMPORT\", new SurveyRecord(\"X\", 1, 0L, 91, 0));\n        boolean missing = false;\n        try { TypedSubmissionService.prepareAllFrom(null); }\n        catch (IllegalArgumentException e) { missing = \"INVALID_SOURCE\".equals(e.getMessage()); }\n        check(\"typed null source\", missing);\n        check(\"legacy contract unchanged\", BatchSubmissionService.prepareAllFrom(\"EMAIL\", a)[0].getSource().equals(\"EMAIL\"));\n        System.out.println(\"17 checks passed\");\n    }\n}\n"
  },
  "career/day-009/setup/04-regression.ps1": {
    "text": "# From career/project; out directory available.\njavac -cp out -d out src/TypedSubmissionTest.java src/BatchSubmissionTest.java src/SubmissionTest.java src/AcceptedSurveyImport.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java\njava -cp out TypedSubmissionTest\njava -cp out BatchSubmissionTest\njava -cp out SubmissionTest\njava -cp out AcceptedSurveyTest\njava -cp out FullSurveyBatchTest\n"
  },
  "career/day-009/02-practice.md": {
    "text": "Create new raw records with distinct IDs and coordinates. Call the typed API with each of the three constants.\nPredict and run the external parser for IMPORT, import, EMAIL, empty string and null.\nUse a temporary fixture to pass a String to the enum parameter; capture the compiler diagnostic and correct it.\nVerify empty batch, a null record, and compatibility of the older free-text API.\nExplain why name and display label differ and why ordinal should not be a durable external identifier.\n"
  },
  "career/day-009/03-handover.md": {
    "text": "Delivered: SourceCategory, typed submission model, typed and external APIs, compile-failure fixture, demos and 17 assertions.\nVerified: exact enum values and labels, case-sensitive parser, type diagnostic and corrected output; 61 assertions total including 44 previous checks.\nOld free-text API unchanged. New typed API uses adapter and additional allocation; no external persistence.\nNext: switch statements and enum-driven routing.\nLearner assessment pending.\n"
  },
  "career/day-010/01-contract.md": {
    "text": "# ATSJ-010 — Routing policy\nMANUAL -> REVIEW\nIMPORT -> BULK\nPARTNER -> PARTNER_CHECK\nIMPORT with at least 100 images -> HIGH; all other valid combinations -> NORMAL.\nReject null source and non-positive image count.\nRoutes are decision labels, not actual queue operations. Preserve existing enum and APIs.\n"
  },
  "career/project/fixtures/RouteFallthroughDraft.java": {
    "text": "public class RouteFallthroughDraft {\n    static String route(SourceCategory source) {\n        String queue = \"UNASSIGNED\";\n        switch (source) {\n            case MANUAL: queue = \"REVIEW\";\n            case IMPORT: queue = \"BULK\"; break;\n            case PARTNER: queue = \"PARTNER_CHECK\"; break;\n        }\n        return queue;\n    }\n    public static void main(String[] args) {\n        for (SourceCategory source : SourceCategory.values()) {\n            System.out.println(source + \" -> \" + route(source));\n        }\n    }\n}\n"
  },
  "career/day-010/setup/01-reproduce-fallthrough.ps1": {
    "text": "# From career/project; out directory available.\njavac -d out src/SourceCategory.java fixtures/RouteFallthroughDraft.java\njava -cp out RouteFallthroughDraft\n"
  },
  "career/project/src/RouteStatement.java": {
    "text": "public class RouteStatement {\n    static String route(SourceCategory source) {\n        if (source == null) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n        String queue;\n        switch (source) {\n            case MANUAL: queue = \"REVIEW\"; break;\n            case IMPORT: queue = \"BULK\"; break;\n            case PARTNER: queue = \"PARTNER_CHECK\"; break;\n            default: throw new IllegalArgumentException(\"UNKNOWN_SOURCE\");\n        }\n        return queue;\n    }\n    public static void main(String[] args) {\n        for (SourceCategory source : SourceCategory.values()) {\n            System.out.println(source + \" -> \" + route(source));\n        }\n    }\n}\n"
  },
  "career/day-010/setup/02-verify-fallthrough.ps1": {
    "text": "# From career/project; out directory available.\njavac -cp out -d out src/RouteStatement.java\njava -cp out RouteStatement\n"
  },
  "career/project/fixtures/IncompleteRouteDraft.java": {
    "text": "public class IncompleteRouteDraft {\n    static String route(SourceCategory source) {\n        return switch (source) {\n            case MANUAL -> \"REVIEW\";\n            case IMPORT -> \"BULK\";\n        };\n    }\n}\n"
  },
  "career/day-010/setup/03-exhaustiveness-error.ps1": {
    "text": "# From career/project; out directory available.\njavac -cp out -d out fixtures/IncompleteRouteDraft.java\n"
  },
  "career/project/src/RoutePolicy.java": {
    "text": "public final class RoutePolicy {\n    public static String queue(SourceCategory source) {\n        if (source == null) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n        return switch (source) {\n            case MANUAL -> \"REVIEW\";\n            case IMPORT -> \"BULK\";\n            case PARTNER -> \"PARTNER_CHECK\";\n        };\n    }\n    public static String priority(SourceCategory source, int imageCount) {\n        if (imageCount <= 0) throw new IllegalArgumentException(\"INVALID_COUNT\");\n        if (source == null) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n        return switch (source) {\n            case MANUAL, PARTNER -> \"NORMAL\";\n            case IMPORT -> {\n                if (imageCount >= 100) yield \"HIGH\";\n                yield \"NORMAL\";\n            }\n        };\n    }\n}\n"
  },
  "career/project/src/RouteDemo.java": {
    "text": "public class RouteDemo {\n    public static void main(String[] args) {\n        for (SourceCategory source : SourceCategory.values()) {\n            System.out.println(source.name() + \" -> \" + RoutePolicy.queue(source));\n        }\n        System.out.println(\"IMPORT 99: \" + RoutePolicy.priority(SourceCategory.IMPORT, 99));\n        System.out.println(\"IMPORT 100: \" + RoutePolicy.priority(SourceCategory.IMPORT, 100));\n        System.out.println(\"PARTNER 100: \" + RoutePolicy.priority(SourceCategory.PARTNER, 100));\n        try { RoutePolicy.queue(null); }\n        catch (IllegalArgumentException e) { System.out.println(\"Null: \" + e.getMessage()); }\n    }\n}\n"
  },
  "career/day-010/setup/04-run-policy.ps1": {
    "text": "# From career/project; out directory available.\njavac -cp out -d out src/RoutePolicy.java src/RouteDemo.java\njava -cp out RouteDemo\n"
  },
  "career/project/src/RoutePolicyTest.java": {
    "text": "public class RoutePolicyTest {\n    private static void check(String label, boolean ok) {\n        if (!ok) throw new AssertionError(label);\n        System.out.println(\"PASS \" + label);\n    }\n    public static void main(String[] args) {\n        check(\"manual route\", RoutePolicy.queue(SourceCategory.MANUAL).equals(\"REVIEW\"));\n        check(\"import route\", RoutePolicy.queue(SourceCategory.IMPORT).equals(\"BULK\"));\n        check(\"partner route\", RoutePolicy.queue(SourceCategory.PARTNER).equals(\"PARTNER_CHECK\"));\n        for (SourceCategory source : SourceCategory.values()) {\n            check(\"statement parity \" + source, RoutePolicy.queue(source).equals(RouteStatement.route(source)));\n        }\n        check(\"import below threshold\", RoutePolicy.priority(SourceCategory.IMPORT, 99).equals(\"NORMAL\"));\n        check(\"import at threshold\", RoutePolicy.priority(SourceCategory.IMPORT, 100).equals(\"HIGH\"));\n        check(\"partner not import\", RoutePolicy.priority(SourceCategory.PARTNER, 100).equals(\"NORMAL\"));\n        boolean nullRejected = false;\n        try { RoutePolicy.queue(null); }\n        catch (IllegalArgumentException e) { nullRejected = \"INVALID_SOURCE\".equals(e.getMessage()); }\n        check(\"null route rejected\", nullRejected);\n        boolean countRejected = false;\n        try { RoutePolicy.priority(SourceCategory.IMPORT, 0); }\n        catch (IllegalArgumentException e) { countRejected = \"INVALID_COUNT\".equals(e.getMessage()); }\n        check(\"invalid count rejected\", countRejected);\n        check(\"external parser preserved\", SourceCategory.fromExternal(\"IMPORT\") == SourceCategory.IMPORT);\n        System.out.println(\"12 checks passed\");\n    }\n}\n"
  },
  "career/day-010/setup/05-run-tests.ps1": {
    "text": "# From career/project; out directory available.\njavac -cp out -d out src/RoutePolicyTest.java\njava -cp out RoutePolicyTest\n"
  },
  "career/day-010/02-practice.md": {
    "text": "Create a temporary switch statement that intentionally falls through on a different enum case. Predict, run, correct and compare. Create a switch expression missing one case, capture compiler output, then add the missing rule. Test priority with 1, 99, 100, 101 and 0. Explain yield versus return. Keep temporary fixtures outside src/.\n"
  },
  "career/day-010/03-handover.md": {
    "text": "Delivered: traditional switch correction, exhaustive switch expression, grouped labels, yield-based priority, demo and twelve assertions.\nBoth defects reproduced and corrected with actual verification.\nNext: package organization and separating domain/service responsibilities.\nLearner assessment pending.\n"
  },
  "career/day-011/01-contract.md": {
    "text": "# ATSJ-011 — Package organization\nPreserve the flat source tree for Days 001–010.\nIntroduce a parallel evolution at career/project/packaged.\nDomain owns survey data, validation and typed submissions.\nService owns preparation and routing orchestration; CLI calls public service APIs.\nKeep RoutePolicy internal to the service package.\nPreserve all previous route and validation behavior.\nUse separate main and test roots; build tooling is a later milestone dependency.\n"
  },
  "career/project/packaged/src/main/java/com/atsj/survey/domain/SourceCategory.java": {
    "text": "package com.atsj.survey.domain;\n\npublic enum SourceCategory {\n    MANUAL(\"Manual entry\"),\n    IMPORT(\"File import\"),\n    PARTNER(\"Partner feed\");\n\n    private final String label;\n\n    SourceCategory(String label) {\n        this.label = label;\n    }\n    public String getLabel() { return label; }\n\n    public static SourceCategory fromExternal(String text) {\n        if (text == null || text.isBlank()) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n        try {\n            return SourceCategory.valueOf(text);\n        } catch (IllegalArgumentException e) {\n            throw new IllegalArgumentException(\"UNKNOWN_SOURCE\", e);\n        }\n    }\n}\n"
  },
  "career/project/packaged/src/main/java/com/atsj/survey/domain/SurveyRecord.java": {
    "text": "package com.atsj.survey.domain;\n\npublic class SurveyRecord {\n    public final String id;\n    public final int count;\n    public final long bytes;\n    public final double latitude;\n    public final double longitude;\n\n    public SurveyRecord(String id, int count, long bytes, double latitude, double longitude) {\n        this.id = id;\n        this.count = count;\n        this.bytes = bytes;\n        this.latitude = latitude;\n        this.longitude = longitude;\n    }\n}\n"
  },
  "career/project/packaged/src/main/java/com/atsj/survey/domain/AcceptedSurvey.java": {
    "text": "package com.atsj.survey.domain;\n\npublic final class AcceptedSurvey {\n    private final String id;\n    private final int count;\n    private final long bytes;\n    private final double latitude;\n    private final double longitude;\n\n    private AcceptedSurvey(SurveyRecord raw) {\n        String status = FullSurveyBatch.status(raw);\n        if (!status.equals(\"VALID\")) throw new IllegalArgumentException(status);\n        this.id = raw.id;\n        this.count = raw.count;\n        this.bytes = raw.bytes;\n        this.latitude = raw.latitude;\n        this.longitude = raw.longitude;\n    }\n    public static AcceptedSurvey from(SurveyRecord raw) {\n        return new AcceptedSurvey(raw);\n    }\n    public String getId() { return id; }\n    public int getCount() { return count; }\n    public long getBytes() { return bytes; }\n    public double getLatitude() { return latitude; }\n    public double getLongitude() { return longitude; }\n    public double averageBytes() { return SurveyValidator.averageBytes(count, bytes); }\n}\n"
  },
  "career/project/packaged/src/main/java/com/atsj/survey/domain/TypedSubmission.java": {
    "text": "package com.atsj.survey.domain;\n\npublic final class TypedSubmission {\n    private final AcceptedSurvey survey;\n    private final SourceCategory source;\n\n    public TypedSubmission(AcceptedSurvey survey, SourceCategory source) {\n        if (survey == null) throw new IllegalArgumentException(\"MISSING_ACCEPTED_SURVEY\");\n        if (source == null) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n        this.survey = survey;\n        this.source = source;\n    }\n    public AcceptedSurvey getSurvey() { return survey; }\n    public SourceCategory getSource() { return source; }\n}\n"
  },
  "career/project/packaged/src/main/java/com/atsj/survey/service/TypedSubmissionService.java": {
    "text": "package com.atsj.survey.service;\n\nimport com.atsj.survey.domain.SourceCategory;\nimport com.atsj.survey.domain.SurveyRecord;\nimport com.atsj.survey.domain.SurveySubmission;\nimport com.atsj.survey.domain.TypedSubmission;\n\npublic final class TypedSubmissionService {\n    public static TypedSubmission[] prepareAll(SurveyRecord... records) {\n        return prepareAllFrom(SourceCategory.MANUAL, records);\n    }\n    public static TypedSubmission[] prepareAllFrom(SourceCategory source, SurveyRecord... records) {\n        if (source == null) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n        SurveySubmission[] legacy = BatchSubmissionService.prepareAllFrom(source.name(), records);\n        TypedSubmission[] result = new TypedSubmission[legacy.length];\n        for (int i = 0; i < legacy.length; i++) {\n            result[i] = new TypedSubmission(legacy[i].getSurvey(), source);\n        }\n        return result;\n    }\n    public static TypedSubmission[] prepareExternal(String source, SurveyRecord... records) {\n        return prepareAllFrom(SourceCategory.fromExternal(source), records);\n    }\n}\n"
  },
  "career/project/packaged/src/main/java/com/atsj/survey/service/RoutePolicy.java": {
    "text": "package com.atsj.survey.service;\n\nimport com.atsj.survey.domain.SourceCategory;\n\nfinal class RoutePolicy {\n    static String queue(SourceCategory source) {\n        if (source == null) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n        return switch (source) {\n            case MANUAL -> \"REVIEW\";\n            case IMPORT -> \"BULK\";\n            case PARTNER -> \"PARTNER_CHECK\";\n        };\n    }\n    static String priority(SourceCategory source, int imageCount) {\n        if (imageCount <= 0) throw new IllegalArgumentException(\"INVALID_COUNT\");\n        if (source == null) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n        return switch (source) {\n            case MANUAL, PARTNER -> \"NORMAL\";\n            case IMPORT -> {\n                if (imageCount >= 100) yield \"HIGH\";\n                yield \"NORMAL\";\n            }\n        };\n    }\n}\n"
  },
  "career/project/packaged/src/main/java/com/atsj/survey/domain/RouteDecision.java": {
    "text": "package com.atsj.survey.domain;\n\npublic final class RouteDecision {\n    private final String surveyId;\n    private final String queue;\n    private final String priority;\n\n    public RouteDecision(String surveyId, String queue, String priority) {\n        this.surveyId = surveyId;\n        this.queue = queue;\n        this.priority = priority;\n    }\n    public String getSurveyId() { return surveyId; }\n    public String getQueue() { return queue; }\n    public String getPriority() { return priority; }\n}\n"
  },
  "career/project/packaged/src/main/java/com/atsj/survey/service/RoutingService.java": {
    "text": "package com.atsj.survey.service;\n\nimport com.atsj.survey.domain.AcceptedSurvey;\nimport com.atsj.survey.domain.RouteDecision;\nimport com.atsj.survey.domain.SourceCategory;\nimport com.atsj.survey.domain.TypedSubmission;\n\npublic final class RoutingService {\n    public static RouteDecision plan(TypedSubmission submission) {\n        if (submission == null) throw new IllegalArgumentException(\"MISSING_SUBMISSION\");\n        AcceptedSurvey survey = submission.getSurvey();\n        SourceCategory source = submission.getSource();\n        return new RouteDecision(survey.getId(), RoutePolicy.queue(source),\n                RoutePolicy.priority(source, survey.getCount()));\n    }\n}\n"
  },
  "career/project/packaged/fixtures/MissingImportDraft.java": {
    "text": "package com.atsj.survey.cli;\n\npublic class MissingImportDraft {\n    public static void main(String[] args) {\n        System.out.println(SourceCategory.IMPORT);\n    }\n}\n"
  },
  "career/day-011/setup/01-missing-import.ps1": {
    "text": "# Windows PowerShell guided replay (not executed); from career/project.\n# Actual Linux compiler module commands and results in VERIFICATION.md.\njavac -d packaged/out packaged/src/main/java/com/atsj/survey/domain/AcceptedSurvey.java packaged/src/main/java/com/atsj/survey/domain/BatchResult.java packaged/src/main/java/com/atsj/survey/domain/FullSurveyBatch.java packaged/src/main/java/com/atsj/survey/domain/RouteDecision.java packaged/src/main/java/com/atsj/survey/domain/SourceCategory.java packaged/src/main/java/com/atsj/survey/domain/SurveyRecord.java packaged/src/main/java/com/atsj/survey/domain/SurveySubmission.java packaged/src/main/java/com/atsj/survey/domain/SurveyValidator.java packaged/src/main/java/com/atsj/survey/domain/TypedSubmission.java packaged/src/main/java/com/atsj/survey/service/BatchSubmissionService.java packaged/src/main/java/com/atsj/survey/service/RoutePolicy.java packaged/src/main/java/com/atsj/survey/service/RoutingService.java packaged/src/main/java/com/atsj/survey/service/SubmissionService.java packaged/src/main/java/com/atsj/survey/service/TypedSubmissionService.java\n$LASTEXITCODE\njavac -cp packaged/out -d packaged/out packaged/fixtures/MissingImportDraft.java\n$LASTEXITCODE\n"
  },
  "career/day-011/setup/02-internal-policy.ps1": {
    "text": "# Windows PowerShell guided replay (not executed); from career/project.\n# Actual Linux compiler module commands and results in VERIFICATION.md.\njavac -cp packaged/out -d packaged/out packaged/fixtures/InternalPolicyDraft.java\n$LASTEXITCODE\n"
  },
  "career/project/packaged/src/main/java/com/atsj/survey/cli/PackageDemo.java": {
    "text": "package com.atsj.survey.cli;\n\nimport com.atsj.survey.domain.RouteDecision;\nimport com.atsj.survey.domain.SourceCategory;\nimport com.atsj.survey.domain.SurveyRecord;\nimport com.atsj.survey.domain.TypedSubmission;\nimport com.atsj.survey.service.RoutingService;\nimport com.atsj.survey.service.TypedSubmissionService;\n\npublic class PackageDemo {\n    public static void main(String[] args) {\n        SurveyRecord raw = new SurveyRecord(\"SUR-701\", 100, 400L, 0, 0);\n        TypedSubmission submission = TypedSubmissionService.prepareAllFrom(SourceCategory.IMPORT, raw)[0];\n        RouteDecision decision = RoutingService.plan(submission);\n        System.out.println(decision.getSurveyId() + \" | \" + decision.getQueue() + \" | \" + decision.getPriority());\n        System.out.println(com.atsj.survey.domain.SourceCategory.MANUAL);\n    }\n}\n"
  },
  "career/day-011/setup/03-run-packaged.ps1": {
    "text": "# Windows PowerShell guided replay (not executed); from career/project.\n# Actual Linux compiler module commands and results in VERIFICATION.md.\njavac -cp packaged/out -d packaged/out packaged/src/main/java/com/atsj/survey/cli/PackageDemo.java\n$LASTEXITCODE\njava -cp packaged/out com.atsj.survey.cli.PackageDemo\n$LASTEXITCODE\n"
  },
  "career/project/packaged/src/test/java/com/atsj/survey/service/RoutingServiceTest.java": {
    "text": "package com.atsj.survey.service;\n\nimport com.atsj.survey.domain.RouteDecision;\nimport com.atsj.survey.domain.SourceCategory;\nimport com.atsj.survey.domain.SurveyRecord;\nimport com.atsj.survey.domain.TypedSubmission;\n\npublic class RoutingServiceTest {\n    private static int passed;\n    private static void check(String label, boolean ok) {\n        if (!ok) throw new AssertionError(label);\n        passed++;\n        System.out.println(\"PASS \" + label);\n    }\n    private static RouteDecision plan(SourceCategory source, int count) {\n        SurveyRecord raw = new SurveyRecord(\"SUR-702\", count, 400L, 0, 0);\n        TypedSubmission submission = TypedSubmissionService.prepareAllFrom(source, raw)[0];\n        return RoutingService.plan(submission);\n    }\n    public static void main(String[] args) {\n        check(\"manual review\", plan(SourceCategory.MANUAL, 100).getQueue().equals(\"REVIEW\"));\n        check(\"import bulk\", plan(SourceCategory.IMPORT, 100).getQueue().equals(\"BULK\"));\n        check(\"partner check\", plan(SourceCategory.PARTNER, 100).getQueue().equals(\"PARTNER_CHECK\"));\n        check(\"import 99 normal\", plan(SourceCategory.IMPORT, 99).getPriority().equals(\"NORMAL\"));\n        check(\"import 100 high\", plan(SourceCategory.IMPORT, 100).getPriority().equals(\"HIGH\"));\n        check(\"partner normal\", plan(SourceCategory.PARTNER, 100).getPriority().equals(\"NORMAL\"));\n        check(\"manual normal\", plan(SourceCategory.MANUAL, 100).getPriority().equals(\"NORMAL\"));\n        check(\"survey identity\", plan(SourceCategory.IMPORT, 100).getSurveyId().equals(\"SUR-702\"));\n        check(\"internal policy accessible in service package\", RoutePolicy.queue(SourceCategory.IMPORT).equals(\"BULK\"));\n        boolean missing = false;\n        try { RoutingService.plan(null); }\n        catch (IllegalArgumentException e) { missing = \"MISSING_SUBMISSION\".equals(e.getMessage()); }\n        check(\"missing submission\", missing);\n        boolean invalid = false;\n        try { plan(SourceCategory.IMPORT, 0); }\n        catch (IllegalArgumentException e) { invalid = \"INVALID_COUNT\".equals(e.getMessage()); }\n        check(\"invalid record rejected before routing\", invalid);\n        System.out.println(passed + \" checks passed\");\n    }\n}\n"
  },
  "career/day-011/setup/04-packaged-tests.ps1": {
    "text": "# Windows PowerShell guided replay (not executed); from career/project.\n# Actual Linux compiler module commands and results in VERIFICATION.md.\njavac -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/RoutingServiceTest.java\n$LASTEXITCODE\njava -cp packaged/out com.atsj.survey.service.RoutingServiceTest\n$LASTEXITCODE\n"
  },
  "career/day-011/setup/05-legacy-regression.ps1": {
    "text": "# Windows PowerShell guided replay (not executed); from career/project.\n# Actual Linux compiler module commands and results in VERIFICATION.md.\njavac -d out src/AcceptedImportDemo.java src/AcceptedSurvey.java src/AcceptedSurveyDemo.java src/AcceptedSurveyImport.java src/AcceptedSurveyTest.java src/BatchResult.java src/BatchSubmissionDemo.java src/BatchSubmissionService.java src/BatchSubmissionTest.java src/ExplicitNullDemo.java src/FullSurveyBatch.java src/FullSurveyBatchTest.java src/FullSurveyDemo.java src/LoopAuditDemo.java src/LoopChecks.java src/OverloadResolution.java src/RecordArrayDemo.java src/RecordBatchDraft.java src/ReferenceDemo.java src/ReturnTypeDemo.java src/RouteDemo.java src/RoutePolicy.java src/RoutePolicyTest.java src/RouteStatement.java src/SourceCategory.java src/SourceCategoryDemo.java src/SubmissionDemo.java src/SubmissionService.java src/SubmissionTest.java src/SurveyBatch.java src/SurveyBatchTest.java src/SurveyDetails.java src/SurveyDiagnostic.java src/SurveyRecord.java src/SurveySubmission.java src/SurveyTypeChecks.java src/SurveyValidationDraft.java src/SurveyValidationTest.java src/SurveyValidator.java src/TypedSubmission.java src/TypedSubmissionDemo.java src/TypedSubmissionService.java src/TypedSubmissionTest.java src/VarargsDemo.java src/VarargsOrderDemo.java\n$LASTEXITCODE\njava -cp out AcceptedSurveyTest\n$LASTEXITCODE\njava -cp out BatchSubmissionTest\n$LASTEXITCODE\njava -cp out FullSurveyBatchTest\n$LASTEXITCODE\njava -cp out RoutePolicyTest\n$LASTEXITCODE\njava -cp out SubmissionTest\n$LASTEXITCODE\njava -cp out SurveyBatchTest\n$LASTEXITCODE\njava -cp out SurveyValidationTest\n$LASTEXITCODE\njava -cp out TypedSubmissionTest\n$LASTEXITCODE\n"
  },
  "career/day-011/02-practice.md": {
    "text": "# Independent practice\nCreate two temporary classes with the same simple name in different named packages; refer to each by its fully qualified name.\nRemove an import from a temporary CLI copy and reproduce the compiler error; restore it.\nTry calling the internal RoutePolicy from a different package, then use RoutingService.plan instead.\nPredict route and priority for IMPORT 99 and 100, MANUAL 100, and PARTNER 100.\nCompare actual output with the contract; do not edit the historical flat files or mark skills mastered until independently demonstrated.\n"
  },
  "career/day-011/03-handover.md": {
    "text": "# Day 011 handover\nPackaged domain, service and CLI slice; source/test roots separated.\nPublic routing facade verified with eleven checks; package import and visibility diagnostics retained as negative fixtures.\nThe flat Day 001–010 sources remain intact and all existing test suites are rerun.\nM06 remains in progress: formal build tooling is still outstanding.\nNext: structured exception handling and error contracts across the new package boundary.\nLearner assessment pending.\n"
  },
  "career/day-012/01-contract.md": {
    "text": "# ATSJ-012 — Recoverable survey intake failures\nKeep Day 011 packages and all existing public methods unchanged.\nAt the new external intake boundary, invalid source or survey metadata must produce a stable error code.\nAn invalid item must not stop unrelated items; no route is returned for rejected input.\nRetain the original parser exception as a cause; handle only known input failures.\nDo not mask unexpected runtime defects or errors; no broker or network operations today.\n"
  },
  "career/project/packaged/fixtures/UncaughtIntakeDraft.java": {
    "text": "package com.atsj.survey.cli;\n\nimport com.atsj.survey.domain.SurveyRecord;\nimport com.atsj.survey.service.RoutingService;\nimport com.atsj.survey.service.TypedSubmissionService;\n\npublic class UncaughtIntakeDraft {\n    public static void main(String[] args) {\n        SurveyRecord[] rows = {\n                new SurveyRecord(\"SUR-801\", 0, 400L, 0, 0),\n                new SurveyRecord(\"SUR-802\", 100, 400L, 0, 0)\n        };\n        for (SurveyRecord row : rows) {\n            System.out.println(\"Attempt \" + row.id);\n            var submission = TypedSubmissionService.prepareExternal(\"IMPORT\", row)[0];\n            var decision = RoutingService.plan(submission);\n            System.out.println(decision.getSurveyId() + \" | \" + decision.getQueue());\n        }\n    }\n}\n"
  },
  "career/day-012/setup/01-reproduce.ps1": {
    "text": "# Windows PowerShell guided replay (not executed); from career/project.\njavac -sourcepath packaged/src/main/java -d packaged/out packaged/fixtures/UncaughtIntakeDraft.java\n$LASTEXITCODE\njava -cp packaged/out com.atsj.survey.cli.UncaughtIntakeDraft\n$LASTEXITCODE\n"
  },
  "career/project/packaged/src/main/java/com/atsj/survey/error/SurveyInputException.java": {
    "text": "package com.atsj.survey.error;\n\npublic final class SurveyInputException extends Exception {\n    private final String code;\n\n    public SurveyInputException(String code) {\n        super(code);\n        this.code = code;\n    }\n\n    public SurveyInputException(String code, Throwable cause) {\n        super(code, cause);\n        this.code = code;\n    }\n\n    public String getCode() {\n        return code;\n    }\n}\n"
  },
  "career/project/packaged/src/main/java/com/atsj/survey/service/ExternalIntakeService.java": {
    "text": "package com.atsj.survey.service;\n\nimport com.atsj.survey.domain.FullSurveyBatch;\nimport com.atsj.survey.domain.RouteDecision;\nimport com.atsj.survey.domain.SourceCategory;\nimport com.atsj.survey.domain.SurveyRecord;\nimport com.atsj.survey.domain.TypedSubmission;\nimport com.atsj.survey.error.SurveyInputException;\n\npublic final class ExternalIntakeService {\n    public static RouteDecision plan(String sourceText, SurveyRecord raw)\n            throws SurveyInputException {\n        SourceCategory source;\n        try {\n            source = SourceCategory.fromExternal(sourceText);\n        } catch (IllegalArgumentException cause) {\n            throw new SurveyInputException(cause.getMessage(), cause);\n        }\n\n        String status = FullSurveyBatch.status(raw);\n        if (!\"VALID\".equals(status)) {\n            throw new SurveyInputException(status);\n        }\n\n        TypedSubmission submission = TypedSubmissionService.prepareAllFrom(source, raw)[0];\n        return RoutingService.plan(submission);\n    }\n}\n"
  },
  "career/project/packaged/fixtures/UncheckedCallerDraft.java": {
    "text": "package com.atsj.survey.cli;\n\nimport com.atsj.survey.domain.SurveyRecord;\nimport com.atsj.survey.service.ExternalIntakeService;\n\npublic class UncheckedCallerDraft {\n    public static void main(String[] args) {\n        ExternalIntakeService.plan(\"IMPORT\", new SurveyRecord(\"SUR-803\", 100, 400L, 0, 0));\n    }\n}\n"
  },
  "career/day-012/setup/02-checked-diagnostic.ps1": {
    "text": "# Windows PowerShell guided replay (not executed); from career/project.\njavac -sourcepath packaged/src/main/java -d packaged/out packaged/src/main/java/com/atsj/survey/service/ExternalIntakeService.java\n$LASTEXITCODE\njavac -cp packaged/out -d packaged/out packaged/fixtures/UncheckedCallerDraft.java\n$LASTEXITCODE\n"
  },
  "career/project/packaged/src/main/java/com/atsj/survey/cli/IntakeDemo.java": {
    "text": "package com.atsj.survey.cli;\n\nimport com.atsj.survey.domain.RouteDecision;\nimport com.atsj.survey.domain.SurveyRecord;\nimport com.atsj.survey.error.SurveyInputException;\nimport com.atsj.survey.service.ExternalIntakeService;\n\npublic class IntakeDemo {\n    public static void main(String[] args) {\n        SurveyRecord[] rows = {\n                new SurveyRecord(\"SUR-801\", 0, 400L, 0, 0),\n                new SurveyRecord(\"SUR-802\", 100, 400L, 0, 0),\n                new SurveyRecord(\"SUR-803\", 1, 100L, 0, 0)\n        };\n        String[] sources = {\"IMPORT\", \"IMPORT\", \"UNKNOWN\"};\n        int accepted = 0, rejected = 0, attempted = 0;\n\n        for (int i = 0; i < rows.length; i++) {\n            try {\n                RouteDecision result = ExternalIntakeService.plan(sources[i], rows[i]);\n                System.out.println(\"ACCEPT \" + result.getSurveyId() + \" | \"\n                        + result.getQueue() + \" | \" + result.getPriority());\n                accepted++;\n            } catch (SurveyInputException e) {\n                System.out.println(\"REJECT row \" + i + \" | \" + e.getCode());\n                rejected++;\n            } finally {\n                attempted++;\n            }\n        }\n        System.out.println(\"Attempted=\" + attempted + \" Accepted=\" + accepted + \" Rejected=\" + rejected);\n    }\n}\n"
  },
  "career/day-012/setup/03-run-intake.ps1": {
    "text": "# Windows PowerShell guided replay (not executed); from career/project.\njavac -d packaged/out (Get-ChildItem packaged/src/main/java -Recurse -Filter *.java).FullName\n$LASTEXITCODE\njava -cp packaged/out com.atsj.survey.cli.IntakeDemo\n$LASTEXITCODE\n"
  },
  "career/project/packaged/src/test/java/com/atsj/survey/service/ExternalIntakeServiceTest.java": {
    "text": "package com.atsj.survey.service;\n\nimport com.atsj.survey.domain.RouteDecision;\nimport com.atsj.survey.domain.SurveyRecord;\nimport com.atsj.survey.error.SurveyInputException;\n\npublic class ExternalIntakeServiceTest {\n    private static int passed;\n\n    private static void check(boolean condition, String label) {\n        if (!condition) throw new AssertionError(label);\n        passed++;\n        System.out.println(\"PASS \" + label);\n    }\n\n    private static SurveyInputException rejection(String source, SurveyRecord raw,\n                                                  String code) {\n        try {\n            ExternalIntakeService.plan(source, raw);\n            throw new AssertionError(\"Expected \" + code);\n        } catch (SurveyInputException e) {\n            check(code.equals(e.getCode()), code);\n            return e;\n        }\n    }\n\n    public static void main(String[] args) throws SurveyInputException {\n        SurveyRecord valid = new SurveyRecord(\"SUR-810\", 100, 400L, 0, 0);\n        RouteDecision route = ExternalIntakeService.plan(\"IMPORT\", valid);\n        check(\"SUR-810\".equals(route.getSurveyId()), \"survey identity\");\n        check(\"BULK\".equals(route.getQueue()), \"import route\");\n        check(\"HIGH\".equals(route.getPriority()), \"inclusive threshold\");\n        check(\"REVIEW\".equals(ExternalIntakeService.plan(\"MANUAL\", valid).getQueue()),\n                \"manual route\");\n        check(\"PARTNER_CHECK\".equals(ExternalIntakeService.plan(\"PARTNER\", valid).getQueue()),\n                \"partner route\");\n        SurveyInputException sourceError = rejection(\"OTHER\", valid, \"UNKNOWN_SOURCE\");\n        check(sourceError.getCause() instanceof IllegalArgumentException, \"parser cause retained\");\n        check(sourceError.getCause().getCause() instanceof IllegalArgumentException,\n                \"original enum cause retained\");\n        rejection(null, valid, \"INVALID_SOURCE\");\n        rejection(\" \", valid, \"INVALID_SOURCE\");\n        rejection(\"IMPORT\", null, \"MISSING_RECORD\");\n        rejection(\"IMPORT\", new SurveyRecord(\"\", 1, 1L, 0, 0), \"INVALID_ID\");\n        SurveyInputException countError = rejection(\"IMPORT\",\n                new SurveyRecord(\"SUR-811\", 0, 1L, 0, 0), \"INVALID_COUNT\");\n        check(countError.getCause() == null, \"no invented cause for status rejection\");\n        rejection(\"IMPORT\", new SurveyRecord(\"SUR-811\", 1, -1L, 0, 0), \"INVALID_BYTES\");\n        rejection(\"IMPORT\", new SurveyRecord(\"SUR-811\", 1, 1L, Double.NaN, 0), \"INVALID_LATITUDE\");\n        rejection(\"IMPORT\", new SurveyRecord(\"SUR-811\", 1, 1L, 0, 181), \"INVALID_LONGITUDE\");\n        rejection(\"OTHER\", null, \"UNKNOWN_SOURCE\");\n        check(\"BULK\".equals(ExternalIntakeService.plan(\"IMPORT\", valid).getQueue()),\n                \"valid request after rejection\");\n        System.out.println(passed + \" checks passed\");\n    }\n}\n"
  },
  "career/day-012/setup/04-regressions.ps1": {
    "text": "# Windows PowerShell guided replay (not executed); from career/project.\njavac -cp packaged/out -d packaged/out (Get-ChildItem packaged/src/test/java -Recurse -Filter *.java).FullName\n$LASTEXITCODE\njava -cp packaged/out com.atsj.survey.service.ExternalIntakeServiceTest\n$LASTEXITCODE\njava -cp packaged/out com.atsj.survey.service.RoutingServiceTest\n$LASTEXITCODE\n"
  },
  "career/day-012/setup/05-legacy-regression.ps1": {
    "text": "# Windows PowerShell guided replay (not executed); from career/project.\n# Actual Linux compiler module commands and results in VERIFICATION.md.\njavac -d out (Get-ChildItem src -Filter *.java).FullName\n$LASTEXITCODE\njava -cp out AcceptedSurveyTest\n$LASTEXITCODE\njava -cp out BatchSubmissionTest\n$LASTEXITCODE\njava -cp out FullSurveyBatchTest\n$LASTEXITCODE\njava -cp out RoutePolicyTest\n$LASTEXITCODE\njava -cp out SubmissionTest\n$LASTEXITCODE\njava -cp out SurveyBatchTest\n$LASTEXITCODE\njava -cp out SurveyValidationTest\n$LASTEXITCODE\njava -cp out TypedSubmissionTest\n$LASTEXITCODE\n"
  },
  "career/day-012/02-practice.md": {
    "text": "# Independent exercises\nPredict the first rejection when both source and record are invalid; run that input and explain precedence.\nIn a temporary caller, remove the catch and reproduce the checked-exception compiler error; then declare or catch the exception.\nReplace the first invalid row with a valid one; predict attempted, accepted and rejected counts before running.\nTrace the two levels of cause for an unknown enum token; compare with a status-based INVALID_COUNT rejection.\nExplain why catching Exception around the entire loop could conceal a programming error.\n"
  },
  "career/day-012/03-handover.md": {
    "text": "# Day 012 handover\nNew external intake facade with checked SurveyInputException, stable codes and retained parser causes.\nThe CLI recovers per item and counts attempts in finally; existing domain and route policy are untouched.\nReference tests and exact execution evidence accompany this day; no external processing has occurred.\nM07 exceptions component in progress; collections, interfaces, equality and input remain outstanding.\nM06 package organization remains in progress pending build tooling.\nNext: collection-based survey registry foundations, with stable identifiers and duplicate policy.\nLearner assessment pending.\n"
  }
};
