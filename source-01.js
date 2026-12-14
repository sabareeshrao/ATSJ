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
  }
};
