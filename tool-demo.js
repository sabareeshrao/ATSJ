window.ATSJ_DEMO={
  "D001-A01": {
    "time": "09:00",
    "app": "Workspace",
    "domain": "Orientation",
    "path": "career/day-001/01-orientation.md",
    "title": "Start your first working day",
    "body": "# Day 001 — Graduate software developer\nTeam: Aerial Survey Engineering\nAssignment: prepare a Java workspace and run a survey diagnostic.\nScope: local development only.\nDeliverable: JDK verification, IDE project, executable Java class and setup notes.",
    "te": "ఇది మన professional journey లో మొదటి రోజు. ఇప్పుడే పెద్ద application build చేయడం మొదలుపెట్టకుండా team ఏం చేస్తుంది, మనకి ఇచ్చిన assignment ఏంటి అనేది అర్థం చేసుకుందాం. ఈరోజు goal చాలా simple: Java code రాయడానికి environment ready చేసుకుని చిన్న survey diagnostic program run చేయాలి. తర్వాత రోజుల్లో ఇదే foundation మీద actual software develop చేస్తాం.",
    "step": 2,
    "day": 1,
    "screen": "Workspace / 01-orientation.md",
    "questions": []
  },
  "D001-A02": {
    "time": "09:20",
    "app": "Workspace",
    "domain": "Orientation",
    "path": "career/day-001/02-system-overview.md",
    "title": "Understand the aerial survey platform",
    "body": "Aerial imagery → storage → processing → metadata → REST API → web map\nExample project: SUR-101 (sample data)\nEngineering team builds the services and user-facing application.\nFirst task: local Java diagnostic only.",
    "te": "ఒక area ని aerial survey చేసినప్పుడు image data వస్తుంది. ఆ data ని store చేసి process చేయాలి, దానికి సంబంధించిన details track చేయాలి. చివరికి user web application లో survey information చూస్తాడు. మన Java developer role ఈ software components ని build చేయడం. ప్రస్తుతం ఈ flow మొత్తం implement చేయడం లేదు. ముందుగా మన local machine code compile చేసి run చేయగలదా confirm చేసుకుంటాం.",
    "step": 4,
    "day": 1,
    "screen": "Workspace / 02-system-overview.md",
    "questions": []
  },
  "D001-A03": {
    "time": "09:45",
    "app": "Workspace",
    "domain": "Java foundations",
    "path": "career/day-001/03-java-platform.md",
    "title": "Understand Java's role in the backend",
    "body": "Java: static typing, JVM portability, mature ecosystem and tooling.\nTrade-offs: memory footprint, startup time, runtime tuning and verbosity.\nSpring Boot and distributed services will be introduced later.\nDay 001 needs only plain Java.",
    "te": "Java language ఎందుకు ఉపయోగపడుతుంది? Compiler types check చేయడం వల్ల కొన్ని mistakes program run చేయకముందే తెలుస్తాయి. JVM bytecode compatible operating systems మీద run చేయవచ్చు. Java ecosystem లో testing, networking, database libraries కూడా ఉన్నాయి. అయితే JVM memory, startup time వంటి trade-offs ఉంటాయి. మనకు ఈరోజు Spring Boot అవసరం లేదు; plain Java తో మొదలుపెడదాం.",
    "qs": [
      [
        1,
        "Java offers static typing, portability across compatible JVMs, mature enterprise libraries and strong tooling. Trade-offs include memory footprint, startup time, runtime tuning and verbosity in some designs. Select the language based on the workload and team requirements."
      ]
    ],
    "step": 6,
    "day": 1,
    "screen": "Workspace / 03-java-platform.md",
    "questions": [
      {
        "id": 1,
        "code": "Q0001",
        "question": "What are the advantages and disadvantages of using Java for Enterprise-level development?",
        "answer": "Java offers static typing, portability across compatible JVMs, mature enterprise libraries and strong tooling. Trade-offs include memory footprint, startup time, runtime tuning and verbosity in some designs. Select the language based on the workload and team requirements.",
        "day": 1,
        "step": 6,
        "action": "D001-A03",
        "status": "introduced",
        "evidence": "career/day-001/03-java-platform.md"
      }
    ]
  },
  "D001-A04": {
    "time": "10:05",
    "app": "PowerShell",
    "domain": "Environment setup",
    "path": "career/day-001/setup/01-check-java.ps1",
    "title": "Inspect the existing development environment",
    "body": "Get-Command java,javac -ErrorAction SilentlyContinue\njava -version\njavac -version\nwhere.exe java\nwhere.exe javac",
    "te": "కొత్త software install చేయడానికి ముందు ఇప్పటికే system లో ఉందా check చేయాలి. java command runtime version చూపిస్తుంది, javac compiler version చూపిస్తుంది. where.exe ద్వారా command ఏ executable కి resolve అవుతుందో తెలుసుకోవచ్చు. ఒకవేళ java మాత్రమే పనిచేసి javac పనిచేయకపోతే full development kit configure కాలేదేమో పరిశీలించాలి.",
    "result": "Expected setup check: identify installed Java versions or missing commands. Windows replay, not a live shell.",
    "step": 8,
    "day": 1,
    "screen": "PowerShell / 01-check-java.ps1",
    "questions": []
  },
  "D001-A05": {
    "time": "10:30",
    "app": "Workspace",
    "domain": "Java foundations",
    "path": "career/day-001/04-jdk-jvm.md",
    "title": "Understand JDK, runtime and JVM",
    "body": "JDK = compiler, development tools and runtime components\njavac: .java → .class (bytecode)\nJVM: loads, verifies and executes bytecode\nRuntime environment: JVM and supporting libraries\nCompatible JVM implementations exist for different platforms.\nSeparate JRE packaging varies by Java distribution.",
    "te": "మనం రాసిన Java source code ని computer direct గా execute చేయదు. javac compile చేసిన తర్వాత .class file లో JVM bytecode ఉంటుంది. JVM దాన్ని load చేసి verify చేసి execute చేస్తుంది. JDK లో compiler తో పాటు runtime components ఉంటాయి. JRE అనేది runtime environment concept; modern distributions లో separate JRE download తప్పనిసరిగా ఉండదు. ఈ distinction అర్థమైతే compiler error, runtime error మధ్య తేడా సులభంగా గుర్తించగలం.",
    "qs": [
      [
        12,
        "Java compiles to JVM bytecode. A compatible JVM on each platform executes that bytecode, provided the Java version and dependencies are compatible."
      ],
      [
        14,
        "The JVM loads and verifies classes, manages runtime memory and executes bytecode through interpretation and JIT compilation. It also provides runtime services such as garbage collection."
      ],
      [
        16,
        "The JDK includes development tools such as javac and runtime components. The runtime environment provides the JVM and supporting libraries. The JVM is the execution engine. Separate JRE packaging varies by modern distribution."
      ]
    ],
    "step": 10,
    "day": 1,
    "screen": "Workspace / 04-jdk-jvm.md",
    "questions": [
      {
        "id": 12,
        "code": "Q0012",
        "question": "What is the role of the JVM in making Java platform-independent?",
        "answer": "Java compiles to JVM bytecode. A compatible JVM on each platform executes that bytecode, provided the Java version and dependencies are compatible.",
        "day": 1,
        "step": 10,
        "action": "D001-A05",
        "status": "introduced",
        "evidence": "career/day-001/04-jdk-jvm.md"
      },
      {
        "id": 14,
        "code": "Q0014",
        "question": "Can you tell me what JVM is and how it works?",
        "answer": "The JVM loads and verifies classes, manages runtime memory and executes bytecode through interpretation and JIT compilation. It also provides runtime services such as garbage collection.",
        "day": 1,
        "step": 10,
        "action": "D001-A05",
        "status": "introduced",
        "evidence": "career/day-001/04-jdk-jvm.md"
      },
      {
        "id": 16,
        "code": "Q0016",
        "question": "Can you tell me the difference between JDK, JRE and JVM?",
        "answer": "The JDK includes development tools such as javac and runtime components. The runtime environment provides the JVM and supporting libraries. The JVM is the execution engine. Separate JRE packaging varies by modern distribution.",
        "day": 1,
        "step": 10,
        "action": "D001-A05",
        "status": "introduced",
        "evidence": "career/day-001/04-jdk-jvm.md"
      }
    ]
  },
  "D001-A06": {
    "time": "10:55",
    "app": "PowerShell",
    "domain": "Environment setup",
    "path": "career/day-001/setup/02-select-jdk.ps1",
    "title": "Select and verify JDK 21",
    "body": "# Install JDK 21 from a trusted distribution first.\n# Replace the example with the actual installation directory.\n$env:JAVA_HOME = 'C:\\Program Files\\Java\\jdk-21'\n$env:Path = \"$env:JAVA_HOME\\bin;$env:Path\"\nTest-Path \"$env:JAVA_HOME\\bin\\javac.exe\"\njava -version\njavac -version\nwhere.exe java",
    "te": "మన project కి JDK 21 baseline గా తీసుకుంటున్నాం. JAVA_HOME లో JDK root directory ఉండాలి; PATH లో bin folder ముందుకు తెస్తే correct java, javac commands resolve అవుతాయి. Multiple JDK versions ఒకే machine లో install చేయవచ్చు. కానీ project SDK, terminal version match అవ్వాలి. ఈ PowerShell changes current session కి మాత్రమే apply అవుతాయి. మీ actual installation path substitute చేయాలి.",
    "result": "Reference: JDK 21.0.12.1 verified on Linux. Windows setup is a local practice task.",
    "qs": [
      [
        13,
        "Yes. Multiple JDKs can be installed in separate directories. Select the desired version with JAVA_HOME, PATH, an explicit executable path or the IDE project SDK; check java -version and javac -version."
      ]
    ],
    "step": 12,
    "day": 1,
    "screen": "PowerShell / 02-select-jdk.ps1",
    "questions": [
      {
        "id": 13,
        "code": "Q0013",
        "question": "Can a machine have multiple versions of JDK or JRE installed?",
        "answer": "Yes. Multiple JDKs can be installed in separate directories. Select the desired version with JAVA_HOME, PATH, an explicit executable path or the IDE project SDK; check java -version and javac -version.",
        "day": 1,
        "step": 12,
        "action": "D001-A06",
        "status": "introduced",
        "evidence": "career/day-001/setup/02-select-jdk.ps1"
      }
    ]
  },
  "D001-A07": {
    "time": "11:20",
    "app": "IntelliJ IDEA",
    "domain": "Environment setup",
    "path": "career/day-001/setup/03-ide.md",
    "title": "Create an IntelliJ Java project",
    "body": "New Project → Java\nProject name: atsj-local\nLocation: career/project\nBuild system: IntelliJ (no Maven yet)\nJDK: installed JDK 21\nSource folder: src\nProject Structure → Project SDK → 21\nVerify terminal: java -version",
    "te": "ఇప్పుడు IntelliJ లో Java project create చేస్తున్నాం. SDK గా JDK 21 select చేస్తే IDE compiler మరియు runtime కి ఏ JDK వాడాలో తెలుస్తుంది. ఇప్పటికి Maven లేదా Spring Boot add చేయడం లేదు. Simple source folder తో Java execution flow అర్థం చేసుకున్న తర్వాత build tools introduce చేస్తాం. Project SDK, terminal Java version రెండూ compare చేయాలి.",
    "qs": [
      [
        6,
        "For this project, I use IntelliJ IDEA for Java editing and debugging and a terminal for toolchain checks."
      ],
      [
        7,
        "This project's Java editor is IntelliJ IDEA, configured with JDK 21."
      ],
      [
        8,
        "IntelliJ IDEA is our Java IDE. Eclipse and Spring Tools are alternatives; the important part is a correctly configured JDK and build environment."
      ]
    ],
    "step": 14,
    "day": 1,
    "screen": "IntelliJ IDEA / 03-ide.md",
    "questions": [
      {
        "id": 6,
        "code": "Q0006",
        "question": "Which editor are you using?",
        "answer": "For this project, I use IntelliJ IDEA for Java editing and debugging and a terminal for toolchain checks.",
        "day": 1,
        "step": 14,
        "action": "D001-A07",
        "status": "introduced",
        "evidence": "career/day-001/setup/03-ide.md"
      },
      {
        "id": 7,
        "code": "Q0007",
        "question": "Which editor do you use for your current project?",
        "answer": "This project's Java editor is IntelliJ IDEA, configured with JDK 21.",
        "day": 1,
        "step": 14,
        "action": "D001-A07",
        "status": "introduced",
        "evidence": "career/day-001/setup/03-ide.md"
      },
      {
        "id": 8,
        "code": "Q0008",
        "question": "Do you use Eclipse, IntelliJ, or another IDE?",
        "answer": "IntelliJ IDEA is our Java IDE. Eclipse and Spring Tools are alternatives; the important part is a correctly configured JDK and build environment.",
        "day": 1,
        "step": 14,
        "action": "D001-A07",
        "status": "introduced",
        "evidence": "career/day-001/setup/03-ide.md"
      }
    ]
  },
  "D001-A08": {
    "time": "11:45",
    "app": "IntelliJ IDEA",
    "domain": "Environment setup",
    "path": "career/day-001/setup/04-navigation.md",
    "title": "Practice editor navigation and formatting",
    "body": "Windows / Linux default keymap examples:\nShift twice — Search Everywhere\nCtrl+Shift+N — Go to File\nCtrl+Alt+L — Reformat Code\nCtrl+/ — Toggle line comment\nAlt+Enter — Context actions / quick fixes\nUse Settings → Keymap to check local mappings.",
    "te": "IDE లో ప్రతి చిన్న action కోసం menus వెతుకుతూ ఉంటే development slow అవుతుంది. Search Everywhere తో files, actions వెతకవచ్చు. Go to File తో file కి direct వెళ్తాం. Reformat Code formatting consistent గా ఉంచుతుంది. Alt+Enter quick fixes చూపిస్తుంది కానీ suggested fix అర్థం చేసుకుని మాత్రమే apply చేయాలి. మీ keymap బట్టి shortcuts మారవచ్చు.",
    "qs": [
      [
        9,
        "With the default Windows/Linux IntelliJ keymap, I use double Shift for Search Everywhere, Ctrl+Shift+N for Go to File, Ctrl+Alt+L to reformat and Alt+Enter for context actions."
      ],
      [
        10,
        "Useful default Windows/Linux shortcuts include double Shift, Ctrl+Shift+N, Ctrl+Alt+L, Ctrl+/ and Alt+Enter. I verify the active keymap in settings."
      ]
    ],
    "step": 16,
    "day": 1,
    "screen": "IntelliJ IDEA / 04-navigation.md",
    "questions": [
      {
        "id": 9,
        "code": "Q0009",
        "question": "Can you tell me a few shortcuts of IntelliJ?",
        "answer": "With the default Windows/Linux IntelliJ keymap, I use double Shift for Search Everywhere, Ctrl+Shift+N for Go to File, Ctrl+Alt+L to reformat and Alt+Enter for context actions.",
        "day": 1,
        "step": 16,
        "action": "D001-A08",
        "status": "introduced",
        "evidence": "career/day-001/setup/04-navigation.md"
      },
      {
        "id": 10,
        "code": "Q0010",
        "question": "Which IntelliJ IDEA Keyboard Shortcuts do you commonly use?",
        "answer": "Useful default Windows/Linux shortcuts include double Shift, Ctrl+Shift+N, Ctrl+Alt+L, Ctrl+/ and Alt+Enter. I verify the active keymap in settings.",
        "day": 1,
        "step": 16,
        "action": "D001-A08",
        "status": "introduced",
        "evidence": "career/day-001/setup/04-navigation.md"
      }
    ]
  },
  "D001-A09": {
    "time": "12:00",
    "app": "PowerShell",
    "domain": "Environment setup",
    "path": "career/day-001/setup/05-create-workspace.ps1",
    "title": "Create source and output folders",
    "body": "# From the repository root\nNew-Item -ItemType Directory -Force -Path career/project/src\nSet-Location career/project\nNew-Item -ItemType Directory -Force -Path out\nGet-ChildItem",
    "te": "Project లో source code మరియు generated output ఒకే folder లో ఉంచడం కంటే separate చేయడం మంచిది. src లో మన .java files ఉంటాయి; out లో compiled .class files వస్తాయి. ఇప్పుడే complex folder structure అవసరం లేదు. తర్వాత Maven conventional layout introduce చేసినప్పుడు ఈ separation ఎందుకు useful అనేది మరింత clear అవుతుంది.",
    "result": "Expected: src and out directories.",
    "step": 18,
    "day": 1,
    "screen": "PowerShell / 05-create-workspace.ps1",
    "questions": []
  },
  "D001-A10": {
    "time": "13:15",
    "app": "IntelliJ IDEA",
    "domain": "Java foundations",
    "path": "career/project/src/SurveyDiagnostic.java",
    "title": "Write the first executable Java class",
    "body": "public class SurveyDiagnostic {\n    public static void main(String[] args) {\n        System.out.println(\"ATSJ local diagnostic\");\n        System.out.println(\"Survey ID: SUR-101\");\n        System.out.println(\"Environment: READY\");\n    }\n}",
    "te": "ఇప్పుడు మన first Java class రాస్తున్నాం. public class SurveyDiagnostic అనే పేరు file name తో match అవుతుంది. public static void main(String[] args) traditional Java 21 entry point. static కాబట్టి launcher object create చేయకుండా method invoke చేయగలదు; void అంటే return value లేదు; args ద్వారా command-line arguments వస్తాయి. మూడు println statements local diagnostic, survey ID, environment status display చేస్తాయి. READY అనేది program message మాత్రమే; actual cloud లేదా database health check కాదు.",
    "qs": [
      [
        17,
        "In the conventional Java 21 entry point, public makes the method accessible, static allows invocation without an instance, void declares no return value, main is the entry method name, and String[] args holds command-line arguments."
      ],
      [
        20,
        "In the conventional Java 21 launcher entry point, public makes main accessible and static permits invocation without constructing an instance. Newer or preview entry-point forms can differ."
      ]
    ],
    "step": 20,
    "day": 1,
    "screen": "IntelliJ IDEA / SurveyDiagnostic.java",
    "questions": [
      {
        "id": 17,
        "code": "Q0017",
        "question": "Can you explain public static void main(String[] args) and why each term is used?",
        "answer": "In the conventional Java 21 entry point, public makes the method accessible, static allows invocation without an instance, void declares no return value, main is the entry method name, and String[] args holds command-line arguments.",
        "day": 1,
        "step": 20,
        "action": "D001-A10",
        "status": "introduced",
        "evidence": "career/project/src/SurveyDiagnostic.java"
      },
      {
        "id": 20,
        "code": "Q0020",
        "question": "Why is the main method public and static?",
        "answer": "In the conventional Java 21 launcher entry point, public makes main accessible and static permits invocation without constructing an instance. Newer or preview entry-point forms can differ.",
        "day": 1,
        "step": 20,
        "action": "D001-A10",
        "status": "introduced",
        "evidence": "career/project/src/SurveyDiagnostic.java"
      }
    ]
  },
  "D001-A11": {
    "time": "13:45",
    "app": "PowerShell",
    "domain": "Java foundations",
    "path": "career/day-001/setup/06-compile.ps1",
    "title": "Compile source into JVM bytecode",
    "body": "# From career/project\njavac -d out src/SurveyDiagnostic.java\nGet-ChildItem out\njavap -classpath out -c SurveyDiagnostic",
    "te": "మనం Java file save చేశాం కానీ execute చేయడానికి ముందు compile చేయాలి. javac -d out ద్వారా compiled bytecode out folder లో వస్తుంది. javap -c తో .class file లో instructions inspect చేయవచ్చు. దీని ద్వారా మన println statements JVM కి ఎలా translate అయ్యాయో basic understanding వస్తుంది. Source code, bytecode రెండూ వేరు. .class file CPU-specific native executable కాదు.",
    "result": "Verified on Linux with OpenJDK 21.0.12.1: javac succeeded. javap main contains getstatic, ldc, invokevirtual and return instructions.",
    "verified": true,
    "step": 22,
    "day": 1,
    "screen": "PowerShell / 06-compile.ps1",
    "questions": []
  },
  "D001-A12": {
    "time": "14:10",
    "app": "PowerShell",
    "domain": "Java foundations",
    "path": "career/day-001/setup/07-run.ps1",
    "title": "Run the first diagnostic",
    "body": "# From career/project\njava -cp out SurveyDiagnostic",
    "te": "ఇప్పుడు java launcher కి classpath out అని చెబుతున్నాం. SurveyDiagnostic class ని locate చేసి main method execute చేస్తుంది. Program run చేసినప్పుడు మూడు messages రావాలి. Source file path ఇవ్వడం లేదు; compiled class name ఇస్తున్నాం. మన local JDK, compiler, classpath basics సరిగ్గా connect అయ్యాయి. ఈ output ఏ external system ready అని prove చేయదు; program execution ని మాత్రమే verify చేస్తుంది.",
    "result": "ATSJ local diagnostic\nSurvey ID: SUR-101\nEnvironment: READY",
    "verified": true,
    "qs": [
      [
        15,
        "javac compiles Hello World source into a .class file. The java launcher starts a JVM, loads and verifies the class, invokes its main method, and executes the println call. The JVM may interpret bytecode or compile hot code to native instructions."
      ]
    ],
    "step": 24,
    "day": 1,
    "screen": "PowerShell / 07-run.ps1",
    "questions": [
      {
        "id": 15,
        "code": "Q0015",
        "question": "If you were explaining to new developers how Java code executes, how would you describe the role of JVM in running a simple Java program that prints Hello World?",
        "answer": "javac compiles Hello World source into a .class file. The java launcher starts a JVM, loads and verifies the class, invokes its main method, and executes the println call. The JVM may interpret bytecode or compile hot code to native instructions.",
        "day": 1,
        "step": 24,
        "action": "D001-A12",
        "status": "introduced",
        "evidence": "career/day-001/setup/07-run.ps1"
      }
    ]
  },
  "D001-A13": {
    "time": "14:40",
    "app": "PowerShell",
    "domain": "Java foundations",
    "path": "career/day-001/setup/08-debug-classpath.ps1",
    "title": "Reproduce a class-name failure and fix it",
    "body": "# Intentional typo (extra s)\njava -cp out SurveyDiagnostics\n# Correct class name\njava -cp out SurveyDiagnostic",
    "te": "Developer గా errors రావడం normal. ఇక్కడ class name చివర extra s పెట్టడం వల్ల launcher కి expected class దొరకదు. Error చదివితే ClassNotFoundException కనిపిస్తుంది. మొదట output folder లో actual .class file పేరు check చేసి, తర్వాత command correct చేయాలి. Random గా JDK reinstall చేయడం అవసరం లేదు. ఈ చిన్న experiment debugging లో evidence-based approach నేర్పుతుంది.",
    "result": "Error: Could not find or load main class SurveyDiagnostics\nCaused by: java.lang.ClassNotFoundException: SurveyDiagnostics\nExit code: 1\nCorrect command: exit 0; diagnostic printed again.",
    "verified": true,
    "step": 26,
    "day": 1,
    "screen": "PowerShell / 08-debug-classpath.ps1",
    "questions": []
  },
  "D001-A14": {
    "time": "15:20",
    "app": "IntelliJ IDEA",
    "domain": "Environment setup",
    "path": "career/day-001/setup/09-ide-run.md",
    "title": "Compare IDE Run with terminal execution",
    "body": "Open src/SurveyDiagnostic.java.\nUse the gutter Run action beside main.\nChoose the JDK 21 run configuration.\nCompare Run tool-window output with java -cp out SurveyDiagnostic.\nInspect the module SDK and output directory if results differ.",
    "te": "Terminal లో compile చేసి run చేయడం అర్థమైంది కాబట్టి ఇప్పుడు IntelliJ లో Run action ఉపయోగించవచ్చు. IDE మనకి build, classpath, launcher setup automate చేస్తుంది. కానీ లోపల Java execution fundamentals అదే. IDE లో success వచ్చి terminal లో failure వస్తే versions లేదా classpath వేరుగా ఉన్నాయేమో check చేయాలి. IntelliJ UI replay ని actual machine లో practice చేయండి.",
    "result": "Expected: same three lines. IDE interaction not executed in the verification environment.",
    "step": 28,
    "day": 1,
    "screen": "IntelliJ IDEA / 09-ide-run.md",
    "questions": []
  },
  "D001-A15": {
    "time": "16:00",
    "app": "Workspace",
    "domain": "Orientation",
    "path": "career/day-001/05-practice.md",
    "title": "Complete the independent practice task",
    "body": "Without copying the solution first:\n1. Create a separate class named SurveyCheck.\n2. Print a different survey ID.\n3. Compile into out and run the class.\n4. Introduce a wrong class name and diagnose the error.\n5. Explain JDK, JVM and classpath in your own words.\nAcceptance: observed output and corrected failure.",
    "te": "ఇప్పటివరకు steps follow చేశాం. ఇప్పుడు same concept ని మీరే apply చేయాలి. Class name, output మార్చి compile చేసి run చేయండి. Error వస్తే వెంటనే answer చూడకుండా command, file name, classpath inspect చేయండి. ఇది independent developer గా ఎదగడానికి మొదటి చిన్న exercise. మీ actual output save చేసిన తర్వాతే practice complete అని mark చేయాలి.",
    "qs": [
      [
        5,
        "For today's Java work, I use JDK 21, javac, java, IntelliJ IDEA, PowerShell and javap. I use each for a specific purpose and would introduce additional tools only when needed."
      ]
    ],
    "step": 30,
    "day": 1,
    "screen": "Workspace / 05-practice.md",
    "questions": [
      {
        "id": 5,
        "code": "Q0005",
        "question": "Can you tell me the tools that you are familiar with while working as a Java developer?",
        "answer": "For today's Java work, I use JDK 21, javac, java, IntelliJ IDEA, PowerShell and javap. I use each for a specific purpose and would introduce additional tools only when needed.",
        "day": 1,
        "step": 30,
        "action": "D001-A15",
        "status": "introduced",
        "evidence": "career/day-001/05-practice.md"
      }
    ]
  },
  "D001-A16": {
    "time": "17:00",
    "app": "Workspace",
    "domain": "Orientation",
    "path": "career/day-001/06-handover.md",
    "title": "Record the first-day handover",
    "body": "Delivered: SurveyDiagnostic.java and reproducible compile/run steps.\nVerified reference: JDK 21 Linux compile, bytecode inspection and class-name error recovery.\nPending learner evidence: Windows setup, IntelliJ execution, independent task.\nNext: Java variables, types and survey identifiers.\nReview the linked interview questions after attempting the task.",
    "te": "రోజు చివర్లో మనం ఏం చేసాం, ఏది verify అయింది, ఇంకా ఏది pending ఉందో record చేయాలి. Code compile అవ్వడం, correct class name తో run అవ్వడం reference environment లో verify చేశాం. మీ local IDE setup మరియు independent exercise మాత్రం మీరు complete చేయాలి. రేపు variables, data types తో survey information ని model చేయడం మొదలుపెడదాం.",
    "step": 32,
    "day": 1,
    "screen": "Workspace / 06-handover.md",
    "questions": []
  }
};
window.ATSJ_DAYS=[
  {
    "day": 1,
    "title": "Graduate onboarding and Java environment",
    "start": 1,
    "end": 32,
    "actions": 16,
    "questions": 14,
    "status": "published",
    "learner": "not assessed"
  }
];

