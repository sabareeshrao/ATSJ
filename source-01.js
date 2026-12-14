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
  }
};
