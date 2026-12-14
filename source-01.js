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
  }
};