(()=>{
"use strict";
const ide=window.CODE_IDE,ds=window.ATSJ_DEMO,days=window.ATSJ_DAYS,$=id=>document.getElementById(id),host=$("toolPreview"),editor=$("editor"),right=document.querySelector(".ide"),toggle=$("toolView"),daySelect=$("dayIndex"),toolSelect=$("toolIndex"),qhost=$("interviewNow");
let enabled=true,key="";
const paths=new Map(Object.values(ds).map(d=>[d.path,d]));
daySelect.add(new Option("Working day",""));for(const d of days)daySelect.add(new Option("Day "+String(d.day).padStart(3,"0")+" · "+d.title,d.start));
daySelect.onchange=()=>{if(daySelect.value)ide.setStep(Number(daySelect.value));daySelect.value=""};
toolSelect.add(new Option("Software · jump",""));for(const app of [...new Set(Object.values(ds).map(d=>d.app))]){const g=document.createElement("optgroup");g.label=app;for(const d of Object.values(ds).filter(x=>x.app===app))g.append(new Option(d.time+" · "+d.title,d.step));toolSelect.append(g)}
toolSelect.onchange=()=>{if(toolSelect.value)ide.setStep(Number(toolSelect.value));toolSelect.value=""};
toggle.onclick=()=>{enabled=!enabled;toggle.setAttribute("aria-pressed",String(enabled));key="";render()};
function el(tag,text,cls){const x=document.createElement(tag);if(text!==undefined)x.textContent=text;if(cls)x.className=cls;return x}
function render(){
 const s=ide.state,e=ide.replay[s.step-1],b=s.selected||e?.block,d=ds[b?.lessonId]||paths.get(s.activePath)||paths.get(e?.path),now=paths.get(e?.path);
 const k=s.step+"|"+(b?.lessonId||"")+"|"+s.activePath+"|"+enabled;if(k===key)return;key=k;
 right.dataset.theme=enabled?(d?.app==="PowerShell"?"powershell":d?.app==="Workspace"?"workspace":"intellij"):"intellij";right.dataset.software=d?.app||"IntelliJ IDEA";$("dayClock").textContent=now?"Day 001 · "+now.time:"Day 001 · 09:00";
 const show=!!(enabled&&d&&b&&b.number<=s.step&&d.app!=="IntelliJ IDEA");host.hidden=!show;editor.style.visibility=show?"hidden":"";
 if(show){host.replaceChildren();const header=el("div",undefined,"toolHead");header.append(el("strong",d.app==="PowerShell"?"Windows PowerShell":"ATSJ · Engineering workspace"),el("span","REPLAY","toolTag"));host.append(header);
 const nav=el("div",undefined,"toolNav");for(const x of d.app==="PowerShell"?["Terminal","Commands","Output"]:["Day 001","Assignment","Engineering notes"])nav.append(el("span",x));host.append(nav);
 const body=el("div",undefined,"toolBody");body.append(el("div",d.time+" · "+d.screen,"toolSectionTitle"),el("h3",d.title),el("pre",d.body,"toolCode"));
 if(d.result)body.append(el("div",d.result,"toolResult"));
 body.append(el("div",d.verified?"Reference command verified with OpenJDK 21 on Linux.":"Guided replay · complete the action in your local workspace.","toolCaption"));host.append(body)}
 qhost.replaceChildren();const qs=b&&b.number<=s.step?d?.questions||[]:[];qhost.hidden=!qs.length;
 if(qs.length){const details=el("details",undefined,"qpanel");details.append(el("summary","Interview checkpoint · "+qs.length+" original question"+(qs.length===1?"":"s")));for(const q of qs){const item=el("details");item.append(el("summary",q.code+" · "+q.question),el("p","Try explaining this in your own words before revealing the answer."),el("p",q.answer));details.append(item)}const link=el("a","Open full question tracker");link.href="tracker/";link.target="_blank";link.rel="noopener";details.append(link);qhost.append(details)}
}
new MutationObserver(render).observe($("selection"),{childList:true,subtree:true,characterData:true});render();
})();
