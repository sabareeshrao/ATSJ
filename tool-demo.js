window.ATSJ_DEMO={
  "D001-A01": {
    "time": "09:00",
    "app": "Workspace",
    "domain": "Orientation",
    "path": "career/day-001/01-orientation.md",
    "title": "Start your first working day",
    "body": "# Day 001 — Graduate software developer\nTeam: Aerial Survey Engineering\nAssignment: prepare a Java workspace and run a survey diagnostic.\nScope: local development only.\nDeliverable: JDK verification, IDE project, executable Java class and setup notes.",
    "te": "మొదటి రోజు మనం team లో ఏం చేయాలో అర్థం చేసుకుందాం. Workspace అంటే source code, configuration, output files ఉండే directory. Diagnostic అంటే ఒక చిన్న program ద్వారా ఒక component పని చేస్తోందా పరీక్షించడం. JDK అంటే Java Development Kit; compiler, runtime tools అందులో ఉంటాయి. IDE అంటే code రాయడానికి, run చేయడానికి ఉపయోగించే development environment.\n\nఈరోజు Java tools ఉన్నాయా చూడటం, project తయారు చేయటం, class రాయటం, compile చేసి run చేయటం మన పనులు. Compile అంటే source code ని JVM చదవగల bytecode గా మార్చడం. Run అంటే ఆ instructions execute చేయడం. Local development అంటే మన machine మీద మాత్రమే; production అంటే customers ఉపయోగించే environment. ఇప్పటికి cloud లేదా database access అవసరం లేదు.\n\nDeliverable అంటే team కి చూపించగల result: source file, commands, output, error వస్తే correction. Reference run మరియు మీరు independently చేసే run వేర్వేరు. రోజంతా ప్రతి command ఎందుకు ఇచ్చాం, ఏ output వచ్చింది అనే evidence తో ముందుకు వెళ్తాం.",
    "step": 1,
    "day": 1,
    "screen": "Workspace / 01-orientation.md",
    "questions": [],
    "qs": []
  },
  "D001-A02": {
    "time": "09:20",
    "app": "Workspace",
    "domain": "Orientation",
    "path": "career/day-001/02-system-overview.md",
    "title": "Understand the aerial survey platform",
    "body": "Aerial imagery → storage → processing → metadata → REST API → web map\nExample project: SUR-101 (sample data)\nEngineering team builds the services and user-facing application.\nFirst task: local Java diagnostic only.",
    "te": "ఈ flow ని ఎడమ నుంచి కుడికి చదవండి. Aerial imagery అంటే పై నుంచి తీసిన images. Storage అంటే files ఉంచే system. Processing అంటే వాటి నుంచి అవసరమైన information తయారు చేసే పని. Metadata అంటే image itself కాకుండా దాని గురించి survey ID, image count, bytes, location లాంటి information. SUR-101 అనే identifier ఒక survey ని గుర్తిస్తుంది.\n\nREST API అనేది HTTP ద్వారా software components data exchange చేసుకునే interface. Web map అంటే browser లో user location, imagery information చూసే భాగం. Java backend metadata ని validate చేసి, storage నుంచి data retrieve చేసి frontend కి అందించవచ్చు. ఈరోజు API build చేయడం లేదు; మొదట Java program run అయ్యే foundation సిద్ధం చేస్తున్నాం. తరువాత ప్రతి feature ఈ flow లో ఎక్కడ ఉపయోగపడుతుందో చూడవచ్చు.",
    "step": 2,
    "day": 1,
    "screen": "Workspace / 02-system-overview.md",
    "questions": [],
    "qs": []
  },
  "D001-A03": {
    "time": "09:45",
    "app": "Workspace",
    "domain": "Java foundations",
    "path": "career/day-001/03-java-platform.md",
    "title": "Understand Java's role in the backend",
    "body": "Java: static typing, JVM portability, mature ecosystem and tooling.\nTrade-offs: memory footprint, startup time, runtime tuning and verbosity.\nSpring Boot and distributed services will be introduced later.\nDay 001 needs only plain Java.",
    "te": "Static typing అంటే compiler కి variable ఏ type value ఉంచుతుందో ముందే తెలుస్తుంది. ఉదాహరణకు int count = 120; లో int integer type, count పేరు, = assignment operator, 120 value, ; statement ముగింపు. అదే count కి \"SUR-101\" assign చేస్తే type mismatch; compiler execution ముందే error చూపిస్తుంది.\n\nJava source ని javac bytecode గా compile చేస్తుంది. Bytecode Windows executable కాదు; compatible JVM చదవగల instructions. వేర్వేరు OS లకు JVM implementations ఉంటాయి కాబట్టి same class file run కావచ్చు; platform-specific dependencies ఉంటే portability పరిమితం. Ecosystem అంటే libraries, testing tools, IDE support. JVM startup time, memory footprint వంటి trade-offs ఉంటాయి. Spring Boot framework ని తరువాత introduce చేస్తాం. ఇప్పుడు syntax, compile/run basics లేకుండా framework కి వెళ్లకూడదు.",
    "qs": [
      [
        1,
        "Java offers static typing, portability across compatible JVMs, mature enterprise libraries and strong tooling. Trade-offs include memory footprint, startup time, runtime tuning and verbosity in some designs. Select the language based on the workload and team requirements."
      ]
    ],
    "step": 3,
    "day": 1,
    "screen": "Workspace / 03-java-platform.md",
    "questions": [
      {
        "id": 1,
        "code": "Q0001",
        "question": "What are the advantages and disadvantages of using Java for Enterprise-level development?",
        "answer": "Java offers static typing, portability across compatible JVMs, mature enterprise libraries and strong tooling. Trade-offs include memory footprint, startup time, runtime tuning and verbosity in some designs. Select the language based on the workload and team requirements.",
        "day": 1,
        "step": 3,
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
    "te": "PowerShell అంటే Windows లో commands type చేసి operating system తో మాట్లాడే shell. Command name తర్వాత arguments లేదా options వస్తాయి. ఇప్పుడు install చేయడానికి ముందు ఉన్న tools ఏవో inspect చేస్తున్నాం.\n\nGet-Command java,javac -ErrorAction SilentlyContinue\nGet-Command అనేది PowerShell command discovery cmdlet. java,javac మధ్య comma రెండు command names ని list గా ఇస్తుంది. java program launcher; javac compiler. -ErrorAction parameter కి SilentlyContinue value ఇస్తే non-terminating error display suppress అవుతుంది; missing command install కాదు. Output లో CommandType Application అంటే executable; Name దాని పేరు; Source పూర్తి path.\n\njava -version\njava executable ని call చేసి -version option తో runtime version అడుగుతున్నాం. ఇది మన program execute చేయదు. Version information stderr లో print కావచ్చు; అది తప్పనిసరిగా error కాదు.\n\njavac -version\nCompiler version అడుగుతున్నాం. Launcher, compiler ఒకే target JDK నుంచి వస్తున్నాయా compare చేయాలి.\n\nwhere.exe java / where.exe javac\nwhere.exe Windows executable locator. .exe పెట్టడం వల్ల PowerShell where alias తో confusion ఉండదు. PATH అనే directory list ద్వారా matching executable paths చూపిస్తుంది. Multiple paths ఉంటే order ముఖ్యం.\n\nWindows example లో JDK 17 కనిపిస్తోంది; target 21 కాదు. Linux reference లో 21.0.12.1 వచ్చింది; అది మీ Windows machine result కాదు. Next step లో JDK 21 select చేసి అదే checks చేయబోతున్నాం.",
    "result": "[Windows PowerShell example (not executed)]\nGet-Command java,javac -ErrorAction SilentlyContinue\nCommandType  Name       Source\n-----------  ----       ------\nApplication  java.exe   C:\\Program Files\\Java\\jdk-17\\bin\\java.exe\nApplication  javac.exe  C:\\Program Files\\Java\\jdk-17\\bin\\javac.exe\n\n[Windows PowerShell example (not executed)]\njava -version\nopenjdk version \"17.0.16\"\n\n[Windows PowerShell example (not executed)]\njavac -version\njavac 17.0.16\n\n[Windows PowerShell example (not executed)]\nwhere.exe java\nC:\\Program Files\\Java\\jdk-17\\bin\\java.exe\nExit code: 0\n\n[Windows PowerShell example (not executed)]\nwhere.exe javac\nC:\\Program Files\\Java\\jdk-17\\bin\\javac.exe\nExit code: 0\n\n[Verified reference]\ncommand -v java; command -v javac\n/usr/bin/java\n/usr/bin/javac\nExit code: 0\n\n[Verified reference]\njava -version\nopenjdk version \"21.0.12.1\" 2026-08-18\nOpenJDK Runtime Environment (build 21.0.12.1+1-1-deb13u1-Debian)\nOpenJDK 64-Bit Server VM (build 21.0.12.1+1-1-deb13u1-Debian, mixed mode, sharing)\nExit code: 0\n\n[Verified reference]\njavac -version\njavac 21.0.12.1\nExit code: 0",
    "step": 4,
    "day": 1,
    "screen": "PowerShell / 01-check-java.ps1",
    "questions": [],
    "qs": [],
    "responses": [
      {
        "command": "Get-Command java,javac -ErrorAction SilentlyContinue",
        "output": "CommandType  Name       Source\n-----------  ----       ------\nApplication  java.exe   C:\\Program Files\\Java\\jdk-17\\bin\\java.exe\nApplication  javac.exe  C:\\Program Files\\Java\\jdk-17\\bin\\javac.exe",
        "exit": null,
        "platform": "Windows PowerShell example (not executed)",
        "verified": false
      },
      {
        "command": "java -version",
        "output": "openjdk version \"17.0.16\"",
        "exit": null,
        "platform": "Windows PowerShell example (not executed)",
        "verified": false
      },
      {
        "command": "javac -version",
        "output": "javac 17.0.16",
        "exit": null,
        "platform": "Windows PowerShell example (not executed)",
        "verified": false
      },
      {
        "command": "where.exe java",
        "output": "C:\\Program Files\\Java\\jdk-17\\bin\\java.exe",
        "exit": 0,
        "platform": "Windows PowerShell example (not executed)",
        "verified": false
      },
      {
        "command": "where.exe javac",
        "output": "C:\\Program Files\\Java\\jdk-17\\bin\\javac.exe",
        "exit": 0,
        "platform": "Windows PowerShell example (not executed)",
        "verified": false
      },
      {
        "command": "command -v java; command -v javac",
        "output": "/usr/bin/java\n/usr/bin/javac",
        "exit": 0,
        "platform": "Linux / OpenJDK 21",
        "verified": true
      },
      {
        "command": "java -version",
        "output": "openjdk version \"21.0.12.1\" 2026-08-18\nOpenJDK Runtime Environment (build 21.0.12.1+1-1-deb13u1-Debian)\nOpenJDK 64-Bit Server VM (build 21.0.12.1+1-1-deb13u1-Debian, mixed mode, sharing)",
        "exit": 0,
        "platform": "Linux / OpenJDK 21",
        "verified": true
      },
      {
        "command": "javac -version",
        "output": "javac 21.0.12.1",
        "exit": 0,
        "platform": "Linux / OpenJDK 21",
        "verified": true
      }
    ],
    "verified": false
  },
  "D001-A05": {
    "time": "10:30",
    "app": "Workspace",
    "domain": "Java foundations",
    "path": "career/day-001/04-jdk-jvm.md",
    "title": "Understand JDK, runtime and JVM",
    "body": "JDK = compiler, development tools and runtime components\njavac: .java → .class (bytecode)\nJVM: loads, verifies and executes bytecode\nRuntime environment: JVM and supporting libraries\nCompatible JVM implementations exist for different platforms.\nSeparate JRE packaging varies by Java distribution.",
    "te": "java, javac relationship అర్థం చేసుకుందాం. JDK అంటే Java Development Kit: compiler, inspection tools మరియు runtime components. SurveyDiagnostic.java readable source file. javac దాన్ని చదివి syntax, types check చేస్తుంది; valid అయితే SurveyDiagnostic.class అనే binary bytecode file తయారు చేస్తుంది.\n\nJVM అంటే Java Virtual Machine. java launcher JVM ప్రారంభించి class ని load, verify, execute చేస్తుంది. JVM instructions interpret చేయవచ్చు; frequently executed code ని JIT compiler machine code గా మార్చవచ్చు. JRE అంటే runtime environment concept: JVM మరియు standard libraries. Modern distributions లో separate JRE download ఉండాల్సిందే అనే rule లేదు.\n\nCompile error అంటే source నుంచి class తయారవ్వలేదు; runtime error అంటే execution సమయంలో failure. Developer గా రెండింటి tools కావాలి కాబట్టి JDK select చేస్తున్నాం.",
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
    "step": 5,
    "day": 1,
    "screen": "Workspace / 04-jdk-jvm.md",
    "questions": [
      {
        "id": 12,
        "code": "Q0012",
        "question": "What is the role of the JVM in making Java platform-independent?",
        "answer": "Java compiles to JVM bytecode. A compatible JVM on each platform executes that bytecode, provided the Java version and dependencies are compatible.",
        "day": 1,
        "step": 5,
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
        "step": 5,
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
        "step": 5,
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
    "te": "ముందు step లో Java version inspect చేశాం. ఇప్పుడు installed JDK 21 ని select చేసే Windows example. # తో మొదలయ్యే lines comments; execute కావు.\n\n$env:JAVA_HOME = 'C:\\Program Files\\Java\\jdk-21'\n$env: current PowerShell process environment variable access syntax. JAVA_HOME JDK root directory convention. = assignment. Single quotes లో path literal text గా ఉంటుంది; spaces ఉన్నా ఒకే string. ఈ command JDK install చేయదు, variable మాత్రమే set చేస్తుంది. Silent response సాధారణం.\n\n$env:Path = \"$env:JAVA_HOME\\bin;$env:Path\"\nDouble quotes లో variable values expand అవుతాయి. JAVA_HOME తర్వాత \\bin అంటే executable directory. Semicolon Windows PATH separator. కొత్త bin ని పాత Path కంటే ముందు పెడుతున్నాం; పాత entries retain చేయడానికి చివర $env:Path వాడాం. Current shell మరియు child processes కి మాత్రమే change; permanent system setting కాదు.\n\nTest-Path \"$env:JAVA_HOME\\bin\\javac.exe\"\nTest-Path file ఉందా అని True/False ఇస్తుంది. False అయితే path తప్పు లేదా installation లేదు. java -version, javac -version రెండూ major version 21 చూపాలి; where.exe java లో 21 path ముందుండాలి. Windows example 21.0.8, Linux reference 21.0.12.1; exact builds వేరైనా target major version 21. మీ path actual installation కి match చేయండి.",
    "result": "[Windows PowerShell example (not executed)]\n$env:JAVA_HOME = 'C:\\Program Files\\Java\\jdk-21'\n(No stdout/stderr)\n\n[Windows PowerShell example (not executed)]\n$env:Path = \"$env:JAVA_HOME\\bin;$env:Path\"\n(No stdout/stderr)\n\n[Windows PowerShell example (not executed)]\nTest-Path \"$env:JAVA_HOME\\bin\\javac.exe\"\nTrue\n\n[Windows PowerShell example (not executed)]\njava -version\nopenjdk version \"21.0.8\"\n\n[Windows PowerShell example (not executed)]\njavac -version\njavac 21.0.8\n\n[Windows PowerShell example (not executed)]\nwhere.exe java\nC:\\Program Files\\Java\\jdk-21\\bin\\java.exe\nC:\\Program Files\\Java\\jdk-17\\bin\\java.exe\nExit code: 0\n\n[Verified reference]\njava -version\nopenjdk version \"21.0.12.1\" 2026-08-18\nOpenJDK Runtime Environment (build 21.0.12.1+1-1-deb13u1-Debian)\nOpenJDK 64-Bit Server VM (build 21.0.12.1+1-1-deb13u1-Debian, mixed mode, sharing)\nExit code: 0\n\n[Verified reference]\njavac -version\njavac 21.0.12.1\nExit code: 0",
    "qs": [
      [
        13,
        "Yes. Multiple JDKs can be installed in separate directories. Select the desired version with JAVA_HOME, PATH, an explicit executable path or the IDE project SDK; check java -version and javac -version."
      ]
    ],
    "step": 6,
    "day": 1,
    "screen": "PowerShell / 02-select-jdk.ps1",
    "questions": [
      {
        "id": 13,
        "code": "Q0013",
        "question": "Can a machine have multiple versions of JDK or JRE installed?",
        "answer": "Yes. Multiple JDKs can be installed in separate directories. Select the desired version with JAVA_HOME, PATH, an explicit executable path or the IDE project SDK; check java -version and javac -version.",
        "day": 1,
        "step": 6,
        "action": "D001-A06",
        "status": "introduced",
        "evidence": "career/day-001/setup/02-select-jdk.ps1"
      }
    ],
    "responses": [
      {
        "command": "$env:JAVA_HOME = 'C:\\Program Files\\Java\\jdk-21'",
        "output": "",
        "exit": null,
        "platform": "Windows PowerShell example (not executed)",
        "verified": false
      },
      {
        "command": "$env:Path = \"$env:JAVA_HOME\\bin;$env:Path\"",
        "output": "",
        "exit": null,
        "platform": "Windows PowerShell example (not executed)",
        "verified": false
      },
      {
        "command": "Test-Path \"$env:JAVA_HOME\\bin\\javac.exe\"",
        "output": "True",
        "exit": null,
        "platform": "Windows PowerShell example (not executed)",
        "verified": false
      },
      {
        "command": "java -version",
        "output": "openjdk version \"21.0.8\"",
        "exit": null,
        "platform": "Windows PowerShell example (not executed)",
        "verified": false
      },
      {
        "command": "javac -version",
        "output": "javac 21.0.8",
        "exit": null,
        "platform": "Windows PowerShell example (not executed)",
        "verified": false
      },
      {
        "command": "where.exe java",
        "output": "C:\\Program Files\\Java\\jdk-21\\bin\\java.exe\nC:\\Program Files\\Java\\jdk-17\\bin\\java.exe",
        "exit": 0,
        "platform": "Windows PowerShell example (not executed)",
        "verified": false
      },
      {
        "command": "java -version",
        "output": "openjdk version \"21.0.12.1\" 2026-08-18\nOpenJDK Runtime Environment (build 21.0.12.1+1-1-deb13u1-Debian)\nOpenJDK 64-Bit Server VM (build 21.0.12.1+1-1-deb13u1-Debian, mixed mode, sharing)",
        "exit": 0,
        "platform": "Linux / OpenJDK 21",
        "verified": true
      },
      {
        "command": "javac -version",
        "output": "javac 21.0.12.1",
        "exit": 0,
        "platform": "Linux / OpenJDK 21",
        "verified": true
      }
    ],
    "verified": false
  },
  "D001-A07": {
    "time": "11:20",
    "app": "IntelliJ IDEA",
    "domain": "Environment setup",
    "path": "career/day-001/setup/03-ide.md",
    "title": "Create an IntelliJ Java project",
    "body": "New Project → Java\nProject name: atsj-local\nLocation: career/project\nBuild system: IntelliJ (no Maven yet)\nJDK: installed JDK 21\nSource folder: src\nProject Structure → Project SDK → 21\nVerify terminal: java -version",
    "te": "IDE అంటే Integrated Development Environment: file explorer, editor, syntax highlighting, completion, debugger, run configuration అన్నీ ఒకచోట. IntelliJ లో New Project → Java అంటే Java template select చేస్తున్నాం. Project name atsj-local display name; Location career/project disk directory.\n\nBuild system IntelliJ ఎంచుకుంటే ఇప్పటికి Maven/Gradle అవసరం లేదు. JDK dropdown లో installed JDK 21 ఎంచుకోవాలి. SDK అంటే project కి compiler/runtime libraries ఇచ్చే kit. src folder source root గా ఉంటే Java files ని IDE source గా గుర్తిస్తుంది.\n\nProject Structure → Project SDK లో 21 verify చేయండి. IDE SDK, terminal PATH independent settings; terminal 17 చూపిస్తూ IDE 21 వాడవచ్చు. ఈ IDE procedure representative guide, live interaction కాదు. Local project setup చేసిన తరువాత first class రాయడానికి సిద్ధం.",
    "qs": [
      [
        6,
        "I use IntelliJ IDEA with JDK 21 for this Java project. Its editor, debugger, run configurations and terminal support the workflow; Eclipse and other IDEs are alternatives."
      ],
      [
        7,
        "I use IntelliJ IDEA with JDK 21 for this Java project. Its editor, debugger, run configurations and terminal support the workflow; Eclipse and other IDEs are alternatives."
      ],
      [
        8,
        "I use IntelliJ IDEA with JDK 21 for this Java project. Its editor, debugger, run configurations and terminal support the workflow; Eclipse and other IDEs are alternatives."
      ]
    ],
    "step": 7,
    "day": 1,
    "screen": "IntelliJ IDEA / 03-ide.md",
    "questions": [
      {
        "id": 6,
        "code": "Q0006",
        "question": "Which editor are you using?",
        "answer": "I use IntelliJ IDEA with JDK 21 for this Java project. Its editor, debugger, run configurations and terminal support the workflow; Eclipse and other IDEs are alternatives.",
        "day": 1,
        "step": 7,
        "action": "D001-A07",
        "status": "introduced",
        "evidence": "career/day-001/setup/03-ide.md",
        "answerGroup": 6
      },
      {
        "id": 7,
        "code": "Q0007",
        "question": "Which editor do you use for your current project?",
        "answer": "I use IntelliJ IDEA with JDK 21 for this Java project. Its editor, debugger, run configurations and terminal support the workflow; Eclipse and other IDEs are alternatives.",
        "day": 1,
        "step": 7,
        "action": "D001-A07",
        "status": "introduced",
        "evidence": "career/day-001/setup/03-ide.md",
        "answerGroup": 6
      },
      {
        "id": 8,
        "code": "Q0008",
        "question": "Do you use Eclipse, IntelliJ, or another IDE?",
        "answer": "I use IntelliJ IDEA with JDK 21 for this Java project. Its editor, debugger, run configurations and terminal support the workflow; Eclipse and other IDEs are alternatives.",
        "day": 1,
        "step": 7,
        "action": "D001-A07",
        "status": "introduced",
        "evidence": "career/day-001/setup/03-ide.md",
        "answerGroup": 6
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
    "te": "Shortcut అంటే mouse menu బదులు keyboard combination. Shift రెండుసార్లు press చేస్తే Search Everywhere తెరుచుకుంటుంది; class లేదా action పేరు type చేయవచ్చు. Ctrl+Shift+N అంటే Ctrl, Shift hold చేసి N press చేయడం; Go to File. Ctrl+Alt+L formatter indentation, spacing సరిచేస్తుంది, logic మార్చడం కాదు.\n\nCtrl+/ line comment toggle చేస్తుంది. Java లో // తర్వాత text compiler ignore చేస్తుంది. Alt+Enter cursor దగ్గర quick-fix suggestions చూపిస్తుంది; ప్రతి suggestion business requirement కి correct అనుకోవద్దు, preview చదవాలి. Settings → Keymap లో local mapping చూడండి; OS/customization బట్టి మారవచ్చు. ఈ shortcuts తరువాత multiple files మధ్య navigate చేయడానికి ఉపయోగపడతాయి.",
    "qs": [
      [
        9,
        "Common IntelliJ IDEA Windows default-keymap shortcuts: Ctrl+Space for completion, Ctrl+B for declaration, Ctrl+Alt+L for reformatting, Shift+F10 to run and Shift+F9 to debug."
      ],
      [
        10,
        "Common IntelliJ IDEA Windows default-keymap shortcuts: Ctrl+Space for completion, Ctrl+B for declaration, Ctrl+Alt+L for reformatting, Shift+F10 to run and Shift+F9 to debug."
      ]
    ],
    "step": 8,
    "day": 1,
    "screen": "IntelliJ IDEA / 04-navigation.md",
    "questions": [
      {
        "id": 9,
        "code": "Q0009",
        "question": "Can you tell me a few shortcuts of IntelliJ?",
        "answer": "Common IntelliJ IDEA Windows default-keymap shortcuts: Ctrl+Space for completion, Ctrl+B for declaration, Ctrl+Alt+L for reformatting, Shift+F10 to run and Shift+F9 to debug.",
        "day": 1,
        "step": 8,
        "action": "D001-A08",
        "status": "introduced",
        "evidence": "career/day-001/setup/04-navigation.md",
        "answerGroup": 9
      },
      {
        "id": 10,
        "code": "Q0010",
        "question": "Which IntelliJ IDEA Keyboard Shortcuts do you commonly use?",
        "answer": "Common IntelliJ IDEA Windows default-keymap shortcuts: Ctrl+Space for completion, Ctrl+B for declaration, Ctrl+Alt+L for reformatting, Shift+F10 to run and Shift+F9 to debug.",
        "day": 1,
        "step": 8,
        "action": "D001-A08",
        "status": "introduced",
        "evidence": "career/day-001/setup/04-navigation.md",
        "answerGroup": 9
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
    "te": "ఇప్పుడు source, output directories విడిగా ఉంచుదాం. # From the repository root comment current directory గురించి చెబుతుంది.\n\nNew-Item -ItemType Directory -Force -Path career/project/src\nNew-Item కొత్త item create చేసే PowerShell cmdlet. -ItemType Directory folder create చేయాలి అని చెబుతుంది. -Path relative path: current folder నుంచి career/project/src. -Force వల్ల directory ఇప్పటికే ఉన్నా పని కొనసాగించవచ్చు; existing project delete చేయడం కాదు.\n\nSet-Location career/project\nCurrent working directory మార్చుతుంది. Success అయితే సాధారణంగా text output ఉండదు. తరువాత relative paths ఇక్కడి నుంచి resolve అవుతాయి. New-Item ... -Path out ఇప్పుడు career/project/out create చేస్తుంది.\n\nGet-ChildItem current directory contents list చేస్తుంది. Windows example లో d----- directory indicator; src, out పేర్లు కనిపిస్తాయి. src లో .java source files, out లో .class files. ఈ separation వల్ల generated artifacts ని source తో confuse చేయం. Next javac command లో రెండూ paths వాడతాం.",
    "result": "[Windows PowerShell example (not executed)]\nNew-Item -ItemType Directory -Force -Path career/project/src\n    Directory: C:\\ATSJ\\career\\project\nMode     Name\n----     ----\nd-----   src\n\n[Windows PowerShell example (not executed)]\nSet-Location career/project\n(No stdout/stderr)\n\n[Windows PowerShell example (not executed)]\nNew-Item -ItemType Directory -Force -Path out\n    Directory: C:\\ATSJ\\career\\project\nMode     Name\n----     ----\nd-----   out\n\n[Windows PowerShell example (not executed)]\nGet-ChildItem\n    Directory: C:\\ATSJ\\career\\project\nMode     Name\n----     ----\nd-----   out\nd-----   src",
    "step": 9,
    "day": 1,
    "screen": "PowerShell / 05-create-workspace.ps1",
    "questions": [],
    "qs": [],
    "responses": [
      {
        "command": "New-Item -ItemType Directory -Force -Path career/project/src",
        "output": "    Directory: C:\\ATSJ\\career\\project\nMode     Name\n----     ----\nd-----   src",
        "exit": null,
        "platform": "Windows PowerShell example (not executed)",
        "verified": false
      },
      {
        "command": "Set-Location career/project",
        "output": "",
        "exit": null,
        "platform": "Windows PowerShell example (not executed)",
        "verified": false
      },
      {
        "command": "New-Item -ItemType Directory -Force -Path out",
        "output": "    Directory: C:\\ATSJ\\career\\project\nMode     Name\n----     ----\nd-----   out",
        "exit": null,
        "platform": "Windows PowerShell example (not executed)",
        "verified": false
      },
      {
        "command": "Get-ChildItem",
        "output": "    Directory: C:\\ATSJ\\career\\project\nMode     Name\n----     ----\nd-----   out\nd-----   src",
        "exit": null,
        "platform": "Windows PowerShell example (not executed)",
        "verified": false
      }
    ],
    "verified": false
  },
  "D001-A10": {
    "time": "13:15",
    "app": "IntelliJ IDEA",
    "domain": "Java foundations",
    "path": "career/project/src/SurveyDiagnostic.java",
    "title": "Write the first executable Java class",
    "body": "public class SurveyDiagnostic {\n    public static void main(String[] args) {\n        System.out.println(\"ATSJ local diagnostic\");\n        System.out.println(\"Survey ID: SUR-101\");\n        System.out.println(\"Environment: READY\");\n    }\n}",
    "te": "మన first Java program ని ప్రతి token తో చదువుదాం.\n\npublic class SurveyDiagnostic {\npublic access modifier: ఈ class ఇతర code నుంచి accessible. class keyword కొత్త type declaration. SurveyDiagnostic class పేరు; public top-level class పేరు SurveyDiagnostic.java file తో exact match కావాలి. { class body ప్రారంభం. Java case-sensitive.\n\npublic static void main(String[] args) {\npublic launcher access; static అంటే class కి చెందిన method, object create చేయకుండానే call చేయవచ్చు. void అంటే return value లేదు. main conventional Java 21 entry method పేరు. ( ) లో parameters. String[] అంటే String values array; args parameter పేరు, command-line arguments అందులో వస్తాయి. ఇప్పటికి args ఉపయోగించట్లేదు. { method body మొదలు.\n\nSystem.out.println(\"ATSJ local diagnostic\");\nSystem standard library class; dot (.) member access. out standard output PrintStream; println method text print చేసి newline ఇస్తుంది. Double quotes String literal; quotes output లో రావు. Parentheses లో method argument, ; statement ముగింపు. మిగతా రెండు println statements survey ID, status print చేస్తాయి; వరుసగా execute అవుతాయి.\n\nచివరి } } method, class close చేస్తాయి. Brace/semicolon మరిచితే compile error. READY అనేది మనం print చేసిన text; real cloud health check కాదు. Next compile చేసి output చూద్దాం.",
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
    "step": 10,
    "day": 1,
    "screen": "IntelliJ IDEA / SurveyDiagnostic.java",
    "questions": [
      {
        "id": 17,
        "code": "Q0017",
        "question": "Can you explain public static void main(String[] args) and why each term is used?",
        "answer": "In the conventional Java 21 entry point, public makes the method accessible, static allows invocation without an instance, void declares no return value, main is the entry method name, and String[] args holds command-line arguments.",
        "day": 1,
        "step": 10,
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
        "step": 10,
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
    "te": "javac -d out src/SurveyDiagnostic.java\njavac compiler executable; -d output directory option, out దాని argument. src/SurveyDiagnostic.java source path. Compiler syntax/types check చేసి out లో SurveyDiagnostic.class తయారు చేస్తుంది. Exit 0, class file evidence; successful compiler stdout silent కావచ్చు.\n\nGet-ChildItem out Windows directory listing; Linux ls -1 out equivalent. .class binary bytecode file, source text కాదు.\n\njavap -classpath out -c SurveyDiagnostic\njavap class disassembler; -classpath out search directory; -c method bytecode instructions చూపించు; SurveyDiagnostic class name, extension లేదు. Output లో constructor: aload_0 object reference load, invokespecial Object constructor call. main లో getstatic System.out load, ldc string constant operand stack మీద push, invokevirtual println invoke. Offset 24 return. Numbers bytecode offsets, source line numbers కాదు; # numbers constant-pool references. మూడు println statements ఎలా instructions అయ్యాయో ఇప్పుడు actual bytecode లో చూడవచ్చు.",
    "result": "[Verified reference]\njavac -d out src/SurveyDiagnostic.java\n(No stdout/stderr)\nExit code: 0\n\n[Windows PowerShell example (not executed)]\nGet-ChildItem out\n    Directory: C:\\ATSJ\\career\\project\\out\nMode     Name\n----     ----\n-a----   SurveyDiagnostic.class\n\n[Verified reference]\nls -1 out\nSurveyDiagnostic.class\nExit code: 0\n\n[Verified reference]\njavap -classpath out -c SurveyDiagnostic\nCompiled from \"SurveyDiagnostic.java\"\npublic class SurveyDiagnostic {\n  public SurveyDiagnostic();\n    Code:\n       0: aload_0\n       1: invokespecial #1                  // Method java/lang/Object.\"<init>\":()V\n       4: return\n\n  public static void main(java.lang.String[]);\n    Code:\n       0: getstatic     #7                  // Field java/lang/System.out:Ljava/io/PrintStream;\n       3: ldc           #13                 // String ATSJ local diagnostic\n       5: invokevirtual #15                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V\n       8: getstatic     #7                  // Field java/lang/System.out:Ljava/io/PrintStream;\n      11: ldc           #21                 // String Survey ID: SUR-101\n      13: invokevirtual #15                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V\n      16: getstatic     #7                  // Field java/lang/System.out:Ljava/io/PrintStream;\n      19: ldc           #23                 // String Environment: READY\n      21: invokevirtual #15                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V\n      24: return\n}\nExit code: 0",
    "verified": false,
    "step": 11,
    "day": 1,
    "screen": "PowerShell / 06-compile.ps1",
    "questions": [],
    "qs": [],
    "responses": [
      {
        "command": "javac -d out src/SurveyDiagnostic.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21",
        "verified": true
      },
      {
        "command": "Get-ChildItem out",
        "output": "    Directory: C:\\ATSJ\\career\\project\\out\nMode     Name\n----     ----\n-a----   SurveyDiagnostic.class",
        "exit": null,
        "platform": "Windows PowerShell example (not executed)",
        "verified": false
      },
      {
        "command": "ls -1 out",
        "output": "SurveyDiagnostic.class",
        "exit": 0,
        "platform": "Linux / OpenJDK 21",
        "verified": true
      },
      {
        "command": "javap -classpath out -c SurveyDiagnostic",
        "output": "Compiled from \"SurveyDiagnostic.java\"\npublic class SurveyDiagnostic {\n  public SurveyDiagnostic();\n    Code:\n       0: aload_0\n       1: invokespecial #1                  // Method java/lang/Object.\"<init>\":()V\n       4: return\n\n  public static void main(java.lang.String[]);\n    Code:\n       0: getstatic     #7                  // Field java/lang/System.out:Ljava/io/PrintStream;\n       3: ldc           #13                 // String ATSJ local diagnostic\n       5: invokevirtual #15                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V\n       8: getstatic     #7                  // Field java/lang/System.out:Ljava/io/PrintStream;\n      11: ldc           #21                 // String Survey ID: SUR-101\n      13: invokevirtual #15                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V\n      16: getstatic     #7                  // Field java/lang/System.out:Ljava/io/PrintStream;\n      19: ldc           #23                 // String Environment: READY\n      21: invokevirtual #15                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V\n      24: return\n}",
        "exit": 0,
        "platform": "Linux / OpenJDK 21",
        "verified": true
      }
    ]
  },
  "D001-A12": {
    "time": "14:10",
    "app": "PowerShell",
    "domain": "Java foundations",
    "path": "career/day-001/setup/07-run.ps1",
    "title": "Run the first diagnostic",
    "body": "# From career/project\njava -cp out SurveyDiagnostic",
    "te": "java -cp out SurveyDiagnostic\njava launcher. -cp అంటే -classpath short form; out లో class files వెతకమని చెబుతుంది. SurveyDiagnostic class name; package లేదు కాబట్టి simple name. .java/.class extension ఇవ్వకూడదు.\n\nJVM class ని load చేసి main(String[] args) invoke చేస్తుంది. మొదటి println ATSJ local diagnostic, రెండో Survey ID: SUR-101, మూడో Environment: READY print చేస్తాయి. println newline వల్ల మూడు separate lines. Exit 0 normal completion.\n\njavac source నుంచి bytecode తయారు చేసింది; java bytecode execute చేసింది. Output READY మన text మాత్రమే, external services check కాదు. ఇప్పుడు deliberately class name తప్పు పెట్టి error చదవడం నేర్చుకుందాం.",
    "result": "[Verified reference]\njava -cp out SurveyDiagnostic\nATSJ local diagnostic\nSurvey ID: SUR-101\nEnvironment: READY\nExit code: 0",
    "verified": true,
    "qs": [
      [
        15,
        "javac compiles Hello World source into a .class file. The java launcher starts a JVM, loads and verifies the class, invokes its main method, and executes the println call. The JVM may interpret bytecode or compile hot code to native instructions."
      ]
    ],
    "step": 12,
    "day": 1,
    "screen": "PowerShell / 07-run.ps1",
    "questions": [
      {
        "id": 15,
        "code": "Q0015",
        "question": "If you were explaining to new developers how Java code executes, how would you describe the role of JVM in running a simple Java program that prints Hello World?",
        "answer": "javac compiles Hello World source into a .class file. The java launcher starts a JVM, loads and verifies the class, invokes its main method, and executes the println call. The JVM may interpret bytecode or compile hot code to native instructions.",
        "day": 1,
        "step": 12,
        "action": "D001-A12",
        "status": "introduced",
        "evidence": "career/day-001/setup/07-run.ps1"
      }
    ],
    "responses": [
      {
        "command": "java -cp out SurveyDiagnostic",
        "output": "ATSJ local diagnostic\nSurvey ID: SUR-101\nEnvironment: READY",
        "exit": 0,
        "platform": "Linux / OpenJDK 21",
        "verified": true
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
    "te": "మొదటి command java -cp out SurveyDiagnostics లో extra s ఉంది. Launcher out లో SurveyDiagnostics class కోసం చూస్తుంది; actual పేరు SurveyDiagnostic. Error: Could not find or load main class అంటే requested entry class load కాలేదు. Caused by: java.lang.ClassNotFoundException failure type; exit 1 unsuccessful completion. ఇది source compile error కాదు.\n\nDebug చేసేటప్పుడు out లో class ఉందా? class name case exact గా match అవుతుందా? -cp సరైన directoryనా? అని check చేయండి. ఈ case లో source recompile అవసరం లేదు; command name మాత్రమే తప్పు.\n\njava -cp out SurveyDiagnostic తో extra s తీసేశాం. మూడు diagnostic lines, exit 0 వచ్చాయి. Failure layer గుర్తించి smallest correction చేయడం real debugging habit.",
    "result": "[Verified reference]\njava -cp out SurveyDiagnostics\nError: Could not find or load main class SurveyDiagnostics\nCaused by: java.lang.ClassNotFoundException: SurveyDiagnostics\nExit code: 1\n\n[Verified reference]\njava -cp out SurveyDiagnostic\nATSJ local diagnostic\nSurvey ID: SUR-101\nEnvironment: READY\nExit code: 0",
    "verified": true,
    "step": 13,
    "day": 1,
    "screen": "PowerShell / 08-debug-classpath.ps1",
    "questions": [],
    "qs": [],
    "responses": [
      {
        "command": "java -cp out SurveyDiagnostics",
        "output": "Error: Could not find or load main class SurveyDiagnostics\nCaused by: java.lang.ClassNotFoundException: SurveyDiagnostics",
        "exit": 1,
        "platform": "Linux / OpenJDK 21",
        "verified": true
      },
      {
        "command": "java -cp out SurveyDiagnostic",
        "output": "ATSJ local diagnostic\nSurvey ID: SUR-101\nEnvironment: READY",
        "exit": 0,
        "platform": "Linux / OpenJDK 21",
        "verified": true
      }
    ]
  },
  "D001-A14": {
    "time": "15:20",
    "app": "IntelliJ IDEA",
    "domain": "Environment setup",
    "path": "career/day-001/setup/09-ide-run.md",
    "title": "Compare IDE Run with terminal execution",
    "body": "Open src/SurveyDiagnostic.java.\nUse the gutter Run action beside main.\nChoose the JDK 21 run configuration.\nCompare Run tool-window output with java -cp out SurveyDiagnostic.\nInspect the module SDK and output directory if results differ.",
    "te": "IntelliJ main పక్కన gutter అంటే line numbers దగ్గర icon area. Run action select చేస్తే IDE configured JDK తో program launch చేస్తుంది. Run configuration లో main class, module classpath, SDK settings ఉంటాయి.\n\nTerminal లో java -cp out SurveyDiagnostic explicit గా ఇచ్చాం. IDE output folder, launch arguments వేరుగా ఉండవచ్చు; same source/input కి program output మూడు diagnostic lines కావాలి. IDE Run tool-window example live execution కాదు; Linux reference actual Java program output. Local output వేరైతే file saved అయిందా, right main class/SDK select చేశామా, stale build run అవుతోందా check చేయండి.",
    "result": "[Verified reference]\njava -cp out SurveyDiagnostic\nATSJ local diagnostic\nSurvey ID: SUR-101\nEnvironment: READY\nExit code: 0\n\n[IntelliJ Run tool-window example (IDE not executed)]\nIntelliJ IDEA → Run SurveyDiagnostic\nATSJ local diagnostic\nSurvey ID: SUR-101\nEnvironment: READY",
    "step": 14,
    "day": 1,
    "screen": "IntelliJ IDEA / 09-ide-run.md",
    "questions": [],
    "qs": [],
    "responses": [
      {
        "command": "java -cp out SurveyDiagnostic",
        "output": "ATSJ local diagnostic\nSurvey ID: SUR-101\nEnvironment: READY",
        "exit": 0,
        "platform": "Linux / OpenJDK 21",
        "verified": true
      },
      {
        "command": "IntelliJ IDEA → Run SurveyDiagnostic",
        "output": "ATSJ local diagnostic\nSurvey ID: SUR-101\nEnvironment: READY",
        "exit": null,
        "platform": "IntelliJ Run tool-window example (IDE not executed)",
        "verified": false
      }
    ],
    "verified": false
  },
  "D001-A15": {
    "time": "16:00",
    "app": "Workspace",
    "domain": "Orientation",
    "path": "career/day-001/05-practice.md",
    "title": "Complete the independent practice task",
    "body": "Without copying the solution first:\n1. Create a separate class named SurveyCheck.\n2. Print a different survey ID.\n3. Compile into out and run the class.\n4. Introduce a wrong class name and diagnose the error.\n5. Explain JDK, JVM and classpath in your own words.\nAcceptance: observed output and corrected failure.",
    "te": "ఇప్పుడు original class మార్చకుండా SurveyCheck.java create చేయండి. public class SurveyCheck { ... } పేరు file కి match చేయాలి. main method, println syntax ద్వారా వేరే survey ID print చేయండి.\n\njavac -d out src/SurveyCheck.java compile; output silent అయితే generated class file ఉందా చూడండి. java -cp out SurveyCheck run చేసి మీరు ఇచ్చిన ID వచ్చిందా check చేయండి. తప్పు class name తో deliberate failure, తరువాత correct command. మీ output implementation మీద ఆధారపడుతుంది; reference answer copy చేయడం లక్ష్యం కాదు. JDK, JVM, classpath మీ మాటల్లో explain చేయండి. Evidence capture చేసిన తర్వాతే checklist లో relevant skill check చేయాలి.",
    "qs": [
      [
        5,
        "For today's Java work, I use JDK 21, javac, java, IntelliJ IDEA, PowerShell and javap. I use each for a specific purpose and would introduce additional tools only when needed."
      ]
    ],
    "step": 15,
    "day": 1,
    "screen": "Workspace / 05-practice.md",
    "questions": [
      {
        "id": 5,
        "code": "Q0005",
        "question": "Can you tell me the tools that you are familiar with while working as a Java developer?",
        "answer": "For today's Java work, I use JDK 21, javac, java, IntelliJ IDEA, PowerShell and javap. I use each for a specific purpose and would introduce additional tools only when needed.",
        "day": 1,
        "step": 15,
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
    "te": "Handover అంటే తర్వాత developer/lead కి work current state అర్థమయ్యే record. Delivered అంటే artifact ఉంది; verified అంటే command execute చేసి evidence పొందాం; pending అంటే ఇంకా చేయాలి. వీటిని కలపకూడదు.\n\nReference diagnostic compile/run, javap inspection, class-name error recovery చేశాం. Windows setup, IntelliJ interaction, మీ independent exercise reference run ద్వారా verify కాలేదు. Pending గా ఉంచండి. My Experience లో independently demonstrate చేయగల skills మాత్రమే check చేయండి. రేపు hardcoded println strings బదులు actual survey values variables లో store చేసి data model తయారు చేస్తాం.",
    "step": 16,
    "day": 1,
    "screen": "Workspace / 06-handover.md",
    "questions": [],
    "qs": []
  },
  "D002-A01": {
    "time": "09:00",
    "app": "Workspace",
    "domain": "Data modelling",
    "path": "career/day-002/01-assignment.md",
    "title": "Review the next survey diagnostic requirement",
    "body": "# Day 002 — Survey information\nYesterday: verified the local Java diagnostic.\nToday: represent a survey ID, imagery count, total bytes, location and review state.\nAcceptance: compile and display survey details; investigate data-type errors.\nUse sample data only. No external system connection.",
    "te": "నిన్న println లో direct text ఇచ్చాం. ఇప్పుడు survey కి సంబంధించిన ప్రతి field కి పేరు, type, value ఇవ్వాలి. Field అంటే record లో ఒక particular piece of information. Identifier SUR-101 ని number గా treat చేయకూడదు; letters, hyphen, digits ఉన్నాయి. Image count whole number; total bytes పెద్ద integer; coordinates decimal numbers; review state true/false.\n\nSample data అంటే controlled inputs; actual customer records కాదు. Acceptance criteria అంటే పని correct అని team నిర్ణయించే observable conditions. ఈరోజు values సరైన types తో store కావాలి, program compile/run కావాలి, output తో values verify కావాలి, invalid assignments ఏం చేస్తాయో తెలుసుకోవాలి. తర్వాత validator తయారు చేయడానికి ఈ data types అవసరం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 17,
    "day": 2,
    "screen": "Workspace / 01-assignment.md",
    "questions": []
  },
  "D002-A02": {
    "time": "09:25",
    "app": "IntelliJ IDEA",
    "domain": "Data modelling",
    "path": "career/day-002/02-types.md",
    "title": "Choose types from actual data requirements",
    "body": "String surveyId = \"SUR-101\";\nint imageCount = 120;\nlong totalBytes = 3_500_000_000L;\ndouble latitude = 17.3850;\ndouble longitude = 78.4867;\nboolean reviewed = false;\nchar zone = 'A';\n\nPrimitive types: byte, short, int, long, float, double, char, boolean.\nString is a reference type, not a primitive.",
    "te": "Variable declaration ని మూడు భాగాలుగా చూడండి: type, variable name, optional initializer. String surveyId = \"SUR-101\"; లో String reference type, surveyId identifier, = assignment, double quotes text literal, ; statement end. String object ని reference చేస్తుంది; primitive కాదు.\n\nint imageCount = 120; లో int signed 32-bit integer. long totalBytes = 3_500_000_000L; long signed 64-bit integer. int maximum 2,147,483,647 కాబట్టి 3.5 billion fit కాదు. L suffix integer literal long అని compiler కి చెబుతుంది; underscores readability కోసం.\n\ndouble latitude = 17.3850; double 64-bit floating-point type, decimal values approximate గా represent చేస్తుంది. longitude కూడా అదే. boolean reviewed = false; boolean true లేదా false మాత్రమే. char zone = 'A'; char ఒక UTF-16 code unit, single quotes; \"A\" అంటే String, type వేరు.\n\nJava ఎనిమిది primitive types: byte 8, short 16, int 32, long 64 bits integers; float 32, double 64 floating point; char 16-bit code unit; boolean logical. Type ఎంచుకోవడం memory, range, semantics మీద ఆధారపడుతుంది. Next literals syntax చూద్దాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 18,
    "day": 2,
    "screen": "IntelliJ IDEA / 02-types.md",
    "questions": []
  },
  "D002-A03": {
    "time": "10:00",
    "app": "IntelliJ IDEA",
    "domain": "Data modelling",
    "path": "career/day-002/03-literals.md",
    "title": "Read literal values and numeric separators",
    "body": "int decimal = 120;\nint hexadecimal = 0x78;\nint binary = 0b1111000;\nint octal = 0170;\nlong bytes = 3_500_000_000L;\nfloat scale = 1.25F;\ndouble latitude = 17.3850;\nchar zone = 'A';\nString id = \"SUR-101\";\nboolean reviewed = false;\nString note = null;",
    "te": "Literal అంటే source code లో value direct గా రాసిన notation. int decimal = 120; decimal base 10. 0x78 hexadecimal base 16: 7×16+8=120. 0b1111000 binary base 2: 64+32+16+8=120. 0170 octal base 8: 1×64+7×8+0=120. Prefixes 0x, 0b, leading 0 compiler కి base చెబుతాయి; output decimal print కావచ్చు.\n\n3_500_000_000L లో underscores value మార్చవు. Digit separators మధ్య ఉండాలి, beginning/end లేదా decimal point/suffix పక్కన పెట్టకూడదు. L long literal suffix; lowercase l valid కానీ 1 లా confuse అవుతుంది. 1.25F లో F float literal; suffix లేకపోతే decimal floating literal default double.\n\n'A' char literal, \"SUR-101\" String literal, false boolean literal. null అంటే reference ఏ object ని సూచించట్లేదు; String note = null valid, int note = null invalid. Code లో value representation, stored type, print format మూడూ వేరు. తరువాత ఈ literals తో executable class రాస్తాం.",
    "qs": [
      [
        2050,
        "Literals are source-code representations of values: integer, floating-point, character, string (including text blocks), boolean and null literals."
      ],
      [
        2051,
        "Decimal uses base 10, hexadecimal has 0x, binary has 0b and octal uses a leading 0. For example, 120, 0x78, 0b1111000 and 0170 represent the same integer."
      ],
      [
        2052,
        "Underscores improve readability within numeric literals, for example 3_500_000_000L. They must be between digits, not next to a decimal point or a literal suffix, or at the start or end."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 19,
    "day": 2,
    "screen": "IntelliJ IDEA / 03-literals.md",
    "questions": [
      {
        "id": 2050,
        "code": "Q2050",
        "question": "What are Java literals, and what kinds of literals does Java support?",
        "answer": "Literals are source-code representations of values: integer, floating-point, character, string (including text blocks), boolean and null literals.",
        "day": 2,
        "step": 19,
        "action": "D002-A03",
        "status": "introduced",
        "evidence": "career/day-002/03-literals.md"
      },
      {
        "id": 2051,
        "code": "Q2051",
        "question": "How do binary, octal, hexadecimal, and decimal integer literals work in Java?",
        "answer": "Decimal uses base 10, hexadecimal has 0x, binary has 0b and octal uses a leading 0. For example, 120, 0x78, 0b1111000 and 0170 represent the same integer.",
        "day": 2,
        "step": 19,
        "action": "D002-A03",
        "status": "introduced",
        "evidence": "career/day-002/03-literals.md"
      },
      {
        "id": 2052,
        "code": "Q2052",
        "question": "What are numeric literal underscores, and where are they allowed?",
        "answer": "Underscores improve readability within numeric literals, for example 3_500_000_000L. They must be between digits, not next to a decimal point or a literal suffix, or at the start or end.",
        "day": 2,
        "step": 19,
        "action": "D002-A03",
        "status": "introduced",
        "evidence": "career/day-002/03-literals.md"
      }
    ]
  },
  "D002-A04": {
    "time": "10:45",
    "app": "IntelliJ IDEA",
    "domain": "Data modelling",
    "path": "career/project/src/SurveyDetails.java",
    "title": "Implement a typed survey detail program",
    "body": "public class SurveyDetails {\n    public static void main(String[] args) {\n        final String surveyId = \"SUR-101\";\n        int imageCount = 120;\n        long totalBytes = 3_500_000_000L;\n        double latitude = 17.3850;\n        double longitude = 78.4867;\n        boolean reviewed = false;\n        char zone = 'A';\n        double averageBytes = (double) totalBytes / imageCount;\n        System.out.println(surveyId + \" | \" + zone + \" | \" + reviewed);\n        System.out.println(\"Images: \" + imageCount + \", bytes: \" + totalBytes);\n        System.out.println(\"Location: \" + latitude + \", \" + longitude);\n        System.out.printf(java.util.Locale.ROOT, \"Average: %.2f bytes%n\", averageBytes);\n    }\n}",
    "te": "Day 1 లో main syntax చూశాం; ఇప్పుడు SurveyDetails లో local variables declare చేస్తున్నాం. final String surveyId = \"SUR-101\"; లో final ఒక modifier: initialization తర్వాత ఈ variable కి మరో value reassign చేయలేం. final reference object immutable అని general guarantee కాదు. int imageCount, long totalBytes, double coordinates, boolean reviewed, char zone వాటి field meanings ప్రకారం types.\n\ndouble averageBytes = (double) totalBytes / imageCount;\n(double) explicit cast; totalBytes ని double value గా convert చేసి division చేస్తుంది. / arithmetic division. Mixed double/int expression లో count కూడా double కి promote అవుతుంది. Integer division అయితే fraction truncate అవుతుంది. 3,500,000,000 ÷ 120 = 29,166,666.666...; double లో fraction retain అవుతుంది.\n\nSystem.out.println(surveyId + \" | \" + zone + \" | \" + reviewed);\n+ String concatenation అవుతుంది, left to right text join చేస్తుంది. char A, boolean false text representation కలుస్తాయి. Next println statements labels తో count/bytes, coordinates చూపిస్తాయి.\n\nSystem.out.printf(java.util.Locale.ROOT, \"Average: %.2f bytes%n\", averageBytes);\nprintf formatted printing. java.util.Locale.ROOT fully qualified standard constant; machine locale మీద decimal separator depend కాకుండా చేస్తుంది. %.2f అంటే floating-point number రెండు decimal places; %n platform newline. Last argument averageBytes format placeholder లో substitute అవుతుంది. Actual output 29166666.67 bytes; rounding display కి మాత్రమే, stored double value మార్చదు.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 20,
    "day": 2,
    "screen": "IntelliJ IDEA / SurveyDetails.java",
    "questions": []
  },
  "D002-A05": {
    "time": "11:25",
    "app": "PowerShell",
    "domain": "Data modelling",
    "path": "career/day-002/setup/01-run-details.ps1",
    "title": "Compile and verify survey information",
    "body": "# From career/project\njavac -d out src/SurveyDetails.java\njava -cp out SurveyDetails",
    "te": "ఇప్పుడు javac -d out src/SurveyDetails.java ద్వారా Day 1 compiler syntax reuse చేస్తున్నాం. -d out generated class output directory; new source file name SurveyDetails.java. Compilation silent/exit 0; తరువాత java -cp out SurveyDetails classpath out నుంచి main execute చేస్తుంది.\n\nOutput మొదటి line SUR-101 | A | false. ఇది surveyId, zone, reviewed values concatenation. Images: 120, bytes: 3500000000 లో underscores print కావు; అవి source notation మాత్రమే. Location: 17.385, 78.4867 లో 17.3850 చివరి zero display లో లేదు; numeric value మారలేదు. Average: 29166666.67 bytes printf %.2f rounding.\n\nAverage ని చేత్తో కూడా 3500000000/120 calculate చేసి compare చేయండి. పెద్ద number కి long ఎందుకు పెట్టామో, fractional result కి cast ఎందుకు చేశామో output తో connect చేయాలి. ఇది model data print అవుతోందని proof, external survey data నిజమని proof కాదు.",
    "qs": [],
    "result": "[Verified reference]\njavac -d out src/SurveyDetails.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out SurveyDetails\nSUR-101 | A | false\nImages: 120, bytes: 3500000000\nLocation: 17.385, 78.4867\nAverage: 29166666.67 bytes\nExit code: 0",
    "verified": true,
    "step": 21,
    "day": 2,
    "screen": "PowerShell / 01-run-details.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -d out src/SurveyDetails.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21",
        "verified": true
      },
      {
        "command": "java -cp out SurveyDetails",
        "output": "SUR-101 | A | false\nImages: 120, bytes: 3500000000\nLocation: 17.385, 78.4867\nAverage: 29166666.67 bytes",
        "exit": 0,
        "platform": "Linux / OpenJDK 21",
        "verified": true
      }
    ]
  },
  "D002-A06": {
    "time": "12:00",
    "app": "IntelliJ IDEA",
    "domain": "Java conversions",
    "path": "career/day-002/04-conversions.md",
    "title": "Investigate widening and narrowing conversions",
    "body": "int count = 120;\nlong widened = count;            // implicit widening\ndouble resolution = 12.75;\nint narrowed = (int) resolution; // explicit narrowing\nbyte a = 40, b = 50;\nint promoted = a + b;            // binary numeric promotion\n\n// byte invalid = a + b;         // int result requires conversion\n// int invalid = resolution;     // explicit cast required",
    "te": "Conversion అంటే ఒక type value ని ఇంకో type representation కి మార్చడం. int count = 120; long widened = count; లో compiler implicit widening చేస్తుంది. int range long లో fit అవుతుంది; explicit cast అవసరం లేదు. అన్ని widening conversions precision loss లేకుండా ఉంటాయని కాదు: int/long నుంచి float/double కి rounding రావచ్చు.\n\ndouble resolution = 12.75; int narrowed = (int) resolution; లో (int) cast operator. Fraction towards zero truncate అవుతుంది; 12.75 → 12, -12.75 → -12. Original resolution value మారదు. int invalid = resolution; direct assignment narrowing కాబట్టి compile error.\n\nbyte a = 40, b = 50; comma ఒకే type తో రెండు variables declare చేస్తుంది. a + b లో Java binary numeric promotion వల్ల operands int గా evaluate అవుతాయి. int promoted = 90. byte invalid = a + b; result int కాబట్టి compiler reject చేస్తుంది, actual 90 fit అయినా. (byte)(a+b) explicit cast చేయవచ్చు కానీ larger sum overflow/truncation అవుతుందా చూడాలి. Widening, narrowing, promotion మధ్య distinction ఇదే.",
    "qs": [
      [
        23,
        "Type casting converts an expression to another type. Widening primitive conversions are usually implicit; narrowing commonly requires an explicit cast and may lose information."
      ],
      [
        2043,
        "Binary numeric promotion converts operands to a common numeric type: double, float, long, or otherwise int. In particular, byte and short operands generally promote to int in arithmetic."
      ],
      [
        2044,
        "A widening primitive conversion converts to a type with a wider representable range, for example int to long. It is generally implicit, but some integer-to-floating-point widening conversions can lose precision."
      ],
      [
        2045,
        "A narrowing primitive conversion converts to a narrower type, for example double to int. It generally requires an explicit cast and may truncate or discard bits."
      ],
      [
        2046,
        "An explicit cast is generally required for narrowing primitive conversions and for reference downcasts when no implicit conversion applies. Representable constant-expression assignments have special rules."
      ],
      [
        2047,
        "Narrowing may truncate fractional parts, discard high-order bits, or otherwise lose precision. For example, (int)12.75 is 12. A narrowing cast is not a range validation mechanism."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 22,
    "day": 2,
    "screen": "IntelliJ IDEA / 04-conversions.md",
    "questions": [
      {
        "id": 23,
        "code": "Q0023",
        "question": "What is Type Casting in Java?",
        "answer": "Type casting converts an expression to another type. Widening primitive conversions are usually implicit; narrowing commonly requires an explicit cast and may lose information.",
        "day": 2,
        "step": 22,
        "action": "D002-A06",
        "status": "introduced",
        "evidence": "career/day-002/04-conversions.md"
      },
      {
        "id": 2043,
        "code": "Q2043",
        "question": "What is numeric promotion in Java expressions?",
        "answer": "Binary numeric promotion converts operands to a common numeric type: double, float, long, or otherwise int. In particular, byte and short operands generally promote to int in arithmetic.",
        "day": 2,
        "step": 22,
        "action": "D002-A06",
        "status": "introduced",
        "evidence": "career/day-002/04-conversions.md"
      },
      {
        "id": 2044,
        "code": "Q2044",
        "question": "What is widening primitive conversion?",
        "answer": "A widening primitive conversion converts to a type with a wider representable range, for example int to long. It is generally implicit, but some integer-to-floating-point widening conversions can lose precision.",
        "day": 2,
        "step": 22,
        "action": "D002-A06",
        "status": "introduced",
        "evidence": "career/day-002/04-conversions.md"
      },
      {
        "id": 2045,
        "code": "Q2045",
        "question": "What is narrowing primitive conversion?",
        "answer": "A narrowing primitive conversion converts to a narrower type, for example double to int. It generally requires an explicit cast and may truncate or discard bits.",
        "day": 2,
        "step": 22,
        "action": "D002-A06",
        "status": "introduced",
        "evidence": "career/day-002/04-conversions.md"
      },
      {
        "id": 2046,
        "code": "Q2046",
        "question": "When is an explicit cast required in Java?",
        "answer": "An explicit cast is generally required for narrowing primitive conversions and for reference downcasts when no implicit conversion applies. Representable constant-expression assignments have special rules.",
        "day": 2,
        "step": 22,
        "action": "D002-A06",
        "status": "introduced",
        "evidence": "career/day-002/04-conversions.md"
      },
      {
        "id": 2047,
        "code": "Q2047",
        "question": "What happens when a narrowing cast loses information?",
        "answer": "Narrowing may truncate fractional parts, discard high-order bits, or otherwise lose precision. For example, (int)12.75 is 12. A narrowing cast is not a range validation mechanism.",
        "day": 2,
        "step": 22,
        "action": "D002-A06",
        "status": "introduced",
        "evidence": "career/day-002/04-conversions.md"
      }
    ]
  },
  "D002-A07": {
    "time": "13:20",
    "app": "IntelliJ IDEA",
    "domain": "Java conversions",
    "path": "career/day-002/05-nullability.md",
    "title": "Distinguish missing data from a zero count",
    "body": "int imageCount = 0;          // known count\nInteger optionalCount = null; // unknown count\n// int invalid = null;       // compile-time error\n// int crash = optionalCount;// unboxing null throws NullPointerException\n",
    "te": "int imageCount = 0; లో zero అంటే count తెలిసింది, value 0. Integer optionalCount = null; లో capital I Integer wrapper reference type. null అంటే reference ఏ object ని సూచించట్లేదు; unknown count ని represent చేయవచ్చు. Primitive int లో null assign చేయలేం.\n\nInteger optionalCount = 120; అని రాస్తే int literal ని Integer object representation కి autoboxing చేస్తుంది. int n = optionalCount; అంటే unboxing, wrapper నుంచి int value. optionalCount null అయితే unboxing చేయడానికి object లేదు కాబట్టి NullPointerException runtime లో వస్తుంది.\n\n// int invalid = null; // int crash = optionalCount; ఈ lines comments, compile/execute కావు. First one uncomment చేస్తే compile-time error, రెండోది compile అవుతుంది కానీ null unbox సమయంలో runtime failure. Unknown data ని zero గా substitute చేస్తే validation semantics మారతాయి. Next intentional invalid primitive compile చేసి error evidence చూద్దాం.",
    "qs": [
      [
        28,
        "No. Primitive variables cannot store null. Wrapper references such as Integer may be null; unboxing null throws NullPointerException."
      ],
      [
        30,
        "No. Primitive variables cannot store null. Wrapper references such as Integer may be null; unboxing null throws NullPointerException."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 23,
    "day": 2,
    "screen": "IntelliJ IDEA / 05-nullability.md",
    "questions": [
      {
        "id": 28,
        "code": "Q0028",
        "question": "Can Primitive Data Types be null in Java?",
        "answer": "No. Primitive variables cannot store null. Wrapper references such as Integer may be null; unboxing null throws NullPointerException.",
        "day": 2,
        "step": 23,
        "action": "D002-A07",
        "status": "introduced",
        "evidence": "career/day-002/05-nullability.md",
        "answerGroup": 28
      },
      {
        "id": 30,
        "code": "Q0030",
        "question": "Can primitive data types store a null value?",
        "answer": "No. Primitive variables cannot store null. Wrapper references such as Integer may be null; unboxing null throws NullPointerException.",
        "day": 2,
        "step": 23,
        "action": "D002-A07",
        "status": "introduced",
        "evidence": "career/day-002/05-nullability.md",
        "answerGroup": 28
      }
    ]
  },
  "D002-A08": {
    "time": "13:45",
    "app": "PowerShell",
    "domain": "Java conversions",
    "path": "career/day-002/setup/02-negative-compile.md",
    "title": "Reproduce the primitive-null compiler error",
    "body": "Create a temporary file outside the project:\nclass InvalidPrimitive { int count = null; }\n\nRun javac InvalidPrimitive.java.\nExpected: compilation failure.\nDelete the temporary file; keep the project build clean.",
    "te": "Temporary InvalidPrimitive.java లో class InvalidPrimitive { int count = null; } రాస్తున్నాం. class keyword type declaration, braces class body; int count field, = initializer, null reference literal. int primitive కాబట్టి null తో assignment compatible కాదు.\n\njavac InvalidPrimitive.java source compiler కి ఇస్తుంది. Actual diagnostic లో InvalidPrimitive.java:1 అంటే file మరియు line 1; incompatible types: <null> cannot be converted to int అంటే type mismatch. Caret error location సూచిస్తుంది; 1 error total count; exit 1 compilation failed. Program main వరకు చేరలేదు, JVM execution జరగలేదు.\n\nSolution requirement మీద ఆధారపడుతుంది: known numeric value అయితే int count = 0; unknown value అవసరమైతే Integer count = null; కానీ later null guard అవసరం. Invalid temporary source ని project src లో పెట్టకూడదు, లేకపోతే future build fail అవుతుంది. Test కోసం deliberately invalid file create చేసి తరువాత clean చేయడం ముఖ్యమైన practice.",
    "qs": [],
    "result": "[Verified reference]\njavac InvalidPrimitive.java\nInvalidPrimitive.java:1: error: incompatible types: <null> cannot be converted to int\nclass InvalidPrimitive { int count = null; }\n                                     ^\n1 error\nExit code: 1",
    "verified": true,
    "step": 24,
    "day": 2,
    "screen": "PowerShell / 02-negative-compile.md",
    "questions": [],
    "responses": [
      {
        "command": "javac InvalidPrimitive.java",
        "output": "InvalidPrimitive.java:1: error: incompatible types: <null> cannot be converted to int\nclass InvalidPrimitive { int count = null; }\n                                     ^\n1 error",
        "exit": 1,
        "platform": "Linux / OpenJDK 21",
        "verified": true
      }
    ]
  },
  "D002-A09": {
    "time": "14:10",
    "app": "IntelliJ IDEA",
    "domain": "Java conversions",
    "path": "career/day-002/06-overflow-parsing.md",
    "title": "Separate numeric parsing from casting and check overflow",
    "body": "String text = Integer.toString(120);\nint parsed = Integer.parseInt(text);\nint overflow = Integer.MAX_VALUE + 1;\n// Integer.parseInt(\"SUR-101\") throws NumberFormatException.\n// Math.addExact(Integer.MAX_VALUE, 1) throws ArithmeticException.",
    "te": "Casting, parsing ఒకటే కాదు. String text = Integer.toString(120); లో Integer wrapper class, dot static method access, toString(120) integer value నుంచి \"120\" text return చేస్తుంది. int parsed = Integer.parseInt(text); parseInt digits ఉన్న string ని int గా interpret చేస్తుంది. \"120\" → 120. (int) text అని cast చేసి String నుంచి integer చేయలేం.\n\nInteger.MAX_VALUE constant signed int maximum 2147483647. +1 integer addition representable range దాటుతుంది; Java int arithmetic wrap అయి -2147483648 వస్తుంది. Overflow automatic exception కాదు. Math.addExact(Integer.MAX_VALUE, 1) మాత్రం overflow detect చేసి ArithmeticException throw చేస్తుంది.\n\nInteger.parseInt(\"SUR-101\") valid integer notation కాదు; NumberFormatException వస్తుంది. Identifier ని parse చేయకూడదనే requirement తో ఇది connect అవుతుంది. Next runnable class లో conversion results, overflow మరియు malformed input handling observe చేద్దాం.",
    "qs": [
      [
        25,
        "Use Integer.toString(value) or String.valueOf(value) to produce text; Integer.parseInt(text) returns int and Integer.valueOf(text) returns Integer. Invalid numeric text throws NumberFormatException."
      ],
      [
        2042,
        "Ordinary int and long addition, subtraction and multiplication wrap modulo 2^32 or 2^64 rather than throwing on overflow. Integer.MAX_VALUE + 1 produces Integer.MIN_VALUE; Math.addExact can detect overflow."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 25,
    "day": 2,
    "screen": "IntelliJ IDEA / 06-overflow-parsing.md",
    "questions": [
      {
        "id": 25,
        "code": "Q0025",
        "question": "How do you convert an Integer to a String and a String to an Integer?",
        "answer": "Use Integer.toString(value) or String.valueOf(value) to produce text; Integer.parseInt(text) returns int and Integer.valueOf(text) returns Integer. Invalid numeric text throws NumberFormatException.",
        "day": 2,
        "step": 25,
        "action": "D002-A09",
        "status": "introduced",
        "evidence": "career/day-002/06-overflow-parsing.md"
      },
      {
        "id": 2042,
        "code": "Q2042",
        "question": "What happens when an integer arithmetic operation overflows in Java?",
        "answer": "Ordinary int and long addition, subtraction and multiplication wrap modulo 2^32 or 2^64 rather than throwing on overflow. Integer.MAX_VALUE + 1 produces Integer.MIN_VALUE; Math.addExact can detect overflow.",
        "day": 2,
        "step": 25,
        "action": "D002-A09",
        "status": "introduced",
        "evidence": "career/day-002/06-overflow-parsing.md"
      }
    ]
  },
  "D002-A10": {
    "time": "14:40",
    "app": "IntelliJ IDEA",
    "domain": "Java conversions",
    "path": "career/project/src/SurveyTypeChecks.java",
    "title": "Implement reproducible type-conversion experiments",
    "body": "public class SurveyTypeChecks {\n    public static void main(String[] args) {\n        int count = 120;\n        long widened = count;\n        double resolution = 12.75;\n        int narrowed = (int) resolution;\n        byte a = 40, b = 50;\n        int promoted = a + b;\n        Integer optionalCount = null;\n        System.out.println(\"Widened: \" + widened + \", narrowed: \" + narrowed);\n        System.out.println(\"Promoted: \" + promoted + \", optional: \" + optionalCount);\n        System.out.println(\"Bases: \" + 120 + \", \" + 0x78 + \", \" + 0b1111000 + \", \" + 0170);\n        System.out.println(\"Overflow: \" + (Integer.MAX_VALUE + 1));\n        String text = Integer.toString(count);\n        System.out.println(\"Parsed: \" + Integer.parseInt(text));\n        try {\n            Integer.parseInt(\"SUR-101\");\n        } catch (NumberFormatException e) {\n            System.out.println(\"Invalid integer: NumberFormatException\");\n        }\n    }\n}",
    "te": "SurveyTypeChecks.main లో మొదట count, widened, resolution, narrowed variables; previous conversion lesson ని executable sequence గా మార్చాం. byte a=40,b=50 నుంచి int promoted=90; Integer optionalCount=null. println labels + values join చేసి widened 120, narrowed 12, promoted 90, optional null చూపిస్తాయి.\n\nBases print statement \"Bases: \" + 120 + \", \" + 0x78 + ... లో మొదటి operand String కాబట్టి తరువాత + operations concatenation; numeric addition కాదు. నాలుగు different literals same 120 గా print అవుతాయి. Overflow expression parentheses (Integer.MAX_VALUE + 1) ముందుగా numeric addition చేస్తాయి; తరువాత String తో join.\n\nString text = Integer.toString(count); int parse result print చేస్తున్నాం. try { Integer.parseInt(\"SUR-101\"); } catch (NumberFormatException e) { ... } లో try block risky operation, catch specific exception type; e exception object parameter. Parse fail అయితే normal try flow ఆగి matching catch execute అవుతుంది, message print చేసి main normal గా ముగుస్తుంది. Exception handling కి మొదటి introduction ఇది; full exception design తరువాత. Program crash కాకుండా controlled error evidence చూపిస్తుంది.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 26,
    "day": 2,
    "screen": "IntelliJ IDEA / SurveyTypeChecks.java",
    "questions": []
  },
  "D002-A11": {
    "time": "15:20",
    "app": "PowerShell",
    "domain": "Java conversions",
    "path": "career/day-002/setup/03-run-checks.ps1",
    "title": "Run the conversion checks and compare outputs",
    "body": "# From career/project\njavac -d out src/SurveyDetails.java src/SurveyTypeChecks.java\njava -cp out SurveyTypeChecks",
    "te": "javac -d out src/SurveyDetails.java src/SurveyTypeChecks.java లో compiler కి రెండు source paths arguments గా ఇచ్చాం. Both class files out లో generate అవుతాయి. java -cp out SurveyTypeChecks specific main class execute చేస్తుంది.\n\nOutput line by line: Widened 120 same integer range; narrowed 12 fraction truncate. Promoted 90 byte operands int arithmetic; optional null reference missing. Bases 120,120,120,120 same numeric value. Overflow -2147483648 wraparound. Parsed 120 numeric text conversion. Invalid integer: NumberFormatException catch block message. Program controlled గా exception handle చేసి exit 0 వస్తుంది; exception never happened అని కాదు.\n\nఈ output ని predicted values తో compare చేయండి. Type choice mistakes compile time, runtime లేదా silent wrong values గా కనిపించవచ్చు. Next independent record లో same mechanisms ని new numbers తో apply చేయండి.",
    "qs": [],
    "result": "[Verified reference]\njavac -d out src/SurveyDetails.java src/SurveyTypeChecks.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out SurveyTypeChecks\nWidened: 120, narrowed: 12\nPromoted: 90, optional: null\nBases: 120, 120, 120, 120\nOverflow: -2147483648\nParsed: 120\nInvalid integer: NumberFormatException\nExit code: 0",
    "verified": true,
    "step": 27,
    "day": 2,
    "screen": "PowerShell / 03-run-checks.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -d out src/SurveyDetails.java src/SurveyTypeChecks.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21",
        "verified": true
      },
      {
        "command": "java -cp out SurveyTypeChecks",
        "output": "Widened: 120, narrowed: 12\nPromoted: 90, optional: null\nBases: 120, 120, 120, 120\nOverflow: -2147483648\nParsed: 120\nInvalid integer: NumberFormatException",
        "exit": 0,
        "platform": "Linux / OpenJDK 21",
        "verified": true
      }
    ]
  },
  "D002-A12": {
    "time": "16:00",
    "app": "Workspace",
    "domain": "Data modelling",
    "path": "career/day-002/07-practice.md",
    "title": "Complete a new survey record independently",
    "body": "Create SurveyPractice.java in your own workspace.\nUse SUR-102, 75 images, 4_200_000_000L bytes, a location and a boolean status.\nCalculate the mean image size with fractional precision.\nExplain why long and double are used.\nRepeat with a malformed numeric input and document the error.\nDo not change the existing reference classes.",
    "te": "SurveyPractice.java అనే కొత్త class create చేయండి; reference files unchanged. SUR-102 String literal, 75 int, 4_200_000_000L long. Coordinates double, status boolean. Average expression (double) totalBytes / imageCount; 4,200,000,000 ÷ 75 = 56,000,000, ఈ sample exact division. Fraction behavior test చేయడానికి మరో count (ఉదా 77) తో try చేయండి.\n\nCode compile చేసి actual output record చేయండి. Malformed input ఉదా \"75x\" ని parseInt కి ఇచ్చి NumberFormatException observe చేయండి; catch చేస్తే message, లేకపోతే exception stack trace. Expected vs observed evidence వేరు. Why long? int range దాటింది. Why double? general average fractional కావచ్చు. మీ explanation + runnable evidence ఉంటే corresponding checklist skills confirm చేయవచ్చు.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 28,
    "day": 2,
    "screen": "Workspace / 07-practice.md",
    "questions": []
  },
  "D002-A13": {
    "time": "17:00",
    "app": "Workspace",
    "domain": "Data modelling",
    "path": "career/day-002/08-handover.md",
    "title": "Record the delivered work and next assignment",
    "body": "Delivered: SurveyDetails.java and SurveyTypeChecks.java.\nVerified: compilation, reference output, numeric conversions, overflow and primitive-null rejection.\nPending: local learner practice and independent explanations.\nNext: arithmetic, comparisons and conditional survey validation.",
    "te": "Day 2 delivered SurveyDetails, SurveyTypeChecks classes. Reference evidence: typed output, widening/narrowing, numeric promotion, overflow, parsing, primitive-null compiler rejection. ఇవన్నీ different failure modes: incompatible types compile time, parse failure runtime, overflow silent wraparound.\n\nTeam handover లో code names, results, scope, unresolved work చెప్పాలి. Local learner practice pending; reference run ని మీ own independent accomplishment గా claim చేయకూడదు. రేపు ఈ values validనా అని decide చేయడానికి arithmetic, comparisons, logical operators ఉపయోగిస్తాం. Type correct అయినా negative count లేదా invalid coordinate రావచ్చు; అదే next task.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 29,
    "day": 2,
    "screen": "Workspace / 08-handover.md",
    "questions": []
  },
  "D003-A01": {
    "time": "09:00",
    "app": "Workspace",
    "domain": "Survey validation",
    "path": "career/day-003/01-assignment.md",
    "title": "Review the survey metadata validation assignment",
    "body": "# ATSJ-003 — Validate survey metadata\nYesterday: local Java survey fields and numeric conversions.\nRules: count > 0; bytes >= 0; latitude in [-90, 90]; longitude in [-180, 180].\nBoundary values are accepted. Return the first validation error.\nScope: plain Java, no external connection.",
    "te": "ఇప్పటివరకు data types correct గా ఎంచుకున్నాం. కానీ int count = -1 కూడా syntactically valid. Business rule ప్రకారం అది valid survey కాదు. Validation అంటే values acceptance criteria meet అవుతున్నాయా programmatically check చేయడం.\n\ncount > 0 అంటే count zero కంటే strictly greater; bytes >= 0 అంటే zero కూడా allowed. Latitude [-90, 90] లో square brackets mathematical inclusive boundaries; longitude [-180,180]. Negative coordinates allowed; count negative allowed కాదు. First validation error అంటే multiple violations ఉన్నా defined order లో మొదట fail అయిన rule return చేయాలి.\n\nఈరోజు plain Java లో arithmetic, boolean expressions, conditional control flow ద్వారా validator build చేస్తాం. Boundary, NaN, infinity వంటి unusual inputs కూడా test చేస్తాం; actual data services connect చేయడం లేదు.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 30,
    "day": 3,
    "screen": "Workspace / 01-assignment.md",
    "questions": []
  },
  "D003-A02": {
    "time": "09:35",
    "app": "IntelliJ IDEA",
    "domain": "Java operators",
    "path": "career/day-003/02-arithmetic.md",
    "title": "Calculate image averages and guard division",
    "body": "int count = 2;\nlong bytes = 5L;\nlong truncated = bytes / count;  // 2\ndouble average = (double) bytes / count; // 2.5\nlong remainder = bytes % count;  // 1\nint a = 2 + 3 * 4;               // 14\nint b = (2 + 3) * 4;             // 20\nint c = 10 - 3 - 2;              // 5\n// Validate count before division.",
    "te": "int count=2; long bytes=5L; long truncated=bytes/count; లో / integer operands (long/int); count long కి promote అవుతుంది. 5/2 = 2, fractional part truncate toward zero. double average=(double) bytes/count; cast వల్ల floating-point division 2.5. long remainder=bytes % count; % remainder operator: 5 divided by 2 quotient 2, remainder 1.\n\nint a=2+3*4; * precedence + కంటే high; 3*4=12, 2+12=14. int b=(2+3)*4; parentheses grouping ముందుగా 2+3=5, then 20. int c=10-3-2; subtraction same precedence left associative: (10-3)-2=5. Associativity grouping rule; precedence operator priority.\n\nCount zero అయితే integer division ArithmeticException. Floating-point division zeroకి Infinity/NaN రావచ్చు, exception కాకపోవచ్చు. కాబట్టి arithmetic ముందు business guard అవసరం. Next boolean comparisons తో valid conditions నిర్మిద్దాం.",
    "qs": [
      [
        2032,
        "Java arithmetic operators include +, -, *, / and %, along with unary + and -, and increment/decrement operators ++ and --. Integer division truncates toward zero."
      ],
      [
        2038,
        "Operator precedence determines how expressions group: multiplication, division and remainder bind more tightly than addition and subtraction. Parentheses make the intended grouping explicit."
      ],
      [
        2039,
        "Associativity determines grouping when operators share precedence. Subtraction groups left to right: 10-3-2 is (10-3)-2. Assignment groups right to left. Associativity is not the same as operand evaluation order."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 31,
    "day": 3,
    "screen": "IntelliJ IDEA / 02-arithmetic.md",
    "questions": [
      {
        "id": 2032,
        "code": "Q2032",
        "question": "What are the arithmetic operators available in Java?",
        "answer": "Java arithmetic operators include +, -, *, / and %, along with unary + and -, and increment/decrement operators ++ and --. Integer division truncates toward zero.",
        "day": 3,
        "step": 31,
        "action": "D003-A02",
        "status": "introduced",
        "evidence": "career/day-003/02-arithmetic.md"
      },
      {
        "id": 2038,
        "code": "Q2038",
        "question": "What is operator precedence in Java?",
        "answer": "Operator precedence determines how expressions group: multiplication, division and remainder bind more tightly than addition and subtraction. Parentheses make the intended grouping explicit.",
        "day": 3,
        "step": 31,
        "action": "D003-A02",
        "status": "introduced",
        "evidence": "career/day-003/02-arithmetic.md"
      },
      {
        "id": 2039,
        "code": "Q2039",
        "question": "How does associativity affect evaluation of Java expressions?",
        "answer": "Associativity determines grouping when operators share precedence. Subtraction groups left to right: 10-3-2 is (10-3)-2. Assignment groups right to left. Associativity is not the same as operand evaluation order.",
        "day": 3,
        "step": 31,
        "action": "D003-A02",
        "status": "introduced",
        "evidence": "career/day-003/02-arithmetic.md"
      }
    ]
  },
  "D003-A03": {
    "time": "10:10",
    "app": "IntelliJ IDEA",
    "domain": "Java operators",
    "path": "career/day-003/03-comparisons.md",
    "title": "Translate acceptance rules into boolean comparisons",
    "body": "boolean countOk = count > 0;\nboolean bytesOk = bytes >= 0;\nboolean latOk = latitude >= -90 && latitude <= 90;\nboolean lonOk = longitude >= -180 && longitude <= 180;\nboolean allOk = countOk && bytesOk && latOk && lonOk;\n// Equality: == and !=. Relational: <, <=, >, >=.",
    "te": "boolean countOk = count > 0; > relational operator; expression true లేదా false return చేస్తుంది. count 120 అయితే true, 0 అయితే false. bytesOk = bytes >= 0; >= greater than or equal, zero bytes accepted.\n\nlatitude >= -90 && latitude <= 90; రెండు comparisons, && logical AND: రెండూ true అయితే true. Negative sign unary minus; -90 lower boundary, 90 upper. Longitude కి same pattern -180..180. Inclusive boundary కోసం >=, <= వాడాం; >,< మాత్రమే వాడితే exact endpoints reject అవుతాయి.\n\nallOk = countOk && bytesOk && latOk && lonOk; అన్ని conditions true కావాలి. == equality comparison; = assignment కాదు. != not equal. boolean variables expression results store చేస్తాయి. Normal finite values కి ఇది readable, కానీ floating special values తరువాత చూడాలి. Short-circuit behavior వల్ల guard expressions safe గా compose చేయవచ్చు.",
    "qs": [
      [
        2033,
        "The relational comparison operators are <, <=, > and >=. The equality operators == and != also produce boolean results. Use inclusive comparisons when boundaries are permitted."
      ],
      [
        2034,
        "Boolean logical operators include !, &&, ||, and the non-short-circuit boolean operators &, | and ^. && requires both conditions; || requires at least one; ! negates."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 32,
    "day": 3,
    "screen": "IntelliJ IDEA / 03-comparisons.md",
    "questions": [
      {
        "id": 2033,
        "code": "Q2033",
        "question": "What are the relational operators available in Java?",
        "answer": "The relational comparison operators are <, <=, > and >=. The equality operators == and != also produce boolean results. Use inclusive comparisons when boundaries are permitted.",
        "day": 3,
        "step": 32,
        "action": "D003-A03",
        "status": "introduced",
        "evidence": "career/day-003/03-comparisons.md"
      },
      {
        "id": 2034,
        "code": "Q2034",
        "question": "What are the logical operators available in Java?",
        "answer": "Boolean logical operators include !, &&, ||, and the non-short-circuit boolean operators &, | and ^. && requires both conditions; || requires at least one; ! negates.",
        "day": 3,
        "step": 32,
        "action": "D003-A03",
        "status": "introduced",
        "evidence": "career/day-003/03-comparisons.md"
      }
    ]
  },
  "D003-A04": {
    "time": "10:45",
    "app": "IntelliJ IDEA",
    "domain": "Java operators",
    "path": "career/day-003/04-short-circuit.md",
    "title": "Use short-circuit guards safely",
    "body": "boolean safe = count > 0 && bytes / count >= 0;\n// When count is zero, && skips the division.\nboolean invalid = count <= 0 || bytes < 0;\n// When count is invalid, || skips its second operand.\n// Boolean & and | evaluate both operands.\nString label = count > 0 ? \"PRESENT\" : \"MISSING\";",
    "te": "boolean safe = count > 0 && bytes / count >= 0;\n&& left-to-right evaluate చేస్తుంది. count=0 అయితే count>0 false; AND result already false కాబట్టి right side division execute కాదు. Count positive అయితే division evaluate అవుతుంది. & boolean operands తో రెండు sides evaluate చేస్తుంది; count zero అయినా division జరిగి ArithmeticException రావచ్చు. Numeric operands తో & bitwise operator కూడా, context వేరు.\n\nboolean invalid=count<=0 || bytes<0; || logical OR: left true అయితే overall true, right skip. | boolean OR రెండూ evaluate చేస్తుంది. ! unary logical NOT true ని false, false ని true చేస్తుంది.\n\nString label = count > 0 ? \"PRESENT\" : \"MISSING\"; ternary conditional operator: condition ? true-expression : false-expression. Count positive అయితే PRESENT, లేదంటే MISSING. Selected branch మాత్రమే evaluate అవుతుంది. ఇక్కడ simple label choice కోసం useful; complex multi-rule validation కి explicit if branches readable. Next draft లో combined condition వాడి bug ని observe చేస్తాం.",
    "qs": [
      [
        2029,
        "Both && and boolean & require both operands to be true. && skips the right operand when the left is false; & evaluates both operands."
      ],
      [
        2030,
        "Both || and boolean | return true when at least one operand is true. || skips the right operand when the left is true; | evaluates both."
      ],
      [
        2031,
        "Short-circuit evaluation avoids evaluating a right-hand boolean operand when the left operand already determines the result. It is useful for safe null or zero guards."
      ],
      [
        2037,
        "The conditional operator condition ? valueIfTrue : valueIfFalse selects one of two expressions. Use it for a concise value choice, not deeply nested logic."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 33,
    "day": 3,
    "screen": "IntelliJ IDEA / 04-short-circuit.md",
    "questions": [
      {
        "id": 2029,
        "code": "Q2029",
        "question": "What is the difference between && and & when used with boolean expressions?",
        "answer": "Both && and boolean & require both operands to be true. && skips the right operand when the left is false; & evaluates both operands.",
        "day": 3,
        "step": 33,
        "action": "D003-A04",
        "status": "introduced",
        "evidence": "career/day-003/04-short-circuit.md"
      },
      {
        "id": 2030,
        "code": "Q2030",
        "question": "What is the difference between || and | when used with boolean expressions?",
        "answer": "Both || and boolean | return true when at least one operand is true. || skips the right operand when the left is true; | evaluates both.",
        "day": 3,
        "step": 33,
        "action": "D003-A04",
        "status": "introduced",
        "evidence": "career/day-003/04-short-circuit.md"
      },
      {
        "id": 2031,
        "code": "Q2031",
        "question": "What is short-circuit evaluation in Java?",
        "answer": "Short-circuit evaluation avoids evaluating a right-hand boolean operand when the left operand already determines the result. It is useful for safe null or zero guards.",
        "day": 3,
        "step": 33,
        "action": "D003-A04",
        "status": "introduced",
        "evidence": "career/day-003/04-short-circuit.md"
      },
      {
        "id": 2037,
        "code": "Q2037",
        "question": "What is the ternary operator, and when would you use it?",
        "answer": "The conditional operator condition ? valueIfTrue : valueIfFalse selects one of two expressions. Use it for a concise value choice, not deeply nested logic.",
        "day": 3,
        "step": 33,
        "action": "D003-A04",
        "status": "introduced",
        "evidence": "career/day-003/04-short-circuit.md"
      }
    ]
  },
  "D003-A05": {
    "time": "11:15",
    "app": "IntelliJ IDEA",
    "domain": "Survey validation",
    "path": "career/project/src/SurveyValidationDraft.java",
    "title": "Implement the first validator draft",
    "body": "public class SurveyValidationDraft {\n    public static boolean valid(int count, long bytes, double latitude, double longitude) {\n        return count > 0 && bytes >= 0\n            && !(latitude < -90 || latitude > 90)\n            && !(longitude < -180 || longitude > 180);\n    }\n    public static void main(String[] args) {\n        System.out.println(\"Normal: \" + valid(120, 3500000000L, 17.385, 78.4867));\n        System.out.println(\"NaN: \" + valid(120, 3500000000L, Double.NaN, 78.4867));\n    }\n}",
    "te": "SurveyValidationDraft class లో public static boolean valid(int count, long bytes, double latitude, double longitude) అనే method. boolean return type, valid పేరు, parentheses లో comma-separated typed parameters. Call చేసినప్పుడు arguments corresponding parameters కి values అవుతాయి. static కాబట్టి object లేకుండా call.\n\nreturn count>0 && bytes>=0 && !(latitude < -90 || latitude > 90) && !(longitude < -180 || longitude > 180);\nreturn expression result caller కి ఇస్తుంది, method ముగుస్తుంది. !(...) అంటే parentheses లోని out-of-range condition negate. Normal latitude 17.385 కి comparisons false,false → OR false → !false true. All four conditions true అయితే valid true.\n\nmain లో valid(120,3500000000L,17.385,78.4867) call చేసి result ని \"Normal: \" తో concatenate. రెండో call Double.NaN అనే special double constant latitude గా ఇస్తుంది. NaN means Not a Number; ordered comparisons (<, >, <=, >=) NaN తో false. అందుకే negated OR true అవుతుంది. ఈ draft ని మార్చకుండా ఉంచి next run లో defect reproduce చేద్దాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 34,
    "day": 3,
    "screen": "IntelliJ IDEA / SurveyValidationDraft.java",
    "questions": []
  },
  "D003-A06": {
    "time": "11:45",
    "app": "PowerShell",
    "domain": "Survey validation",
    "path": "career/day-003/setup/01-run-draft.ps1",
    "title": "Reproduce the unexpected NaN result",
    "body": "# From career/project\njavac -d out src/SurveyValidationDraft.java\njava -cp out SurveyValidationDraft",
    "te": "javac -d out src/SurveyValidationDraft.java compile; java -cp out SurveyValidationDraft main execute. Actual output Normal: true, NaN: true. First line expected: count120, bytes nonnegative, coordinates bounds లో. Second line surprising: NaN latitude కూడా accept అయింది.\n\nTrace: Double.NaN < -90 → false. Double.NaN > 90 → false. false || false → false. !false → true. Longitude valid, remaining conditions true; whole valid expression true. ఇది Java comparison semantics, compiler error కాదు. Program exit 0 అయినా business logic wrong కావచ్చు. Testing only successful exit సరిపోదు.\n\nExpected NaN rejection, actual true. QA defect report కి reproducible input, expected/actual, exact command evidence ఇస్తాం. Next acceptance criteria finite checks తో refine చేస్తాం.",
    "qs": [],
    "result": "[Verified reference]\njavac -d out src/SurveyValidationDraft.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out SurveyValidationDraft\nNormal: true\nNaN: true\nExit code: 0",
    "verified": true,
    "step": 35,
    "day": 3,
    "screen": "PowerShell / 01-run-draft.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -d out src/SurveyValidationDraft.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21",
        "verified": true
      },
      {
        "command": "java -cp out SurveyValidationDraft",
        "output": "Normal: true\nNaN: true",
        "exit": 0,
        "platform": "Linux / OpenJDK 21",
        "verified": true
      }
    ]
  },
  "D003-A07": {
    "time": "13:15",
    "app": "Workspace",
    "domain": "Survey validation",
    "path": "career/day-003/05-qa-feedback.md",
    "title": "Review QA feedback and refine the acceptance criteria",
    "body": "QA finding: NaN latitude was accepted.\nExpected: reject NaN and positive/negative infinity for both coordinates.\nKeep inclusive endpoints. Return the first failed rule.\nPreserve draft for reproduction; use SurveyValidator for corrected behavior.",
    "te": "QA defect అంటే code runs కానీ expected behavior కి mismatch. NaN Not a Number; positive/negative infinity కూడా non-finite double values. Latitude/longitude valid finite coordinate numbers కావాలి. Bounds check ఒక్కటే కాదు, finite check explicitly అవసరం.\n\nDouble.isFinite(value) Java static helper; finite number అయితే true, NaN లేదా infinity అయితే false. !Double.isFinite(latitude) అంటే invalid non-finite value. Inclusive endpoints -90,90,-180,180 మాత్రం accept కావాలి. First failed rule order count, bytes, latitude, longitude.\n\nDraft file preserve చేయడం వల్ల defect reproduce చేయగలం; corrected SurveyValidator separate class. Regression check అంటే fix తర్వాత old behavior తిరిగి break కాకుండా test. QA message లో కొత్త evidence ఆధారంగా rule clarify చేస్తున్నాం, కేవలం previous assignment repeat కాదు.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 36,
    "day": 3,
    "screen": "Workspace / 05-qa-feedback.md",
    "questions": []
  },
  "D003-A08": {
    "time": "13:45",
    "app": "IntelliJ IDEA",
    "domain": "Survey validation",
    "path": "career/day-003/06-control-flow.md",
    "title": "Choose explicit conditional branches and error codes",
    "body": "if (count <= 0) return \"INVALID_COUNT\";\nif (bytes < 0) return \"INVALID_BYTES\";\nif (!Double.isFinite(latitude) || latitude < -90 || latitude > 90) {\n    return \"INVALID_LATITUDE\";\n}\n// First failed rule returns immediately.\nreturn \"VALID\"; // excerpt; longitude check added in final class",
    "te": "if (count <= 0) return \"INVALID_COUNT\"; లో if keyword conditional execution; parentheses లో boolean condition. true అయితే return statement method వెంటనే ముగించి String error code ఇస్తుంది. Single statement కి braces optional, కానీ multiple statements ఉంటే { } block అవసరం. ; statement terminator.\n\nSecond if bytes < 0 → INVALID_BYTES; first return జరిగినా second if execute కాదు. !Double.isFinite(latitude) || latitude < -90 || latitude > 90 లో method call, NOT, OR combine. Non-finite అయితే first operand true; || వల్ల remaining comparisons skip. Finite అయితే bounds check. Braces latitude error branch body.\n\nreturn \"VALID\"; చివరికి reach అయితే earlier checks pass. ఇది excerpt: longitude check final class లో add అవుతుంది. if/else-if ladder కూడా use చేయవచ్చు; early return వల్ల nested blocks తగ్గి first-error priority clear అవుతుంది. String error codes text literals, actual exception కాదు. Next complete method రెండు coordinate axes check చేస్తుంది.",
    "qs": [
      [
        2009,
        "An if executes a block when its condition is true. if-else selects between two branches. An if-else-if ladder tests conditions in order and executes the first true branch, or the final else if none match."
      ],
      [
        2027,
        "Java evaluates chained if-else-if conditions top to bottom, stops at the first true condition, and skips the remaining branches."
      ],
      [
        2028,
        "A statement is an executable language construct. A block groups zero or more statements within braces and introduces a local scope."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 37,
    "day": 3,
    "screen": "IntelliJ IDEA / 06-control-flow.md",
    "questions": [
      {
        "id": 2009,
        "code": "Q2009",
        "question": "What is the difference between if, if-else, and an if-else-if ladder in Java?",
        "answer": "An if executes a block when its condition is true. if-else selects between two branches. An if-else-if ladder tests conditions in order and executes the first true branch, or the final else if none match.",
        "day": 3,
        "step": 37,
        "action": "D003-A08",
        "status": "introduced",
        "evidence": "career/day-003/06-control-flow.md"
      },
      {
        "id": 2027,
        "code": "Q2027",
        "question": "How does Java evaluate chained if-else conditions?",
        "answer": "Java evaluates chained if-else-if conditions top to bottom, stops at the first true condition, and skips the remaining branches.",
        "day": 3,
        "step": 37,
        "action": "D003-A08",
        "status": "introduced",
        "evidence": "career/day-003/06-control-flow.md"
      },
      {
        "id": 2028,
        "code": "Q2028",
        "question": "What is the difference between a statement and a block in Java?",
        "answer": "A statement is an executable language construct. A block groups zero or more statements within braces and introduces a local scope.",
        "day": 3,
        "step": 37,
        "action": "D003-A08",
        "status": "introduced",
        "evidence": "career/day-003/06-control-flow.md"
      }
    ]
  },
  "D003-A09": {
    "time": "14:15",
    "app": "IntelliJ IDEA",
    "domain": "Survey validation",
    "path": "career/project/src/SurveyValidator.java",
    "title": "Implement the corrected validator and guarded average",
    "body": "public class SurveyValidator {\n    public static String validate(int count, long bytes, double latitude, double longitude) {\n        if (count <= 0) return \"INVALID_COUNT\";\n        if (bytes < 0) return \"INVALID_BYTES\";\n        if (!Double.isFinite(latitude) || latitude < -90 || latitude > 90) {\n            return \"INVALID_LATITUDE\";\n        }\n        if (!Double.isFinite(longitude) || longitude < -180 || longitude > 180) {\n            return \"INVALID_LONGITUDE\";\n        }\n        return \"VALID\";\n    }\n    public static double averageBytes(int count, long bytes) {\n        if (count <= 0 || bytes < 0) return Double.NaN;\n        return (double) bytes / count;\n    }\n}",
    "te": "SurveyValidator లో validate method return type String; valid/invalid status text caller కి ఇస్తుంది. Parameters count, bytes, latitude, longitude typed గా ఉన్నాయి. మొదటి guard count<=0, రెండో bytes<0. Each return method exit; multiple invalid values ఉంటే first order wins.\n\nLatitude if condition !Double.isFinite(latitude) || latitude < -90 || latitude > 90. Double class static isFinite(double) boolean returns. ! negate. OR లో any invalid condition true అయితే INVALID_LATITUDE. Longitude కి అదే logic with -180,180. Bounds exact equal allowed. All guards false అయితే \"VALID\". NaN comparison trap ఇక లేదు.\n\npublic static double averageBytes(int count,long bytes) method numeric result return చేస్తుంది. if (count<=0 || bytes<0) return Double.NaN; invalid input కి sentinel NaN; real numeric average కాదు. Caller Double.isNaN(result) ద్వారా detect చేయాలి, result==Double.NaN కాదు. Valid input కి (double) bytes/count floating division. Example 2,5 → 2.5. Guard first కాబట్టి zero count division execute కాదు.\n\nఈ class లో main లేదు; reusable methods ఇతర classes నుంచి SurveyValidator.validate(...) ద్వారా call అవుతాయి. Next test harness main ద్వారా each method verify చేస్తాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 38,
    "day": 3,
    "screen": "IntelliJ IDEA / SurveyValidator.java",
    "questions": []
  },
  "D003-A10": {
    "time": "14:45",
    "app": "IntelliJ IDEA",
    "domain": "Survey validation",
    "path": "career/project/src/SurveyValidationTest.java",
    "title": "Add boundary and regression checks",
    "body": "public class SurveyValidationTest {\n    private static void check(String label, String expected, String actual) {\n        if (!expected.equals(actual)) throw new AssertionError(label + \": \" + actual);\n        System.out.println(\"PASS \" + label + \" -> \" + actual);\n    }\n    public static void main(String[] args) {\n        check(\"normal\", \"VALID\", SurveyValidator.validate(120, 3500000000L, 17.385, 78.4867));\n        check(\"zero count\", \"INVALID_COUNT\", SurveyValidator.validate(0, 0, 0, 0));\n        check(\"negative count\", \"INVALID_COUNT\", SurveyValidator.validate(-1, 0, 0, 0));\n        check(\"negative bytes\", \"INVALID_BYTES\", SurveyValidator.validate(1, -1, 0, 0));\n        check(\"lower boundaries\", \"VALID\", SurveyValidator.validate(1, 0, -90, -180));\n        check(\"upper boundaries\", \"VALID\", SurveyValidator.validate(1, 0, 90, 180));\n        check(\"latitude outside\", \"INVALID_LATITUDE\", SurveyValidator.validate(1, 0, 90.01, 0));\n        check(\"longitude outside\", \"INVALID_LONGITUDE\", SurveyValidator.validate(1, 0, 0, -180.01));\n        check(\"NaN latitude\", \"INVALID_LATITUDE\", SurveyValidator.validate(1, 0, Double.NaN, 0));\n        check(\"infinite longitude\", \"INVALID_LONGITUDE\", SurveyValidator.validate(1, 0, 0, Double.POSITIVE_INFINITY));\n        if (SurveyValidator.averageBytes(2, 5) != 2.5) throw new AssertionError(\"fractional average\");\n        if (!Double.isNaN(SurveyValidator.averageBytes(0, 5))) throw new AssertionError(\"zero count guard\");\n        System.out.println(\"PASS fractional average and zero count guard\");\n        System.out.println(\"12 checks passed\");\n    }\n}",
    "te": "Test class SurveyValidationTest. private static void check(String label,String expected,String actual) helper: private అంటే class లోపలే access; static object అవసరం లేదు; void return value లేదు. expected known correct string, actual validator result. if (!expected.equals(actual)) throw new AssertionError(label + \": \" + actual); equals String contents compare చేస్తుంది, == references compare చేయవచ్చు. ! mismatch detect. throw exception/control failure; new AssertionError object create; test stop అవుతుంది. Pass అయితే println PASS label -> actual.\n\nmain లో check(\"normal\",\"VALID\",SurveyValidator.validate(...)) nested call: validator ముందుగా evaluate అయ్యి result actual parameter కి వెళ్తుంది. Zero/negative count INVALID_COUNT; negative bytes INVALID_BYTES; lower/upper exact boundaries VALID; 90.01,-180.01 outside; Double.NaN latitude and Double.POSITIVE_INFINITY longitude reject. Each check independent arguments.\n\nAverage tests: averageBytes(2,5)!=2.5 true అయితే throw; zero guard కి !Double.isNaN(...) true అయితే throw. Double.isNaN special value detection. 10 status checks + 2 average assertions =12. PASS messages 11 lines (two averages combined), final 12 checks passed. JUnit ఇంకా add చేయలేదు; simple fail-fast harness. Next compile/run actual assertions.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 39,
    "day": 3,
    "screen": "IntelliJ IDEA / SurveyValidationTest.java",
    "questions": []
  },
  "D003-A11": {
    "time": "15:30",
    "app": "PowerShell",
    "domain": "Survey validation",
    "path": "career/day-003/setup/02-run-regression.ps1",
    "title": "Execute the complete regression checks",
    "body": "# From career/project\njavac -d out src/SurveyValidator.java src/SurveyValidationTest.java\njava -cp out SurveyValidationTest",
    "te": "javac -d out src/SurveyValidator.java src/SurveyValidationTest.java రెండు dependent classes compile చేస్తుంది. Test class validator ని call చేస్తుంది కాబట్టి both bytecode available కావాలి. java -cp out SurveyValidationTest main runs assertions.\n\nOutput PASS normal -> VALID నుంచి PASS infinite longitude -> INVALID_LONGITUDE వరకు ten status cases. Lower/upper boundaries pass అంటే inclusive rules preserve అయ్యాయి. NaN latitude invalid అంటే draft defect corrected. Fractional average and zero guard combined line two checks. Final 12 checks passed, exit 0: AssertionError throw కాలేదు.\n\nPassing tests defined cases కి evidence మాత్రమే, every possible input correct అని proof కాదు. Additional negative infinity, NaN longitude, multi-error priority మీ independent task. Regression tests future changes తో behavior retain అవుతోందా check చేయడానికి reuse చేస్తాం.",
    "qs": [],
    "result": "[Verified reference]\njavac -d out src/SurveyValidator.java src/SurveyValidationTest.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out SurveyValidationTest\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\nExit code: 0",
    "verified": true,
    "step": 40,
    "day": 3,
    "screen": "PowerShell / 02-run-regression.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -d out src/SurveyValidator.java src/SurveyValidationTest.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21",
        "verified": true
      },
      {
        "command": "java -cp out SurveyValidationTest",
        "output": "PASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21",
        "verified": true
      }
    ]
  },
  "D003-A12": {
    "time": "16:15",
    "app": "Workspace",
    "domain": "Survey validation",
    "path": "career/day-003/07-practice.md",
    "title": "Complete the independent validation assignment",
    "body": "Add independent checks for negative infinity and NaN longitude.\nVerify priority when both count and bytes are invalid.\nExplain why !(latitude < -90 || latitude > 90) accepts NaN.\nCompare && and & with a zero-count guard.\nRecord your output without changing the reference tests.",
    "te": "ఇప్పుడు reference tests untouched గా ఉంచి new independent test cases create చేయండి. Double.NEGATIVE_INFINITY latitude లేదా longitude ఇవ్వండి; finite guard invalid status return చేయాలి. NaN longitude తో other fields valid ఉంచండి. Count=0, bytes=-1 రెండూ invalid అయితే order ప్రకారం INVALID_COUNT first.\n\n!(latitude<-90 || latitude>90) ని NaN తో evaluate చేసి intermediate booleans చెప్పండి. Count=0, bytes=5L తో count>0 && bytes/count>=0 safe false. & వాడితే both operands evaluate అవుతాయి; integer division zero ArithmeticException. Separate experiment లో catch/observe చేయండి. Predicted response, observed response, exit status వేరుగా note చేయండి. ఇది కొత్త evidence; previous tests copy చేయడం కాదు.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 41,
    "day": 3,
    "screen": "Workspace / 07-practice.md",
    "questions": []
  },
  "D003-A13": {
    "time": "17:00",
    "app": "Workspace",
    "domain": "Survey validation",
    "path": "career/day-003/08-handover.md",
    "title": "Share the end-of-day status and next assignment",
    "body": "Delivered: draft validator, corrected validator, regression test harness.\nReference execution: draft defect reproduced; 12 checks passed.\nLearner verification: pending.\nNext: repeated survey records, loops and batch validation.",
    "te": "Day 3 delivered draft, corrected validator, tests. Main insight: type valid అయినా business value invalid కావచ్చు; code successfully run అయినా logic wrong కావచ్చు. NaN defect reproduce చేసి isFinite guard ద్వారా correct చేశాం. 12 checks reference evidence.\n\nHandover లో defect input, actual true, expected rejection, correction, tests summary, independent pending work concise గా share చేయాలి. My Experience లో independently understand/implement చేసిన skills మాత్రమే confirm చేయండి. రేపు ఒక record బదులు multiple survey counts batch గా process చేస్తాం; validator method reuse చేస్తూ loops నేర్చుకుంటాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 42,
    "day": 3,
    "screen": "Workspace / 08-handover.md",
    "questions": []
  },
  "D004-A01": {
    "time": "09:00",
    "app": "Workspace",
    "domain": "Batch validation",
    "path": "career/day-004/01-assignment.md",
    "title": "Review ATSJ-004 batch validation requirements",
    "body": "# ATSJ-004 — Batch survey validation\nReuse SurveyValidator from Day 003.\nProcess a sample sequence of image counts.\nOther metadata uses known valid fixtures: bytes=0, latitude=0, longitude=0.\nReport accepted and rejected counts and the first invalid index.\nEmpty batches return zero totals and index -1.\nScope: local count-focused batch experiment; full survey records come later.",
    "te": "నిన్న SurveyValidator.validate method ద్వారా ఒక record validనా అని తెలుసుకున్నాం. ఇప్పుడు ఒకేసారి ఐదు image counts వచ్చాయని అనుకుందాం: 120, 0, 75, -1, 42. ప్రతి count కోసం అదే validator call ని చేత్తో ఐదుసార్లు రాస్తే కొత్త record వచ్చినప్పుడు code మార్చాల్సి వస్తుంది. Loop అంటే ఒక code block ని repeated inputs మీద execute చేసే mechanism.\n\nBatch అంటే కలిసి process చేసే inputs సమూహం. Accepted count అంటే valid records ఎన్ని, rejected count అంటే invalid records ఎన్ని. First invalid index అంటే మొదటి invalid element position, Java లో zero నుంచి count చేస్తాం. Example లో 0 అనే invalid count రెండో element; index 1.\n\nఈరోజు పూర్తి survey object లేదు. count మాత్రమే variable; bytes=0L, latitude=0.0, longitude=0.0 valid fixture values. Fixture అంటే test purpose కోసం known data. Empty batch కి accepted=0, rejected=0, first invalid=-1. ఈ requirement వల్ల loop traversal, counters, early exit నేర్చుకోవడానికి సరైన foundation.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 43,
    "day": 4,
    "screen": "Workspace / 01-assignment.md",
    "questions": []
  },
  "D004-A02": {
    "time": "09:25",
    "app": "IntelliJ IDEA",
    "domain": "Java loops",
    "path": "career/day-004/02-indexed-loop.md",
    "title": "Introduce a fixed array and indexed for loop",
    "body": "int[] counts = {120, 0, 75, -1, 42};\nfor (int i = 0; i < counts.length; i++) {\n    System.out.println(i + \": \" + counts[i]);\n}\n// Array indices run from 0 to length - 1.\n// i is local to the loop.",
    "te": "int[] counts = {120, 0, 75, -1, 42};\nint[] అంటే integer array type. [] type పక్కన elements sequence అని సూచిస్తుంది. counts variable array reference. = initializer assignment. { } లో comma-separated five elements; ఇక్కడ initializer braces, method body కాదు. Array length 5; valid indices 0,1,2,3,4. counts[0] అంటే 120, counts[1] అంటే 0, counts[4] అంటే 42. counts[5] access చేస్తే ArrayIndexOutOfBoundsException.\n\nfor (int i = 0; i < counts.length; i++) {\n    System.out.println(i + \": \" + counts[i]);\n}\nfor keyword loop. Parentheses లో semicolons తో మూడు parts: int i=0 initialization once; i<counts.length condition ప్రతి iteration ముందు; i++ update ప్రతి body completion తర్వాత. counts.length array field, method కాదు, కాబట్టి parentheses లేవు. Body braces మధ్య print statement.\n\nTrace: i=0, 0<5 true, output 0: 120, i becomes 1. i=1 → 1: 0. i=2 → 2: 75. i=3 → 3: -1. i=4 → 4: 42. i=5, 5<5 false, loop stop. ఇవి snippet యొక్క predicted output lines; actual run ని తరువాత verify చేస్తాం. <= పెడితే i=5 వద్ద invalid index. i scope for statement లోనే; loop బయట variable అందుబాటులో ఉండదు.\n\nSupplementary reference execution: ఇదే indexed loop ని LoopAuditDemo.java లో main method లో పెట్టి actual గా run చేశాం. Compile exit0, stdout/stderr లేదు.\n\n```powershell\njavac -d out src/LoopAuditDemo.java\njava -cp out LoopAuditDemo\n```\n```text\nIndexed traversal:\n0: 120\n1: 0\n2: 75\n3: -1\n4: 42\n```\n\nఇది actual run మొదటి output segment. Five lines రావడం length5 కి evidence. Index5 print కాలేదు; condition false అయ్యింది. Full run exit0. Original replay unchanged; supplementary evidence audit లో ఉంది.",
    "qs": [
      [
        2014,
        "A for loop groups initialization, condition and update, and is convenient when iteration is count- or index-based. A while loop tests a condition before each iteration and is useful when termination depends on changing state."
      ],
      [
        2026,
        "A local variable declared in a loop initializer or block is accessible only within its defined scope. A for-loop initializer variable is not available after that loop."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 44,
    "day": 4,
    "screen": "IntelliJ IDEA / 02-indexed-loop.md",
    "questions": [
      {
        "id": 2014,
        "code": "Q2014",
        "question": "What is the difference between a for loop and a while loop?",
        "answer": "A for loop groups initialization, condition and update, and is convenient when iteration is count- or index-based. A while loop tests a condition before each iteration and is useful when termination depends on changing state.",
        "day": 4,
        "step": 44,
        "action": "D004-A02",
        "status": "introduced",
        "evidence": "career/day-004/02-indexed-loop.md"
      },
      {
        "id": 2026,
        "code": "Q2026",
        "question": "What is the scope of a variable declared inside a loop or conditional block?",
        "answer": "A local variable declared in a loop initializer or block is accessible only within its defined scope. A for-loop initializer variable is not available after that loop.",
        "day": 4,
        "step": 44,
        "action": "D004-A02",
        "status": "introduced",
        "evidence": "career/day-004/02-indexed-loop.md"
      }
    ]
  },
  "D004-A03": {
    "time": "10:00",
    "app": "IntelliJ IDEA",
    "domain": "Java loops",
    "path": "career/day-004/03-enhanced-for.md",
    "title": "Choose enhanced for when the index is unnecessary",
    "body": "int accepted = 0;\nfor (int count : counts) {\n    if (count > 0) accepted++;\n}\n// Enhanced for traverses array elements directly.\n// Reassigning count does not modify the array element.",
    "te": "int accepted = 0; counter variable initial value zero. Index తెలుసుకోవాల్సిన అవసరం లేకుండా each value process చేయడానికి enhanced for:\n\nfor (int count : counts) {\n    if (count > 0) accepted++;\n}\nఇక్కడ int count iteration variable; colon (:) అంటే counts array నుంచి ఒక్కో value తీసుకో. ప్రతి iteration లో next element value count లో copy అవుతుంది. Traditional for లా index, condition, update చేత్తో రాయాల్సిన అవసరం లేదు. if condition true అయితే accepted++ counter ని ఒకటి పెంచుతుంది.\n\nTrace: 120>0 true → accepted=1; 0>0 false → 1; 75 true → 2; -1 false → 2; 42 true → 3. Result 3; ఈ snippet print statement లేకపోవడం వల్ల terminal output కాదు, variable state. Primitive count local copy ని మార్చితే counts array element మారదు. Index లేదా element replacement అవసరమైతే traditional for వాడాలి. Batch summary కి enhanced for, first invalid position కి indexed for సరిపోతాయి.\n\nAudit reference: ఇదే enhanced loop తర్వాత counter value print చేశాం.\n\n```java\nSystem.out.println(\"Enhanced accepted: \" + accepted);\n```\n```text\nEnhanced accepted: 3\n```\n\nఇది actual captured output, prediction కాదు. Loop లో accepted++ మాత్రమే ఉంది కాబట్టి ప్రతి iteration output ఉండదు; చివర explicit println ద్వారా state observable చేశాం.",
    "qs": [
      [
        2016,
        "Use enhanced for when you need each array or Iterable element and do not need its index, custom traversal or element replacement."
      ],
      [
        2017,
        "Enhanced for does not expose an index directly. Reassigning the iteration variable does not replace the element; custom stepping or structural changes usually require another approach."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 45,
    "day": 4,
    "screen": "IntelliJ IDEA / 03-enhanced-for.md",
    "questions": [
      {
        "id": 2016,
        "code": "Q2016",
        "question": "When would you choose an enhanced for loop over a traditional for loop?",
        "answer": "Use enhanced for when you need each array or Iterable element and do not need its index, custom traversal or element replacement.",
        "day": 4,
        "step": 45,
        "action": "D004-A03",
        "status": "introduced",
        "evidence": "career/day-004/03-enhanced-for.md"
      },
      {
        "id": 2017,
        "code": "Q2017",
        "question": "What are the limitations of the enhanced for loop?",
        "answer": "Enhanced for does not expose an index directly. Reassigning the iteration variable does not replace the element; custom stepping or structural changes usually require another approach.",
        "day": 4,
        "step": 45,
        "action": "D004-A03",
        "status": "introduced",
        "evidence": "career/day-004/03-enhanced-for.md"
      }
    ]
  },
  "D004-A04": {
    "time": "10:35",
    "app": "IntelliJ IDEA",
    "domain": "Java loops",
    "path": "career/day-004/04-while.md",
    "title": "Compare while and do-while with bounded examples",
    "body": "int i = 0;\nwhile (i < 3) {\n    i++;\n}\nint attempts = 0;\ndo {\n    attempts++;\n} while (attempts < 0);\n// while can execute zero times; do-while executes at least once.\n// Ensure the condition can become false.",
    "te": "int i = 0;\nwhile (i < 3) { i++; }\nwhile condition ముందు evaluate చేస్తుంది. i=0<3 true → body i++ →1. 1<3 true →2. 2<3 true →3. 3<3 false → stop. Initialization loop బయట ఉంది; update body లో. Update లేకపోతే condition true గా ఉండి infinite loop రావచ్చు. Starting i=3 అయితే body ఒక్కసారి కూడా execute కాదు.\n\nint attempts = 0;\ndo { attempts++; } while (attempts < 0);\ndo keyword ముందు body execute చేస్తుంది, తరువాత while condition. attempts 0 నుంచి 1; 1<0 false; exit. Condition initial state లోనే false అయినా do-while body కనీసం ఒకసారి execute అవుతుంది. చివర while condition తర్వాత semicolon అవసరం.\n\nKnown count traversal కి for convenient; condition-based repetition కి while; కనీసం ఒక operation చేసి తర్వాత repeat decide చేయడానికి do-while. Production retry కి max attempts, backoff/error handling అవసరం; ఈ చిన్న experiment loop mechanics మాత్రమే. Predicted final i=3, attempts=1; తరువాత LoopChecks output తో verify.",
    "qs": [
      [
        2015,
        "while checks its condition before the body, so it may execute zero times. do-while checks after the body, so it executes at least once."
      ],
      [
        2021,
        "Yes. A loop can run indefinitely when its condition never becomes false, an update is missing, or it intentionally uses while(true). Define a termination condition for bounded work."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 46,
    "day": 4,
    "screen": "IntelliJ IDEA / 04-while.md",
    "questions": [
      {
        "id": 2015,
        "code": "Q2015",
        "question": "What is the difference between a while loop and a do-while loop?",
        "answer": "while checks its condition before the body, so it may execute zero times. do-while checks after the body, so it executes at least once.",
        "day": 4,
        "step": 46,
        "action": "D004-A04",
        "status": "introduced",
        "evidence": "career/day-004/04-while.md"
      },
      {
        "id": 2021,
        "code": "Q2021",
        "question": "Can a loop run forever in Java, and what are common ways this happens?",
        "answer": "Yes. A loop can run indefinitely when its condition never becomes false, an update is missing, or it intentionally uses while(true). Define a termination condition for bounded work.",
        "day": 4,
        "step": 46,
        "action": "D004-A04",
        "status": "introduced",
        "evidence": "career/day-004/04-while.md"
      }
    ]
  },
  "D004-A05": {
    "time": "11:10",
    "app": "IntelliJ IDEA",
    "domain": "Java loops",
    "path": "career/day-004/05-control.md",
    "title": "Understand break, continue and return",
    "body": "for (int count : counts) {\n    if (count <= 0) continue;\n    System.out.println(count);\n}\nfor (int count : counts) {\n    if (count <= 0) break;\n    System.out.println(count);\n}\n// continue skips the remainder of this iteration.\n// break exits the nearest loop.\n// return exits the entire method.",
    "te": "for (int count : counts) లో each array value తీసుకుంటున్నాం. if (count <= 0) continue; అంటే current value invalid అయితే continue keyword current iteration మిగిలిన statements skip చేసి next element కి వెళ్తుంది. కాబట్టి println valid counts మాత్రమే print చేస్తుంది: 120,75,42. Zero వచ్చినప్పుడు మొత్తం loop ఆగదు.\n\nరెండో loop if (count <= 0) break; లో break nearest loop నుంచి బయటకు వస్తుంది. First count120 print, రెండో count0 invalid → break; 75,-1,42 visit కావు. Predicted output 120 మాత్రమే. Loop తర్వాత method లో other statements ఉంటే execute అవుతాయి.\n\nreturn మాత్రం entire method నుంచి exit అవుతుంది; non-void method return value ఇస్తుంది. First invalid index search లో return i; తో earliest failure index caller కి పంపుతాం. Summary కావాలంటే continue; stop at first invalid but more work outside loop ఉంటే break; method result ready అయితే return. Requirement బట్టి keyword select చేయాలి.\n\nAudit reference: అదే array తో రెండు loops independently execute చేశాం.\n\n```text\nContinue:\n120\n75\n42\nBreak:\n120\n```\n\nఇది LoopAuditDemo actual output segment (exit0). continue లో invalid 0 skip అయినా later 75,42 వచ్చాయి; break లో second slot వద్ద ఆగిపోయి తరువాత valid values కూడా print కాలేదు. ఒకే input తో outputs compare చేస్తే business impact clear: invalid records skip చేయాలా, processing stop చేయాలా అన్నది requirement decision.",
    "qs": [
      [
        2018,
        "break exits the nearest enclosing loop or switch; control resumes after it."
      ],
      [
        2019,
        "continue skips the remainder of the current iteration and proceeds to the next iteration, including the for-loop update if applicable."
      ],
      [
        2023,
        "return exits the entire method immediately, not just the loop, and returns a value if required."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 47,
    "day": 4,
    "screen": "IntelliJ IDEA / 05-control.md",
    "questions": [
      {
        "id": 2018,
        "code": "Q2018",
        "question": "What does the break statement do inside a loop?",
        "answer": "break exits the nearest enclosing loop or switch; control resumes after it.",
        "day": 4,
        "step": 47,
        "action": "D004-A05",
        "status": "introduced",
        "evidence": "career/day-004/05-control.md"
      },
      {
        "id": 2019,
        "code": "Q2019",
        "question": "What does the continue statement do inside a loop?",
        "answer": "continue skips the remainder of the current iteration and proceeds to the next iteration, including the for-loop update if applicable.",
        "day": 4,
        "step": 47,
        "action": "D004-A05",
        "status": "introduced",
        "evidence": "career/day-004/05-control.md"
      },
      {
        "id": 2023,
        "code": "Q2023",
        "question": "What happens when return is executed inside a loop?",
        "answer": "return exits the entire method immediately, not just the loop, and returns a value if required.",
        "day": 4,
        "step": 47,
        "action": "D004-A05",
        "status": "introduced",
        "evidence": "career/day-004/05-control.md"
      }
    ]
  },
  "D004-A06": {
    "time": "11:45",
    "app": "IntelliJ IDEA",
    "domain": "Java loops",
    "path": "career/day-004/06-increment.md",
    "title": "Trace prefix and postfix changes",
    "body": "int n = 2;\nint before = n++; // before=2, n=3\nint after = ++n;  // after=4, n=4\nint old = n--;    // old=4, n=3\nint next = --n;   // next=2, n=2\n// Standalone n++ and ++n both increment n once.",
    "te": "int n = 2; counter initial value. int before = n++; postfix increment: expression పాత value 2 yield చేస్తుంది, తరువాత n becomes 3. కాబట్టి before=2, n=3.\n\nint after = ++n; prefix increment: ముందే n=4, expression new value 4 yield చేస్తుంది. after=4, n=4.\nint old = n--; postfix decrement: old=4, తర్వాత n=3.\nint next = --n; prefix decrement: n ముందుగా 2, next=2.\n\n++ అంటే value ఒకటి increase, -- decrease. Assignment expression లో old/new result distinction ఉంటుంది. Standalone n++; లేదా ++n; రెండూ n ని ఒకసారి పెంచుతాయి; result ఉపయోగించట్లేదు. for update లో i++ సాధారణం. Complex expression లో ఒకే variable ని multiple times increment చేస్తే చదవడం కష్టం. Trace table లాగా before/after values గుర్తుపెట్టుకుంటే interview question answer కూడా సులభం. ఈ predicted states ని LoopChecks లో print చేసి actual behavior observe చేస్తాం.",
    "qs": [
      [
        2040,
        "Postfix increment x++ yields the old value and then increments x. Prefix ++x increments first and yields the new value. As standalone statements both increment once."
      ],
      [
        2041,
        "Postfix decrement x-- yields the old value and then decrements. Prefix --x decrements first and yields the new value."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 48,
    "day": 4,
    "screen": "IntelliJ IDEA / 06-increment.md",
    "questions": [
      {
        "id": 2040,
        "code": "Q2040",
        "question": "What is the difference between prefix increment and postfix increment?",
        "answer": "Postfix increment x++ yields the old value and then increments x. Prefix ++x increments first and yields the new value. As standalone statements both increment once.",
        "day": 4,
        "step": 48,
        "action": "D004-A06",
        "status": "introduced",
        "evidence": "career/day-004/06-increment.md"
      },
      {
        "id": 2041,
        "code": "Q2041",
        "question": "What is the difference between prefix decrement and postfix decrement?",
        "answer": "Postfix decrement x-- yields the old value and then decrements. Prefix --x decrements first and yields the new value.",
        "day": 4,
        "step": 48,
        "action": "D004-A06",
        "status": "introduced",
        "evidence": "career/day-004/06-increment.md"
      }
    ]
  },
  "D004-A07": {
    "time": "13:10",
    "app": "IntelliJ IDEA",
    "domain": "Batch validation",
    "path": "career/project/src/SurveyBatch.java",
    "title": "Implement reusable count-batch processing",
    "body": "public class SurveyBatch {\n    public static int[] summarize(int[] counts) {\n        int accepted = 0, rejected = 0;\n        for (int count : counts) {\n            String status = SurveyValidator.validate(count, 0L, 0.0, 0.0);\n            if (!status.equals(\"VALID\")) {\n                rejected++;\n                continue;\n            }\n            accepted++;\n        }\n        return new int[]{accepted, rejected};\n    }\n    public static int firstInvalid(int[] counts) {\n        for (int i = 0; i < counts.length; i++) {\n            if (counts[i] <= 0) return i;\n        }\n        return -1;\n    }\n    public static void main(String[] args) {\n        int[] counts = {120, 0, 75, -1, 42};\n        int[] result = summarize(counts);\n        System.out.println(\"Accepted: \" + result[0] + \", rejected: \" + result[1]);\n        System.out.println(\"First invalid index: \" + firstInvalid(counts));\n    }\n}",
    "te": "ఇప్పుడు SurveyBatch class ని logical stages గా చదువుదాం.\n\n1. Method contract\npublic static int[] summarize(int[] counts)\nint[] return type అంటే method integer array return చేస్తుంది; summarize పేరు; int[] counts parameter input array. static కాబట్టి object అవసరం లేదు. int accepted=0, rejected=0; ఒకే type తో రెండు counters initialize.\n\n2. Each record validate\nfor (int count : counts) ప్రతి value. String status = SurveyValidator.validate(count, 0L, 0.0, 0.0); class name dot static method; first argument current count; 0L long bytes; రెండు 0.0 double coordinates. Existing validator reuse చేస్తున్నాం, duplicate validation logic కాదు.\n\n3. Counters and control flow\nif (!status.equals(\"VALID\")) { rejected++; continue; }\nstatus.equals contents compare చేస్తుంది. ! result negate. Invalid అయితే rejected counter పెంచి continue ద్వారా accepted++ skip. Valid అయితే if false, accepted++. Input 120,0,75,-1,42 state trace (accepted,rejected): (1,0),(1,1),(2,1),(2,2),(3,2).\n\nreturn new int[]{accepted, rejected}; new int[] array creation expression; initializer values; result[0] accepted, result[1] rejected. ఈ positional contract చిన్న experiment కి సరిపోతుంది; later result class తో readable names ఇస్తాం.\n\n4. Search separately\npublic static int firstInvalid(int[] counts) returns one int. Indexed for i=0..length-1; if counts[i]<=0 return i; earliest invalid దగ్గర method exit. None found అయితే return -1; valid index negative కాదు కాబట్టి sentinel. Empty array loop skip చేసి -1.\n\n5. main\nint[] counts initializer; int[] result=summarize(counts); method output reference. println result[0], result[1] concatenation; firstInvalid(counts) nested call. Predicted accepted 3,rejected 2, first invalid index1. Next compile/run తో evidence verify.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 49,
    "day": 4,
    "screen": "IntelliJ IDEA / SurveyBatch.java",
    "questions": []
  },
  "D004-A08": {
    "time": "13:45",
    "app": "PowerShell",
    "domain": "Batch validation",
    "path": "career/day-004/setup/01-run-batch.ps1",
    "title": "Compile with the existing validator and run the batch",
    "body": "# From career/project\njavac -d out src/SurveyValidator.java src/SurveyBatch.java\njava -cp out SurveyBatch",
    "te": "javac -d out src/SurveyValidator.java src/SurveyBatch.java\nఇక్కడ two source paths ఎందుకు? SurveyBatch class SurveyValidator.validate method మీద depend అవుతుంది; compiler కి dependency class/source available కావాలి. -d out class files generate చేస్తుంది. Compile success silent, exit 0. java -cp out SurveyBatch main execute చేస్తుంది; SurveyValidator కి main అవసరం లేదు, అది called dependency.\n\nActual output Accepted: 3, rejected: 2. Count 120,75,42 accepted; 0,-1 rejected. Accepted+rejected=5, input length. First invalid index: 1 అంటే second element, count0. అది invalid count value 0 కాదు, position1. Summary full loop complete చేస్తుంది; search earliest invalid దగ్గర return అవుతుంది. Same array కి two distinct algorithms.\n\nSample success ఒక్కటే enough కాదు. Empty batch, all invalid, all valid, first-invalid edge cases next QA review.",
    "qs": [],
    "result": "[Verified reference]\njavac -d out src/SurveyValidator.java src/SurveyBatch.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out SurveyBatch\nAccepted: 3, rejected: 2\nFirst invalid index: 1\nExit code: 0",
    "verified": true,
    "step": 50,
    "day": 4,
    "screen": "PowerShell / 01-run-batch.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -d out src/SurveyValidator.java src/SurveyBatch.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21",
        "verified": true
      },
      {
        "command": "java -cp out SurveyBatch",
        "output": "Accepted: 3, rejected: 2\nFirst invalid index: 1",
        "exit": 0,
        "platform": "Linux / OpenJDK 21",
        "verified": true
      }
    ]
  },
  "D004-A09": {
    "time": "14:10",
    "app": "Workspace",
    "domain": "Batch validation",
    "path": "career/day-004/07-qa-cases.md",
    "title": "Review QA batch edge cases",
    "body": "QA checklist:\n- Empty array: [0, 0], first invalid = -1.\n- All invalid: accepted 0, rejected equal to length.\n- Mixed: accepted + rejected = length.\n- First invalid: zero-based index; all valid returns -1.\n- Null array is outside today's input contract; document it rather than silently masking it.",
    "te": "Edge case అంటే typical input కాకుండా boundary/unusual situation. Empty array length0; enhanced for body zero iterations, counters initialized0 కాబట్టి return [0,0]; indexed search initial 0<0 false, return -1.\n\nAll-invalid {0,-1} లో accepted0, rejected2. Mixed array invariant accepted+rejected=length; ప్రతి input exactly one counter కి contribute చేయాలి. All-valid search -1. First invalid index zero-based; first item invalid అయితే 0 return, అది not-found sentinel కాదు.\n\nNull array మరియు empty array వేరు: new int[]{} actual object length0, null reference ఏ array ని point చేయదు. counts.length లేదా enhanced for null మీద NullPointerException రావచ్చు. Current task contract null exclude చేసింది; full validation తరువాత. Error ని hide చేయడానికి null ని automatically empty గా మార్చడం requirement లేకుండా చేయకూడదు. Next test harness లో accepted/rejected and search behavior separate assertions.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 51,
    "day": 4,
    "screen": "Workspace / 07-qa-cases.md",
    "questions": []
  },
  "D004-A10": {
    "time": "14:35",
    "app": "IntelliJ IDEA",
    "domain": "Batch validation",
    "path": "career/project/src/SurveyBatchTest.java",
    "title": "Add nine regression assertions",
    "body": "public class SurveyBatchTest {\n    private static void check(String label, int expected, int actual) {\n        if (expected != actual) throw new AssertionError(label + \": \" + actual);\n        System.out.println(\"PASS \" + label);\n    }\n    public static void main(String[] args) {\n        int[] mixed = SurveyBatch.summarize(new int[]{120, 0, 75, -1, 42});\n        check(\"mixed accepted\", 3, mixed[0]);\n        check(\"mixed rejected\", 2, mixed[1]);\n        int[] empty = SurveyBatch.summarize(new int[]{});\n        check(\"empty accepted\", 0, empty[0]);\n        check(\"empty rejected\", 0, empty[1]);\n        int[] invalid = SurveyBatch.summarize(new int[]{0, -1});\n        check(\"all invalid accepted\", 0, invalid[0]);\n        check(\"all invalid rejected\", 2, invalid[1]);\n        check(\"first invalid\", 1, SurveyBatch.firstInvalid(new int[]{3, 0, -1}));\n        check(\"all valid\", -1, SurveyBatch.firstInvalid(new int[]{1, 2}));\n        check(\"empty search\", -1, SurveyBatch.firstInvalid(new int[]{}));\n        System.out.println(\"9 checks passed\");\n    }\n}",
    "te": "SurveyBatchTest class లో check helper:\nprivate static void check(String label,int expected,int actual)\nlabel text, expected correct int, actual method result. if (expected != actual) integer value inequality; true అయితే throw new AssertionError(label + \": \" + actual); failure stop చేస్తుంది. Else println PASS label. Strings content compare కోసం ముందు equals చూశాం; ints కోసం != సరైన operator.\n\nmain లో int[] mixed = SurveyBatch.summarize(new int[]{120,0,75,-1,42}); new int[] literal array creation, summarize returns two totals. check(\"mixed accepted\",3,mixed[0]); check(\"mixed rejected\",2,mixed[1]); first argument case name, second expected, third actual. Empty array new int[]{} తో both zero. Invalid array {0,-1} తో 0,2. ఇలా six counter assertions.\n\nSearch tests: firstInvalid(new int[]{3,0,-1}) →1; all valid {1,2} →-1; empty →-1. Total 6+3=9 assertions. Last println \"9 checks passed\" ప్రతి prior assertion pass అయితేనే reach అవుతుంది. One fail అయితే exception మరియు label, final success line ఉండదు. Tests actual methods verify చేస్తాయి, output strings manually compare చేయడం కాదు. Next execution లో real results చూడాలి.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 52,
    "day": 4,
    "screen": "IntelliJ IDEA / SurveyBatchTest.java",
    "questions": []
  },
  "D004-A11": {
    "time": "15:05",
    "app": "IntelliJ IDEA",
    "domain": "Java loops",
    "path": "career/project/src/LoopChecks.java",
    "title": "Implement executable loop behavior experiments",
    "body": "public class LoopChecks {\n    public static void main(String[] args) {\n        int i = 0;\n        while (i < 3) i++;\n        System.out.println(\"While count: \" + i);\n        int attempts = 0;\n        do { attempts++; } while (attempts < 0);\n        System.out.println(\"Do-while attempts: \" + attempts);\n        int n = 2;\n        System.out.println(\"Postfix: \" + n++ + \", now: \" + n);\n        System.out.println(\"Prefix: \" + ++n + \", now: \" + n);\n        System.out.println(\"Post-decrement: \" + n-- + \", now: \" + n);\n        System.out.println(\"Pre-decrement: \" + --n + \", now: \" + n);\n        int visited = 0;\n        for (int count : new int[]{3, 0, 5}) {\n            if (count == 0) break;\n            visited++;\n        }\n        System.out.println(\"Visited before break: \" + visited);\n    }\n}",
    "te": "LoopChecks separate main లో earlier snippets ని runnable experiments గా తీసుకొచ్చాం.\n\nint i=0; while(i<3) i++; single statement body braces లేకుండా valid. Counter 0→1→2→3; output While count: 3. do { attempts++; } while(attempts<0); do-while once →1, condition false.\n\nSystem.out.println(\"Postfix: \" + n++ + \", now: \" + n);\nJava operands left-to-right evaluate. n=2 ఉన్నప్పుడు n++ expression 2, side effect n=3, last n current 3, output Postfix: 2, now: 3. Prefix ++n first increments 3→4, output Prefix: 4, now: 4. Post-decrement n-- old4, now3. Pre-decrement --n new2, now2.\n\nint visited=0; enhanced for new int[]{3,0,5}; first value3 condition count==0 false, visited++→1. Next0 equality true, break; 5 visit కాదు. Visited before break:1. == equality, = assignment కాదు. ఈ experiment లో each line predicted state తో compare చేస్తాం. Production code లో side-effect expressions చిన్నగా readable గా ఉంచడం మంచిది.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 53,
    "day": 4,
    "screen": "IntelliJ IDEA / LoopChecks.java",
    "questions": []
  },
  "D004-A12": {
    "time": "15:30",
    "app": "PowerShell",
    "domain": "Batch validation",
    "path": "career/day-004/setup/02-regression.ps1",
    "title": "Run batch tests and loop experiments",
    "body": "# From career/project\njavac -d out src/SurveyValidator.java src/SurveyBatch.java src/SurveyBatchTest.java src/LoopChecks.java\njava -cp out SurveyBatchTest\njava -cp out LoopChecks",
    "te": "javac -d out src/SurveyValidator.java src/SurveyBatch.java src/SurveyBatchTest.java src/LoopChecks.java నాలుగు source files compile చేస్తుంది. Test depends on SurveyBatch, Batch depends on Validator; LoopChecks standalone. Successful silent compile తర్వాత two java commands separate main classes execute చేస్తాయి.\n\nSurveyBatchTest output nine PASS labels and 9 checks passed; exit0. Empty, all invalid, mixed, first invalid, all valid, empty search verified. LoopChecks output While count:3; Do-while attempts:1; Postfix:2 now3; Prefix:4 now4; Post-decrement:4 now3; Pre-decrement:2 now2; Visited before break:1. Earlier step predictions actual run తో match అవుతున్నాయి.\n\nఇవి two distinct executions; one test harness verifies assertions, other observable experiments show language behavior. మీ independent code ఇంకా execute చేయలేదు. Next input మార్చి predict, run, compare చేయండి.",
    "qs": [],
    "result": "[Verified reference]\njavac -d out src/SurveyValidator.java src/SurveyBatch.java src/SurveyBatchTest.java src/LoopChecks.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out SurveyBatchTest\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out LoopChecks\nWhile count: 3\nDo-while attempts: 1\nPostfix: 2, now: 3\nPrefix: 4, now: 4\nPost-decrement: 4, now: 3\nPre-decrement: 2, now: 2\nVisited before break: 1\nExit code: 0",
    "verified": true,
    "step": 54,
    "day": 4,
    "screen": "PowerShell / 02-regression.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -d out src/SurveyValidator.java src/SurveyBatch.java src/SurveyBatchTest.java src/LoopChecks.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21",
        "verified": true
      },
      {
        "command": "java -cp out SurveyBatchTest",
        "output": "PASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21",
        "verified": true
      },
      {
        "command": "java -cp out LoopChecks",
        "output": "While count: 3\nDo-while attempts: 1\nPostfix: 2, now: 3\nPrefix: 4, now: 4\nPost-decrement: 4, now: 3\nPre-decrement: 2, now: 2\nVisited before break: 1",
        "exit": 0,
        "platform": "Linux / OpenJDK 21",
        "verified": true
      }
    ]
  },
  "D004-A13": {
    "time": "16:15",
    "app": "Workspace",
    "domain": "Batch validation",
    "path": "career/day-004/08-practice.md",
    "title": "Complete independent batch exercises",
    "body": "Use counts {5, -2, 8, 0, 9}.\nPredict summary and first invalid index before executing.\nWrite a while-loop equivalent of the indexed traversal.\nExplain break versus continue using the same array.\nAdd a test for an invalid first element.\nKeep the reference implementation unchanged.",
    "te": "Input {5,-2,8,0,9} తో practice. Reference implementation reuse చేయవచ్చు కానీ new independent test/source file create చేయండి. Indexes 0..4; count invalid when <=0. ముందుగా each iteration accepted/rejected counter values paper మీద trace చేయండి; first invalid index ఏదో predict చేయండి.\n\nIndexed for equivalent while రాయడానికి int i=0; while(i<counts.length) { ...; i++; } structure. Update తప్పకుండా execute కావాలి; continue ముందు update skip అయితే infinite loop రావచ్చు. Enhanced for version లో continue, break తేడా same array తో observe చేయండి. First element invalid array ఉదా {0,5} కి firstInvalid expected0 assertion add చేయండి.\n\nExpected output మరియు actual output వేరు note చేయండి. Reference files మార్చకుండా కొత్త cases execute చేయండి. మీకు syntax, loop order, index, result contract explain చేయడం వస్తే relevant checklist skills confirm చేయండి.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 55,
    "day": 4,
    "screen": "Workspace / 08-practice.md",
    "questions": []
  },
  "D004-A14": {
    "time": "17:00",
    "app": "Workspace",
    "domain": "Batch validation",
    "path": "career/day-004/09-handover.md",
    "title": "Record daily handover and review my experience",
    "body": "Delivered: SurveyBatch, SurveyBatchTest and LoopChecks.\nReference: 9 batch assertions passed; loop experiments executed.\nScope: count-focused batches with valid fixture metadata; null arrays outside contract.\nLearner assessment: pending.\nNext: arrays, methods and complete survey record modelling.\nOpen My Experience to review today's competencies and record independent progress.",
    "te": "Day 4 end: SurveyBatch, SurveyBatchTest, LoopChecks delivered. Batch summary one complete traversal, first-invalid search early return. Existing validator reuse చేయడం వల్ల prior business rule maintain అయింది. Nine assertions actual reference passed; loop state experiments separate execution evidence.\n\nScope limitation: full survey data కాదు, count-focused batch with valid fixture metadata. Null array current contract బయట. Team status లో ఈ limitation చెప్పడం ముఖ్యం; all possible survey records supported అని claim చేయకూడదు. Next arrays, methods, complete survey record modelling.\n\nMy Experience లో today skills independently explain/demonstrate చేయగలిగితేనే check చేయండి. Daily review ద్వారా original evidence కి jump చేయవచ్చు. రేపు array indices మాత్రమే కాకుండా richer record representation, reusable method responsibilities మీద clarity పెంచుతాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 56,
    "day": 4,
    "screen": "Workspace / 09-handover.md",
    "questions": []
  },
  "D005-A01": {
    "time": "09:00",
    "app": "Workspace",
    "domain": "Survey records",
    "path": "career/day-005/01-assignment.md",
    "title": "Define full-record batch requirements",
    "body": "# ATSJ-005 — Full survey record modelling\nReplace count-only batches with records carrying id, count, bytes, latitude and longitude.\nAn absent record is MISSING_RECORD; a null or blank ID is INVALID_ID.\nReuse SurveyValidator for numeric metadata.\nReturn named accepted/rejected totals and first invalid index.\nAn empty array is valid; a null array is a caller error.",
    "te": "నిన్న count values మాత్రమే array లో పెట్టి bytes, coordinates అన్నీ fixed fixture values గా ఇచ్చాం. అంటే count సరైనదైతే record accept అయ్యేది, actual location తప్పుగా ఉన్నా మన batch కి తెలియదు. ఈరోజు ప్రతి survey కి దాని స్వంత ID, image count, total bytes, latitude, longitude కలిపి ఒక unit గా represent చేయాలి. Object అంటే related state ని ఒకచోట ఉంచే instance; class ఆ state structure ని define చేస్తుంది. ఇప్పటి వరకు main methods ఉన్న classes వాడాం, కానీ per-survey object create చేయలేదు.\n\nRequirement లో మూడు different missing-data cases ఉన్నాయి: array లో slot null అయితే MISSING_RECORD; object ఉంది కానీ ID null లేదా whitespace మాత్రమే అయితే INVALID_ID; మొత్తం array reference null అయితే caller contract violation. Empty array మాత్రం actual object, length zero. ఈ distinctions code లో explicit గా ఉండాలి. Day 003 numeric validation rules మార్చడం లేదు. వాటికి object fields pass చేస్తాం. Day 004 positional int[] result బదులు named result fields ఇవ్వడం వల్ల caller కి result[0] అర్థం guess చేయాల్సిన అవసరం ఉండదు.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 57,
    "day": 5,
    "screen": "Workspace / 01-assignment.md",
    "questions": []
  },
  "D005-A02": {
    "time": "09:30",
    "app": "IntelliJ IDEA",
    "domain": "Survey records",
    "path": "career/project/src/SurveyRecord.java",
    "title": "Define instance fields and a constructor",
    "body": "public class SurveyRecord {\n    public final String id;\n    public final int count;\n    public final long bytes;\n    public final double latitude;\n    public final double longitude;\n\n    public SurveyRecord(String id, int count, long bytes, double latitude, double longitude) {\n        this.id = id;\n        this.count = count;\n        this.bytes = bytes;\n        this.latitude = latitude;\n        this.longitude = longitude;\n    }\n}",
    "te": "Class ని ఒక survey వివరాలు కలిపి ఉంచే structure గా ఊహించండి. మనం కొత్త record create చేసిన ప్రతిసారీ అదే structure తో వేర్వేరు values కలిగిన object వస్తుంది.\n\n```java\npublic final String id;\npublic final int count;\npublic final long bytes;\npublic final double latitude;\npublic final double longitude;\n```\n\nఇవి instance fields: method లో declare చేసిన local variables కాదు; ప్రతి object కి తన values ఉంటాయి. public అంటే other classes వీటిని read చేయగలవు. final అంటే initialization తర్వాత field ని మరో value కి assign చేయలేం. String immutable, మిగిలినవి primitives కాబట్టి ఈ simple object state construction తర్వాత మారదు. Public fields చిన్న lesson కోసం deliberate choice; later encapsulation తో access design refine చేస్తాం.\n\n```java\npublic SurveyRecord(String id, int count, long bytes, double latitude, double longitude) {\n    this.id = id;\n    this.count = count;\n    this.bytes = bytes;\n    this.latitude = latitude;\n    this.longitude = longitude;\n}\n```\n\nConstructor పేరు class పేరుతో exact match అవుతుంది; return type ఉండదు, void కూడా రాయకూడదు. Parentheses లో typed parameters caller నుంచి వస్తాయి. this అంటే ప్రస్తుతం construct అవుతున్న object; this.id field, right side id local parameter. రెండూ same name కాబట్టి shadowing; this లేకుండా id=id అంటే parameter ని దానికే assign చేసినట్టవుతుంది. Final fields initialize కావు కాబట్టి compiler reject చేయగలదు. Constructor data store చేస్తుంది, validate చేయదు: invalid input objects కూడా తయారుచేసి batch validator ద్వారా reject చేయగలం. ఈ parameterized constructor ఉన్నప్పుడు compiler automatic no-argument constructor ఇవ్వదు.",
    "qs": [
      [
        60,
        "A class defines a type and its members; an object is an instance of that type with its own state."
      ],
      [
        61,
        "SurveyRecord is a class; new SurveyRecord(\"SUR-201\", 120, 3500000000L, 17.385, 78.4867) creates one object representing a survey."
      ],
      [
        73,
        "A constructor initializes a newly created object. It has the same name as its class and no return type."
      ],
      [
        80,
        "A constructor does not declare or return a value. A bare return; can end it; the new expression evaluates to the constructed reference."
      ],
      [
        82,
        "Java recognizes a constructor declaration by the class name and absence of a return type."
      ],
      [
        83,
        "Declaring only a parameterized constructor prevents the compiler from supplying a default no-argument constructor; new SurveyRecord() fails to compile."
      ],
      [
        2048,
        "A parameter or local variable can shadow a field with the same name. this.id explicitly refers to the current object's field."
      ],
      [
        2049,
        "Local variables belong to a block or method; instance fields belong to an object; static fields belong to the class. Parameters are local to the invocation."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 58,
    "day": 5,
    "screen": "IntelliJ IDEA / SurveyRecord.java",
    "questions": [
      {
        "id": 60,
        "code": "Q0060",
        "question": "Can you explain the concepts of classes and objects?",
        "answer": "A class defines a type and its members; an object is an instance of that type with its own state.",
        "day": 5,
        "step": 58,
        "action": "D005-A02",
        "status": "introduced",
        "evidence": "career/project/src/SurveyRecord.java"
      },
      {
        "id": 61,
        "code": "Q0061",
        "question": "Can you provide a real-world example of a class and an object?",
        "answer": "SurveyRecord is a class; new SurveyRecord(\"SUR-201\", 120, 3500000000L, 17.385, 78.4867) creates one object representing a survey.",
        "day": 5,
        "step": 58,
        "action": "D005-A02",
        "status": "introduced",
        "evidence": "career/project/src/SurveyRecord.java"
      },
      {
        "id": 73,
        "code": "Q0073",
        "question": "What is a Constructor?",
        "answer": "A constructor initializes a newly created object. It has the same name as its class and no return type.",
        "day": 5,
        "step": 58,
        "action": "D005-A02",
        "status": "introduced",
        "evidence": "career/project/src/SurveyRecord.java"
      },
      {
        "id": 80,
        "code": "Q0080",
        "question": "Can a Constructor return anything?",
        "answer": "A constructor does not declare or return a value. A bare return; can end it; the new expression evaluates to the constructed reference.",
        "day": 5,
        "step": 58,
        "action": "D005-A02",
        "status": "introduced",
        "evidence": "career/project/src/SurveyRecord.java"
      },
      {
        "id": 82,
        "code": "Q0082",
        "question": "Why does a Constructor have the same name as its Class?",
        "answer": "Java recognizes a constructor declaration by the class name and absence of a return type.",
        "day": 5,
        "step": 58,
        "action": "D005-A02",
        "status": "introduced",
        "evidence": "career/project/src/SurveyRecord.java"
      },
      {
        "id": 83,
        "code": "Q0083",
        "question": "What happens if a Class defines only a Parameterized Constructor and you try to create the Object using a No-Argument Constructor?",
        "answer": "Declaring only a parameterized constructor prevents the compiler from supplying a default no-argument constructor; new SurveyRecord() fails to compile.",
        "day": 5,
        "step": 58,
        "action": "D005-A02",
        "status": "introduced",
        "evidence": "career/project/src/SurveyRecord.java"
      },
      {
        "id": 2048,
        "code": "Q2048",
        "question": "What is variable shadowing in Java?",
        "answer": "A parameter or local variable can shadow a field with the same name. this.id explicitly refers to the current object's field.",
        "day": 5,
        "step": 58,
        "action": "D005-A02",
        "status": "introduced",
        "evidence": "career/project/src/SurveyRecord.java"
      },
      {
        "id": 2049,
        "code": "Q2049",
        "question": "What is the difference between local, instance, and static variable scope?",
        "answer": "Local variables belong to a block or method; instance fields belong to an object; static fields belong to the class. Parameters are local to the invocation.",
        "day": 5,
        "step": 58,
        "action": "D005-A02",
        "status": "introduced",
        "evidence": "career/project/src/SurveyRecord.java"
      }
    ]
  },
  "D005-A03": {
    "time": "10:05",
    "app": "IntelliJ IDEA",
    "domain": "Object arrays",
    "path": "career/project/src/RecordArrayDemo.java",
    "title": "Allocate an object array and populate individual slots",
    "body": "public class RecordArrayDemo {\n    public static void main(String[] args) {\n        SurveyRecord[] records = new SurveyRecord[3];\n        System.out.println(\"Initial slot: \" + records[0]);\n        records[0] = new SurveyRecord(\"SUR-201\", 120, 3500000000L, 17.385, 78.4867);\n        records[1] = new SurveyRecord(\"SUR-202\", 75, 4200000000L, 91.0, 78.0);\n        System.out.println(\"Length: \" + records.length);\n        System.out.println(\"First ID: \" + records[0].id);\n        System.out.println(\"Second latitude: \" + records[1].latitude);\n        System.out.println(\"Third slot: \" + records[2]);\n    }\n}",
    "te": "Day 004 లో int[] counts అంటే ప్రతి slot లో integer value. ఇప్పుడు SurveyRecord[] అంటే ప్రతి slot లో SurveyRecord object reference లేదా null.\n\n```java\nSurveyRecord[] records = new SurveyRecord[3];\n```\n\nLeft side type, variable పేరు records; right side new array allocate చేస్తుంది. [3] అంటే capacity length మూడు, indices 0,1,2. ఇది మూడు SurveyRecord objects create చేయదు. Reference slots default null. మొదటి println లో records[0] null ని text గా concatenate చేస్తుంది; field access చేయడం లేదు కాబట్టి exception రాదు.\n\n```java\nrecords[0] = new SurveyRecord(\"SUR-201\", 120, 3500000000L, 17.385, 78.4867);\n```\n\nnew SurveyRecord(...) object allocate చేసి constructor call చేస్తుంది. Arguments order ID, count, bytes, latitude, longitude. L long literal అని Day 002 లో చూశాం. Returned reference ని records[0] slot లో store చేస్తాం. Next slot కి వేరే object create చేస్తున్నాం; latitude 91.0 deliberately invalid. Third slot unassigned, null గానే ఉంటుంది.\n\n```java\nSystem.out.println(\"First ID: \" + records[0].id);\n```\n\nముందు records[0] reference తీసుకుని dot ద్వారా ఆ object field id read చేస్తుంది. records.length fixed array length 3; populated count 2 కాదు. records[2] ని direct print చేస్తే null; records[2].id అంటే null object నుంచి field read చేయడానికి ప్రయత్నం, crash. ఇప్పటి program direct null print మాత్రమే చేస్తుంది. Next reference experiment లో ఒకే object కి రెండు variables ఎలా point చేయవచ్చో చూస్తాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 59,
    "day": 5,
    "screen": "IntelliJ IDEA / RecordArrayDemo.java",
    "questions": []
  },
  "D005-A04": {
    "time": "10:40",
    "app": "IntelliJ IDEA",
    "domain": "Object arrays",
    "path": "career/project/src/ReferenceDemo.java",
    "title": "Trace aliases and Java pass-by-value semantics",
    "body": "public class ReferenceDemo {\n    static void replace(SurveyRecord record) {\n        record = new SurveyRecord(\"SUR-999\", 1, 0L, 0, 0);\n        System.out.println(\"Inside method: \" + record.id);\n    }\n    public static void main(String[] args) {\n        SurveyRecord first = new SurveyRecord(\"SUR-201\", 120, 3500000000L, 17.385, 78.4867);\n        SurveyRecord alias = first;\n        System.out.println(\"Same reference: \" + (first == alias));\n        replace(first);\n        System.out.println(\"Caller ID: \" + first.id);\n    }\n}",
    "te": "Reference variable లో whole object copy కాదు; object ని identify చేసే reference value ఉంటుంది. ఈ difference method call behavior లో ముఖ్యమైనది.\n\n```java\nSurveyRecord alias = first;\nSystem.out.println(\"Same reference: \" + (first == alias));\n```\n\nfirst already object reference. alias assignment reference value copy చేస్తుంది, కొత్త SurveyRecord create చేయదు. Object references మీద == రెండూ ఒకే object ని సూచిస్తున్నాయా check చేస్తుంది. Parentheses comparison ముందుగా evaluate చేయించి boolean ని String తో concatenate చేస్తాయి. Same field values ఉన్న రెండు separately created objects అయినా == false కావచ్చు.\n\n```java\nstatic void replace(SurveyRecord record) {\n    record = new SurveyRecord(\"SUR-999\", 1, 0L, 0, 0);\n    System.out.println(\"Inside method: \" + record.id);\n}\n```\n\nJava arguments అన్నీ pass by value. replace(first) call లో first reference value copy అయ్యి parameter record లో వస్తుంది. Method లో record = new ... అనేది local parameter ని కొత్త object కి reassign చేస్తుంది; caller variable first మారదు. static void method కి returned value లేదు; class లోపల direct call చేయవచ్చు. 0 integer literal double parameter కి widening అవుతుంది. Caller output SUR-201 అని predict చేస్తున్నాం; inside SUR-999. Mutable object అయితే copied reference ద్వారా fields మార్చితే caller అదే object లో మార్పు చూడగలదు; మన SurveyRecord final fields కారణంగా mutation allow కాదు. Reassignment, mutation రెండూ వేరు.",
    "qs": [
      [
        32,
        "Java always passes arguments by value. For an object, the copied value is a reference; caller and callee may refer to the same object."
      ],
      [
        2060,
        "Java always passes arguments by value. For an object, the copied value is a reference; caller and callee may refer to the same object."
      ],
      [
        2061,
        "Reassigning a reference parameter changes only the method's local copy. The caller's variable still holds its original reference."
      ],
      [
        2053,
        "For primitive operands == compares values (after applicable numeric promotion); for object references == tests identity (same object or both null)."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 60,
    "day": 5,
    "screen": "IntelliJ IDEA / ReferenceDemo.java",
    "questions": [
      {
        "id": 32,
        "code": "Q0032",
        "question": "Do you know the meaning of Pass by Value and Pass by Reference in Java?",
        "answer": "Java always passes arguments by value. For an object, the copied value is a reference; caller and callee may refer to the same object.",
        "day": 5,
        "step": 60,
        "action": "D005-A04",
        "status": "introduced",
        "evidence": "career/project/src/ReferenceDemo.java",
        "answerGroup": 32
      },
      {
        "id": 2060,
        "code": "Q2060",
        "question": "Does Java pass objects by reference or pass references by value?",
        "answer": "Java always passes arguments by value. For an object, the copied value is a reference; caller and callee may refer to the same object.",
        "day": 5,
        "step": 60,
        "action": "D005-A04",
        "status": "introduced",
        "evidence": "career/project/src/ReferenceDemo.java",
        "answerGroup": 32
      },
      {
        "id": 2061,
        "code": "Q2061",
        "question": "What happens when a method reassigns an object parameter?",
        "answer": "Reassigning a reference parameter changes only the method's local copy. The caller's variable still holds its original reference.",
        "day": 5,
        "step": 60,
        "action": "D005-A04",
        "status": "introduced",
        "evidence": "career/project/src/ReferenceDemo.java"
      },
      {
        "id": 2053,
        "code": "Q2053",
        "question": "What is the difference between == for primitive values and == for object references?",
        "answer": "For primitive operands == compares values (after applicable numeric promotion); for object references == tests identity (same object or both null).",
        "day": 5,
        "step": 60,
        "action": "D005-A04",
        "status": "introduced",
        "evidence": "career/project/src/ReferenceDemo.java"
      }
    ]
  },
  "D005-A05": {
    "time": "11:05",
    "app": "PowerShell",
    "domain": "Object arrays",
    "path": "career/day-005/setup/01-run-records.ps1",
    "title": "Compile and observe array slots and reference behavior",
    "body": "# From career/project\njavac -d out src/SurveyRecord.java src/RecordArrayDemo.java src/ReferenceDemo.java\njava -cp out RecordArrayDemo\njava -cp out ReferenceDemo",
    "te": "ఇప్పుడు prediction ని actual execution తో compare చేద్దాం.\n\n```powershell\njavac -d out src/SurveyRecord.java src/RecordArrayDemo.java src/ReferenceDemo.java\n```\n\nCompiler కి మూడు source files pass చేశాం, ఎందుకంటే రెండు demo classes SurveyRecord type మీద depend అవుతాయి. -d out compiled class files destination. Exit 0, compiler stdout/stderr empty. Following two successful runs వల్ల required classes load అయ్యాయని కూడా evidence ఉంది.\n\n```powershell\njava -cp out RecordArrayDemo\n```\n```text\nInitial slot: null\nLength: 3\nFirst ID: SUR-201\nSecond latitude: 91.0\nThird slot: null\n```\n\nInitial slot null అని actual output: new array మాత్రమే create అయింది. Length 3 capacity; First ID SUR-201 object field; Second latitude 91.0 stored అయినా validate కాలేదు. Third slot null: only two objects constructed. కాబట్టి non-null array లో null entries ఉండవచ్చు.\n\n```powershell\njava -cp out ReferenceDemo\n```\n```text\nSame reference: true\nInside method: SUR-999\nCaller ID: SUR-201\n```\n\nSame reference true, inside method SUR-999, caller still SUR-201. Reference copy semantics confirm అయ్యాయి. Windows PowerShell UI replay; ఈ actual Java outputs Linux JDK 21.0.12.1 నుంచి capture చేశాం. రెండు programs exit 0. Next draft లో null entry ని field access చేస్తే ఏం అవుతుందో reproduce చేస్తాం.",
    "qs": [],
    "result": "[Verified reference]\njavac -d out src/SurveyRecord.java src/RecordArrayDemo.java src/ReferenceDemo.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out RecordArrayDemo\nInitial slot: null\nLength: 3\nFirst ID: SUR-201\nSecond latitude: 91.0\nThird slot: null\nExit code: 0\n\n[Verified reference]\njava -cp out ReferenceDemo\nSame reference: true\nInside method: SUR-999\nCaller ID: SUR-201\nExit code: 0",
    "verified": true,
    "step": 61,
    "day": 5,
    "screen": "PowerShell / 01-run-records.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -d out src/SurveyRecord.java src/RecordArrayDemo.java src/ReferenceDemo.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out RecordArrayDemo",
        "output": "Initial slot: null\nLength: 3\nFirst ID: SUR-201\nSecond latitude: 91.0\nThird slot: null",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out ReferenceDemo",
        "output": "Same reference: true\nInside method: SUR-999\nCaller ID: SUR-201",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      }
    ]
  },
  "D005-A06": {
    "time": "11:35",
    "app": "IntelliJ IDEA",
    "domain": "Full batch",
    "path": "career/project/src/RecordBatchDraft.java",
    "title": "Create a draft that exposes an absent-record failure",
    "body": "public class RecordBatchDraft {\n    public static void main(String[] args) {\n        SurveyRecord[] records = {new SurveyRecord(\"SUR-201\", 120, 3500000000L, 17.385, 78.4867), null};\n        for (SurveyRecord record : records) {\n            System.out.println(record.id + \": \" + SurveyValidator.validate(record.count, record.bytes, record.latitude, record.longitude));\n        }\n    }\n}",
    "te": "నిన్న enhanced for loop count values మీద work చేసింది. ఇప్పుడు అదే traversal కి record objects ఇస్తున్నాం.\n\n```java\nSurveyRecord[] records = {new SurveyRecord(\"SUR-201\", 120, 3500000000L, 17.385, 78.4867), null};\n```\n\nArray initializer braces లో first reference, second explicit null. ఇది deliberate reproduction input. for (SurveyRecord record : records) ప్రతి iteration లో reference value copy అవుతుంది; first iteration object, second null.\n\n```java\nSystem.out.println(record.id + \": \" + SurveyValidator.validate(record.count, record.bytes, record.latitude, record.longitude));\n```\n\nJava println argument expression evaluate చేసిన తర్వాతే print చేస్తుంది. Left నుంచి record.id field read, label concatenate, తరువాత validate method arguments read చేస్తుంది. First record లో fields available కాబట్టి VALID వస్తుంది. Second iteration record null: record.id evaluate చేసే సమయంలోనే NullPointerException. Validator null handling చేయడానికి అవకాశం కూడా రాదు, ఎందుకంటే method arguments తయారయ్యేలోపే exception. ఇది intentionally buggy draft. Final class గా దీన్ని ఉపయోగించం. Actual error text, line, exit code next step లో capture చేసి specific fix చేస్తాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 62,
    "day": 5,
    "screen": "IntelliJ IDEA / RecordBatchDraft.java",
    "questions": []
  },
  "D005-A07": {
    "time": "12:00",
    "app": "PowerShell",
    "domain": "Full batch",
    "path": "career/day-005/setup/02-reproduce-null.ps1",
    "title": "Reproduce the null-record crash and inspect the stack trace",
    "body": "# From career/project\njavac -d out src/SurveyRecord.java src/SurveyValidator.java src/RecordBatchDraft.java\njava -cp out RecordBatchDraft",
    "te": "Compile success అంటే syntax/types valid అని మాత్రమే; null dereference runtime లో జరుగుతుంది. Actual run:\n\n```powershell\njava -cp out RecordBatchDraft\n```\n```text\nSUR-201: VALID\nException in thread \"main\" java.lang.NullPointerException: Cannot read field \"id\" because \"<local5>\" is null\n\tat RecordBatchDraft.main(RecordBatchDraft.java:5)\nExit code: 1\n```\n\nFirst line SUR-201: VALID print అయింది, అంటే మొదటి iteration successful. Exception in thread \"main\" అంటే main execution thread లో uncaught exception. NullPointerException type, Cannot read field \"id\" diagnostic exact failure. <local5> compiler-generated local reference description; variable name output లో తప్పనిసరిగా ఉండదు. Stack trace లో RecordBatchDraft.main(RecordBatchDraft.java:5) అంటే main method, source line 5; అక్కడ println expression లో record.id first access.\n\nProgram exit 1, remaining processing ఆగిపోయింది. Day 004 invalid count కి continue వాడాం; ఇక్కడ record object itself లేదు కాబట్టి first guard field access ముందే ఉండాలి. QA కి minimal reproduction input array, first output line, full error, desired MISSING_RECORD status ఇవ్వాలి. Error ని blindly catch చేసి ignore చేయడం కాదు; absent slot ని known business state గా model చేద్దాం.",
    "qs": [],
    "result": "[Verified reference]\njavac -d out src/SurveyRecord.java src/SurveyValidator.java src/RecordBatchDraft.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out RecordBatchDraft\nSUR-201: VALID\nException in thread \"main\" java.lang.NullPointerException: Cannot read field \"id\" because \"<local5>\" is null\n\tat RecordBatchDraft.main(RecordBatchDraft.java:5)\nExit code: 1",
    "verified": true,
    "step": 63,
    "day": 5,
    "screen": "PowerShell / 02-reproduce-null.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -d out src/SurveyRecord.java src/SurveyValidator.java src/RecordBatchDraft.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out RecordBatchDraft",
        "output": "SUR-201: VALID\nException in thread \"main\" java.lang.NullPointerException: Cannot read field \"id\" because \"<local5>\" is null\n\tat RecordBatchDraft.main(RecordBatchDraft.java:5)",
        "exit": 1,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      }
    ]
  },
  "D005-A08": {
    "time": "13:10",
    "app": "IntelliJ IDEA",
    "domain": "Full batch",
    "path": "career/project/src/BatchResult.java",
    "title": "Replace positional summary values with named result fields",
    "body": "public class BatchResult {\n    public final int accepted;\n    public final int rejected;\n    public final int firstInvalidIndex;\n\n    public BatchResult(int accepted, int rejected, int firstInvalidIndex) {\n        this.accepted = accepted;\n        this.rejected = rejected;\n        this.firstInvalidIndex = firstInvalidIndex;\n    }\n}",
    "te": "Day 004 లో int[] result return చేసి result[0] accepted, result[1] rejected అని convention పెట్టాం. Caller order తప్పుగా గుర్తుపెట్టుకుంటే output semantically wrong అయినా compiler catch చేయదు. ఇప్పుడు summary concept కి separate class ఉపయోగిస్తున్నాం.\n\n```java\npublic final int accepted;\npublic final int rejected;\npublic final int firstInvalidIndex;\n```\n\nFields names వల్ల state meaning స్పష్టంగా ఉంటుంది. firstInvalidIndex = -1 అంటే no invalid item; zero valid index. Constructor మూడు ints receive చేసి this.field = parameter ద్వారా initialize చేస్తుంది. Final field values result construction తర్వాత reassign చేయలేం.\n\n```java\nreturn new BatchResult(accepted, rejected, firstInvalid);\n```\n\nఇది next implementation లో వాడబోయే expression. Return type BatchResult అయితే method object reference return చేస్తుంది, మూడు unrelated primitive return values కాదు. Caller result.accepted, result.rejected read చేయగలదు. ఈ result object constructor validation చేయడం లేదు; counters correctness summarize method responsibility. Later private fields/accessors design చేయవచ్చు; ఇప్పటికి public final named fields తో focus on object modeling.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 64,
    "day": 5,
    "screen": "IntelliJ IDEA / BatchResult.java",
    "questions": []
  },
  "D005-A09": {
    "time": "13:45",
    "app": "IntelliJ IDEA",
    "domain": "Full batch",
    "path": "career/project/src/FullSurveyBatch.java",
    "title": "Implement guarded record validation and a named batch summary",
    "body": "public class FullSurveyBatch {\n    public static String status(SurveyRecord record) {\n        if (record == null) return \"MISSING_RECORD\";\n        if (record.id == null || record.id.isBlank()) return \"INVALID_ID\";\n        return SurveyValidator.validate(record.count, record.bytes, record.latitude, record.longitude);\n    }\n    public static BatchResult summarize(SurveyRecord[] records) {\n        if (records == null) throw new IllegalArgumentException(\"records must not be null\");\n        int accepted = 0, rejected = 0, firstInvalid = -1;\n        for (int i = 0; i < records.length; i++) {\n            if (status(records[i]).equals(\"VALID\")) {\n                accepted++;\n            } else {\n                rejected++;\n                if (firstInvalid == -1) firstInvalid = i;\n            }\n        }\n        return new BatchResult(accepted, rejected, firstInvalid);\n    }\n}",
    "te": "ఇది రెండు methods ఉన్న reusable class. మొదటి method ఒక్క object validate చేస్తుంది; రెండోది array aggregate చేస్తుంది. ఈ separation వల్ల individual status ని UI లేదా future API కూడా reuse చేయవచ్చు.\n\n1. Guard order\n\n```java\npublic static String status(SurveyRecord record) {\n    if (record == null) return \"MISSING_RECORD\";\n    if (record.id == null || record.id.isBlank()) return \"INVALID_ID\";\n    return SurveyValidator.validate(record.count, record.bytes, record.latitude, record.longitude);\n}\n```\n\nrecord == null reference comparison. true అయితే return తో method ముగుస్తుంది; field access జరగదు. రెండో if లో object exists కాబట్టి record.id safe read. ID itself null అయితే || short-circuit వల్ల isBlank call skip అవుతుంది. String.isBlank() empty లేదా whitespace-only String కి true. Blank ID ని invalid అని business rule. Valid ID అయితే Day 003 validator కి object లోని four actual numeric values pass చేస్తాం. Static method లో implicit this లేదు; explicit record reference ద్వారా instance fields access చేయవచ్చు.\n\n2. Batch contract\n\n```java\nif (records == null) throw new IllegalArgumentException(\"records must not be null\");\n```\n\nNull array caller error; throw exception object create చేసి method abnormal completion. Empty array మాత్రం allowed. Counters initialize 0,0,-1. indexed loop status(records[i]) call చేసి equals(\"VALID\") check. Valid అయితే accepted++; otherwise rejected++. firstInvalid == -1 guard first rejected index మాత్రమే save చేస్తుంది; later rejected items overwrite చేయవు.\n\n```java\nreturn new BatchResult(accepted, rejected, firstInvalid);\n```\n\nLoop complete అయిన తర్వాత named object return. Single pass summary; ప్రతి slot కి ఒక్క validation call. Input records మార్చడం లేదు. Next demo five cases తో trace చేసి QA assertions రాస్తాం.\n\nWorked state trace: input indexes 0..4, status sequence VALID, INVALID_LATITUDE, MISSING_RECORD, INVALID_ID, VALID. Initialize (accepted,rejected,firstInvalid)=(0,0,-1). Index0 → (1,0,-1); index1 → (1,1,1); index2 → (1,2,1); index3 → (1,3,1); index4 → (2,3,1). firstInvalid guard వల్ల index1 తరువాత overwrite కాదు. ఈ prediction ని Step 68 actual output confirms. Return result array కాదు; named BatchResult object.",
    "qs": [
      [
        2054,
        "A Java method signature consists of its name and parameter types (including relevant type parameters under the language rules); the return type is not part of the signature."
      ],
      [
        109,
        "A static method has no implicit this. It cannot directly access an instance member without an object reference, but can access it through a supplied instance."
      ],
      [
        112,
        "A static method has no implicit this. It cannot directly access an instance member without an object reference, but can access it through a supplied instance."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 65,
    "day": 5,
    "screen": "IntelliJ IDEA / FullSurveyBatch.java",
    "questions": [
      {
        "id": 2054,
        "code": "Q2054",
        "question": "What makes up a Java method signature?",
        "answer": "A Java method signature consists of its name and parameter types (including relevant type parameters under the language rules); the return type is not part of the signature.",
        "day": 5,
        "step": 65,
        "action": "D005-A09",
        "status": "introduced",
        "evidence": "career/project/src/FullSurveyBatch.java"
      },
      {
        "id": 109,
        "code": "Q0109",
        "question": "Can we call a non-static instance variable or method from a static method? Why can't we call it directly?",
        "answer": "A static method has no implicit this. It cannot directly access an instance member without an object reference, but can access it through a supplied instance.",
        "day": 5,
        "step": 65,
        "action": "D005-A09",
        "status": "introduced",
        "evidence": "career/project/src/FullSurveyBatch.java",
        "answerGroup": 109
      },
      {
        "id": 112,
        "code": "Q0112",
        "question": "Is it possible to access Non-Static Members from inside a Static Method?",
        "answer": "A static method has no implicit this. It cannot directly access an instance member without an object reference, but can access it through a supplied instance.",
        "day": 5,
        "step": 65,
        "action": "D005-A09",
        "status": "introduced",
        "evidence": "career/project/src/FullSurveyBatch.java",
        "answerGroup": 109
      }
    ]
  },
  "D005-A10": {
    "time": "14:20",
    "app": "IntelliJ IDEA",
    "domain": "Full batch",
    "path": "career/project/src/FullSurveyDemo.java",
    "title": "Build a mixed-record integration example",
    "body": "public class FullSurveyDemo {\n    public static void main(String[] args) {\n        SurveyRecord[] records = {\n            new SurveyRecord(\"SUR-201\", 120, 3500000000L, 17.385, 78.4867),\n            new SurveyRecord(\"SUR-202\", 75, 4200000000L, 91.0, 78.0),\n            null,\n            new SurveyRecord(\" \", 5, 20L, 0, 0),\n            new SurveyRecord(\"SUR-205\", 42, 500L, -90, 180)\n        };\n        for (int i = 0; i < records.length; i++) {\n            System.out.println(i + \": \" + FullSurveyBatch.status(records[i]));\n        }\n        BatchResult result = FullSurveyBatch.summarize(records);\n        System.out.println(\"Accepted: \" + result.accepted + \", rejected: \" + result.rejected);\n        System.out.println(\"First invalid index: \" + result.firstInvalidIndex);\n    }\n}",
    "te": "ఇప్పుడు full batch example లో five slots ఉన్నాయి: valid record, invalid latitude, null record, blank ID, exact boundary valid record. Array initializer లో ప్రతి new SurveyRecord(...) independent reference. Last record latitude -90, longitude 180 inclusive boundaries కాబట్టి valid.\n\n```java\nfor (int i = 0; i < records.length; i++) {\n    System.out.println(i + \": \" + FullSurveyBatch.status(records[i]));\n}\n```\n\nఇక్కడ index print చేస్తున్నాం కాబట్టి indexed loop useful. status(records[i]) reference value pass చేస్తుంది. Null వచ్చినా method first guard MISSING_RECORD return చేస్తుంది. Expected per-slot: 0 VALID, 1 INVALID_LATITUDE, 2 MISSING_RECORD, 3 INVALID_ID, 4 VALID. ఈ loop status display purpose; summary method మరో traversal చేస్తుంది. Small teaching demo లో రెండూ observe చేయడానికి intentional; production design లో need ఉంటే one pass లో per-record results collect చేయవచ్చు.\n\n```java\nBatchResult result = FullSurveyBatch.summarize(records);\nSystem.out.println(\"Accepted: \" + result.accepted + \", rejected: \" + result.rejected);\nSystem.out.println(\"First invalid index: \" + result.firstInvalidIndex);\n```\n\nReturn reference type BatchResult. Dot field access named totals, positional int[] కాదు. Prediction accepted 2, rejected 3, first invalid 1; later invalid index2,3 first value overwrite చేయకూడదు. Prediction actual run కాదు; regression step లో check చేస్తాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 66,
    "day": 5,
    "screen": "IntelliJ IDEA / FullSurveyDemo.java",
    "questions": []
  },
  "D005-A11": {
    "time": "14:55",
    "app": "IntelliJ IDEA",
    "domain": "Full batch",
    "path": "career/project/src/FullSurveyBatchTest.java",
    "title": "Write ten record-level and batch-contract assertions",
    "body": "public class FullSurveyBatchTest {\n    private static void check(String label, boolean ok) {\n        if (!ok) throw new AssertionError(label);\n        System.out.println(\"PASS \" + label);\n    }\n    public static void main(String[] args) {\n        SurveyRecord good = new SurveyRecord(\"SUR-201\", 120, 3500000000L, 17.385, 78.4867);\n        SurveyRecord bad = new SurveyRecord(\"SUR-202\", 75, 4200000000L, 91, 78);\n        check(\"valid record\", FullSurveyBatch.status(good).equals(\"VALID\"));\n        check(\"invalid latitude\", FullSurveyBatch.status(bad).equals(\"INVALID_LATITUDE\"));\n        check(\"missing record\", FullSurveyBatch.status(null).equals(\"MISSING_RECORD\"));\n        check(\"blank ID\", FullSurveyBatch.status(new SurveyRecord(\" \", 1, 0L, 0, 0)).equals(\"INVALID_ID\"));\n        check(\"null ID\", FullSurveyBatch.status(new SurveyRecord(null, 1, 0L, 0, 0)).equals(\"INVALID_ID\"));\n        BatchResult mixed = FullSurveyBatch.summarize(new SurveyRecord[]{good, bad, null, good});\n        check(\"mixed totals\", mixed.accepted == 2 && mixed.rejected == 2);\n        check(\"first invalid index\", mixed.firstInvalidIndex == 1);\n        BatchResult empty = FullSurveyBatch.summarize(new SurveyRecord[0]);\n        check(\"empty batch\", empty.accepted == 0 && empty.rejected == 0 && empty.firstInvalidIndex == -1);\n        check(\"all valid\", FullSurveyBatch.summarize(new SurveyRecord[]{good}).firstInvalidIndex == -1);\n        boolean rejectedNull = false;\n        try {\n            FullSurveyBatch.summarize(null);\n        } catch (IllegalArgumentException e) {\n            rejectedNull = e.getMessage().equals(\"records must not be null\");\n        }\n        check(\"null array contract\", rejectedNull);\n        System.out.println(\"10 checks passed\");\n    }\n}",
    "te": "ఈసారి helper కి expected/actual ints బదులు boolean condition pass చేస్తున్నాం.\n\n```java\nprivate static void check(String label, boolean ok) {\n    if (!ok) throw new AssertionError(label);\n    System.out.println(\"PASS \" + label);\n}\n```\n\nCaller expression ముందుగా evaluate అవుతుంది; true అయితే PASS, false అయితే AssertionError test run stop. Label identifies failed case. First five checks individual status: valid, latitude91, null record, blank ID, null ID. Null ID case record.id == null || ... short-circuit పనిచేస్తుందా చూపుతుంది; blank ID case isBlank behavior.\n\n```java\nBatchResult mixed = FullSurveyBatch.summarize(new SurveyRecord[]{good, bad, null, good});\ncheck(\"mixed totals\", mixed.accepted == 2 && mixed.rejected == 2);\ncheck(\"first invalid index\", mixed.firstInvalidIndex == 1);\n```\n\ngood twice same reference ఉన్నా two slots count అవుతాయి. ఇది unique-survey count కాదు. && రెండు total conditions true కావాలి. First invalid search result 1. Empty array new SurveyRecord[0] returns 0/0/-1. All valid array returns -1.\n\n```java\nboolean rejectedNull = false;\ntry {\n    FullSurveyBatch.summarize(null);\n} catch (IllegalArgumentException e) {\n    rejectedNull = e.getMessage().equals(\"records must not be null\");\n}\ncheck(\"null array contract\", rejectedNull);\n```\n\ntry risky call; catch only expected exception type. e.getMessage() actual message read; equals exact contract string compare. No exception వస్తే rejectedNull false గానే ఉంటుంది, check fails. Unexpected exception type అయితే catch చేయదు; test fails. Ten checks మొత్తం complete అయితేనే final success line.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 67,
    "day": 5,
    "screen": "IntelliJ IDEA / FullSurveyBatchTest.java",
    "questions": []
  },
  "D005-A12": {
    "time": "15:35",
    "app": "PowerShell",
    "domain": "Full batch",
    "path": "career/day-005/setup/03-run-regression.ps1",
    "title": "Execute corrected full-record batch and regression tests",
    "body": "# From career/project\njavac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/FullSurveyDemo.java src/FullSurveyBatchTest.java\njava -cp out FullSurveyDemo\njava -cp out FullSurveyBatchTest",
    "te": "ఇప్పుడు actual corrected code compile/run చేశాం. Compiler కి model, validator, result, service, demo, test files ఇచ్చాం. Exit 0, stdout/stderr లేదు; next programs load అయ్యాయి.\n\n```powershell\njava -cp out FullSurveyDemo\n```\n```text\n0: VALID\n1: INVALID_LATITUDE\n2: MISSING_RECORD\n3: INVALID_ID\n4: VALID\nAccepted: 2, rejected: 3\nFirst invalid index: 1\n```\n\nముందు draft second slot వద్ద crash అయ్యింది; ఇప్పుడు null slot index2 కి MISSING_RECORD status వచ్చింది, index3,4 కూడా process అయ్యాయి. First invalid index1 అంటే latitude error; missing record index2 కాదు, ఎందుకంటే earliest rejected position preserve చేశాం. 2+3=5 input length. Last boundary record valid.\n\n```powershell\njava -cp out FullSurveyBatchTest\n```\n```text\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\n```\n\nTen assertions pass, exit 0. Null array contract test intentionally exception catch చేసి message verify చేసింది; whole test run failure కాదు. Blank/null IDs separate cases; empty batch and all valid still correct. ఇది reference test evidence, exhaustive guarantee కాదు. Count-only Day 004 processor unchanged. New full-record pipeline behavior verified on Linux JDK 21.0.12.1; local IntelliJ execution మీ independent practice.",
    "qs": [],
    "result": "[Verified reference]\njavac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/FullSurveyDemo.java src/FullSurveyBatchTest.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out FullSurveyDemo\n0: VALID\n1: INVALID_LATITUDE\n2: MISSING_RECORD\n3: INVALID_ID\n4: VALID\nAccepted: 2, rejected: 3\nFirst invalid index: 1\nExit code: 0\n\n[Verified reference]\njava -cp out FullSurveyBatchTest\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\nExit code: 0",
    "verified": true,
    "step": 68,
    "day": 5,
    "screen": "PowerShell / 03-run-regression.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/FullSurveyDemo.java src/FullSurveyBatchTest.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out FullSurveyDemo",
        "output": "0: VALID\n1: INVALID_LATITUDE\n2: MISSING_RECORD\n3: INVALID_ID\n4: VALID\nAccepted: 2, rejected: 3\nFirst invalid index: 1",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out FullSurveyBatchTest",
        "output": "PASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      }
    ]
  },
  "D005-A13": {
    "time": "16:15",
    "app": "Workspace",
    "domain": "Full batch",
    "path": "career/day-005/02-practice.md",
    "title": "Design independent full-record edge cases",
    "body": "Create your own SurveyRecord array with a valid record, a null ID, a negative byte count and an absent record.\nPredict each status, totals and first-invalid index before running.\nAdd independent tests for a null record at index zero and a zero-length array.\nExplain reference aliasing without changing the reference implementation.\nCapture actual output and compare with prediction.",
    "te": "ఇప్పుడు reference demo values copy చేయకుండా కొత్త inputs తయారు చేయండి. Constructor arguments order ని చూసి మీరే ID, count, bytes, coordinates ఇవ్వండి. Negative byte record కి ID valid ఉంచితే numeric validator INVALID_BYTES ఇవ్వాలి. ID null తో bytes కూడా invalid అయితే ID guard ముందుగా return అవుతుంది; first-error priority explain చేయండి.\n\nNull at index0 test లో firstInvalidIndex expected 0; -1 కాదు. Empty array length0 మరియు null array difference code, observable results తో explain చేయండి. Two variables same object కి point చేస్తే == true; కొత్త constructor call తో same field values ఉన్న మరో object create చేస్తే == false. ఇవి prediction మాత్రమే; మీ separate runnable experiment లో execute చేసి output capture చేయండి.\n\nమీ code compile failure అయితే exact diagnostic read చేసి line identify చేయండి. Reference files మార్చకండి. My Experience లో new skill check చేయడానికి మీ స్వంత evidence ఉపయోగించండి.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 69,
    "day": 5,
    "screen": "Workspace / 02-practice.md",
    "questions": []
  },
  "D005-A14": {
    "time": "17:00",
    "app": "Workspace",
    "domain": "Full batch",
    "path": "career/day-005/03-handover.md",
    "title": "Review Day 005 delivery and personal competencies",
    "body": "Delivered: SurveyRecord, object-array and reference experiments, BatchResult, FullSurveyBatch, integration example and ten regression checks.\nReference failure: RecordBatchDraft null dereference reproduced.\nCorrected output: accepted 2, rejected 3, first invalid index 1.\nReference assertions: 10 passed. Learner assessment: pending.\nNext: encapsulation, accessor methods and stronger record contracts.",
    "te": "ఈరోజు count-only batch నుంచి each survey కి complete state ఉన్న object array కి move అయ్యాం. Constructor object initialize చేస్తుంది; array slots references; method argument reference copy; null slot access failure; guard order fix; named result object. ఇవన్నీ ఒకే engineering problem లో connect అయ్యాయి. Reference draft crash exit 1, corrected demo/test exit 0; evidence వేర్వేరుగా archive చేశాం.\n\nNext day class fields public final గా ఉండడం వల్ల representation direct గా exposed అవుతోంది. Encapsulation అంటే state access ని class responsibilities ద్వారా control చేయడం; getters/accessor methods, stricter object contracts గురించి తరువాత చూద్దాం. ఇప్పటికి code source, test results, scope limitations స్పష్టంగా report చేయండి. My Experience లో independently explain/demonstrate చేయగల skills మాత్రమే confirm చేయండి.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 70,
    "day": 5,
    "screen": "Workspace / 03-handover.md",
    "questions": []
  },
  "D006-A01": {
    "time": "09:00",
    "app": "Workspace",
    "domain": "Encapsulation",
    "path": "career/day-006/01-contract.md",
    "title": "Separate raw input from accepted domain data",
    "body": "# ATSJ-006 — Accepted survey contract\nKeep SurveyRecord as the raw input type; invalid input must remain representable.\nAdd AcceptedSurvey with private final fields, read-only accessors and controlled construction.\nReject invalid records using existing validation status codes.\nExpose average bytes as an operation on accepted data.\nCollect accepted objects in input order; return a compact array with no null padding.\nPreserve all previous code and regression cases.",
    "te": "నిన్న SurveyRecord లో fields public final గా పెట్టాం. Final వల్ల value reassign చేయలేం కానీ బయట code నేరుగా field name మీద depend అవుతోంది. ఇంకో సమస్య: SurveyRecord constructor invalid latitude, blank ID లాంటి input కూడా accept చేస్తోంది. అది raw data కి అవసరం. ఎందుకంటే ఏది తప్పు అని validator కి తెలియాలంటే తప్పు values represent చేయగలగాలి.\n\nఇప్పుడు రెండో type తీసుకొస్తున్నాం: AcceptedSurvey. Raw record అంటే ఇంకా checking జరగని input. Accepted object అంటే మన existing business rules pass అయిన తరువాత మాత్రమే create అయ్యే object. ఈ distinction వల్ల downstream code ప్రతి average calculation ముందు count positive నా అని మళ్లీ మళ్లీ అడగాల్సిన అవసరం తగ్గుతుంది.\n\nEncapsulation అంటే object state access, operations ని class boundary లో control చేయడం. Abstraction అంటే caller కి అవసరమైన contract చూపించి internal implementation details దాచడం. రెండూ related కానీ ఒకటే కాదు. మన caller getId(), averageBytes() వాడుతుంది; actual fields ఎలా store చేస్తున్నామో class responsibility. Private access language-level protection మాత్రమే, encryption లేదా hostile code security boundary కాదు. ఈరోజు raw type ని మార్చకుండా validated model build చేసి existing Day 005 tests మళ్లీ run చేస్తాం.",
    "qs": [
      [
        66,
        "Abstraction exposes the relevant contract while hiding implementation detail. Encapsulation controls access to an object's state and behavior so its invariants can be maintained."
      ],
      [
        90,
        "Encapsulation restricts ordinary direct access and centralizes rules for constructing or changing objects, reducing accidental invalid states. It is not a substitute for authentication, authorization or encryption."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 71,
    "day": 6,
    "screen": "Workspace / 01-contract.md",
    "questions": [
      {
        "id": 66,
        "code": "Q0066",
        "question": "How does abstraction differ from encapsulation?",
        "answer": "Abstraction exposes the relevant contract while hiding implementation detail. Encapsulation controls access to an object's state and behavior so its invariants can be maintained.",
        "day": 6,
        "step": 71,
        "action": "D006-A01",
        "status": "introduced",
        "evidence": "career/day-006/01-contract.md"
      },
      {
        "id": 90,
        "code": "Q0090",
        "question": "How does encapsulation enhance software security and integrity?",
        "answer": "Encapsulation restricts ordinary direct access and centralizes rules for constructing or changing objects, reducing accidental invalid states. It is not a substitute for authentication, authorization or encryption.",
        "day": 6,
        "step": 71,
        "action": "D006-A01",
        "status": "introduced",
        "evidence": "career/day-006/01-contract.md"
      }
    ]
  },
  "D006-A02": {
    "time": "09:35",
    "app": "IntelliJ IDEA",
    "domain": "Encapsulation",
    "path": "career/project/src/AcceptedSurvey.java",
    "title": "Implement private state and validated factory construction",
    "body": "public final class AcceptedSurvey {\n    private final String id;\n    private final int count;\n    private final long bytes;\n    private final double latitude;\n    private final double longitude;\n\n    private AcceptedSurvey(SurveyRecord raw) {\n        String status = FullSurveyBatch.status(raw);\n        if (!status.equals(\"VALID\")) throw new IllegalArgumentException(status);\n        this.id = raw.id;\n        this.count = raw.count;\n        this.bytes = raw.bytes;\n        this.latitude = raw.latitude;\n        this.longitude = raw.longitude;\n    }\n    public static AcceptedSurvey from(SurveyRecord raw) {\n        return new AcceptedSurvey(raw);\n    }\n    public String getId() { return id; }\n    public int getCount() { return count; }\n    public long getBytes() { return bytes; }\n    public double getLatitude() { return latitude; }\n    public double getLongitude() { return longitude; }\n    public double averageBytes() { return SurveyValidator.averageBytes(count, bytes); }\n}",
    "te": "ఇప్పుడు AcceptedSurvey class declaration ని విడదీసి చదువుదాం.\n\n```java\npublic final class AcceptedSurvey {\n    private final String id;\n    private final int count;\n    private final long bytes;\n    private final double latitude;\n    private final double longitude;\n```\n\nఇక్కడ class పక్కన final అంటే ఈ class ని subclass చేయలేం. Field పక్కన final అంటే initialization తర్వాత ఆ field కి ఇంకో value assign చేయలేం. private access modifier వల్ల unrelated class నుంచి field ని నేరుగా read లేదా write చేయడం compiler అనుమతించదు. String immutable type; count, bytes, latitude, longitude primitive values. కాబట్టి fields private final గా ఉంచి mutating methods ఇవ్వకుండా object state మారకుండా design చేస్తున్నాం. Final reference ఒక్కటే immutability guarantee కాదు; mutable List reference అయితే object contents ఇంకా change కావచ్చు.\n\n```java\nprivate AcceptedSurvey(SurveyRecord raw) {\n    String status = FullSurveyBatch.status(raw);\n    if (!status.equals(\"VALID\")) throw new IllegalArgumentException(status);\n    this.id = raw.id;\n    this.count = raw.count;\n    this.bytes = raw.bytes;\n    this.latitude = raw.latitude;\n    this.longitude = raw.longitude;\n}\n```\n\nConstructor private కాబట్టి బయట code నేరుగా new AcceptedSurvey(...) call చేయలేదు. raw parameter type SurveyRecord, Day 005 class. ముందుగా FullSurveyBatch.status(raw) call; status String లో validation result store అవుతుంది. !status.equals(\"VALID\") అంటే result valid కాకపోతే true. throw తో IllegalArgumentException create చేసి constructor మధ్యలోనే abort చేస్తాం; caller కి successfully constructed reference return కాదు. Exception message లో existing code, ఉదా INVALID_LATITUDE ఉంటుంది. Guard తర్వాత మాత్రమే raw.id read చేస్తున్నాం కాబట్టి null input field dereference జరగదు. Final fields అన్ని successful construction path లో initialize అవుతాయి.\n\n```java\npublic static AcceptedSurvey from(SurveyRecord raw) {\n    return new AcceptedSurvey(raw);\n}\n```\n\nఇది static factory method. static కాబట్టి existing AcceptedSurvey object అవసరం లేదు. Return type AcceptedSurvey; from పేరు; raw input parameter. Method అదే class లో ఉండడంతో private constructor access చేయగలదు. new expression constructor success అయితేనే reference ఇస్తుంది. Caller కి construction entry point ఒక్కటే. తరువాత getters తో data read చేస్తాం.",
    "qs": [
      [
        74,
        "Yes. A private constructor is callable within the class (and permitted enclosing/nested contexts), but unrelated callers cannot invoke it directly. A public static factory can control creation."
      ],
      [
        218,
        "Yes. Use a final class (or otherwise prevent unsafe subclassing), private final fields, validated construction, no mutating methods and defensive copies of mutable inputs/outputs. AcceptedSurvey contains only primitive values and an immutable String, so its ordinary API does not expose mutable state."
      ],
      [
        219,
        "Yes. Use a final class (or otherwise prevent unsafe subclassing), private final fields, validated construction, no mutating methods and defensive copies of mutable inputs/outputs. AcceptedSurvey contains only primitive values and an immutable String, so its ordinary API does not expose mutable state."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 72,
    "day": 6,
    "screen": "IntelliJ IDEA / AcceptedSurvey.java",
    "questions": [
      {
        "id": 74,
        "code": "Q0074",
        "question": "Can a constructor be private?",
        "answer": "Yes. A private constructor is callable within the class (and permitted enclosing/nested contexts), but unrelated callers cannot invoke it directly. A public static factory can control creation.",
        "day": 6,
        "step": 72,
        "action": "D006-A02",
        "status": "introduced",
        "evidence": "career/project/src/AcceptedSurvey.java"
      },
      {
        "id": 218,
        "code": "Q0218",
        "question": "Can we create immutable classes in Java?",
        "answer": "Yes. Use a final class (or otherwise prevent unsafe subclassing), private final fields, validated construction, no mutating methods and defensive copies of mutable inputs/outputs. AcceptedSurvey contains only primitive values and an immutable String, so its ordinary API does not expose mutable state.",
        "day": 6,
        "step": 72,
        "action": "D006-A02",
        "status": "introduced",
        "evidence": "career/project/src/AcceptedSurvey.java",
        "answerGroup": 218
      },
      {
        "id": 219,
        "code": "Q0219",
        "question": "How can we create an immutable class?",
        "answer": "Yes. Use a final class (or otherwise prevent unsafe subclassing), private final fields, validated construction, no mutating methods and defensive copies of mutable inputs/outputs. AcceptedSurvey contains only primitive values and an immutable String, so its ordinary API does not expose mutable state.",
        "day": 6,
        "step": 72,
        "action": "D006-A02",
        "status": "introduced",
        "evidence": "career/project/src/AcceptedSurvey.java",
        "answerGroup": 218
      }
    ]
  },
  "D006-A03": {
    "time": "10:10",
    "app": "IntelliJ IDEA",
    "domain": "Access control",
    "path": "career/project/fixtures/PrivateAccessDraft.java",
    "title": "Build a negative example of direct private-field access",
    "body": "public class PrivateAccessDraft {\n    public static void main(String[] args) {\n        AcceptedSurvey survey = AcceptedSurvey.from(new SurveyRecord(\"SUR-301\", 2, 5L, 0, 0));\n        System.out.println(survey.id);\n    }\n}",
    "te": "Day 005 లో SurveyRecord.id public కాబట్టి direct field access valid. AcceptedSurvey.id ఇప్పుడు private. Compiler ఈ difference ఎలా enforce చేస్తుందో deliberate negative example రాస్తున్నాం.\n\n```java\nAcceptedSurvey survey = AcceptedSurvey.from(new SurveyRecord(\"SUR-301\", 2, 5L, 0, 0));\n```\n\nRight side లో nested expression ఉంది. ముందుగా new SurveyRecord(...) raw object create చేస్తుంది: ID SUR-301, count 2, bytes 5, coordinates 0,0. Outer from(raw) method validation pass అయితే AcceptedSurvey reference ఇస్తుంది. Left side survey variable లో store అవుతుంది. ఈ raw data valid కాబట్టి construction itself సమస్య కాదు.\n\n```java\nSystem.out.println(survey.id);\n```\n\nఇక్కడ survey object reference ఉన్నా private field access permission లేదు. Object existence మరియు member visibility రెండు different checks. Compile-time access error వస్తుందని predict చేస్తున్నాం. Day 005 లో null access runtime crash; ఈసారి compiler execution కి ముందే block చేస్తుంది. Source file intentionally invalid, అందుకే fixtures/PrivateAccessDraft.java లో ఉంచాం, normal src/*.java build లో కాదు. Valid code కి ఈ defect copy చేయకూడదు. Next step లో exact diagnostic capture చేసి line 4 identify చేస్తాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 73,
    "day": 6,
    "screen": "IntelliJ IDEA / PrivateAccessDraft.java",
    "questions": []
  },
  "D006-A04": {
    "time": "10:35",
    "app": "PowerShell",
    "domain": "Access control",
    "path": "career/day-006/setup/01-private-check.ps1",
    "title": "Compile the model and reproduce a private-access diagnostic",
    "body": "# From career/project; create out first if it does not exist.\njavac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java\nls out/AcceptedSurvey.class\njavac -cp out -d out fixtures/PrivateAccessDraft.java",
    "te": "ఇప్పుడు negative experiment ని actual compiler తో run చేద్దాం. First command:\n\n```powershell\njavac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java\n```\n\nDay 005 model, validator, batch result, batch processor మరియు new AcceptedSurvey source paths అన్నీ compiler కి ఇచ్చాం. -d out bytecode output directory. Compiler exit 0, stdout/stderr empty. Follow-up ls command తో AcceptedSurvey.class ఉందని actual evidence పొందాం. Linux reference లో ls executable; PowerShell లో ls సాధారణంగా Get-ChildItem alias, listing format మారుతుంది.\n\n```text\nls out/AcceptedSurvey.class\nout/AcceptedSurvey.class\n```\n\nఇప్పుడు -cp out compiler కి already compiled dependencies వెతకాల్సిన directory చెబుతుంది. -d out new class file destination. fixtures లో negative source ని separately compile చేస్తున్నాం.\n\n```powershell\njavac -cp out -d out fixtures/PrivateAccessDraft.java\n```\n```text\nfixtures/PrivateAccessDraft.java:4: error: id has private access in AcceptedSurvey\n        System.out.println(survey.id);\n                                 ^\n1 error\nExit code: 1\n```\n\nfixtures/PrivateAccessDraft.java:4 అంటే error ఉన్న file, line 4. id has private access in AcceptedSurvey అంటే id field exists కానీ ఈ caller కి access permission లేదు. Caret failing expression భాగాన్ని సూచిస్తుంది. 1 error, exit 1. JVM program execute కాలేదు, main లో validation కూడా జరగలేదు. ఇది ClassNotFoundException లేదా NullPointerException కాదు. Fix కోసం private ని public చేయడం requirement కి విరుద్ధం; class ఇచ్చిన accessor method వాడాలి. Next actual source లో getter call తో correct చేస్తాం.",
    "qs": [],
    "result": "[Verified reference]\njavac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\nls out/AcceptedSurvey.class\nout/AcceptedSurvey.class\nExit code: 0\n\n[Verified reference]\njavac -cp out -d out fixtures/PrivateAccessDraft.java\nfixtures/PrivateAccessDraft.java:4: error: id has private access in AcceptedSurvey\n        System.out.println(survey.id);\n                                 ^\n1 error\nExit code: 1",
    "verified": true,
    "step": 74,
    "day": 6,
    "screen": "PowerShell / 01-private-check.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "ls out/AcceptedSurvey.class",
        "output": "out/AcceptedSurvey.class",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "javac -cp out -d out fixtures/PrivateAccessDraft.java",
        "output": "fixtures/PrivateAccessDraft.java:4: error: id has private access in AcceptedSurvey\n        System.out.println(survey.id);\n                                 ^\n1 error",
        "exit": 1,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      }
    ]
  },
  "D006-A05": {
    "time": "11:10",
    "app": "IntelliJ IDEA",
    "domain": "Access control",
    "path": "career/project/src/AcceptedSurveyDemo.java",
    "title": "Use read-only getters and a domain operation",
    "body": "public class AcceptedSurveyDemo {\n    public static void main(String[] args) {\n        AcceptedSurvey survey = AcceptedSurvey.from(new SurveyRecord(\"SUR-301\", 2, 5L, 0, 0));\n        System.out.println(\"ID: \" + survey.getId());\n        System.out.println(\"Count: \" + survey.getCount());\n        System.out.println(\"Bytes: \" + survey.getBytes());\n        System.out.println(\"Coordinates: \" + survey.getLatitude() + \", \" + survey.getLongitude());\n        System.out.println(\"Average: \" + survey.averageBytes());\n    }\n}",
    "te": "ముందు error ని correct చేయడానికి AcceptedSurvey class public methods ని చూద్దాం.\n\n```java\npublic String getId() { return id; }\npublic int getCount() { return count; }\npublic long getBytes() { return bytes; }\npublic double getLatitude() { return latitude; }\npublic double getLongitude() { return longitude; }\n```\n\nఇవి instance methods; static కాదు. getId() call చేయడానికి AcceptedSurvey object కావాలి. public అంటే caller access చేయవచ్చు; String return type అంటే method String reference ఇస్తుంది. Empty parentheses అంటే arguments అవసరం లేదు. Braces method body; return id; current object's id field value ఇస్తుంది. getId name Java keyword కాదు, naming convention. getCount primitive int copy return చేస్తుంది. Getter direct field ని expose చేయకుండా controlled read API ఇస్తుంది. Setter అంటే సాధారణంగా field update operation; మన accepted state immutable కావాలి కాబట్టి setters లేవు. ప్రతి encapsulated class తప్పనిసరిగా getters, setters రెండూ ఇవ్వాల్సిన అవసరం లేదు.\n\n```java\nSystem.out.println(\"ID: \" + survey.getId());\n```\n\nsurvey.id బదులు survey.getId() method call. Dot తర్వాత member name, () call operator. Method లో return అయిన value ముందుగా expression లోకి వస్తుంది, తరువాత + concatenation, println. ఇదే approach count, bytes, coordinates.\n\n```java\npublic double averageBytes() { return SurveyValidator.averageBytes(count, bytes); }\n```\n\naverageBytes() derived operation; field కాదు. Already valid count/bytes తో previous utility call చేస్తుంది. count 2, bytes 5 అయితే floating division 2.5. Caller raw fields తీసుకుని formula duplicate చేయాల్సిన అవసరం లేదు. getId String immutable కావడంతో returning reference safe for normal API. Mutable field ఉంటే defensive copy అవసరం కావచ్చు. Next actual run తో five output lines verify చేస్తాం.",
    "qs": [
      [
        91,
        "Getters and setters define a controlled API rather than exposing representation. They can enforce rules, compute values or preserve compatibility; immutable types normally expose only needed read operations."
      ],
      [
        220,
        "Mutating setters would allow state changes after construction, violating immutability. A new object can represent a different state instead."
      ],
      [
        227,
        "String, Integer, Long and other primitive wrapper classes, and java.time.LocalDate are examples of immutable Java types."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 75,
    "day": 6,
    "screen": "IntelliJ IDEA / AcceptedSurveyDemo.java",
    "questions": [
      {
        "id": 91,
        "code": "Q0091",
        "question": "Why do we use Getters and Setters instead of making fields public and accessing them directly?",
        "answer": "Getters and setters define a controlled API rather than exposing representation. They can enforce rules, compute values or preserve compatibility; immutable types normally expose only needed read operations.",
        "day": 6,
        "step": 75,
        "action": "D006-A05",
        "status": "introduced",
        "evidence": "career/project/src/AcceptedSurveyDemo.java"
      },
      {
        "id": 220,
        "code": "Q0220",
        "question": "Why should we not have setter methods in an immutable class?",
        "answer": "Mutating setters would allow state changes after construction, violating immutability. A new object can represent a different state instead.",
        "day": 6,
        "step": 75,
        "action": "D006-A05",
        "status": "introduced",
        "evidence": "career/project/src/AcceptedSurveyDemo.java"
      },
      {
        "id": 227,
        "code": "Q0227",
        "question": "Can you name some predefined immutable classes in Java?",
        "answer": "String, Integer, Long and other primitive wrapper classes, and java.time.LocalDate are examples of immutable Java types.",
        "day": 6,
        "step": 75,
        "action": "D006-A05",
        "status": "introduced",
        "evidence": "career/project/src/AcceptedSurveyDemo.java"
      }
    ]
  },
  "D006-A06": {
    "time": "11:40",
    "app": "PowerShell",
    "domain": "Access control",
    "path": "career/day-006/setup/02-run-accessors.ps1",
    "title": "Verify the corrected accessor calls and computed output",
    "body": "# From career/project; the model has been compiled.\njavac -cp out -d out src/AcceptedSurveyDemo.java\njava -cp out AcceptedSurveyDemo",
    "te": "ముందు step లో direct field access failure చూశాం. ఇప్పుడు అదే record input తో public getter methods వాడిన source compile చేస్తున్నాం.\n\n```powershell\njavac -cp out -d out src/AcceptedSurveyDemo.java\n```\n\n-cp out compiler కి AcceptedSurvey class మరియు dependencies ఎక్కడున్నాయో చెబుతుంది. -d out AcceptedSurveyDemo.class output. No stdout/stderr, exit 0. Previously private id access error ఉన్న చోట ఇప్పుడు method call valid. తరువాత java launcher classpath out లో AcceptedSurveyDemo main method run చేస్తుంది.\n\n```powershell\njava -cp out AcceptedSurveyDemo\n```\n```text\nID: SUR-301\nCount: 2\nBytes: 5\nCoordinates: 0.0, 0.0\nAverage: 2.5\n```\n\nID SUR-301 అంటే factory successfully created object నుంచి getId return వచ్చింది. Count 2, Bytes 5, Coordinates 0.0,0.0 constructor values preserve అయ్యాయి. Integer literal 0 constructor double parameter కి widening conversion అయింది కాబట్టి print లో 0.0. Average 2.5: 5/2 fractional result, Day 003 arithmetic utility reuse. Last line రావడం means average method executed; no exception and exit 0.\n\nఇప్పుడు compile failure, corrected compile, actual run మూడు evidence pieces ఉన్నాయి. ఇవి Linux OpenJDK 21.0.12.1 reference results. Windows shell/IDE screen replay మాత్రమే. Next raw record array నుంచి valid objects మాత్రమే collect చేయాలి.",
    "qs": [],
    "result": "[Verified reference]\njavac -cp out -d out src/AcceptedSurveyDemo.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out AcceptedSurveyDemo\nID: SUR-301\nCount: 2\nBytes: 5\nCoordinates: 0.0, 0.0\nAverage: 2.5\nExit code: 0",
    "verified": true,
    "step": 76,
    "day": 6,
    "screen": "PowerShell / 02-run-accessors.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -cp out -d out src/AcceptedSurveyDemo.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out AcceptedSurveyDemo",
        "output": "ID: SUR-301\nCount: 2\nBytes: 5\nCoordinates: 0.0, 0.0\nAverage: 2.5",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      }
    ]
  },
  "D006-A07": {
    "time": "13:10",
    "app": "IntelliJ IDEA",
    "domain": "Validated import",
    "path": "career/project/src/AcceptedSurveyImport.java",
    "title": "Collect validated objects into a compact result array",
    "body": "import java.util.Arrays;\n\npublic final class AcceptedSurveyImport {\n    public static AcceptedSurvey[] collect(SurveyRecord[] records) {\n        if (records == null) throw new IllegalArgumentException(\"records must not be null\");\n        AcceptedSurvey[] accepted = new AcceptedSurvey[records.length];\n        int size = 0;\n        for (SurveyRecord raw : records) {\n            if (FullSurveyBatch.status(raw).equals(\"VALID\")) {\n                accepted[size] = AcceptedSurvey.from(raw);\n                size++;\n            }\n        }\n        return Arrays.copyOf(accepted, size);\n    }\n}",
    "te": "ఇప్పటి వరకు single raw object validated factory కి ఇచ్చాం. Batch లో mixed valid/invalid inputs వస్తే valid objects మాత్రమే next processing stage కి పంపాలి. ఇక్కడ కొత్త standard library utility introduce చేస్తున్నాం.\n\n```java\nimport java.util.Arrays;\n```\n\nimport statement compiler కి Arrays అనే simple name, java.util package లోని Arrays class ని సూచిస్తుందని చెబుతుంది. Library code file లో copy చేయడం కాదు; class name resolve అవుతుంది. java.util.Arrays standard utility class, array operations ఇస్తుంది.\n\n```java\npublic static AcceptedSurvey[] collect(SurveyRecord[] records) {\n    if (records == null) throw new IllegalArgumentException(\"records must not be null\");\n    AcceptedSurvey[] accepted = new AcceptedSurvey[records.length];\n    int size = 0;\n```\n\nReturn type AcceptedSurvey[] అంటే accepted references array. Input SurveyRecord[] raw type వేరు. Null array caller error, Day 005 contract retain చేస్తున్నాం. records.length capacity maximum accepted count. New array slots initially null. size actual accepted entries count; capacity కి సమానం కావాల్సిన అవసరం లేదు.\n\n```java\nfor (SurveyRecord raw : records) {\n    if (FullSurveyBatch.status(raw).equals(\"VALID\")) {\n        accepted[size] = AcceptedSurvey.from(raw);\n        size++;\n    }\n}\n```\n\nLoop each raw slot process చేస్తుంది. Valid అయితే factory call ద్వారా accepted object తయారవుతుంది. accepted[size] assignment next empty position లో reference store చేస్తుంది; size++ తరువాత next index ready. Invalid slot అయితే body inner part skip; size మారదు. Size input processed valid count కంటే ఎప్పుడూ ఎక్కువ కాదు, so write bounds safe. Existing status method reuse; factory కూడా validation independently చేస్తుంది. ఈ చిన్న example లో valid record రెండుసార్లు check అవుతోంది. Safety of factory boundary కోసం deliberate trade-off; later optimize చేయవచ్చు.\n\n```java\nreturn Arrays.copyOf(accepted, size);\n```\n\nArrays.copyOf existing array, requested new length arguments తీసుకుంటుంది. New array create చేసి first size references copy చేస్తుంది. Objects deep copy కాదు. Example capacity 4, size 2 అయితే returned length 2, trailing null slots ఉండవు. No valid input అయితే length0. Accepted objects immutable అయినా returned array itself mutable; final reference reassign కాకపోయినా elements replace చేయవచ్చు. Caller API contract ఇది.\n\nWorked memory trace: raw slots [valid,null,invalid,valid] కోసం accepted capacity4, size0. First valid → slot0 populated, size1. Missing and invalid skip → size1 unchanged. Last valid → slot1 populated, size2. Before copy: [refA,refB,null,null]; after Arrays.copyOf(accepted,2): [refA,refB]. These are conceptual reference states; Step 80 actual output confirms length2 and order. Returned array slot mutation possible; accepted objects' private final fields unchanged.",
    "qs": [
      [
        98,
        "A final reference cannot be reassigned after initialization, but the referenced object's contents may change if its API allows mutation. A final array reference does not make its elements read-only."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 77,
    "day": 6,
    "screen": "IntelliJ IDEA / AcceptedSurveyImport.java",
    "questions": [
      {
        "id": 98,
        "code": "Q0098",
        "question": "Can we modify a final object reference?",
        "answer": "A final reference cannot be reassigned after initialization, but the referenced object's contents may change if its API allows mutation. A final array reference does not make its elements read-only.",
        "day": 6,
        "step": 77,
        "action": "D006-A07",
        "status": "introduced",
        "evidence": "career/project/src/AcceptedSurveyImport.java"
      }
    ]
  },
  "D006-A08": {
    "time": "14:00",
    "app": "IntelliJ IDEA",
    "domain": "Validated import",
    "path": "career/project/src/AcceptedImportDemo.java",
    "title": "Trace an import containing both valid and invalid raw records",
    "body": "public class AcceptedImportDemo {\n    public static void main(String[] args) {\n        SurveyRecord[] records = {\n            new SurveyRecord(\"SUR-301\", 2, 5L, 0, 0),\n            null,\n            new SurveyRecord(\"SUR-302\", 3, 9L, 91, 0),\n            new SurveyRecord(\"SUR-303\", 4, 10L, -90, 180)\n        };\n        AcceptedSurvey[] accepted = AcceptedSurveyImport.collect(records);\n        System.out.println(\"Accepted array length: \" + accepted.length);\n        for (AcceptedSurvey survey : accepted) {\n            System.out.println(survey.getId() + \" | average bytes: \" + survey.averageBytes());\n        }\n        try {\n            AcceptedSurvey.from(records[2]);\n        } catch (IllegalArgumentException e) {\n            System.out.println(\"Direct construction rejected: \" + e.getMessage());\n        }\n    }\n}",
    "te": "ఈ integration demo లో raw records నాలుగు: SUR-301 valid, null slot, SUR-302 latitude91 invalid, SUR-303 latitude -90 longitude180 valid. Order preserve అవుతుందా, compact length వస్తుందా observe చేయడానికి deliberately mixed inputs.\n\n```java\nAcceptedSurvey[] accepted = AcceptedSurveyImport.collect(records);\n```\n\nMethod raw array reference ని pass by value తీసుకుని new accepted array return చేస్తుంది. Day 005 reference semantics గుర్తు: original records array replace కాదు. Trace లో first slot valid → accepted[0], size1. Second null → skip. Third invalid latitude → skip. Fourth valid → accepted[1], size2. Arrays.copyOf(...,2) వల్ల new length2. First and fourth raw objects నుంచి కొత్త AcceptedSurvey objects create అయ్యాయి, raw references directly return కాలేదు.\n\n```java\nfor (AcceptedSurvey survey : accepted) {\n    System.out.println(survey.getId() + \" | average bytes: \" + survey.averageBytes());\n}\n```\n\nEnhanced for accepted objects మాత్రమే iterate చేస్తుంది. Each object method getId and averageBytes call. SUR-301 bytes5/count2=2.5; SUR-303 bytes10/count4=2.5. Raw input లో invalid records ఉన్నా accepted result లో వాటికి entries లేవు.\n\n```java\ntry {\n    AcceptedSurvey.from(records[2]);\n} catch (IllegalArgumentException e) {\n    System.out.println(\"Direct construction rejected: \" + e.getMessage());\n}\n```\n\nFactory bypass attempt అంటే collect కాకుండా raw invalid record directly from() కి ఇవ్వడం. records[2] invalid latitude. Constructor check exception throw చేస్తుంది; catch matching type receive చేసి getMessage() ద్వారా INVALID_LATITUDE print చేస్తుంది. ఇది expected controlled rejection; uncaught error కాదు. Predicted output actual reference next test step లో verify చేస్తాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 78,
    "day": 6,
    "screen": "IntelliJ IDEA / AcceptedImportDemo.java",
    "questions": []
  },
  "D006-A09": {
    "time": "14:45",
    "app": "IntelliJ IDEA",
    "domain": "Validated import",
    "path": "career/project/src/AcceptedSurveyTest.java",
    "title": "Write acceptance, invariant and compact-array regression checks",
    "body": "public class AcceptedSurveyTest {\n    private static void check(String label, boolean ok) {\n        if (!ok) throw new AssertionError(label);\n        System.out.println(\"PASS \" + label);\n    }\n    private static void rejects(String expected, SurveyRecord raw) {\n        try {\n            AcceptedSurvey.from(raw);\n            throw new AssertionError(\"Expected rejection: \" + expected);\n        } catch (IllegalArgumentException e) {\n            check(expected, expected.equals(e.getMessage()));\n        }\n    }\n    public static void main(String[] args) {\n        SurveyRecord good = new SurveyRecord(\"SUR-301\", 2, 5L, -90, 180);\n        AcceptedSurvey a = AcceptedSurvey.from(good);\n        check(\"all accessor values\", a.getId().equals(\"SUR-301\") && a.getCount() == 2\n                && a.getBytes() == 5L && a.getLatitude() == -90 && a.getLongitude() == 180);\n        check(\"fractional average\", a.averageBytes() == 2.5);\n        rejects(\"MISSING_RECORD\", null);\n        rejects(\"INVALID_ID\", new SurveyRecord(\" \", 2, 5L, 0, 0));\n        rejects(\"INVALID_COUNT\", new SurveyRecord(\"X\", 0, 5L, 0, 0));\n        rejects(\"INVALID_BYTES\", new SurveyRecord(\"X\", 2, -1L, 0, 0));\n        rejects(\"INVALID_LATITUDE\", new SurveyRecord(\"X\", 2, 5L, Double.NaN, 0));\n        rejects(\"INVALID_LONGITUDE\", new SurveyRecord(\"X\", 2, 5L, 0, 181));\n        SurveyRecord next = new SurveyRecord(\"SUR-303\", 4, 10L, 0, 0);\n        AcceptedSurvey[] collected = AcceptedSurveyImport.collect(new SurveyRecord[]{good, null, next});\n        check(\"compact array and order\", collected.length == 2 && collected[0].getId().equals(\"SUR-301\")\n                && collected[1].getId().equals(\"SUR-303\"));\n        check(\"empty import\", AcceptedSurveyImport.collect(new SurveyRecord[0]).length == 0);\n        check(\"all invalid import\", AcceptedSurveyImport.collect(new SurveyRecord[]{null}).length == 0);\n        boolean rejectedNull = false;\n        try { AcceptedSurveyImport.collect(null); }\n        catch (IllegalArgumentException e) { rejectedNull = \"records must not be null\".equals(e.getMessage()); }\n        check(\"null import contract\", rejectedNull);\n        System.out.println(\"12 checks passed\");\n    }\n}",
    "te": "ఇప్పుడు accepted model కి tests design చేద్దాం. Day 005 test helper లో boolean ok వాడాం; అది reuse pattern. ఈసారి repeated rejection tests కోసం separate helper introduce చేస్తున్నాం.\n\n```java\nprivate static void rejects(String expected, SurveyRecord raw) {\n    try {\n        AcceptedSurvey.from(raw);\n        throw new AssertionError(\"Expected rejection: \" + expected);\n    } catch (IllegalArgumentException e) {\n        check(expected, expected.equals(e.getMessage()));\n    }\n}\n```\n\nprivate static helper ఈ class లోనే use అవుతుంది. expected String exact rejection code, raw may be null. try లో from succeeds unexpectedly అయితే next throw AssertionError intentional test failure. catch IllegalArgumentException మాత్రమే catch చేస్తుంది; AssertionError catch కాదు. Expected type exception వస్తే message equals expected compare చేసి check helper call. Wrong code వస్తే assertion fails. ఇలా exception occurred అన్న ఒక్క check కంటే contract stronger అవుతుంది.\n\nmain మొదటి check అన్ని getter values ఒకేసారి compare చేస్తుంది: String contents equals, primitive values ==, && all conditions true కావాలి. Fractional average 2.5 separate check. Six rejects calls missing record, blank ID, zero count, negative bytes, NaN latitude, out-of-range longitude cover చేస్తాయి. Existing validator's boundary behavior now construction contract లో enforce అవుతుందా test చేస్తున్నాం.\n\n```java\nAcceptedSurvey[] collected = AcceptedSurveyImport.collect(new SurveyRecord[]{good, null, next});\ncheck(\"compact array and order\", collected.length == 2 && collected[0].getId().equals(\"SUR-301\")\n        && collected[1].getId().equals(\"SUR-303\"));\n```\n\nlength condition false అయితే && short-circuit, indexes unsafe గా access చేయకుండా test fail. Two valid entries order same ఉండాలి. Empty import, all invalid import both length0. Null import మాత్రం IllegalArgumentException with message; empty కి equivalent కాదు. Total 2 accessor/average + 6 rejection + 4 import checks =12. Last print reach అయితే all passed. ఇవి actual Java harness, JUnit framework ఇంకా లేదు. Next execution లో new and old tests run చేస్తాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 79,
    "day": 6,
    "screen": "IntelliJ IDEA / AcceptedSurveyTest.java",
    "questions": []
  },
  "D006-A10": {
    "time": "15:30",
    "app": "PowerShell",
    "domain": "Validated import",
    "path": "career/day-006/setup/03-regression.ps1",
    "title": "Run the import and verify both new and previous regression suites",
    "body": "# From career/project; model and old dependencies are compiled.\njavac -cp out -d out src/AcceptedSurveyImport.java src/AcceptedImportDemo.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java\njava -cp out AcceptedImportDemo\njava -cp out AcceptedSurveyTest\njava -cp out FullSurveyBatchTest",
    "te": "ఇప్పుడు three new source classes మరియు previous FullSurveyBatchTest compile చేస్తున్నాం. -cp out already compiled models/validator resolve చేస్తుంది. Exit0, stdout/stderr లేదు; actual main classes execute అయ్యాయి.\n\n```powershell\njava -cp out AcceptedImportDemo\n```\n```text\nAccepted array length: 2\nSUR-301 | average bytes: 2.5\nSUR-303 | average bytes: 2.5\nDirect construction rejected: INVALID_LATITUDE\n```\n\nLength 2 అంటే invalid slots removed, compact array. SUR-301, SUR-303 original order లో వచ్చాయి; averages both 2.5. Direct construction rejected INVALID_LATITUDE అంటే factory itself invariant enforce చేస్తోంది, import filter మీద మాత్రమే depend కాదు. Exit0 because expected exception caught.\n\n```powershell\njava -cp out AcceptedSurveyTest\n```\n```text\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\n```\n\n12 checks passed. Invariant tests invalid raw values accepted object గా మారకుండా నిరోధిస్తున్నాయని evidence. All-invalid/empty import results length0; null input distinct contract. Test success defined cases కి మాత్రమే guarantee.\n\n```powershell\njava -cp out FullSurveyBatchTest\n```\n```text\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\n```\n\nDay 005 old ten assertions కూడా pass. ఇది regression verification: new type introduce చేసినా old raw-record API behavior మారలేదు. రెండు suites total22 checks; ఇందులో 12 new, 10 repeated for regression, 22 new knowledge items కాదు. Linux verified results; learner local run ఇంకా pending.",
    "qs": [],
    "result": "[Verified reference]\njavac -cp out -d out src/AcceptedSurveyImport.java src/AcceptedImportDemo.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out AcceptedImportDemo\nAccepted array length: 2\nSUR-301 | average bytes: 2.5\nSUR-303 | average bytes: 2.5\nDirect construction rejected: INVALID_LATITUDE\nExit code: 0\n\n[Verified reference]\njava -cp out AcceptedSurveyTest\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out FullSurveyBatchTest\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\nExit code: 0",
    "verified": true,
    "step": 80,
    "day": 6,
    "screen": "PowerShell / 03-regression.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -cp out -d out src/AcceptedSurveyImport.java src/AcceptedImportDemo.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out AcceptedImportDemo",
        "output": "Accepted array length: 2\nSUR-301 | average bytes: 2.5\nSUR-303 | average bytes: 2.5\nDirect construction rejected: INVALID_LATITUDE",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out AcceptedSurveyTest",
        "output": "PASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out FullSurveyBatchTest",
        "output": "PASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      }
    ]
  },
  "D006-A11": {
    "time": "16:15",
    "app": "Workspace",
    "domain": "Validated import",
    "path": "career/day-006/02-practice.md",
    "title": "Design independent invariant and access-control experiments",
    "body": "Create a new caller using AcceptedSurvey.from and the read-only accessors.\nTry an input with a null ID and another with infinite longitude.\nPredict exact rejection messages, then run and capture them.\nCollect an all-valid batch and a mixed batch with a missing first slot; check order and length.\nIn a separate temporary source file, try accessing a private field or reassigning a final variable; capture the compiler error.\nKeep temporary invalid code out of src/ and do not change the reference implementation.",
    "te": "ఇప్పుడు same five sample records copy చేయకుండా new values తో independent tests రాయండి. Valid survey raw count 4, bytes 9 అయితే average prediction 2.25. Null ID తో factory from call చేస్తే INVALID_ID; Double.POSITIVE_INFINITY longitude తో INVALID_LONGITUDE. Actual messages catch చేసి compare చేయాలి, prediction మాత్రమే evidence కాదు.\n\nAll-valid array length2 అయితే collected length2. First slot null, second valid అయితే compact array index0 లో second original record ఉంటుంది. Original input index preserve చేయడం ఈ API requirement కాదు; relative accepted order మాత్రమే. Later need original positions అయితే separate result metadata అవసరం.\n\nTemporary Java class లో survey.id access చేసి compiler diagnostic capture చేయండి; reference class private field public చేయకండి. Final reference example లో final AcceptedSurvey a = ...; తరువాత a = ...; reassign చేస్తే compile error predict చేయండి. Code isolated fixture లోనే ఉంచాలి, normal build break కాకుండా. ఈ practice ద్వారా access control, controlled construction, array compaction independently demonstrate చేయండి.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 81,
    "day": 6,
    "screen": "Workspace / 02-practice.md",
    "questions": []
  },
  "D006-A12": {
    "time": "17:00",
    "app": "Workspace",
    "domain": "Validated import",
    "path": "career/day-006/03-handover.md",
    "title": "Record the validated-model delivery and review personal skills",
    "body": "Delivered: AcceptedSurvey, accessor demo, compact accepted-object import, integration example and tests.\nReference evidence: private field access rejected at compile time; accessor correction executed successfully.\nTwelve new assertions passed; ten prior Day 005 assertions passed again.\nRaw model and older source files preserved. Valid imports are checked twice; returned arrays remain mutable.\nLearner assessment pending.\nNext: method and constructor overloading, explicit defaults and reusable API design.",
    "te": "ఈరోజు ప్రధాన change raw data మరియు accepted domain data మధ్య boundary. SurveyRecord invalid inputs hold చేయగలదు; AcceptedSurvey valid state మాత్రమే construction ద్వారా allow చేస్తుంది. Private fields + final initialization + no setters + primitive/String state కలిసి immutable model create చేశాయి. Factory from() controlled entry; getters read contract; averageBytes() derived behavior. Import valid objects compact array గా collect చేస్తుంది.\n\nHandover లో compile error reproducible fixture, corrected output, twelve new assertions, ten old regression assertions record చేశాం. Limitations కూడా clear: returned array mutable; accepted object immutable. Valid records twice validated, deliberate small reference implementation. No external production deployment claim. మీరు independently run చేసి proof capture చేసిన skills మాత్రమే checklist లో mark చేయండి.\n\nరేపు constructor/method overloading తో same concept కి alternative signatures ఎలా provide చేయాలో, default values business contract ని ఎలా affect చేస్తాయో నేర్చుకుంటాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 82,
    "day": 6,
    "screen": "Workspace / 03-handover.md",
    "questions": []
  },
  "D007-A01": {
    "time": "09:00",
    "app": "Workspace",
    "domain": "Submission API",
    "path": "career/day-007/01-contract.md",
    "title": "Define an explicit default for submission metadata",
    "body": "# ATSJ-007 — Overloaded submission API\nKeep SurveyRecord, AcceptedSurvey and previous validators unchanged.\nA submission contains one AcceptedSurvey and a source label.\nIf omitted, source defaults to MANUAL. An explicit source must be non-null and non-blank.\nNever invent missing coordinates or numeric survey metadata.\nProvide one-argument and two-argument constructors and prepare methods.\nUse isolated overload-resolution fixtures, then run regression suites.",
    "te": "Day 006 లో raw survey record ని validated AcceptedSurvey object గా మార్చాం. ఇప్పుడు survey processing request ఎక్కడి నుంచి వచ్చిందో source label కూడా తెలుసుకోవాలి. Analyst manual entry చేస్తే MANUAL; external file import workflow అయితే IMPORT. Existing AcceptedSurvey class లో unrelated request information కలపకుండా SurveySubmission అనే wrapper object create చేస్తాం. Wrapper అంటే ఇక్కడ ఇంకో object reference తో additional metadata ని కలిపే class; Integer wrapper అనే language concept తో confuse అవ్వొద్దు.\n\nDefault value అంటే caller optional choice ఇవ్వనప్పుడు documented value use చేయడం. Source label ఇవ్వకపోతే MANUAL అనే business decision. కానీ null లేదా whitespace explicitly ఇచ్చినా silently MANUAL గా convert చేయకూడదు. Omission మరియు invalid input వేరు. Latitude, longitude, count, bytes mandatory: location తెలియకపోతే 0,0 అని default చేయడం geographic meaning మార్చేస్తుంది.\n\nJava ordinary method parameters కి default argument declaration syntax లేదు. Same name తో different parameter lists declare చేసి convenience entry point ఇవ్వొచ్చు. దాన్నే overloading అంటాం. Constructor కూడా overload చేయొచ్చు. ఈరోజు goal fewer repeated validation rules, clearer API, predictable compile-time selection; inheritance లేదా overriding ఇప్పుడే అవసరం లేదు.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 83,
    "day": 7,
    "screen": "Workspace / 01-contract.md",
    "questions": []
  },
  "D007-A02": {
    "time": "09:30",
    "app": "IntelliJ IDEA",
    "domain": "Submission API",
    "path": "career/project/src/SurveySubmission.java",
    "title": "Overload constructors and delegate default initialization",
    "body": "public final class SurveySubmission {\n    private final AcceptedSurvey survey;\n    private final String source;\n\n    public SurveySubmission(AcceptedSurvey survey) {\n        this(survey, \"MANUAL\");\n    }\n    public SurveySubmission(AcceptedSurvey survey, String source) {\n        if (survey == null) throw new IllegalArgumentException(\"MISSING_ACCEPTED_SURVEY\");\n        if (source == null || source.isBlank()) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n        this.survey = survey;\n        this.source = source;\n    }\n    public AcceptedSurvey getSurvey() { return survey; }\n    public String getSource() { return source; }\n}",
    "te": "AcceptedSurvey ఇప్పటికే validated. Submission కి source అనే కొత్త field మాత్రమే add చేయాలి. Day 006 private final design reuse చేస్తాం.\n\n```java\nprivate final AcceptedSurvey survey;\nprivate final String source;\n```\n\nsurvey field type AcceptedSurvey, కాబట్టి raw SurveyRecord direct గా assign చేయలేం. source String. Fields private; getters ద్వారా read. రెండూ final, underlying AcceptedSurvey and String immutable API ద్వారా state change కాదు.\n\n```java\npublic SurveySubmission(AcceptedSurvey survey) {\n    this(survey, \"MANUAL\");\n}\n```\n\nఇది one-argument constructor. this(...) అంటే current object మీద another constructor call; this.survey అంటే field access, రెండూ different syntax. Java 21 లో explicit constructor invocation first statement గా ఉండాలి. survey reference మరియు \"MANUAL\" రెండు arguments కాబట్టి two-parameter constructor select అవుతుంది. కొత్త రెండో object create చేయడం కాదు; అదే object initialization delegate అవుతోంది.\n\n```java\npublic SurveySubmission(AcceptedSurvey survey, String source) {\n    if (survey == null) throw new IllegalArgumentException(\"MISSING_ACCEPTED_SURVEY\");\n    if (source == null || source.isBlank()) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n    this.survey = survey;\n    this.source = source;\n}\n```\n\nఈ constructor canonical initialization path. survey null అయితే first guard; source null అయితే || short-circuit ద్వారా isBlank skip. Valid values ఉన్నప్పుడు మాత్రమే final fields initialize. Both overloads same checks పొందుతాయి. One-argument లో source validation duplicate చేయలేదు. Constructor name class name తో same, return type లేదు. Parameter count/type ద్వారా distinguish. this(...) recursion చేస్తే compiler reject; chain చివర concrete initialization ఉండాలి. Public constructor ఉన్నా AcceptedSurvey type boundary maintain అవుతుంది. Getters getSurvey(), getSource() values return చేస్తాయి; source label set చేసిన తర్వాత mutate చేయలేం.",
    "qs": [
      [
        75,
        "Yes. Constructors can have distinct parameter lists. SurveySubmission(AcceptedSurvey) delegates to SurveySubmission(AcceptedSurvey, String) using this(...), centralizing validation and default initialization."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 84,
    "day": 7,
    "screen": "IntelliJ IDEA / SurveySubmission.java",
    "questions": [
      {
        "id": 75,
        "code": "Q0075",
        "question": "Can a Constructor be overloaded?",
        "answer": "Yes. Constructors can have distinct parameter lists. SurveySubmission(AcceptedSurvey) delegates to SurveySubmission(AcceptedSurvey, String) using this(...), centralizing validation and default initialization.",
        "day": 7,
        "step": 84,
        "action": "D007-A02",
        "status": "introduced",
        "evidence": "career/project/src/SurveySubmission.java"
      }
    ]
  },
  "D007-A03": {
    "time": "10:05",
    "app": "IntelliJ IDEA",
    "domain": "Submission API",
    "path": "career/project/src/SubmissionService.java",
    "title": "Expose overloaded preparation methods with a common validation boundary",
    "body": "public final class SubmissionService {\n    public static SurveySubmission prepare(SurveyRecord raw) {\n        return new SurveySubmission(AcceptedSurvey.from(raw));\n    }\n    public static SurveySubmission prepare(SurveyRecord raw, String source) {\n        return new SurveySubmission(AcceptedSurvey.from(raw), source);\n    }\n}",
    "te": "Caller కి raw SurveyRecord ఉంటుంది; AcceptedSurvey.from(raw) call చేసి తరువాత submission constructor call చేయడం ప్రతి caller responsibility కాకూడదు. SubmissionService రెండు convenient entry points ఇస్తుంది.\n\n```java\npublic static SurveySubmission prepare(SurveyRecord raw) {\n    return new SurveySubmission(AcceptedSurvey.from(raw));\n}\n```\n\npublic API; static కాబట్టి service object create చేయకుండా call చేయగలం. Return type SurveySubmission. Method పేరు prepare; parameter list లో SurveyRecord raw ఒక్కటి. Return expression లో innermost AcceptedSurvey.from(raw) first evaluate అవుతుంది. Invalid raw అయితే factory exception; outer new SurveySubmission constructor execute కాదు. Valid అయితే one-argument constructor source default తీసుకుంటుంది.\n\n```java\npublic static SurveySubmission prepare(SurveyRecord raw, String source) {\n    return new SurveySubmission(AcceptedSurvey.from(raw), source);\n}\n```\n\nSecond declaration same method name, కానీ second parameter String additional. Compiler call వద్ద argument count and types compare చేస్తుంది. prepare(raw) first; prepare(raw,\"IMPORT\") second. Source value null explicitly ఇచ్చినా two-argument overload select అవుతుంది; constructor reject చేస్తుంది. Argument omitted vs argument null concept clear.\n\nMethod signature లో method name + parameter types relevant; parameter variable name మార్చినా different signature కాదు. Return type alone change కూడా overload కాదు. Two methods return same type ఉన్నా valid. Validation rules AcceptedSurvey.from లోనే ఉన్నాయి; source default constructor లో ఒక్కచోట. API design లో callers కి convenience ఇస్తూ invariant ఒక్క path లో maintain చేయడం ముఖ్యం.",
    "qs": [
      [
        139,
        "Method overloading declares methods with the same name and different parameter lists. SubmissionService.prepare(SurveyRecord) and prepare(SurveyRecord, String) are examples. The compiler selects an applicable overload from the arguments."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 85,
    "day": 7,
    "screen": "IntelliJ IDEA / SubmissionService.java",
    "questions": [
      {
        "id": 139,
        "code": "Q0139",
        "question": "Do you know about method overloading?",
        "answer": "Method overloading declares methods with the same name and different parameter lists. SubmissionService.prepare(SurveyRecord) and prepare(SurveyRecord, String) are examples. The compiler selects an applicable overload from the arguments.",
        "day": 7,
        "step": 85,
        "action": "D007-A03",
        "status": "introduced",
        "evidence": "career/project/src/SubmissionService.java"
      }
    ]
  },
  "D007-A04": {
    "time": "10:45",
    "app": "IntelliJ IDEA",
    "domain": "Submission API",
    "path": "career/project/src/SubmissionDemo.java",
    "title": "Build a caller exercising implicit and explicit source choices",
    "body": "public class SubmissionDemo {\n    public static void main(String[] args) {\n        SurveyRecord raw = new SurveyRecord(\"SUR-401\", 4, 9L, 17.385, 78.4867);\n        SurveySubmission manual = SubmissionService.prepare(raw);\n        SurveySubmission imported = SubmissionService.prepare(raw, \"IMPORT\");\n        System.out.println(manual.getSurvey().getId() + \" | \" + manual.getSource());\n        System.out.println(imported.getSurvey().getId() + \" | \" + imported.getSource());\n        System.out.println(\"Average: \" + imported.getSurvey().averageBytes());\n        System.out.println(\"Latitude: \" + imported.getSurvey().getLatitude());\n    }\n}",
    "te": "ఇప్పుడు API ఉపయోగించే caller రాస్తున్నాం. SurveyRecord raw variable ఒక raw input reference. SUR-401 ID, count4, bytes9, actual coordinates 17.385,78.4867. Day 006 model validation reuse.\n\n```java\nSurveySubmission manual = SubmissionService.prepare(raw);\nSurveySubmission imported = SubmissionService.prepare(raw, \"IMPORT\");\n```\n\nFirst call argument count1. Compiler prepare(SurveyRecord) resolve చేస్తుంది. Inside from() validated AcceptedSurvey create చేసి constructor this(survey,\"MANUAL\") ద్వారా source initialize చేస్తుంది. Second call argument count2, String literal IMPORT. Explicit source override కాదు: different overload, caller choice. Two submission objects separate; raw same reference అయినా each factory creates its accepted representation.\n\n```java\nSystem.out.println(manual.getSurvey().getId() + \" | \" + manual.getSource());\n```\n\nChained method calls ఎలా read చేయాలి? manual.getSurvey() AcceptedSurvey reference return చేస్తుంది. ఆ result మీద getId() call String SUR-401 ఇస్తుంది. manual.getSource() MANUAL. + operator labels concatenate చేస్తుంది. Imported case IMPORT. Next averageBytes() old numeric behavior 9/4 → 2.25. getLatitude() actual 17.385 unchanged. ఇవి predictions. Source default మాత్రమే effect; coordinates invent చేయలేదు. Next command run చేసి observable evidence తో compare చేస్తాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 86,
    "day": 7,
    "screen": "IntelliJ IDEA / SubmissionDemo.java",
    "questions": []
  },
  "D007-A05": {
    "time": "11:15",
    "app": "PowerShell",
    "domain": "Submission API",
    "path": "career/day-007/setup/01-run-submissions.ps1",
    "title": "Compile and observe both submission overloads",
    "body": "# From career/project; out directory available.\njavac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java src/SurveySubmission.java src/SubmissionService.java src/SubmissionDemo.java\nls out/SubmissionService.class out/SurveySubmission.class\njava -cp out SubmissionDemo",
    "te": "ఇప్పుడు model, service, caller compile/run చేసి constructor chaining and method overload behavior verify చేస్తున్నాం.\n\n```powershell\njavac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java src/SurveySubmission.java src/SubmissionService.java src/SubmissionDemo.java\n```\n```text\n(No stdout/stderr)\nExit code: 0\n```\n\njavac కి old dependencies మరియు new classes explicit గా ఇచ్చాం. -d out bytecode destination. Exit0, stdout/stderr empty అంటే compile successful. Linux ls command two generated classes ఉందని చూపిస్తోంది; Windows PowerShell ls alias output format వేరుగా ఉండవచ్చు.\n\n```powershell\nls out/SubmissionService.class out/SurveySubmission.class\n```\n```text\nout/SubmissionService.class\nout/SurveySubmission.class\nExit code: 0\n```\n\n```powershell\njava -cp out SubmissionDemo\n```\n```text\nSUR-401 | MANUAL\nSUR-401 | IMPORT\nAverage: 2.25\nLatitude: 17.385\nExit code: 0\n```\n\nFirst output SUR-401 | MANUAL: one-argument constructor this(...) default path correct. Second SUR-401 | IMPORT: two-argument source preserve అయింది. Average 2.25 అంటే AcceptedSurvey arithmetic utility integer division కాకుండా fraction retain చేసింది. Latitude 17.385 అంటే convenience overload actual metadata మార్చలేదు. Exit0; exception లేదు. ఈ reference execution Linux OpenJDK 21.0.12.1; PowerShell and IntelliJ interface replay. ఇప్పటివరకు overloads argument count ద్వారా select అయ్యాయి. Same count, different types ఉంటే compiler ఏది choose చేస్తుందో next experiment.",
    "qs": [],
    "result": "[Verified reference]\njavac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java src/SurveySubmission.java src/SubmissionService.java src/SubmissionDemo.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\nls out/SubmissionService.class out/SurveySubmission.class\nout/SubmissionService.class\nout/SurveySubmission.class\nExit code: 0\n\n[Verified reference]\njava -cp out SubmissionDemo\nSUR-401 | MANUAL\nSUR-401 | IMPORT\nAverage: 2.25\nLatitude: 17.385\nExit code: 0",
    "verified": true,
    "step": 87,
    "day": 7,
    "screen": "PowerShell / 01-run-submissions.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java src/SurveySubmission.java src/SubmissionService.java src/SubmissionDemo.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "ls out/SubmissionService.class out/SurveySubmission.class",
        "output": "out/SubmissionService.class\nout/SurveySubmission.class",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out SubmissionDemo",
        "output": "SUR-401 | MANUAL\nSUR-401 | IMPORT\nAverage: 2.25\nLatitude: 17.385",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      }
    ]
  },
  "D007-A06": {
    "time": "11:45",
    "app": "IntelliJ IDEA",
    "domain": "Overload resolution",
    "path": "career/project/src/OverloadResolution.java",
    "title": "Trace exact matches, widening, boxing and reference specificity",
    "body": "public class OverloadResolution {\n    static String select(int value) { return \"int\"; }\n    static String select(long value) { return \"long\"; }\n    static String select(Integer value) { return \"Integer\"; }\n    static String widen(long value) { return \"long\"; }\n    static String widen(Integer value) { return \"Integer\"; }\n    static String describe(Object value) { return \"Object\"; }\n    static String describe(String value) { return \"String\"; }\n\n    public static void main(String[] args) {\n        short small = 4;\n        Integer boxed = 4;\n        Object text = \"SUR-401\";\n        System.out.println(\"int literal: \" + select(4));\n        System.out.println(\"long literal: \" + select(4L));\n        System.out.println(\"short: \" + select(small));\n        System.out.println(\"wrapper: \" + select(boxed));\n        System.out.println(\"widen or box: \" + widen(4));\n        System.out.println(\"null: \" + describe(null));\n        System.out.println(\"Object variable: \" + describe(text));\n    }\n}",
    "te": "prepare example లో argument count తేడా ఉంది. ఇప్పుడు ఒకే count ఉన్న overloads చూడండి.\n\n```java\nstatic String select(int value) { return \"int\"; }\nstatic String select(long value) { return \"long\"; }\nstatic String select(Integer value) { return \"Integer\"; }\n```\n\nమూడు methods same name, one parameter, different types. Access modifier లేదు కాబట్టి package-private; అదే class main వాటిని call చేయగలదు. static అంటే class method. Return label ఏ declaration select అయ్యిందో observe చేయడానికి మాత్రమే. 4 literal int; 4L long; Integer boxed=4 autoboxing, reference type. short small=4 లో constant value short range లో fit అవుతుంది. select(small) కి short signature లేదు; int, long రెండూ widening candidates, int more specific. Wrapper variable type Integer అయితే exact reference match boxing/unboxing అవసరం లేకుండా select(Integer).\n\n```java\nstatic String widen(long value) { return \"long\"; }\nstatic String widen(Integer value) { return \"Integer\"; }\n```\n\nwiden(4) కి int exact లేదు. Java fixed-arity strict invocation phase లో primitive widening (int→long) applicable; boxing later loose invocation phase. కాబట్టి long, Integer కాదు. Rule అన్ని conversions blindly shortest distance కాదు: compiler phases, applicable methods, most-specific selection. Varargs phase తరువాత నేర్చుకుంటాం.\n\n```java\nstatic String describe(Object value) { return \"Object\"; }\nstatic String describe(String value) { return \"String\"; }\n```\n\nString is subtype of Object. describe(null) reference overloads రెండింటికీ applicable; String more specific కాబట్టి String. Object text=\"SUR-401\"; actual object String అయినా variable declared type Object. describe(text) కి String parameter applicable కాదు without cast; Object select అవుతుంది. Overload resolution compile-time argument types మీద ఆధారపడుతుంది. Runtime object type ఆధారంగా overriding dispatch అనే different mechanism later. Seven outputs predict చేసి next execute చేద్దాం.\n\nSelection checklist: ముందు declared argument type identify చేయాలి, runtime value కాదు. For widen(4), int literal → long widening allowed in strict fixed-arity phase. Integer boxing candidate later phase లో మాత్రమే applicable. Object text = \"SUR-401\" లో assignment widening reference conversion; describe(text) లో compiler Object type చూస్తుంది. Explicit (String) text cast would change compile-time expression type but requires runtime cast to succeed; this is a predicted example, not an observed run.",
    "qs": [
      [
        140,
        "Overload selection is performed at compile time using the declared argument types and applicable conversion rules. Runtime dispatch of an overridden instance method is a separate concept."
      ],
      [
        141,
        "The compiler checks applicable overloads in phases: strict fixed-arity invocation, loose invocation (including boxing/unboxing), then variable arity if needed. Within a successful phase it selects the most specific applicable method, or reports ambiguity."
      ],
      [
        143,
        "For overloads int and Integer, an int expression selects int and an Integer expression selects Integer because each is an exact match. With only long and Integer overloads, int widening to long is applicable before boxing."
      ],
      [
        146,
        "getData(String) is selected for null because both reference overloads apply and String is more specific than Object. Null does not always resolve unambiguously when unrelated reference types are involved."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 88,
    "day": 7,
    "screen": "IntelliJ IDEA / OverloadResolution.java",
    "questions": [
      {
        "id": 140,
        "code": "Q0140",
        "question": "Can method overloading be determined at runtime?",
        "answer": "Overload selection is performed at compile time using the declared argument types and applicable conversion rules. Runtime dispatch of an overridden instance method is a separate concept.",
        "day": 7,
        "step": 88,
        "action": "D007-A06",
        "status": "introduced",
        "evidence": "career/project/src/OverloadResolution.java"
      },
      {
        "id": 141,
        "code": "Q0141",
        "question": "How does Java resolve a call to an overloaded method?",
        "answer": "The compiler checks applicable overloads in phases: strict fixed-arity invocation, loose invocation (including boxing/unboxing), then variable arity if needed. Within a successful phase it selects the most specific applicable method, or reports ambiguity.",
        "day": 7,
        "step": 88,
        "action": "D007-A06",
        "status": "introduced",
        "evidence": "career/project/src/OverloadResolution.java"
      },
      {
        "id": 143,
        "code": "Q0143",
        "question": "How will Java choose which overloaded method to call if one method takes int and the other takes Integer?",
        "answer": "For overloads int and Integer, an int expression selects int and an Integer expression selects Integer because each is an exact match. With only long and Integer overloads, int widening to long is applicable before boxing.",
        "day": 7,
        "step": 88,
        "action": "D007-A06",
        "status": "introduced",
        "evidence": "career/project/src/OverloadResolution.java"
      },
      {
        "id": 146,
        "code": "Q0146",
        "question": "You have overloaded methods getData(String) and getData(Object). Which one is called when you pass null?",
        "answer": "getData(String) is selected for null because both reference overloads apply and String is more specific than Object. Null does not always resolve unambiguously when unrelated reference types are involved.",
        "day": 7,
        "step": 88,
        "action": "D007-A06",
        "status": "introduced",
        "evidence": "career/project/src/OverloadResolution.java"
      }
    ]
  },
  "D007-A07": {
    "time": "12:10",
    "app": "PowerShell",
    "domain": "Overload resolution",
    "path": "career/day-007/setup/02-run-resolution.ps1",
    "title": "Execute and interpret seven overload-selection cases",
    "body": "# From career/project; out directory available.\njavac -cp out -d out src/OverloadResolution.java\njava -cp out OverloadResolution",
    "te": "ఇప్పుడు compile-time predictions actual program labels తో check చేద్దాం. Compiler exit0 అంటే ప్రతి call కి unique applicable overload select అయింది.\n\n```powershell\njavac -cp out -d out src/OverloadResolution.java\n```\n```text\n(No stdout/stderr)\nExit code: 0\n```\n```powershell\njava -cp out OverloadResolution\n```\n```text\nint literal: int\nlong literal: long\nshort: int\nwrapper: Integer\nwiden or box: long\nnull: String\nObject variable: Object\nExit code: 0\n```\n\nint literal→int, long literal→long, short→int: primitive exact or widening rules. wrapper→Integer exact reference type; widen or box→long strict phase before boxing. null→String because String more specific than Object. Object variable→Object despite actual String instance. Last two outputs particularly important: same method name అని runtime value చూసి select చేయడం కాదు.\n\nProgram output labels manually chosen, compiler method signatures reflective గా inspect చేయలేదు; each body distinct return value ద్వారా executed branch observable. All seven cases exit0. ఇప్పుడు compiler resolve చేయలేని cases నేర్చుకోవాలి. Return type మాత్రమే మార్చడం, unrelated reference overloads కి null pass చేయడం రెండు different error categories. Negative source files separate fixtures directory లో ఉంచుతాం.",
    "qs": [],
    "result": "[Verified reference]\njavac -cp out -d out src/OverloadResolution.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out OverloadResolution\nint literal: int\nlong literal: long\nshort: int\nwrapper: Integer\nwiden or box: long\nnull: String\nObject variable: Object\nExit code: 0",
    "verified": true,
    "step": 89,
    "day": 7,
    "screen": "PowerShell / 02-run-resolution.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -cp out -d out src/OverloadResolution.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out OverloadResolution",
        "output": "int literal: int\nlong literal: long\nshort: int\nwrapper: Integer\nwiden or box: long\nnull: String\nObject variable: Object",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      }
    ]
  },
  "D007-A08": {
    "time": "13:00",
    "app": "IntelliJ IDEA",
    "domain": "Overload diagnostics",
    "path": "career/project/fixtures/ReturnOnlyDraft.java",
    "title": "Construct an invalid return-type-only overload",
    "body": "public class ReturnOnlyDraft {\n    static int count() { return 1; }\n    static long count() { return 1L; }\n}",
    "te": "Method signature గురించి ముందు discussion లో return type alone కాదు అన్నాం. ఇప్పుడు compiler rule ని deliberate fixture ద్వారా prove చేద్దాం.\n\n```java\nstatic int count() { return 1; }\nstatic long count() { return 1L; }\n```\n\nFirst method count(), no parameters, returns int 1. Second count(), no parameters, returns long 1L. Name same, parameter list empty in both. Return type different అయినా Java source-language signatures same. long x = count(); అని caller expected result type పెట్టినా compiler ఈ two declarations ని accept చేయదు. int return ఉన్న valid single method result long variable కి widen కావచ్చు; assignment destination overload selector కాదు.\n\nఈ class intentionally main లేకుండా ఉంది. Compile declaration conflict observe చేయడమే objective, runtime program కాదు. fixtures/ReturnOnlyDraft.java లో ఉంచాం; src build తో కలపకూడదు. Next second fixture కూడా create చేసి two distinct errors compare చేస్తాం.",
    "qs": [
      [
        142,
        "No. Java method signatures distinguish the name and parameter types (with the applicable generic-signature rules), not the return type alone. Two zero-argument count() declarations with different return types conflict. Use distinct method names or genuinely different parameter lists."
      ],
      [
        144,
        "No. Java method signatures distinguish the name and parameter types (with the applicable generic-signature rules), not the return type alone. Two zero-argument count() declarations with different return types conflict. Use distinct method names or genuinely different parameter lists."
      ],
      [
        2055,
        "No. Java method signatures distinguish the name and parameter types (with the applicable generic-signature rules), not the return type alone. Two zero-argument count() declarations with different return types conflict. Use distinct method names or genuinely different parameter lists."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 90,
    "day": 7,
    "screen": "IntelliJ IDEA / ReturnOnlyDraft.java",
    "questions": [
      {
        "id": 142,
        "code": "Q0142",
        "question": "What happens if we change only the return type in method overloading?",
        "answer": "No. Java method signatures distinguish the name and parameter types (with the applicable generic-signature rules), not the return type alone. Two zero-argument count() declarations with different return types conflict. Use distinct method names or genuinely different parameter lists.",
        "day": 7,
        "step": 90,
        "action": "D007-A08",
        "status": "introduced",
        "evidence": "career/project/fixtures/ReturnOnlyDraft.java",
        "answerGroup": 142
      },
      {
        "id": 144,
        "code": "Q0144",
        "question": "Can a Method be Overloaded by changing only its Return Type?",
        "answer": "No. Java method signatures distinguish the name and parameter types (with the applicable generic-signature rules), not the return type alone. Two zero-argument count() declarations with different return types conflict. Use distinct method names or genuinely different parameter lists.",
        "day": 7,
        "step": 90,
        "action": "D007-A08",
        "status": "introduced",
        "evidence": "career/project/fixtures/ReturnOnlyDraft.java",
        "answerGroup": 142
      },
      {
        "id": 2055,
        "code": "Q2055",
        "question": "Can two methods differ only by return type and still be overloaded?",
        "answer": "No. Java method signatures distinguish the name and parameter types (with the applicable generic-signature rules), not the return type alone. Two zero-argument count() declarations with different return types conflict. Use distinct method names or genuinely different parameter lists.",
        "day": 7,
        "step": 90,
        "action": "D007-A08",
        "status": "introduced",
        "evidence": "career/project/fixtures/ReturnOnlyDraft.java",
        "answerGroup": 142
      }
    ]
  },
  "D007-A09": {
    "time": "13:25",
    "app": "IntelliJ IDEA",
    "domain": "Overload diagnostics",
    "path": "career/project/fixtures/AmbiguousNullDraft.java",
    "title": "Construct an ambiguous null call between unrelated types",
    "body": "public class AmbiguousNullDraft {\n    static String label(String value) { return \"String\"; }\n    static String label(Integer value) { return \"Integer\"; }\n    public static void main(String[] args) {\n        System.out.println(label(null));\n    }\n}",
    "te": "ముందు describe(Object), describe(String) లో null argument కి String more specific కాబట్టి correct selection వచ్చింది. ఇప్పుడు String and Integer రెండు unrelated types ఉన్నప్పుడు ఏం జరుగుతుందో చూద్దాం.\n\n```java\nstatic String label(String value) { return \"String\"; }\nstatic String label(Integer value) { return \"Integer\"; }\n```\n\nDeclarations రెండూ valid. String parameter type మరియు Integer parameter type వేరు. Neither one subtype of the other. Null literal reference type value లేకపోవడాన్ని represent చేస్తుంది; both reference parameters కి compatible.\n\n```java\nSystem.out.println(label(null));\n```\n\nCompiler label(null) call కి both candidates applicable అంటుంది. Most-specific unique method లేదు. Return type రెండింటికీ String అయినా ambiguity solve కాదు. Expected error reference to label is ambiguous. ReturnOnlyDraft లో declarations themselves conflict; here declarations valid but call ambiguous. First error fix method signatures, second fix call-site intent or API design. Null check method body లో పెట్టినా ప్రయోజనం లేదు; call compile అవ్వకముందే issue. Production API లో unrelated nullable overloads avoid చేయడం మంచిది.",
    "qs": [
      [
        145,
        "Overloads label(String) and label(Integer) are both applicable to label(null), and neither is more specific. The compiler reports ambiguity. Use an explicit typed argument when intentional, or choose distinct API names to avoid this design trap."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 91,
    "day": 7,
    "screen": "IntelliJ IDEA / AmbiguousNullDraft.java",
    "questions": [
      {
        "id": 145,
        "code": "Q0145",
        "question": "Give a scenario where Method Overloading could lead to errors if it is not properly managed.",
        "answer": "Overloads label(String) and label(Integer) are both applicable to label(null), and neither is more specific. The compiler reports ambiguity. Use an explicit typed argument when intentional, or choose distinct API names to avoid this design trap.",
        "day": 7,
        "step": 91,
        "action": "D007-A09",
        "status": "introduced",
        "evidence": "career/project/fixtures/AmbiguousNullDraft.java"
      }
    ]
  },
  "D007-A10": {
    "time": "13:50",
    "app": "PowerShell",
    "domain": "Overload diagnostics",
    "path": "career/day-007/setup/03-reproduce-errors.ps1",
    "title": "Reproduce both compiler failures and distinguish their causes",
    "body": "# From career/project; out directory available.\njavac -cp out -d out fixtures/ReturnOnlyDraft.java\njavac -cp out -d out fixtures/AmbiguousNullDraft.java",
    "te": "Negative files normal src directory లో లేవు. ఒక్కో fixture కి separate javac command ఇచ్చాం కాబట్టి exact diagnostic independently capture చేయగలం.\n\n```powershell\njavac -cp out -d out fixtures/ReturnOnlyDraft.java\n```\n```text\nfixtures/ReturnOnlyDraft.java:3: error: method count() is already defined in class ReturnOnlyDraft\n    static long count() { return 1L; }\n                ^\n1 error\nExit code: 1\n```\n\nline3 రెండో count declaration. \"method count() is already defined\" అంటే first declaration తో same signature. Caret method name దగ్గర. Exit1 compilation failed. Class run చేయలేదు.\n\n```powershell\njavac -cp out -d out fixtures/AmbiguousNullDraft.java\n```\n```text\nfixtures/AmbiguousNullDraft.java:5: error: reference to label is ambiguous\n        System.out.println(label(null));\n                           ^\n  both method label(String) in AmbiguousNullDraft and method label(Integer) in AmbiguousNullDraft match\n1 error\nExit code: 1\n```\n\nline5 label(null) call దగ్గర \"reference to label is ambiguous\". Compiler రెండు candidate signatures explicitly చూపిస్తోంది. This time method declarations accepted in isolation but invocation can't resolve. Exit1. Runtime NullPointerException కాదు, null argument value method లోకి ఇంకా వెళ్లలేదు.\n\nDebugging approach: first error లో declarations change చేయాలి; second error లో argument static type clarify చేయాలి లేదా distinct method names. Type cast syntax (String) null అనేది null ని String object గా create చేయదు; compile-time type context clarify చేస్తుంది. Next two corrected runnable files తో both fixes independently prove చేస్తాం.",
    "qs": [],
    "result": "[Verified reference]\njavac -cp out -d out fixtures/ReturnOnlyDraft.java\nfixtures/ReturnOnlyDraft.java:3: error: method count() is already defined in class ReturnOnlyDraft\n    static long count() { return 1L; }\n                ^\n1 error\nExit code: 1\n\n[Verified reference]\njavac -cp out -d out fixtures/AmbiguousNullDraft.java\nfixtures/AmbiguousNullDraft.java:5: error: reference to label is ambiguous\n        System.out.println(label(null));\n                           ^\n  both method label(String) in AmbiguousNullDraft and method label(Integer) in AmbiguousNullDraft match\n1 error\nExit code: 1",
    "verified": true,
    "step": 92,
    "day": 7,
    "screen": "PowerShell / 03-reproduce-errors.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -cp out -d out fixtures/ReturnOnlyDraft.java",
        "output": "fixtures/ReturnOnlyDraft.java:3: error: method count() is already defined in class ReturnOnlyDraft\n    static long count() { return 1L; }\n                ^\n1 error",
        "exit": 1,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "javac -cp out -d out fixtures/AmbiguousNullDraft.java",
        "output": "fixtures/AmbiguousNullDraft.java:5: error: reference to label is ambiguous\n        System.out.println(label(null));\n                           ^\n  both method label(String) in AmbiguousNullDraft and method label(Integer) in AmbiguousNullDraft match\n1 error",
        "exit": 1,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      }
    ]
  },
  "D007-A11": {
    "time": "14:15",
    "app": "IntelliJ IDEA",
    "domain": "Overload diagnostics",
    "path": "career/project/src/ReturnTypeDemo.java",
    "title": "Correct conflicting signatures with descriptive method names",
    "body": "public class ReturnTypeDemo {\n    static int count() { return 1; }\n    static long countAsLong() { return 1L; }\n    public static void main(String[] args) {\n        System.out.println(\"int result: \" + count());\n        System.out.println(\"long result: \" + countAsLong());\n    }\n}",
    "te": "ReturnOnlyDraft declaration error fix కోసం return type మార్చడం కాదు, API names distinguish చేస్తున్నాం.\n\n```java\nstatic int count() { return 1; }\nstatic long countAsLong() { return 1L; }\n```\n\ncount() and countAsLong() names different; both no parameters అయినా signatures different. Technically ఇక ఇవి overload pair కాదు, two named methods. Business caller కి which representation కావాలో name ద్వారా explicit choice. Numeric count API design లో int range, long range meaning ఉంటుంది; unnecessary conversion methods create చేయొద్దు. ఇది minimal compiler correction example.\n\n```java\nSystem.out.println(\"int result: \" + count());\nSystem.out.println(\"long result: \" + countAsLong());\n```\n\nFirst call int1, second long1L; String conversion వల్ల printed numeric text రెండింటికీ 1. Output alone types distinguish చేయదు; declarations return types చెబుతాయి. Labels caller's method choice show చేస్తాయి. Next corrected compile/run లో both calls success observe చేద్దాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 93,
    "day": 7,
    "screen": "IntelliJ IDEA / ReturnTypeDemo.java",
    "questions": []
  },
  "D007-A12": {
    "time": "14:35",
    "app": "IntelliJ IDEA",
    "domain": "Overload diagnostics",
    "path": "career/project/src/ExplicitNullDemo.java",
    "title": "Resolve nullable overload calls with explicit reference casts",
    "body": "public class ExplicitNullDemo {\n    static String label(String value) { return \"String\"; }\n    static String label(Integer value) { return \"Integer\"; }\n    public static void main(String[] args) {\n        System.out.println(label((String) null));\n        System.out.println(label((Integer) null));\n    }\n}",
    "te": "AmbiguousNullDraft లో valid overload declarations ఉన్నాయి, caller మాత్రం null literal తో intent specify చేయలేదు. ఇప్పుడు cast syntax ద్వారా compile-time argument type narrow చేస్తున్నాం.\n\n```java\nSystem.out.println(label((String) null));\nSystem.out.println(label((Integer) null));\n```\n\nParentheses (String) reference cast. null ఏ object ని refer చేయదు, cast వల్ల object create కాదు. Expression type String అవుతుంది; Integer overload applicable కాదు. First call label(String) return \"String\". (Integer) null expression type Integer; label(Integer) return \"Integer\". Neither method dereference value, కాబట్టి runtime null safe in this experiment. Method లో value.length() వంటి call చేస్తే still NullPointerException రావచ్చు; cast null check substitute కాదు.\n\nఇలాంటి cast ambiguity resolve చేయడానికి useful in intentional calls/tests. Ordinary application API లో caller ప్రతి null కి cast పెట్టాల్సి వస్తే overload design rethink చేయాలి. Example లో String vs Integer meaning different, distinct names may be clearer. Next corrected commands execute చేసి compiler errors gone, output labels expected match verify చేస్తాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 94,
    "day": 7,
    "screen": "IntelliJ IDEA / ExplicitNullDemo.java",
    "questions": []
  },
  "D007-A13": {
    "time": "14:55",
    "app": "PowerShell",
    "domain": "Overload diagnostics",
    "path": "career/day-007/setup/04-verify-corrections.ps1",
    "title": "Compile and run both corrected overload experiments",
    "body": "# From career/project; out directory available.\njavac -cp out -d out src/ReturnTypeDemo.java src/ExplicitNullDemo.java\njava -cp out ReturnTypeDemo\njava -cp out ExplicitNullDemo",
    "te": "Two corrected files ని compiler కి ఇస్తున్నాం. Earlier invalid fixtures touch చేయలేదు, reproduction preserve చేశాం.\n\n```powershell\njavac -cp out -d out src/ReturnTypeDemo.java src/ExplicitNullDemo.java\n```\n```text\n(No stdout/stderr)\nExit code: 0\n```\n\nCompile exit0 అంటే conflicting declarations/ambiguous call ఇప్పుడు లేవు.\n\n```powershell\njava -cp out ReturnTypeDemo\n```\n```text\nint result: 1\nlong result: 1\nExit code: 0\n```\n\nDifferent method names select అయ్యాయి, both return numeric1. int and long representation same printed text అని గుర్తుంచుకోండి. Type information source declarations లో ఉంది, output 1L గా ఉండాల్సిన rule లేదు.\n\n```powershell\njava -cp out ExplicitNullDemo\n```\n```text\nString\nInteger\nExit code: 0\n```\n\nString, Integer labels explicit cast selection confirm చేశాయి. Previous label(null) compile కాలేదు; typed null calls execute అయ్యాయి. This is concrete before/after evidence, not just changing syntax and assuming success. ఇప్పుడు actual submission API కి regression tests రాస్తాం. Negative educational fixtures isolate చేయడం వల్ల normal src build break కాదు.",
    "qs": [],
    "result": "[Verified reference]\njavac -cp out -d out src/ReturnTypeDemo.java src/ExplicitNullDemo.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out ReturnTypeDemo\nint result: 1\nlong result: 1\nExit code: 0\n\n[Verified reference]\njava -cp out ExplicitNullDemo\nString\nInteger\nExit code: 0",
    "verified": true,
    "step": 95,
    "day": 7,
    "screen": "PowerShell / 04-verify-corrections.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -cp out -d out src/ReturnTypeDemo.java src/ExplicitNullDemo.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out ReturnTypeDemo",
        "output": "int result: 1\nlong result: 1",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out ExplicitNullDemo",
        "output": "String\nInteger",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      }
    ]
  },
  "D007-A14": {
    "time": "15:15",
    "app": "IntelliJ IDEA",
    "domain": "Submission API",
    "path": "career/project/src/SubmissionTest.java",
    "title": "Test overload equivalence, preserved metadata and explicit rejection",
    "body": "public class SubmissionTest {\n    private static void check(String label, boolean ok) {\n        if (!ok) throw new AssertionError(label);\n        System.out.println(\"PASS \" + label);\n    }\n    private static void checkRejection(String expected, SurveyRecord raw, String source) {\n        try {\n            SubmissionService.prepare(raw, source);\n            throw new AssertionError(\"Expected rejection: \" + expected);\n        } catch (IllegalArgumentException e) {\n            check(expected, expected.equals(e.getMessage()));\n        }\n    }\n    public static void main(String[] args) {\n        SurveyRecord raw = new SurveyRecord(\"SUR-401\", 4, 9L, 17.385, 78.4867);\n        AcceptedSurvey survey = AcceptedSurvey.from(raw);\n        check(\"constructor default\", new SurveySubmission(survey).getSource().equals(\"MANUAL\"));\n        check(\"constructor explicit\", new SurveySubmission(survey, \"IMPORT\").getSource().equals(\"IMPORT\"));\n        SurveySubmission implicit = SubmissionService.prepare(raw);\n        SurveySubmission explicit = SubmissionService.prepare(raw, \"MANUAL\");\n        check(\"overload defaults agree\", implicit.getSource().equals(explicit.getSource()));\n        check(\"explicit source preserved\", SubmissionService.prepare(raw, \"IMPORT\").getSource().equals(\"IMPORT\"));\n        check(\"coordinate preserved\", implicit.getSurvey().getLatitude() == 17.385);\n        check(\"fractional average\", implicit.getSurvey().averageBytes() == 2.25);\n        checkRejection(\"INVALID_SOURCE\", raw, \" \");\n        checkRejection(\"INVALID_SOURCE\", raw, null);\n        boolean missing = false;\n        try { new SurveySubmission(null); }\n        catch (IllegalArgumentException e) { missing = \"MISSING_ACCEPTED_SURVEY\".equals(e.getMessage()); }\n        check(\"missing accepted survey\", missing);\n        checkRejection(\"INVALID_LATITUDE\", new SurveyRecord(\"X\", 1, 0L, 91, 0), \"MANUAL\");\n        System.out.println(\"10 checks passed\");\n    }\n}",
    "te": "Convenience overload ఇచ్చినప్పుడు behavior accidentally change కాకుండా ten checks రాస్తాం. Day 006 helper style reuse.\n\n```java\ncheck(\"constructor default\", new SurveySubmission(survey).getSource().equals(\"MANUAL\"));\ncheck(\"constructor explicit\", new SurveySubmission(survey, \"IMPORT\").getSource().equals(\"IMPORT\"));\n```\n\nNested new expression first constructor execute, result reference మీద getSource(), String.equals compare, boolean result check కి pass. First default MANUAL, second explicit IMPORT. implicit and explicit variables two service calls; source equality check ద్వారా omitted source, explicit MANUAL equivalent contract verify. Fourth explicit IMPORT preserve check. Fifth latitude==17.385 same stored double literal copied; exact comparison ఈ particular preservation case కి appropriate, calculated floating point values general tolerance కావచ్చు. Sixth average 2.25 exactly representable.\n\n```java\nprivate static void checkRejection(String expected, SurveyRecord raw, String source) {\n    try {\n        SubmissionService.prepare(raw, source);\n        throw new AssertionError(\"Expected rejection: \" + expected);\n    } catch (IllegalArgumentException e) {\n        check(expected, expected.equals(e.getMessage()));\n    }\n}\n```\n\nHelper explicitly two-argument prepare call. Blank \" \" మరియు null source రెండూ INVALID_SOURCE; repeated label intentional two different inputs. No exception అయితే AssertionError; catch specific IllegalArgumentException మాత్రమే. Separate missing accepted survey case new SurveySubmission(null) one-argument constructor selected, this delegates, first guard catches missing survey. boolean missing initially false; catch exact message match true. Last invalid latitude case raw factory fails before source construction. Total six successful behavior checks + four rejection checks=10. Next actual run all three suites to confirm earlier Day 005/006 remain compatible.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 96,
    "day": 7,
    "screen": "IntelliJ IDEA / SubmissionTest.java",
    "questions": []
  },
  "D007-A15": {
    "time": "15:45",
    "app": "PowerShell",
    "domain": "Submission API",
    "path": "career/day-007/setup/05-run-regression.ps1",
    "title": "Execute submission checks and both earlier regression suites",
    "body": "# From career/project; out directory available.\njavac -cp out -d out src/AcceptedSurveyImport.java src/SubmissionTest.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java\njava -cp out SubmissionTest\njava -cp out AcceptedSurveyTest\njava -cp out FullSurveyBatchTest",
    "te": "ఇప్పుడు SubmissionTest తో పాటు prior AcceptedSurveyTest, FullSurveyBatchTest compile చేస్తున్నాం. AcceptedSurveyImport old test dependency కూడా source list లో ఉంది.\n\n```powershell\njavac -cp out -d out src/AcceptedSurveyImport.java src/SubmissionTest.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java\n```\n```text\n(No stdout/stderr)\nExit code: 0\n```\n```powershell\njava -cp out SubmissionTest\n```\n```text\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\nExit code: 0\n```\n\nTen checks passed. Two PASS INVALID_SOURCE lines duplicate test కాదు: explicit whitespace and null separate input cases. Missing accepted survey failure constructor chain through first guard. INVALID_LATITUDE previous domain rules still protect submission. Coordinate preserved and fractional average checks convenience API silent data corruption చేయలేదని evidence.\n\n```powershell\njava -cp out AcceptedSurveyTest\n```\n```text\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\nExit code: 0\n```\n\nDay 006 twelve checks pass. Private validated model behavior unchanged.\n\n```powershell\njava -cp out FullSurveyBatchTest\n```\n```text\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\nExit code: 0\n```\n\nDay 005 ten checks pass. Total 32 regression assertions executed (10 new +22 old), not 32 new skills. Linux reference only, local IDE execution unverified. Current source accepts any non-blank label, not restricted enumeration; this is intended current contract. Later source categories could be validated with enum, but today's focus overloading and explicit defaults.",
    "qs": [],
    "result": "[Verified reference]\njavac -cp out -d out src/AcceptedSurveyImport.java src/SubmissionTest.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out SubmissionTest\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out AcceptedSurveyTest\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out FullSurveyBatchTest\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\nExit code: 0",
    "verified": true,
    "step": 97,
    "day": 7,
    "screen": "PowerShell / 05-run-regression.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -cp out -d out src/AcceptedSurveyImport.java src/SubmissionTest.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out SubmissionTest",
        "output": "PASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out AcceptedSurveyTest",
        "output": "PASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out FullSurveyBatchTest",
        "output": "PASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      }
    ]
  },
  "D007-A16": {
    "time": "16:20",
    "app": "Workspace",
    "domain": "Submission API",
    "path": "career/day-007/02-practice.md",
    "title": "Design independent overload and default-policy exercises",
    "body": "Create a separate caller for a new valid survey with count 8 and bytes 11.\nCompare prepare(raw) with prepare(raw, \"MANUAL\") and prepare(raw, \"PARTNER\").\nTest an explicit empty source and a raw record with an invalid coordinate.\nPredict overload selection for a byte variable, an int literal and an Object variable.\nCreate two temporary unrelated-reference overloads and reproduce a null ambiguity.\nKeep negative fixtures out of src/; capture command, actual output, exit code and interpretation.",
    "te": "ఇప్పుడు మీరు కొత్త raw survey create చేయండి. count8, bytes11 అయితే average prediction 1.375. Real coordinates ఎంచుకుని output లో preserve అయ్యాయో check చేయండి. prepare(raw) default MANUAL; prepare(raw,\"MANUAL\") same source; prepare(raw,\"PARTNER\") explicit label. Empty string explicit invalid; missing source default కాదు. Invalid coordinate valid source ఇచ్చినా domain factory reject చేయాలి.\n\nOverloadResolution లో byte variable ని select కి pass చేస్తే primitive widening ద్వారా int candidate predict చేయండి. Object type variable actual String value ఉన్నా describe(Object) compile-time selection. మీ own experiment లో predict first, compile/run second, actual output record third.\n\nTemporary two unrelated reference overloads create చేసి untyped null compile failure reproduce చేయండి. Cast correction తో one call explicit type choose చేయండి. Cast value non-null చేయదని explanation ఇవ్వాలి. Reference files overwrite చేయకుండా separate source/fixture వాడండి. Independently demonstrate చేస్తేనే checklist skills confirm చేయండి.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 98,
    "day": 7,
    "screen": "Workspace / 02-practice.md",
    "questions": []
  },
  "D007-A17": {
    "time": "17:00",
    "app": "Workspace",
    "domain": "Submission API",
    "path": "career/day-007/03-handover.md",
    "title": "Record the overloaded API delivery and next learning objective",
    "body": "Delivered: SurveySubmission, SubmissionService, runnable overload examples and negative compiler fixtures.\nDefault MANUAL applies only to source omission; raw numeric metadata stays mandatory.\nObserved two expected compiler failures and corrected executions.\n10 new assertions and 22 prior regression assertions passed.\nNo existing source changed; learner assessment pending.\nNext: variable-arity methods, fixed-arity precedence and batch API convenience.",
    "te": "Day 007 లో constructor overloading ద్వారా source default ఒక్కచోట define చేశాం. this(...) constructor chain same object initialize చేస్తుంది. Service prepare overloads raw input validate చేసి caller కి convenient signatures ఇస్తాయి. Compiler selection exact match, widening, boxing, reference specificity ఆధారంగా ఎలా జరుగుతుందో seven cases observe చేశాం. Return-only conflict and ambiguous null errors రెండు separate categories అని actual diagnostics తో prove చేశాం.\n\nDelivery evidence లో 10 new assertions and 22 previous assertions pass; prior source unchanged. Limitations: source labels any non-blank String; no external API or production integration. Learner own execution pending. Next variable-arity method Type... values introduce చేసి zero/many arguments, existing array and fixed-arity overload precedence explore చేస్తాం. That requires array understanding already Day 004–006 లో ఉంది. Today skills check only after independent practice.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 99,
    "day": 7,
    "screen": "Workspace / 03-handover.md",
    "questions": []
  },
  "D008-A01": {
    "time": "09:00",
    "app": "Workspace",
    "domain": "Variable arity",
    "path": "career/day-008/01-contract.md",
    "title": "Define the batch submission contract",
    "body": "# ATSJ-008 — Batch submission convenience\nSupport zero, one, many survey arguments and an existing SurveyRecord array.\nUse MANUAL only when the source is omitted.\nValidate explicit source even for empty batches. Reject null arrays separately from null records.\nPreserve input order, metadata and existing single-record validation.\nReturn all prepared submissions or throw; no persistence or partial success response.\nKeep earlier filtering import behavior separate.",
    "te": "నిన్న SubmissionService.prepare(raw) ద్వారా ఒక్క survey ని submission object గా మార్చాం. ఇప్పుడు team కి ఒకే source నుంచి రెండు, పది లేదా సున్నా surveys రావచ్చు. ప్రతి record కోసం caller అదే prepare method manually repeat చేస్తే boilerplate పెరుగుతుంది. గతంలో arrays ద్వారా batch process చేశాం; ఇప్పుడు caller కి array variable create చేయకుండానే multiple values pass చేసే convenience ఇవ్వాలి. Java లో దీన్ని variable arity లేదా varargs అంటారు. Arity అంటే method call లో arguments సంఖ్య.\n\nముందుగా కొత్త requirement కి పాత Day 006 import తో difference గుర్తించాలి. AcceptedSurveyImport.collect invalid entries ని skip చేసి valid entries మాత్రమే compact array లో ఇస్తుంది. ఈ batch submission contract మాత్రం strict: ఏదైనా invalid record ఉంటే exception, caller కి partial array return కాదు. ఇది database transaction కాదు; ఇప్పటివరకు local objects మాత్రమే తయారు చేస్తున్నాం, external persistence జరగదు. Zero input valid empty batch; null array missing input; array లో null element missing record. ఇవి మూడు different cases.\n\nSource ఇవ్వకపోతే MANUAL. Explicit source blank అయినా empty batch ఉన్నా reject చేయాలి. Raw survey coordinates ఎప్పుడూ default చేయకూడదు. Day 007 overload resolution knowledge ఉపయోగించి మొదట చిన్న int example లో మూడు dots syntax అర్థం చేసుకుని తరువాత actual survey API build చేద్దాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 100,
    "day": 8,
    "screen": "Workspace / 01-contract.md",
    "questions": []
  },
  "D008-A02": {
    "time": "09:30",
    "app": "IntelliJ IDEA",
    "domain": "Variable arity",
    "path": "career/project/src/VarargsDemo.java",
    "title": "Implement varargs and fixed-arity overload examples",
    "body": "public class VarargsDemo {\n    static int total(int... counts) {\n        int sum = 0;\n        for (int count : counts) sum += count;\n        return sum;\n    }\n    static String choose(int count) { return \"fixed\"; }\n    static String choose(int... counts) { return \"varargs\"; }\n    public static void main(String[] args) {\n        int[] counts = {4, 6, 8};\n        System.out.println(\"Zero: \" + total());\n        System.out.println(\"One: \" + total(4));\n        System.out.println(\"Many: \" + total(4, 6, 8));\n        System.out.println(\"Array: \" + total(counts));\n        System.out.println(\"Choose one: \" + choose(4));\n        System.out.println(\"Choose many: \" + choose(4, 6));\n        System.out.println(\"Choose array: \" + choose(counts));\n    }\n}",
    "te": "ముందు int[] method parameter అంటే caller ఒక array reference ఇవ్వాలి. Varargs syntax అదే array semantics కి flexible call syntax ఇస్తుంది.\n\n```java\nstatic int total(int... counts) {\n    int sum = 0;\n    for (int count : counts) sum += count;\n    return sum;\n}\n```\n\nint అనేది element type; ... మూడు dots contiguous token, variable-arity parameter declaration. counts అనేది parameter name. Method body లో counts type int[] లాగా ఉంటుంది; length, indexing, enhanced for అన్నీ normal arrays rules. sum += count compound assignment: ఇక్కడ int sum కోసం sum = sum + count కి equivalent. Initial sum 0; total(4,6,8) call లో compiler int[]{4,6,8} array supply చేస్తుంది. Loop trace 0→4→10→18. total() లో zero-length array; loop zero iterations, return 0. total(4) one-element array; sum4. total(counts) existing compatible array ని directly reference value గా pass చేయగలదు, తప్పనిసరిగా కొత్త array copy కాదు. ఈ example array contents mutate చేయదు. Varargs array large integer sums overflow కావచ్చు; simple syntax demonstration మాత్రమే.\n\n```java\nstatic String choose(int count) { return \"fixed\"; }\nstatic String choose(int... counts) { return \"varargs\"; }\n```\n\nSignature choose(int) vs choose(int[]) different. choose(4) కి fixed int method strict invocation phase లో applicable; compiler variable-arity phase కి వెళ్లదు. choose(4,6) first method కి too many arguments, second variable-arity conversion applicable. choose(counts) లో int[] argument directly matches varargs declaration in fixed-arity mode. Return label \"varargs\" అంటే declaration ఏదో చెబుతోంది, array packing జరిగింది అనే proof కాదు. ఇదే nuanced rule: varargs method కూడా fixed-arity call గా resolve కావచ్చు.\n\nmain లో int[] counts={4,6,8} initializer; println nested total or choose result evaluate చేసి concatenate చేస్తుంది. Seven lines predict చేద్దాం. Next terminal actual output చూడటం ద్వారా call form and selected method verify చేస్తాం.",
    "qs": [
      [
        2056,
        "Varargs allow zero or more arguments of a declared element type using Type... name as the final parameter, for example static int total(int... counts). An existing compatible array can also be supplied."
      ],
      [
        2057,
        "Inside the method, a varargs parameter is an array of the element type; int... counts is treated as int[] counts. Zero supplied varargs normally produces an empty array, while an explicitly supplied null array remains null."
      ],
      [
        2059,
        "Java checks strict fixed-arity applicability, then loose fixed-arity applicability, and only then variable arity. A varargs declaration may itself be applicable in fixed-arity mode when passed an array. Among applicable candidates the most specific wins or ambiguity is reported."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 101,
    "day": 8,
    "screen": "IntelliJ IDEA / VarargsDemo.java",
    "questions": [
      {
        "id": 2056,
        "code": "Q2056",
        "question": "What are varargs in Java, and how are they declared?",
        "answer": "Varargs allow zero or more arguments of a declared element type using Type... name as the final parameter, for example static int total(int... counts). An existing compatible array can also be supplied.",
        "day": 8,
        "step": 101,
        "action": "D008-A02",
        "status": "introduced",
        "evidence": "career/project/src/VarargsDemo.java"
      },
      {
        "id": 2057,
        "code": "Q2057",
        "question": "How are varargs represented inside a method?",
        "answer": "Inside the method, a varargs parameter is an array of the element type; int... counts is treated as int[] counts. Zero supplied varargs normally produces an empty array, while an explicitly supplied null array remains null.",
        "day": 8,
        "step": 101,
        "action": "D008-A02",
        "status": "introduced",
        "evidence": "career/project/src/VarargsDemo.java"
      },
      {
        "id": 2059,
        "code": "Q2059",
        "question": "How does Java choose between overloaded methods when varargs are involved?",
        "answer": "Java checks strict fixed-arity applicability, then loose fixed-arity applicability, and only then variable arity. A varargs declaration may itself be applicable in fixed-arity mode when passed an array. Among applicable candidates the most specific wins or ambiguity is reported.",
        "day": 8,
        "step": 101,
        "action": "D008-A02",
        "status": "introduced",
        "evidence": "career/project/src/VarargsDemo.java"
      }
    ]
  },
  "D008-A03": {
    "time": "10:15",
    "app": "PowerShell",
    "domain": "Variable arity",
    "path": "career/day-008/setup/01-run-varargs.ps1",
    "title": "Execute and trace seven varargs invocation cases",
    "body": "# From career/project; out directory available.\njavac -d out src/VarargsDemo.java\njava -cp out VarargsDemo",
    "te": "ఇప్పుడు VarargsDemo.java compile చేసి predicted values compare చేద్దాం.\n\n```powershell\njavac -d out src/VarargsDemo.java\n```\n```text\n(No stdout/stderr)\nExit code: 0\n```\n\n-d out bytecode destination; source path src/VarargsDemo.java. Compiler no stdout/stderr, exit0. Main class successfully execute కావడం compiled artifact accessible అనే additional evidence.\n\n```powershell\njava -cp out VarargsDemo\n```\n```text\nZero: 0\nOne: 4\nMany: 18\nArray: 18\nChoose one: fixed\nChoose many: varargs\nChoose array: varargs\nExit code: 0\n```\n\nZero:0 అంటే no arguments call కి array length0 వచ్చి sum initial value return అయింది. One:4 అంటే one element. Many:18 లో 4+6+8. Array:18 existing array same values traverse చేసింది. Choose one:fixed అంటే choose(int) selected; Choose many:varargs లో two scalars pack అయ్యాయి. Choose array:varargs లో existing int[] matches choose(int[]) declaration without packing. Label చూసి మాత్రమే memory allocation infer చేయకూడదు; syntax and applicability rules కలిసి interpret చేయాలి.\n\nఈ execution actual Linux JDK 21.0.12.1. PowerShell interface guided replay; commands javac/java portable అయినా OS environment identical కాదు. ఇప్పుడు fixed required source argument plus flexible counts ఎలా declare చేయాలో చూద్దాం. Parameter order తప్పైతే Java compiler ఏం చెబుతుందో next fixture.",
    "qs": [],
    "result": "[Verified reference]\njavac -d out src/VarargsDemo.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out VarargsDemo\nZero: 0\nOne: 4\nMany: 18\nArray: 18\nChoose one: fixed\nChoose many: varargs\nChoose array: varargs\nExit code: 0",
    "verified": true,
    "step": 102,
    "day": 8,
    "screen": "PowerShell / 01-run-varargs.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -d out src/VarargsDemo.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out VarargsDemo",
        "output": "Zero: 0\nOne: 4\nMany: 18\nArray: 18\nChoose one: fixed\nChoose many: varargs\nChoose array: varargs",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      }
    ]
  },
  "D008-A04": {
    "time": "10:50",
    "app": "IntelliJ IDEA",
    "domain": "Parameter contract",
    "path": "career/project/fixtures/VarargsOrderDraft.java",
    "title": "Create a negative fixture with misplaced varargs",
    "body": "public class VarargsOrderDraft {\n    static void report(int... counts, String source) { }\n}",
    "te": "Day 008 API లో source mandatory fixed argument, survey list variable-length argument కావాలి. మొదట తప్పు declaration ఎందుకు reject అవుతుందో చూడాలి.\n\n```java\nstatic void report(int... counts, String source) { }\n```\n\nstatic class method; void no return value. report method name; parentheses లో రెండు parameter declarations comma తో separate చేశాం. int... counts zero-or-more integer arguments absorb చేయడానికి intended. తరువాత String source పెట్టాం. Java rule ప్రకారం variable-arity parameter last position లోనే ఉండాలి. ఒక method లో maximum one varargs parameter; అది చివర ఉండాలనే restriction వల్ల two varargs parameters possible కాదు.\n\nఇక్కడ method body empty అయినా syntax rule apply అవుతుంది; runtime behavior అవసరం లేదు. Compiler signature declaration ని inspect చేసి reject చేస్తుంది. Caller కి ఎన్ని integers varargs లో భాగం, subsequent positional parameter ఎక్కడ అనే flexible mapping Java ఈ syntax ద్వారా support చేయదు. ఇది syntax constraint, Java could theoretically define different language rules కానీ current Java rule ఇదే. Source ని ముందు పెట్టి counts last లో పెడితే clear contract. Negative fixture src/ బయట ఉంచాం; next step compile diagnostic capture.",
    "qs": [
      [
        2058,
        "No. A variable-arity parameter must be the last formal parameter; only one varargs parameter can be declared in a method. For example report(String source, int... counts) is valid, while report(int... counts, String source) is not."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 103,
    "day": 8,
    "screen": "IntelliJ IDEA / VarargsOrderDraft.java",
    "questions": [
      {
        "id": 2058,
        "code": "Q2058",
        "question": "Can a method have parameters after a varargs parameter?",
        "answer": "No. A variable-arity parameter must be the last formal parameter; only one varargs parameter can be declared in a method. For example report(String source, int... counts) is valid, while report(int... counts, String source) is not.",
        "day": 8,
        "step": 103,
        "action": "D008-A04",
        "status": "introduced",
        "evidence": "career/project/fixtures/VarargsOrderDraft.java"
      }
    ]
  },
  "D008-A05": {
    "time": "11:15",
    "app": "PowerShell",
    "domain": "Parameter contract",
    "path": "career/day-008/setup/02-reproduce-order-error.ps1",
    "title": "Capture the compiler error for varargs parameter order",
    "body": "# From career/project; out directory available.\njavac -d out fixtures/VarargsOrderDraft.java",
    "te": "ఇప్పుడు deliberate negative file మాత్రమే compile చేస్తున్నాం.\n\n```powershell\njavac -d out fixtures/VarargsOrderDraft.java\n```\n```text\nfixtures/VarargsOrderDraft.java:2: error: varargs parameter must be the last parameter\n    static void report(int... counts, String source) { }\n                              ^\n1 error\nExit code: 1\n```\n\nfixtures/VarargsOrderDraft.java:2 అంటే source file line2 లో declaration problem. Exact diagnostic \"varargs parameter must be the last parameter\". Caret counts parameter దగ్గర చూపిస్తోంది. 1 error; exit1. ఇక్కడ previous Day 007 ambiguous method call error తో difference: valid candidates మధ్య compiler choose చేయలేకపోవడం కాదు, method declaration grammar itself invalid. Method కి main లేకపోవడం issue కాదు; javac main లేకుండా class compile చేయగలదు. First fix order of parameters; compiler error వచ్చినప్పుడు source label value change చేయడం లేదా extra cast పెట్టడం ఉపయోగం లేదు.\n\nSource folder లో this negative class include చేయకపోవడం వల్ల valid build intact. ఇప్పుడు corrected separate file create చేసి fixed String argument first, varargs int last syntax verify చేద్దాం.",
    "qs": [],
    "result": "[Verified reference]\njavac -d out fixtures/VarargsOrderDraft.java\nfixtures/VarargsOrderDraft.java:2: error: varargs parameter must be the last parameter\n    static void report(int... counts, String source) { }\n                              ^\n1 error\nExit code: 1",
    "verified": true,
    "step": 104,
    "day": 8,
    "screen": "PowerShell / 02-reproduce-order-error.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -d out fixtures/VarargsOrderDraft.java",
        "output": "fixtures/VarargsOrderDraft.java:2: error: varargs parameter must be the last parameter\n    static void report(int... counts, String source) { }\n                              ^\n1 error",
        "exit": 1,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      }
    ]
  },
  "D008-A06": {
    "time": "11:35",
    "app": "IntelliJ IDEA",
    "domain": "Parameter contract",
    "path": "career/project/src/VarargsOrderDemo.java",
    "title": "Correct the signature and exercise a required prefix argument",
    "body": "public class VarargsOrderDemo {\n    static void report(String source, int... counts) {\n        System.out.println(source + \": \" + counts.length);\n    }\n    public static void main(String[] args) {\n        report(\"IMPORT\", 4, 6);\n        report(\"MANUAL\");\n    }\n}",
    "te": "Correct declaration ఇప్పుడు ఇలా ఉంటుంది.\n\n```java\nstatic void report(String source, int... counts) {\n    System.out.println(source + \": \" + counts.length);\n}\n```\n\nString source first fixed argument, int... counts final parameter. Caller తప్పనిసరిగా first String pass చేయాలి; counts zero or more. counts.length array field, parentheses అవసరం లేదు. println కి String source, separator \": \", numeric length concatenation. ఈ method aggregate sum కాదు, supplied counts సంఖ్య మాత్రమే report చేస్తుంది.\n\n```java\nreport(\"IMPORT\", 4, 6);\nreport(\"MANUAL\");\n```\n\nFirst call compiler first argument source parameter కి bind చేస్తుంది; remaining two ints array {4,6}. counts.length=2. Second call source MANUAL మాత్రమే; empty int[] supply, length0. report() without source compile కాదు. report(\"IMPORT\",new int[]{4,6}) కూడా legal, existing array direct argument. Explicit null array pass చేస్తే counts.length null dereference అవుతుంది; this tiny demonstration null handling చేయదు, actual batch method లో guard add చేస్తాం. Parameter order fix తో Java variable-length syntax valid అవుతుందో next execute.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 105,
    "day": 8,
    "screen": "IntelliJ IDEA / VarargsOrderDemo.java",
    "questions": []
  },
  "D008-A07": {
    "time": "12:00",
    "app": "PowerShell",
    "domain": "Parameter contract",
    "path": "career/day-008/setup/03-verify-order-fix.ps1",
    "title": "Verify the corrected varargs declaration and output",
    "body": "# From career/project; out directory available.\njavac -d out src/VarargsOrderDemo.java\njava -cp out VarargsOrderDemo",
    "te": "ముందు fixture declaration compile failed. ఇప్పుడు corrected VarargsOrderDemo source compile చేస్తున్నాం.\n\n```powershell\njavac -d out src/VarargsOrderDemo.java\n```\n```text\n(No stdout/stderr)\nExit code: 0\n```\n```powershell\njava -cp out VarargsOrderDemo\n```\n```text\nIMPORT: 2\nMANUAL: 0\nExit code: 0\n```\n\nIMPORT:2 అంటే mandatory source కి remaining two int values correctly grouped. MANUAL:0 అంటే source provided అయినా trailing varargs omit చేయవచ్చు. Exit0. Original error కి precise correction parameter order మాత్రమే. Variable-arity argument count flexible, mandatory prefix argument count flexible కాదు.\n\nఈ example actual result Day 008 batch API కి foundation: prepareAllFrom(String source, SurveyRecord... records) signature లో same pattern ఉపయోగించవచ్చు. Count list స్థానంలో raw record references ఉంటాయి. Empty record list valid అయినా source validate చేయాలి. Next class లో default and explicit APIs distinct names ఎంచుకుంటాం; Day 007 unrelated overload null ambiguity గుర్తుంచుకుని caller intent readable గా ఉంచుతాం.",
    "qs": [],
    "result": "[Verified reference]\njavac -d out src/VarargsOrderDemo.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out VarargsOrderDemo\nIMPORT: 2\nMANUAL: 0\nExit code: 0",
    "verified": true,
    "step": 106,
    "day": 8,
    "screen": "PowerShell / 03-verify-order-fix.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -d out src/VarargsOrderDemo.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out VarargsOrderDemo",
        "output": "IMPORT: 2\nMANUAL: 0",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      }
    ]
  },
  "D008-A08": {
    "time": "13:00",
    "app": "IntelliJ IDEA",
    "domain": "Batch submission",
    "path": "career/project/src/BatchSubmissionService.java",
    "title": "Implement a strict varargs batch preparation API",
    "body": "public final class BatchSubmissionService {\n    public static SurveySubmission[] prepareAll(SurveyRecord... records) {\n        return prepareAllFrom(\"MANUAL\", records);\n    }\n    public static SurveySubmission[] prepareAllFrom(String source, SurveyRecord... records) {\n        if (source == null || source.isBlank()) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n        if (records == null) throw new IllegalArgumentException(\"MISSING_ARRAY\");\n        SurveySubmission[] result = new SurveySubmission[records.length];\n        for (int i = 0; i < records.length; i++) {\n            result[i] = SubmissionService.prepare(records[i], source);\n        }\n        return result;\n    }\n}",
    "te": "ఇప్పుడు actual survey workflow కి varargs connect చేద్దాం. Existing SubmissionService ఒక్క record validate చేసి SurveySubmission return చేస్తుంది. కొత్త batch class అదే service ని loop లో reuse చేస్తుంది; duplicate numeric validation rules రాయడం లేదు.\n\n```java\npublic static SurveySubmission[] prepareAll(SurveyRecord... records) {\n    return prepareAllFrom(\"MANUAL\", records);\n}\n```\n\nReturn type SurveySubmission[] అంటే submission reference array. Parameter SurveyRecord... records అంటే raw object references zero/many or existing array. prepareAll(a,b) call variable-arity array create చేయవచ్చు. prepareAllFrom(\"MANUAL\", records) లో records ఇప్పటికే SurveyRecord[] కాబట్టి direct array argument; nested packing లేదు. Default source one method లో explicit. prepareAllFrom అనే separate name mandatory label intent clear చేస్తుంది; two similarly named varargs overloads కి null ambiguity introduce చేయడం అవసరం లేదు.\n\n```java\npublic static SurveySubmission[] prepareAllFrom(String source, SurveyRecord... records) {\n    if (source == null || source.isBlank()) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n    if (records == null) throw new IllegalArgumentException(\"MISSING_ARRAY\");\n```\n\nFirst guard source null అయితే || short-circuit; isBlank call skip. Blank or empty String invalid. Guard loop ముందు ఉండడం వల్ల zero records ఉన్నా invalid source reject అవుతుంది. Second guard records array reference null: length access ముందే MISSING_ARRAY. Array non-null కానీ slot null అయితే different situation; existing SubmissionService.prepare will reject MISSING_RECORD. Error priority first source, then array, then first invalid record.\n\n```java\nSurveySubmission[] result = new SurveySubmission[records.length];\nfor (int i = 0; i < records.length; i++) {\n    result[i] = SubmissionService.prepare(records[i], source);\n}\nreturn result;\n```\n\nOutput array capacity exactly input length. i starts0, condition i<length, i++ after successful body. records[i] raw reference; prepare validates, constructs accepted and submission objects; returned reference result[i] లో assign. Input array read మాత్రమే, mutation లేదు. Failure at any index exception propagates; method return reach కాదు. Prior local objects exist briefly but caller partial result receive చేయడు. External side effects లేవు; transaction/rollback guarantee అని generalize చేయకూడదు. All valid అయితే every slot populated, order same; zero array loop skip, return length0. Time O(n) validation calls; result array O(n) additional storage. Source label repeated guard in individual constructor intentional boundary protection. Next integration caller లో zero/one/many/array forms and two null shapes observe చేద్దాం.\n\nContract comparison: Day 006 collect(raw[]) invalid slots skip చేసి compact result ఇస్తుంది; Day 008 prepareAllFrom(source,raw...) first invalid slot వద్ద throw చేస్తుంది. Same input [valid,missing,valid] తో first method returns two valid objects; second returns no array. Step 109 null-element case demonstrates strict failure. Empty valid input returns actual length0 array; it does not authorize missing source. No persistence here, so transaction atomicity claim చేయకూడదు.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 107,
    "day": 8,
    "screen": "IntelliJ IDEA / BatchSubmissionService.java",
    "questions": []
  },
  "D008-A09": {
    "time": "13:50",
    "app": "IntelliJ IDEA",
    "domain": "Batch submission",
    "path": "career/project/src/BatchSubmissionDemo.java",
    "title": "Exercise array forwarding, defaults and typed null inputs",
    "body": "public class BatchSubmissionDemo {\n    public static void main(String[] args) {\n        SurveyRecord a = new SurveyRecord(\"SUR-501\", 4, 9L, 17.385, 78.4867);\n        SurveyRecord b = new SurveyRecord(\"SUR-502\", 2, 7L, -90, 180);\n        SurveyRecord[] inputs = {a, b};\n        for (SurveySubmission item : BatchSubmissionService.prepareAllFrom(\"IMPORT\", inputs)) {\n            System.out.println(item.getSurvey().getId() + \" | \" + item.getSource());\n        }\n        System.out.println(\"Default: \" + BatchSubmissionService.prepareAll(a)[0].getSource());\n        System.out.println(\"Empty: \" + BatchSubmissionService.prepareAll().length);\n        try { BatchSubmissionService.prepareAll((SurveyRecord[]) null); }\n        catch (IllegalArgumentException e) { System.out.println(\"Null array: \" + e.getMessage()); }\n        try { BatchSubmissionService.prepareAll(a, (SurveyRecord) null); }\n        catch (IllegalArgumentException e) { System.out.println(\"Null element: \" + e.getMessage()); }\n    }\n}",
    "te": "ఇప్పుడు రెండు raw survey objects a,b create చేశాం; a actual latitude17.385, b boundary -90/180 valid. SurveyRecord[] inputs={a,b} లో references store, objects copy కాదు.\n\n```java\nfor (SurveySubmission item : BatchSubmissionService.prepareAllFrom(\"IMPORT\", inputs)) {\n    System.out.println(item.getSurvey().getId() + \" | \" + item.getSource());\n}\n```\n\nEnhanced for colon right side expression first evaluate అవుతుంది. prepareAllFrom valid array process చేసి result array return చేస్తుంది. Each item SurveySubmission reference; getSurvey() result AcceptedSurvey, getId() ID, getSource() IMPORT. Order SUR-501 then SUR-502. No sorting logic.\n\n```java\nSystem.out.println(\"Default: \" + BatchSubmissionService.prepareAll(a)[0].getSource());\nSystem.out.println(\"Empty: \" + BatchSubmissionService.prepareAll().length);\n```\n\nprepareAll(a) one-element result array; [0] first object reference access, getSource MANUAL. This indexing safe for valid single input by contract. Empty call array length0; index0 access చేయకూడదు. Now null distinction:\n\n```java\ntry { BatchSubmissionService.prepareAll((SurveyRecord[]) null); }\ncatch (IllegalArgumentException e) { System.out.println(\"Null array: \" + e.getMessage()); }\ntry { BatchSubmissionService.prepareAll(a, (SurveyRecord) null); }\ncatch (IllegalArgumentException e) { System.out.println(\"Null element: \" + e.getMessage()); }\n```\n\nFirst cast (SurveyRecord[]) null expression type array, direct fixed-arity call, no array object exists. Second call two arguments; (SurveyRecord) null explicitly element type. Compiler wraps a and null into two-slot array. First slot valid, second missing; old validator returns MISSING_RECORD. Cast null ని actual object గా మార్చదు. catch specific IllegalArgumentException, print actual message, continue main. Predicted outputs six lines; two expected failures caught, program exit0 if correct. Next reference run.\n\nOne more distinction: prepareAll((SurveyRecord) null) single null record ని one-element varargs array గా pack చేస్తుంది; prepareAll((SurveyRecord[]) null) array itself null. Bare prepareAll(null) can be interpreted as a null array in fixed-arity mode and javac may warn about the inexact varargs invocation. Explicit casts make intent clear. These additional call forms are explained by language rules; actual two recorded cases remain in Step 109.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 108,
    "day": 8,
    "screen": "IntelliJ IDEA / BatchSubmissionDemo.java",
    "questions": []
  },
  "D008-A10": {
    "time": "14:25",
    "app": "PowerShell",
    "domain": "Batch submission",
    "path": "career/day-008/setup/04-run-batch.ps1",
    "title": "Execute batch preparation and inspect both null cases",
    "body": "# From career/project; out directory available.\njavac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java src/SurveySubmission.java src/SubmissionService.java src/BatchSubmissionService.java src/BatchSubmissionDemo.java\nls out/BatchSubmissionService.class out/BatchSubmissionDemo.class\njava -cp out BatchSubmissionDemo",
    "te": "ఇప్పుడు new batch model caller మరియు dependencies compile చేస్తున్నాం. Earlier files unchanged.\n\n```powershell\njavac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java src/SurveySubmission.java src/SubmissionService.java src/BatchSubmissionService.java src/BatchSubmissionDemo.java\n```\n```text\n(No stdout/stderr)\nExit code: 0\n```\n```powershell\nls out/BatchSubmissionService.class out/BatchSubmissionDemo.class\n```\n```text\nout/BatchSubmissionDemo.class\nout/BatchSubmissionService.class\nExit code: 0\n```\n\nls Linux listing actual generated BatchSubmissionDemo.class and BatchSubmissionService.class; Windows alias formatting వేరు. Compile exit0, no stdout/stderr. Next main execute.\n\n```powershell\njava -cp out BatchSubmissionDemo\n```\n```text\nSUR-501 | IMPORT\nSUR-502 | IMPORT\nDefault: MANUAL\nEmpty: 0\nNull array: MISSING_ARRAY\nNull element: MISSING_RECORD\nExit code: 0\n```\n\nSUR-501 | IMPORT, SUR-502 | IMPORT order preserved, source explicit. Default:MANUAL one-record convenience path. Empty:0 means valid zero-element result. Null array:MISSING_ARRAY అంటే no container object; Null element:MISSING_RECORD అంటే container exists, one record absent. రెండూ deliberately caught exceptions కాబట్టి whole demo exit0. Partial result print కాలేదు; caller catch receives error. Actual run proves returned statuses for these cases, but does not prove external transaction behavior. No database or network operations here. Next structured tests verify source even empty, input references unchanged and original coordinates preserved.",
    "qs": [],
    "result": "[Verified reference]\njavac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java src/SurveySubmission.java src/SubmissionService.java src/BatchSubmissionService.java src/BatchSubmissionDemo.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\nls out/BatchSubmissionService.class out/BatchSubmissionDemo.class\nout/BatchSubmissionDemo.class\nout/BatchSubmissionService.class\nExit code: 0\n\n[Verified reference]\njava -cp out BatchSubmissionDemo\nSUR-501 | IMPORT\nSUR-502 | IMPORT\nDefault: MANUAL\nEmpty: 0\nNull array: MISSING_ARRAY\nNull element: MISSING_RECORD\nExit code: 0",
    "verified": true,
    "step": 109,
    "day": 8,
    "screen": "PowerShell / 04-run-batch.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java src/SurveySubmission.java src/SubmissionService.java src/BatchSubmissionService.java src/BatchSubmissionDemo.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "ls out/BatchSubmissionService.class out/BatchSubmissionDemo.class",
        "output": "out/BatchSubmissionDemo.class\nout/BatchSubmissionService.class",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out BatchSubmissionDemo",
        "output": "SUR-501 | IMPORT\nSUR-502 | IMPORT\nDefault: MANUAL\nEmpty: 0\nNull array: MISSING_ARRAY\nNull element: MISSING_RECORD",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      }
    ]
  },
  "D008-A11": {
    "time": "15:00",
    "app": "IntelliJ IDEA",
    "domain": "Batch submission",
    "path": "career/project/src/BatchSubmissionTest.java",
    "title": "Write twelve assertions for strict batch and varargs behavior",
    "body": "public class BatchSubmissionTest {\n    private static void check(String label, boolean ok) {\n        if (!ok) throw new AssertionError(label);\n        System.out.println(\"PASS \" + label);\n    }\n    private static void rejects(String expected, String source, SurveyRecord... records) {\n        try {\n            BatchSubmissionService.prepareAllFrom(source, records);\n            throw new AssertionError(\"Expected rejection: \" + expected);\n        } catch (IllegalArgumentException e) {\n            check(expected, expected.equals(e.getMessage()));\n        }\n    }\n    public static void main(String[] args) {\n        SurveyRecord a = new SurveyRecord(\"SUR-501\", 4, 9L, 17.385, 78.4867);\n        SurveyRecord b = new SurveyRecord(\"SUR-502\", 2, 7L, -90, 180);\n        SurveyRecord[] inputs = {a, b};\n        SurveySubmission[] result = BatchSubmissionService.prepareAllFrom(\"IMPORT\", inputs);\n        check(\"zero arguments\", BatchSubmissionService.prepareAll().length == 0);\n        check(\"one argument default\", BatchSubmissionService.prepareAll(a)[0].getSource().equals(\"MANUAL\"));\n        check(\"multiple arguments\", BatchSubmissionService.prepareAll(a, b).length == 2);\n        check(\"array order\", result.length == 2 && result[0].getSurvey().getId().equals(\"SUR-501\")\n                && result[1].getSurvey().getId().equals(\"SUR-502\"));\n        check(\"explicit source\", result[0].getSource().equals(\"IMPORT\") && result[1].getSource().equals(\"IMPORT\"));\n        check(\"input unchanged\", inputs[0] == a && inputs[1] == b);\n        check(\"coordinate preserved\", result[0].getSurvey().getLatitude() == 17.385);\n        rejects(\"INVALID_SOURCE\", \" \");\n        rejects(\"INVALID_SOURCE\", null, a);\n        rejects(\"MISSING_ARRAY\", \"IMPORT\", (SurveyRecord[]) null);\n        rejects(\"MISSING_RECORD\", \"IMPORT\", a, (SurveyRecord) null);\n        rejects(\"INVALID_LATITUDE\", \"IMPORT\", a, new SurveyRecord(\"X\", 1, 0L, 91, 0));\n        System.out.println(\"12 checks passed\");\n    }\n}",
    "te": "ఇప్పుడు reference output human inspect మాత్రమే కాక automated assertions add చేద్దాం. Day 007 check(String label, boolean ok) helper pattern unchanged. New rejection helper itself varargs method:\n\n```java\nprivate static void rejects(String expected, String source, SurveyRecord... records) {\n    try {\n        BatchSubmissionService.prepareAllFrom(source, records);\n        throw new AssertionError(\"Expected rejection: \" + expected);\n    } catch (IllegalArgumentException e) {\n        check(expected, expected.equals(e.getMessage()));\n    }\n}\n```\n\nexpected and source required String parameters, records final varargs. Helper forwards existing records array unchanged. No exception అయితే AssertionError intentional failure; catch IllegalArgumentException only. Exception message equality exact contract verify. This avoids five repeated try/catch blocks.\n\nFirst seven checks valid paths: zero arguments result length0; one argument default MANUAL; multiple arguments length2; array order check first result SUR-501 second SUR-502. && short-circuit length2 false అయితే index accesses skip. Explicit source both entries IMPORT. Input unchanged compares reference identity inputs[0]==a and inputs[1]==b; not deep equality, raw fields final. Coordinate comparison actual value copied unchanged, no calculation rounding.\n\n```java\nrejects(\"INVALID_SOURCE\", \" \");\nrejects(\"INVALID_SOURCE\", null, a);\nrejects(\"MISSING_ARRAY\", \"IMPORT\", (SurveyRecord[]) null);\nrejects(\"MISSING_RECORD\", \"IMPORT\", a, (SurveyRecord) null);\nrejects(\"INVALID_LATITUDE\", \"IMPORT\", a, new SurveyRecord(\"X\", 1, 0L, 91, 0));\n```\n\nFirst invalid source with zero trailing records proves validation before loop. Second null source with nonempty records. Third typed array null passes through helper. Fourth valid record followed by typed missing element, no partial array returned. Fifth invalid latitude after valid first record proves existing numeric rule preserved and strict failure. Seven positive + five negative=12 assertions. Same INVALID_SOURCE label two distinct input cases. Test code not JUnit yet, plain main harness. Next actual execute plus previous suites.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 110,
    "day": 8,
    "screen": "IntelliJ IDEA / BatchSubmissionTest.java",
    "questions": []
  },
  "D008-A12": {
    "time": "15:35",
    "app": "PowerShell",
    "domain": "Batch submission",
    "path": "career/day-008/setup/05-regression.ps1",
    "title": "Execute twelve new and thirty-two earlier regression assertions",
    "body": "# From career/project; out directory available.\njavac -cp out -d out src/BatchSubmissionTest.java src/AcceptedSurveyImport.java src/SubmissionTest.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java\njava -cp out BatchSubmissionTest\njava -cp out SubmissionTest\njava -cp out AcceptedSurveyTest\njava -cp out FullSurveyBatchTest",
    "te": "Compile test class and earlier regression classes with -cp out to resolve existing compiled dependencies.\n\n```powershell\njavac -cp out -d out src/BatchSubmissionTest.java src/AcceptedSurveyImport.java src/SubmissionTest.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java\n```\n```text\n(No stdout/stderr)\nExit code: 0\n```\n```powershell\njava -cp out BatchSubmissionTest\n```\n```text\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\nExit code: 0\n```\n\n12 checks passed. Seven success cases verify flexible calling, order, sources and input unchanged. Five rejection cases verify contract; exact messages match. Previous Day 007 single-submission API must still work:\n\n```powershell\njava -cp out SubmissionTest\n```\n```text\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\nExit code: 0\n```\n\nTen previous checks pass, default source and constructor guards unchanged.\n\n```powershell\njava -cp out AcceptedSurveyTest\n```\n```text\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\nExit code: 0\n```\n\nDay 006 twelve checks pass; filtering AcceptedSurveyImport behavior remains separate from strict batch preparation.\n\n```powershell\njava -cp out FullSurveyBatchTest\n```\n```text\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\nExit code: 0\n```\n\nDay 005 ten checks pass; raw batch summaries unchanged. Total 12+10+12+10=44 assertions executed. ఇందులో 12 new checks, 32 regression repeats; కొత్త skill count artificially పెంచడం కాదు. Compiler fixture exit1 expected, corrected class exit0. Reference runs Linux JDK 21; local IDE practice pending. Test coverage defined cases వరకు మాత్రమే; concurrent array mutation, memory exhaustion, persistence guarantees test చేయలేదు.",
    "qs": [],
    "result": "[Verified reference]\njavac -cp out -d out src/BatchSubmissionTest.java src/AcceptedSurveyImport.java src/SubmissionTest.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out BatchSubmissionTest\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out SubmissionTest\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out AcceptedSurveyTest\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out FullSurveyBatchTest\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\nExit code: 0",
    "verified": true,
    "step": 111,
    "day": 8,
    "screen": "PowerShell / 05-regression.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -cp out -d out src/BatchSubmissionTest.java src/AcceptedSurveyImport.java src/SubmissionTest.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out BatchSubmissionTest",
        "output": "PASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out SubmissionTest",
        "output": "PASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out AcceptedSurveyTest",
        "output": "PASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out FullSurveyBatchTest",
        "output": "PASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      }
    ]
  },
  "D008-A13": {
    "time": "16:15",
    "app": "Workspace",
    "domain": "Batch submission",
    "path": "career/day-008/02-practice.md",
    "title": "Design independent varargs and strict-batch experiments",
    "body": "Use new valid records with distinct IDs and coordinates.\nPredict then execute prepareAll(), prepareAll(a), prepareAll(a,b,c), and prepareAll(existingArray).\nCompare typed null array with a one-element array containing null.\nTry empty and blank source with zero records.\nCreate a separate varargs declaration with a required trailing argument, then fix its order.\nAdd an independent test that a valid first element followed by an invalid second element throws without returning an array.\nCapture actual outputs and exit codes.",
    "te": "ఇప్పుడు reference sample copy చేయకుండా మూడు surveys మీరే create చేయండి. IDs distinct, counts positive, coordinates valid. prepareAll() length0, one record length1, three records length3. Existing array variable pass చేస్తే length same; output order and source compare. Prediction ముందే రాసి actual output తరువాత note చేయండి.\n\nNull reference difference independent గా prove చేయండి: prepareAll((SurveyRecord[]) null) MISSING_ARRAY. prepareAll((SurveyRecord) null) one null element packed, MISSING_RECORD. Empty String explicit source with no records INVALID_SOURCE. No source argument default MANUAL; null explicitly supplied default కాదు.\n\nSeparate fixture లో method(int... values,String label) compile చేసి exact error capture; correct method(String label,int... values) run. Test valid first, invalid second input; method result assignment completes only if call returns normally. Catch branch లో error assert చేయండి; partial result never returned. ఇది local function behavior, external transaction కాదు. Checklist లో own evidence capture చేసిన తర్వాత మాత్రమే skill mark చేయాలి.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 112,
    "day": 8,
    "screen": "Workspace / 02-practice.md",
    "questions": []
  },
  "D008-A14": {
    "time": "17:00",
    "app": "Workspace",
    "domain": "Batch submission",
    "path": "career/day-008/03-handover.md",
    "title": "Record batch API delivery and learning review",
    "body": "Delivered: VarargsDemo, negative order fixture, corrected order example, BatchSubmissionService, demo and tests.\nVerified: seven invocation results, compiler diagnostic and correction, null-array vs null-record output, twelve new checks and thirty-two previous checks.\nDesign: strict fail-fast local preparation; explicit source required for prepareAllFrom; no database or external side effects.\nNext: enums and controlled source categories.\nLearner assessment pending.",
    "te": "ఈరోజు varargs ద్వారా zero/many arguments ఒక array రూపంలో method కి ఎలా వస్తాయో అర్థం చేసుకున్నాం. Fixed-arity overload precedence మరియు existing array direct forwarding మధ్య difference actual output తో చూశాం. Varargs parameter last ఉండాలనే compiler rule fixture ద్వారా verify చేశాం. Batch API లో required source first, records last, default convenience separate name. Strict contract fail-fast; previous filtering method unchanged.\n\nHandover లో exact command results, compiler error, corrected output, 44 total assertions record చేశాం. Existing code and navigation intact. Design limitations: any nonblank source currently accepted, returned array mutable, no external persistence. Next day enum introduce చేస్తే source categories MANUAL, IMPORT వంటి controlled values గా represent చేయవచ్చు; business requirements decide allowed categories. ఇప్పుడు independent exercise complete చేసి My Experience లో demonstrated skills మాత్రమే confirm చేయండి.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 113,
    "day": 8,
    "screen": "Workspace / 03-handover.md",
    "questions": []
  },
  "D009-A01": {
    "time": "09:00",
    "app": "Workspace",
    "domain": "Source categories",
    "path": "career/day-009/01-contract.md",
    "title": "Define controlled source categories without breaking earlier clients",
    "body": "# ATSJ-009 — Controlled source categories\nNew typed API accepts MANUAL, IMPORT and PARTNER only.\nOmitted source defaults to MANUAL. Explicit null or blank text gives INVALID_SOURCE. Unknown or incorrectly cased text gives UNKNOWN_SOURCE.\nThe external text boundary uses exact enum names; no silent trimming or case normalization.\nKeep earlier free-text APIs and source files unchanged.\nPreserve strict batch order, numeric validation and empty/null distinctions.",
    "te": "నిన్న BatchSubmissionService లో source String nonblank అయితే accept చేశాం. అంటే \"IMPORT\", \"PARTNER\" మాత్రమే కాదు, \"EMAIL\" అనే unexpected label కూడా valid అయ్యేది. అది Day 008 contract ప్రకారం bug కాదు; అప్పటికి allowed categories define చేయలేదు. ఇప్పుడు downstream reporting కి fixed source categories అవసరం అనుకుందాం. Manual entry, file import, partner feed అనే మూడు choices మాత్రమే కొత్త API లో support చేస్తాం.\n\nString అంటే arbitrary text; String field కి compiler \"EMAIL\" తప్పు category అని చెప్పలేదు. Java enum అంటే finite set of named values కోసం ఒక ప్రత్యేక type. SourceCategory parameter declare చేస్తే caller String literal ని నేరుగా ఇవ్వలేడు. అయితే null ఇంకా reference value కాబట్టి runtime guard అవసరం. Browser/CSV/HTTP నుంచి వచ్చేది text కావచ్చు; type-safe internal method లోకి పంపేముందు parse చేయాలి.\n\nCase-sensitive policy deliberate: IMPORT accepted, import unknown. Blank/null invalid, unknown nonblank different error. Omitted source మాత్రమే MANUAL. Coordinates, counts actual input నుంచే. Existing clients free text వాడే అవకాశం ఉంది కాబట్టి old API silently restrict చేయము. New typed API alongside old one, regression tests రెండింటినీ cover చేస్తాయి. ఈ design ద్వారా compile-time restrictions, runtime input validation మధ్య difference practical గా నేర్చుకుంటాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 114,
    "day": 9,
    "screen": "Workspace / 01-contract.md",
    "questions": []
  },
  "D009-A02": {
    "time": "09:35",
    "app": "IntelliJ IDEA",
    "domain": "Source categories",
    "path": "career/project/src/SourceCategory.java",
    "title": "Define enum constants, labels and an external text parser",
    "body": "public enum SourceCategory {\n    MANUAL(\"Manual entry\"),\n    IMPORT(\"File import\"),\n    PARTNER(\"Partner feed\");\n\n    private final String label;\n\n    SourceCategory(String label) {\n        this.label = label;\n    }\n    public String getLabel() { return label; }\n\n    public static SourceCategory fromExternal(String text) {\n        if (text == null || text.isBlank()) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n        try {\n            return SourceCategory.valueOf(text);\n        } catch (IllegalArgumentException e) {\n            throw new IllegalArgumentException(\"UNKNOWN_SOURCE\", e);\n        }\n    }\n}",
    "te": "ఇప్పుడు enum declaration ని top నుంచి చదువుదాం.\n\n```java\npublic enum SourceCategory {\n    MANUAL(\"Manual entry\"),\n    IMPORT(\"File import\"),\n    PARTNER(\"Partner feed\");\n```\n\npublic access modifier; enum keyword ఒక ప్రత్యేక reference type declare చేస్తుంది. SourceCategory type పేరు. Braces type body. MANUAL, IMPORT, PARTNER ordinary String variables కాదు; SourceCategory type యొక్క predefined instances. Convention uppercase names. Comma constants separate చేస్తుంది; last constant తరువాత semicolon ఎందుకంటే తరువాత fields, constructor, methods ఉన్నాయి. Parentheses లో each constant కి associated String argument. Enum constants class initialization లో create అవుతాయి; caller new SourceCategory(...) చేయలేడు.\n\n```java\nprivate final String label;\n\nSourceCategory(String label) {\n    this.label = label;\n}\npublic String getLabel() { return label; }\n```\n\nlabel human-readable description, constant name కి separate. Constructor name enum type name తో same; return type లేదు. Access modifier ఇవ్వకపోతే enum constructor implicitly private. public constructor allowed కాదు. Each constant argument constructor కి వెళ్తుంది: IMPORT → \"File import\" → this.label. final initialization తరువాత label reassign కాదు. getLabel() instance method. Built-in name() exact identifier String return చేస్తుంది, display label కాదు.\n\n```java\npublic static SourceCategory fromExternal(String text) {\n    if (text == null || text.isBlank()) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n    try {\n        return SourceCategory.valueOf(text);\n    } catch (IllegalArgumentException e) {\n        throw new IllegalArgumentException(\"UNKNOWN_SOURCE\", e);\n    }\n}\n```\n\nvalueOf(String) compiler-provided static enum method; exact constant name lookup. IMPORT returns same IMPORT instance; lowercase or unknown throws IllegalArgumentException. Null guard ముందు ఉంది కాబట్టి built-in null error expose కాదు. Catch లో new exception constructor కి message plus e అనే original cause pass చేస్తున్నాం: caller stable UNKNOWN_SOURCE code పొందుతుంది; diagnostic cause preserve అవుతుంది. This is exception translation, not swallowing the error. Parser doesn't trim or uppercase by design. Next demo values(), name(), label and equality verify చేస్తుంది.",
    "qs": [
      [
        243,
        "An enum is a special Java reference type with a fixed set of named constants, each an instance of that enum type. It may contain fields, constructors and methods."
      ],
      [
        244,
        "Enums model a finite domain of allowed choices, such as survey sources, making states explicit and restricting typed APIs to the declared enum values (apart from null)."
      ],
      [
        242,
        "An enum defines a distinct type with a fixed set of named instances, unlike separate String or int constants that do not restrict the accepted parameter type. It gives compile-time checking, identity comparisons, associated fields and methods, and standard values()/valueOf() support. Null and external strings still require validation."
      ],
      [
        2072,
        "An enum defines a distinct type with a fixed set of named instances, unlike separate String or int constants that do not restrict the accepted parameter type. It gives compile-time checking, identity comparisons, associated fields and methods, and standard values()/valueOf() support. Null and external strings still require validation."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 115,
    "day": 9,
    "screen": "IntelliJ IDEA / SourceCategory.java",
    "questions": [
      {
        "id": 243,
        "code": "Q0243",
        "question": "Can you explain Enum in Java?",
        "answer": "An enum is a special Java reference type with a fixed set of named constants, each an instance of that enum type. It may contain fields, constructors and methods.",
        "day": 9,
        "step": 115,
        "action": "D009-A02",
        "status": "introduced",
        "evidence": "career/project/src/SourceCategory.java"
      },
      {
        "id": 244,
        "code": "Q0244",
        "question": "What's the purpose of using Enum?",
        "answer": "Enums model a finite domain of allowed choices, such as survey sources, making states explicit and restricting typed APIs to the declared enum values (apart from null).",
        "day": 9,
        "step": 115,
        "action": "D009-A02",
        "status": "introduced",
        "evidence": "career/project/src/SourceCategory.java"
      },
      {
        "id": 242,
        "code": "Q0242",
        "question": "Can you tell me the advantages of Enum over constants?",
        "answer": "An enum defines a distinct type with a fixed set of named instances, unlike separate String or int constants that do not restrict the accepted parameter type. It gives compile-time checking, identity comparisons, associated fields and methods, and standard values()/valueOf() support. Null and external strings still require validation.",
        "day": 9,
        "step": 115,
        "action": "D009-A02",
        "status": "introduced",
        "evidence": "career/project/src/SourceCategory.java",
        "answerGroup": 242
      },
      {
        "id": 2072,
        "code": "Q2072",
        "question": "What is an enum in Java, and how is it different from a set of constants?",
        "answer": "An enum defines a distinct type with a fixed set of named instances, unlike separate String or int constants that do not restrict the accepted parameter type. It gives compile-time checking, identity comparisons, associated fields and methods, and standard values()/valueOf() support. Null and external strings still require validation.",
        "day": 9,
        "step": 115,
        "action": "D009-A02",
        "status": "introduced",
        "evidence": "career/project/src/SourceCategory.java",
        "answerGroup": 242
      }
    ]
  },
  "D009-A03": {
    "time": "10:25",
    "app": "IntelliJ IDEA",
    "domain": "Source categories",
    "path": "career/project/src/SourceCategoryDemo.java",
    "title": "Explore enum iteration, identity and case-sensitive parsing",
    "body": "public class SourceCategoryDemo {\n    public static void main(String[] args) {\n        for (SourceCategory category : SourceCategory.values()) {\n            System.out.println(category.name() + \" | \" + category.getLabel());\n        }\n        SourceCategory parsed = SourceCategory.fromExternal(\"IMPORT\");\n        System.out.println(\"Same constant: \" + (parsed == SourceCategory.IMPORT));\n        try {\n            SourceCategory.fromExternal(\"import\");\n        } catch (IllegalArgumentException e) {\n            System.out.println(\"Lowercase: \" + e.getMessage());\n        }\n    }\n}",
    "te": "ఇప్పుడు enum constants ని ఒక్కొక్కటిగా print చేద్దాం. ప్రతి enum కి compiler generated values() method ఉంటుంది.\n\n```java\nfor (SourceCategory category : SourceCategory.values()) {\n    System.out.println(category.name() + \" | \" + category.getLabel());\n}\n```\n\nvalues() SourceCategory[] return చేస్తుంది, declaration order లో constants ఉంటాయి. Enhanced for లో category parameter కాదు, iteration variable. category.name() built-in Enum method; getLabel() మన method. name output MANUAL, label Manual entry. name external code గా use చేయవచ్చు కానీ later rename చేస్తే compatibility break కావచ్చు. ordinal() అనే built-in zero-based declaration position కూడా ఉంది; order మారితే value మారుతుంది, కాబట్టి external durable identifier గా ordinal వాడకూడదు. ఈ example ordinal print చేయదు.\n\n```java\nSourceCategory parsed = SourceCategory.fromExternal(\"IMPORT\");\nSystem.out.println(\"Same constant: \" + (parsed == SourceCategory.IMPORT));\n```\n\nparsed enum reference. SourceCategory.IMPORT static constant access. == enum references identity compare చేస్తుంది; valueOf existing canonical instance return చేస్తుంది కాబట్టి true predict. Strings లో content equals అవసరం; enum constants కి identity comparison idiomatic. Parentheses comparison ముందుగా evaluate చేయిస్తాయి. చివర try/catch లో \"import\" parser కి ఇస్తాం; exact-case policy కారణంగా UNKNOWN_SOURCE expect. Program controlled exception catch చేసి message print చేస్తుంది. Predictions మాత్రమే; actual next terminal step.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 116,
    "day": 9,
    "screen": "IntelliJ IDEA / SourceCategoryDemo.java",
    "questions": []
  },
  "D009-A04": {
    "time": "11:00",
    "app": "PowerShell",
    "domain": "Source categories",
    "path": "career/day-009/setup/01-enum-demo.ps1",
    "title": "Compile and verify enum values, labels and parsing",
    "body": "# From career/project; out directory available.\njavac -d out src/SourceCategory.java src/SourceCategoryDemo.java\njava -cp out SourceCategoryDemo",
    "te": "ఇప్పుడు new enum and demo actual run చేద్దాం.\n\n```powershell\njavac -d out src/SourceCategory.java src/SourceCategoryDemo.java\n```\n```text\n(No stdout/stderr)\nExit code: 0\n```\n\njavac కి రెండు source paths ఇచ్చాం. Demo SourceCategory type మీద depend అవుతుంది కాబట్టి రెండూ available. -d out class files destination. Exit0, stdout/stderr empty; main successful execution proves compiled classes accessible.\n\n```powershell\njava -cp out SourceCategoryDemo\n```\n```text\nMANUAL | Manual entry\nIMPORT | File import\nPARTNER | Partner feed\nSame constant: true\nLowercase: UNKNOWN_SOURCE\nExit code: 0\n```\n\nమొదటి మూడు lines declaration order and labels. MANUAL | Manual entry: constant identifier and descriptive label వేరు. IMPORT, PARTNER same pattern. Same constant:true అంటే parsed reference identical canonical enum instance. Lowercase:UNKNOWN_SOURCE అంటే valueOf case mismatch exception మన boundary translate చేసింది. Catch controlled గా handle చేయడంతో exit0. Linux OpenJDK reference; Windows PowerShell/IDE visual replay మాత్రమే.\n\nఈ output enum domain works అని చూపిస్తోంది కానీ business model source String గా ఉంటే caller unrestricted label pass చేయగలడు. Type enforcement benefit పొందాలంటే model field and service parameter SourceCategory కావాలి. Next typed object create చేద్దాం.",
    "qs": [],
    "result": "[Verified reference]\njavac -d out src/SourceCategory.java src/SourceCategoryDemo.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out SourceCategoryDemo\nMANUAL | Manual entry\nIMPORT | File import\nPARTNER | Partner feed\nSame constant: true\nLowercase: UNKNOWN_SOURCE\nExit code: 0",
    "verified": true,
    "step": 117,
    "day": 9,
    "screen": "PowerShell / 01-enum-demo.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -d out src/SourceCategory.java src/SourceCategoryDemo.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out SourceCategoryDemo",
        "output": "MANUAL | Manual entry\nIMPORT | File import\nPARTNER | Partner feed\nSame constant: true\nLowercase: UNKNOWN_SOURCE",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      }
    ]
  },
  "D009-A05": {
    "time": "11:40",
    "app": "IntelliJ IDEA",
    "domain": "Typed submission",
    "path": "career/project/src/TypedSubmission.java",
    "title": "Introduce a typed submission model with enum-valued state",
    "body": "public final class TypedSubmission {\n    private final AcceptedSurvey survey;\n    private final SourceCategory source;\n\n    public TypedSubmission(AcceptedSurvey survey, SourceCategory source) {\n        if (survey == null) throw new IllegalArgumentException(\"MISSING_ACCEPTED_SURVEY\");\n        if (source == null) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n        this.survey = survey;\n        this.source = source;\n    }\n    public AcceptedSurvey getSurvey() { return survey; }\n    public SourceCategory getSource() { return source; }\n}",
    "te": "Day 007 SurveySubmission లో AcceptedSurvey survey, String source fields ఉన్నాయి. ఇప్పుడు existing class మార్చకుండా new TypedSubmission model తీసుకొస్తున్నాం.\n\n```java\nprivate final AcceptedSurvey survey;\nprivate final SourceCategory source;\n```\n\nSecond field type SourceCategory; ఇక arbitrary String store చేయలేం. public final class subclassing restrict చేస్తుంది; private fields ordinary external direct access restrict; final initialization after assignment stable. AcceptedSurvey మరియు enum label immutable API; typed source change చేయడానికి setter లేదు.\n\n```java\npublic TypedSubmission(AcceptedSurvey survey, SourceCategory source) {\n    if (survey == null) throw new IllegalArgumentException(\"MISSING_ACCEPTED_SURVEY\");\n    if (source == null) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n    this.survey = survey;\n    this.source = source;\n}\n```\n\nConstructor two required arguments. Enum type valid nonnull constant set restrict చేస్తుంది, కానీ null valid reference expression కాబట్టి guard necessary. SourceCategory.IMPORT valid; \"IMPORT\" String incompatible at compile time. Raw record direct constructor parameter కి fit కాదు because AcceptedSurvey expected. Domain validity Day 006 validated factory నుంచి వస్తుంది. We do not revalidate accepted fields here. Source null guard constructor invariant enforce చేస్తుంది even if caller service bypass చేస్తే.\n\n```java\npublic SourceCategory getSource() { return source; }\n```\n\nReturn type now SourceCategory, String కాదు. Caller getSource().name() exact code లేదా getLabel() description తీసుకోవచ్చు. Downstream comparison source == SourceCategory.IMPORT; typo string comparison కాదు. Next service new typed model కి old batch behavior reuse చేస్తుంది.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 118,
    "day": 9,
    "screen": "IntelliJ IDEA / TypedSubmission.java",
    "questions": []
  },
  "D009-A06": {
    "time": "13:00",
    "app": "IntelliJ IDEA",
    "domain": "Typed submission",
    "path": "career/project/src/TypedSubmissionService.java",
    "title": "Build a typed batch API and explicit external-string adapter",
    "body": "public final class TypedSubmissionService {\n    public static TypedSubmission[] prepareAll(SurveyRecord... records) {\n        return prepareAllFrom(SourceCategory.MANUAL, records);\n    }\n    public static TypedSubmission[] prepareAllFrom(SourceCategory source, SurveyRecord... records) {\n        if (source == null) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n        SurveySubmission[] legacy = BatchSubmissionService.prepareAllFrom(source.name(), records);\n        TypedSubmission[] result = new TypedSubmission[legacy.length];\n        for (int i = 0; i < legacy.length; i++) {\n            result[i] = new TypedSubmission(legacy[i].getSurvey(), source);\n        }\n        return result;\n    }\n    public static TypedSubmission[] prepareExternal(String source, SurveyRecord... records) {\n        return prepareAllFrom(SourceCategory.fromExternal(source), records);\n    }\n}",
    "te": "ఇప్పుడే కొత్త model తయారైంది. Day 008 strict batch implementation already verified. దాని validation loop మళ్లీ duplicate రాయకుండా small adapter approach తీసుకుంటున్నాం: existing service result ని new typed representation కి convert చేస్తాం.\n\n```java\npublic static TypedSubmission[] prepareAll(SurveyRecord... records) {\n    return prepareAllFrom(SourceCategory.MANUAL, records);\n}\n```\n\nVarargs Day 008 syntax; records body లో SurveyRecord[]. Default now enum constant MANUAL, quoted String కాదు. prepareAllFrom gets same array reference. Return type TypedSubmission[]; empty input allowed. Next explicit source method.\n\n```java\npublic static TypedSubmission[] prepareAllFrom(SourceCategory source, SurveyRecord... records) {\n    if (source == null) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n    SurveySubmission[] legacy = BatchSubmissionService.prepareAllFrom(source.name(), records);\n```\n\nsource enum type. Guard before .name() call, null source throws controlled code rather than NullPointerException. source.name() converts enum constant to exact String name required by older service. legacy variable అంటే earlier representation result array. Existing service handles missing array, missing record, invalid coordinates and strict fail-fast. Any failure propagates before typed conversion. Empty successful legacy array length0.\n\n```java\nTypedSubmission[] result = new TypedSubmission[legacy.length];\nfor (int i = 0; i < legacy.length; i++) {\n    result[i] = new TypedSubmission(legacy[i].getSurvey(), source);\n}\nreturn result;\n```\n\nLoop legacy slots traverse; getSurvey() existing AcceptedSurvey reference. New TypedSubmission stores same accepted object and enum category. Data not re-parsed, coordinates not recreated, order stable. Example legacy [SUR-601 IMPORT, SUR-602 IMPORT] → typed [SUR-601 SourceCategory.IMPORT, SUR-602 SourceCategory.IMPORT]. This adds one conversion traversal and allocations, O(n) extra memory; backward-compatible teaching design, not claimed optimal. Earlier free-text API remains separate and can still accept arbitrary nonblank labels.\n\n```java\npublic static TypedSubmission[] prepareExternal(String source, SurveyRecord... records) {\n    return prepareAllFrom(SourceCategory.fromExternal(source), records);\n}\n```\n\nOuter method accepts external text. Inner fromExternal evaluated first; bad text fails before raw preparation. Successful parsed enum forwarded to typed API. Separate method name makes intent obvious and avoids String vs enum overload null ambiguity. Now compile-time negative example to prove typed internal caller cannot accidentally pass String.",
    "qs": [
      [
        248,
        "In the ATSJ practice project, SourceCategory represents MANUAL, IMPORT and PARTNER. The typed model stores the enum; the external adapter parses incoming strings and rejects unknown values. Describe actual practice truthfully; do not claim employment or production experience."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 119,
    "day": 9,
    "screen": "IntelliJ IDEA / TypedSubmissionService.java",
    "questions": [
      {
        "id": 248,
        "code": "Q0248",
        "question": "Have you worked with Enum in your project?",
        "answer": "In the ATSJ practice project, SourceCategory represents MANUAL, IMPORT and PARTNER. The typed model stores the enum; the external adapter parses incoming strings and rejects unknown values. Describe actual practice truthfully; do not claim employment or production experience.",
        "day": 9,
        "step": 119,
        "action": "D009-A06",
        "status": "introduced",
        "evidence": "career/project/src/TypedSubmissionService.java"
      }
    ]
  },
  "D009-A07": {
    "time": "13:40",
    "app": "IntelliJ IDEA",
    "domain": "Type diagnostics",
    "path": "career/project/fixtures/EnumStringDraft.java",
    "title": "Construct a negative String-to-enum call",
    "body": "public class EnumStringDraft {\n    public static void main(String[] args) {\n        TypedSubmissionService.prepareAllFrom(\"IMPORT\");\n    }\n}",
    "te": "ముందు source was String. New signature prepareAllFrom(SourceCategory source, SurveyRecord... records). ఇప్పుడు intentional mistake చూద్దాం.\n\n```java\nTypedSubmissionService.prepareAllFrom(\"IMPORT\");\n```\n\n\"IMPORT\" double quotes లో String literal. Even though characters enum name కి match అవుతున్నాయి, Java implicit conversion String→enum చేయదు. First argument required SourceCategory; trailing varargs zero arguments valid, so error missing records కాదు. Compiler type mismatch expected. Compile failure before method body; external parser run కాదు.\n\nCorrect internal form:\n\n```java\nTypedSubmissionService.prepareAllFrom(SourceCategory.IMPORT);\n```\n\nSourceCategory.IMPORT is actual enum constant. External text genuinely input అయితే prepareExternal(\"IMPORT\") method explicitly call చేయాలి. Cast (SourceCategory) \"IMPORT\" valid conversion కాదు: String and enum unrelated types. Intentional invalid fixture src బయట ఉంది. Next terminal compile model first and then negative file separately; exact diagnostic compare.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 120,
    "day": 9,
    "screen": "IntelliJ IDEA / EnumStringDraft.java",
    "questions": []
  },
  "D009-A08": {
    "time": "14:00",
    "app": "PowerShell",
    "domain": "Type diagnostics",
    "path": "career/day-009/setup/02-type-check.ps1",
    "title": "Capture the incompatible String-to-enum compiler error",
    "body": "# From career/project; out directory available.\njavac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java src/SurveySubmission.java src/SubmissionService.java src/BatchSubmissionService.java src/SourceCategory.java src/TypedSubmission.java src/TypedSubmissionService.java\njavac -cp out -d out fixtures/EnumStringDraft.java",
    "te": "ముందుగా old dependencies and new model/service compile చేస్తున్నాం. Compiler కి source paths explicitly ఇచ్చాం, so fixture check missing dependency వల్ల fail కాకూడదు.\n\n```powershell\njavac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java src/SurveySubmission.java src/SubmissionService.java src/BatchSubmissionService.java src/SourceCategory.java src/TypedSubmission.java src/TypedSubmissionService.java\n```\n```text\n(No stdout/stderr)\nExit code: 0\n```\n\nExit0. -d out means generated classes in output directory. Next -cp out compiled dependencies resolve చేస్తుంది.\n\n```powershell\njavac -cp out -d out fixtures/EnumStringDraft.java\n```\n```text\nfixtures/EnumStringDraft.java:3: error: incompatible types: String cannot be converted to SourceCategory\n        TypedSubmissionService.prepareAllFrom(\"IMPORT\");\n                                              ^\nNote: Some messages have been simplified; recompile with -Xdiags:verbose to get full output\n1 error\nExit code: 1\n```\n\nFile line3, incompatible types: String cannot be converted to SourceCategory. ఇది expected type mismatch. Note says messages simplified; -Xdiags:verbose optional compiler flag for fuller diagnostic, not executed here. Error count1, exit1. Java launcher run చేయలేదు; compile-time protection demonstrated. Earlier Day 007 ambiguity multiple candidates issue; here one typed signature incompatible. Fix String to actual enum constant or external parsing path, not change method type back to String. Next valid integration source will show both paths.",
    "qs": [],
    "result": "[Verified reference]\njavac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java src/SurveySubmission.java src/SubmissionService.java src/BatchSubmissionService.java src/SourceCategory.java src/TypedSubmission.java src/TypedSubmissionService.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njavac -cp out -d out fixtures/EnumStringDraft.java\nfixtures/EnumStringDraft.java:3: error: incompatible types: String cannot be converted to SourceCategory\n        TypedSubmissionService.prepareAllFrom(\"IMPORT\");\n                                              ^\nNote: Some messages have been simplified; recompile with -Xdiags:verbose to get full output\n1 error\nExit code: 1",
    "verified": true,
    "step": 121,
    "day": 9,
    "screen": "PowerShell / 02-type-check.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java src/SurveySubmission.java src/SubmissionService.java src/BatchSubmissionService.java src/SourceCategory.java src/TypedSubmission.java src/TypedSubmissionService.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "javac -cp out -d out fixtures/EnumStringDraft.java",
        "output": "fixtures/EnumStringDraft.java:3: error: incompatible types: String cannot be converted to SourceCategory\n        TypedSubmissionService.prepareAllFrom(\"IMPORT\");\n                                              ^\nNote: Some messages have been simplified; recompile with -Xdiags:verbose to get full output\n1 error",
        "exit": 1,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      }
    ]
  },
  "D009-A09": {
    "time": "14:25",
    "app": "IntelliJ IDEA",
    "domain": "Typed submission",
    "path": "career/project/src/TypedSubmissionDemo.java",
    "title": "Implement valid enum calls and external-source integration",
    "body": "public class TypedSubmissionDemo {\n    public static void main(String[] args) {\n        SurveyRecord a = new SurveyRecord(\"SUR-601\", 4, 9L, 17.385, 78.4867);\n        SurveyRecord b = new SurveyRecord(\"SUR-602\", 2, 7L, -90, 180);\n        TypedSubmission[] result = TypedSubmissionService.prepareAllFrom(SourceCategory.IMPORT, a, b);\n        for (TypedSubmission item : result) {\n            System.out.println(item.getSurvey().getId() + \" | \" + item.getSource().name());\n        }\n        System.out.println(\"Default: \" + TypedSubmissionService.prepareAll(a)[0].getSource());\n        System.out.println(\"External: \" + TypedSubmissionService.prepareExternal(\"PARTNER\", b)[0].getSource());\n        try { TypedSubmissionService.prepareExternal(\"EMAIL\", a); }\n        catch (IllegalArgumentException e) { System.out.println(\"Unknown: \" + e.getMessage()); }\n    }\n}",
    "te": "ఇప్పుడు valid records a,b construct చేశాం. a count4 bytes9 latitude17.385; b boundary coordinates -90,180. Both existing validator pass. New typed call:\n\n```java\nTypedSubmission[] result = TypedSubmissionService.prepareAllFrom(SourceCategory.IMPORT, a, b);\n```\n\nFirst argument enum constant, remaining two SurveyRecord references varargs array. Service source.name() IMPORT passes to previous strict method, then typed result objects build. Array reference result receives only if whole call returns normally. No partial response.\n\n```java\nfor (TypedSubmission item : result) {\n    System.out.println(item.getSurvey().getId() + \" | \" + item.getSource().name());\n}\n```\n\ngetSource() returns SourceCategory, .name() returns identifier text. getSurvey().getId() chained call old accepted domain. Expected two lines ordered SUR-601, SUR-602. Default call prepareAll(a)[0].getSource() MANUAL. println concatenation enum object invokes String conversion; default Enum.toString returns name, our enum doesn't override it. For external text, prepareExternal(\"PARTNER\", b) parser succeeds, typed result source PARTNER.\n\n```java\ntry { TypedSubmissionService.prepareExternal(\"EMAIL\", a); }\ncatch (IllegalArgumentException e) { System.out.println(\"Unknown: \" + e.getMessage()); }\n```\n\nEMAIL nonblank but not defined category; fromExternal throws UNKNOWN_SOURCE before calling strict batch. Catch prints message; program continues normally. Older service still accepts EMAIL because earlier contract remains. This is not contradictory: new API stricter, old API unchanged. Next actual compile and output.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 122,
    "day": 9,
    "screen": "IntelliJ IDEA / TypedSubmissionDemo.java",
    "questions": []
  },
  "D009-A10": {
    "time": "14:50",
    "app": "PowerShell",
    "domain": "Typed submission",
    "path": "career/day-009/setup/03-run-typed.ps1",
    "title": "Verify corrected typed calls and external validation",
    "body": "# From career/project; out directory available.\njavac -cp out -d out src/TypedSubmissionDemo.java\njava -cp out TypedSubmissionDemo",
    "te": "Negative fixture compile failed; ఇప్పుడు corrected caller compile.\n\n```powershell\njavac -cp out -d out src/TypedSubmissionDemo.java\n```\n```text\n(No stdout/stderr)\nExit code: 0\n```\n\n-cp out model dependencies available, -d out main class output. Exit0, no diagnostics.\n\n```powershell\njava -cp out TypedSubmissionDemo\n```\n```text\nSUR-601 | IMPORT\nSUR-602 | IMPORT\nDefault: MANUAL\nExternal: PARTNER\nUnknown: UNKNOWN_SOURCE\nExit code: 0\n```\n\nSUR-601 | IMPORT, SUR-602 | IMPORT → typed category preserved, input relative order intact. Default MANUAL → omitted source path. External PARTNER → exact String parsed at boundary. Unknown UNKNOWN_SOURCE → nonblank unknown string rejected. ఇది runtime boundary validation, earlier String direct call failed compile-time. Two layers different purposes. Exit0 because exception caught.\n\nOutput confirms representative cases; complete test harness needed for null text, typed null source, lowercase, invalid raw metadata, empty batch and backward compatibility. Next tests specifically ensure no regression to prior APIs.",
    "qs": [],
    "result": "[Verified reference]\njavac -cp out -d out src/TypedSubmissionDemo.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out TypedSubmissionDemo\nSUR-601 | IMPORT\nSUR-602 | IMPORT\nDefault: MANUAL\nExternal: PARTNER\nUnknown: UNKNOWN_SOURCE\nExit code: 0",
    "verified": true,
    "step": 123,
    "day": 9,
    "screen": "PowerShell / 03-run-typed.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -cp out -d out src/TypedSubmissionDemo.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out TypedSubmissionDemo",
        "output": "SUR-601 | IMPORT\nSUR-602 | IMPORT\nDefault: MANUAL\nExternal: PARTNER\nUnknown: UNKNOWN_SOURCE",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      }
    ]
  },
  "D009-A11": {
    "time": "15:10",
    "app": "IntelliJ IDEA",
    "domain": "Typed submission",
    "path": "career/project/src/TypedSubmissionTest.java",
    "title": "Implement seventeen enum and compatibility assertions",
    "body": "public class TypedSubmissionTest {\n    private static void check(String label, boolean ok) {\n        if (!ok) throw new AssertionError(label);\n        System.out.println(\"PASS \" + label);\n    }\n    private static void rejects(String expected, String source, SurveyRecord... records) {\n        try {\n            TypedSubmissionService.prepareExternal(source, records);\n            throw new AssertionError(\"Expected rejection: \" + expected);\n        } catch (IllegalArgumentException e) {\n            check(expected, expected.equals(e.getMessage()));\n        }\n    }\n    public static void main(String[] args) {\n        SurveyRecord a = new SurveyRecord(\"SUR-601\", 4, 9L, 17.385, 78.4867);\n        SurveyRecord b = new SurveyRecord(\"SUR-602\", 2, 7L, -90, 180);\n        check(\"three categories\", SourceCategory.values().length == 3);\n        check(\"enum identity\", SourceCategory.fromExternal(\"IMPORT\") == SourceCategory.IMPORT);\n        check(\"display label\", SourceCategory.IMPORT.getLabel().equals(\"File import\"));\n        check(\"default\", TypedSubmissionService.prepareAll(a)[0].getSource() == SourceCategory.MANUAL);\n        TypedSubmission[] result = TypedSubmissionService.prepareAllFrom(SourceCategory.IMPORT, a, b);\n        check(\"order and typed source\", result.length == 2 && result[0].getSurvey().getId().equals(\"SUR-601\")\n                && result[1].getSurvey().getId().equals(\"SUR-602\") && result[0].getSource() == SourceCategory.IMPORT\n                && result[1].getSource() == SourceCategory.IMPORT);\n        check(\"metadata preserved\", result[0].getSurvey().getLatitude() == 17.385 && result[0].getSurvey().averageBytes() == 2.25);\n        check(\"external partner\", TypedSubmissionService.prepareExternal(\"PARTNER\", b)[0].getSource() == SourceCategory.PARTNER);\n        check(\"empty batch\", TypedSubmissionService.prepareAll().length == 0);\n        rejects(\"UNKNOWN_SOURCE\", \"EMAIL\", a);\n        rejects(\"UNKNOWN_SOURCE\", \"import\");\n        rejects(\"INVALID_SOURCE\", \" \");\n        rejects(\"INVALID_SOURCE\", null);\n        rejects(\"MISSING_ARRAY\", \"IMPORT\", (SurveyRecord[]) null);\n        rejects(\"MISSING_RECORD\", \"IMPORT\", a, (SurveyRecord) null);\n        rejects(\"INVALID_LATITUDE\", \"IMPORT\", new SurveyRecord(\"X\", 1, 0L, 91, 0));\n        boolean missing = false;\n        try { TypedSubmissionService.prepareAllFrom(null); }\n        catch (IllegalArgumentException e) { missing = \"INVALID_SOURCE\".equals(e.getMessage()); }\n        check(\"typed null source\", missing);\n        check(\"legacy contract unchanged\", BatchSubmissionService.prepareAllFrom(\"EMAIL\", a)[0].getSource().equals(\"EMAIL\"));\n        System.out.println(\"17 checks passed\");\n    }\n}",
    "te": "ఇప్పుడు plain Java test harness pattern reuse. check(label, ok) false అయితే AssertionError, true అయితే PASS. First three assertions enum definition contract: values().length == 3, parsed identity == IMPORT, label equals File import. Fourth default typed MANUAL. Fifth order and source check result length before index access using && short-circuit. Sixth metadata exact latitude copied and average 9/4=2.25. Seventh external partner, eighth empty typed batch. ఇవి eight successful checks.\n\n```java\nrejects(\"UNKNOWN_SOURCE\", \"EMAIL\", a);\nrejects(\"UNKNOWN_SOURCE\", \"import\");\nrejects(\"INVALID_SOURCE\", \" \");\nrejects(\"INVALID_SOURCE\", null);\n```\n\nHelper expected message, text source, trailing records varargs. EMAIL unsupported, lowercase mismatch both UNKNOWN_SOURCE but distinct input cases. Whitespace and null both INVALID_SOURCE. Source checked even when no records. rejects helper calls prepareExternal; no exception means intentional AssertionError; catch IllegalArgumentException only, compares exact code. Typed null source needs separate try/catch because helper is String boundary.\n\n```java\nrejects(\"MISSING_ARRAY\", \"IMPORT\", (SurveyRecord[]) null);\nrejects(\"MISSING_RECORD\", \"IMPORT\", a, (SurveyRecord) null);\nrejects(\"INVALID_LATITUDE\", \"IMPORT\", new SurveyRecord(\"X\", 1, 0L, 91, 0));\n```\n\nValid source parsed, old batch input checks still propagate. First null array versus one null element distinct; invalid latitude earlier validator rejects. Total seven rejects calls (four source + three batch). Then typed null check uses prepareAllFrom(null) source required enum, trailing zero arguments. Guard checks null before name. Final test:\n\n```java\ncheck(\"legacy contract unchanged\", BatchSubmissionService.prepareAllFrom(\"EMAIL\", a)[0].getSource().equals(\"EMAIL\"));\n```\n\nThis proves previous free-text contract not changed: same text rejected by new boundary but accepted old. Eight success + seven rejects + typed null + compatibility =17. A test isn't equivalent to learner mastery; next actual run 17 new and 44 previous.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 124,
    "day": 9,
    "screen": "IntelliJ IDEA / TypedSubmissionTest.java",
    "questions": []
  },
  "D009-A12": {
    "time": "15:40",
    "app": "PowerShell",
    "domain": "Typed submission",
    "path": "career/day-009/setup/04-regression.ps1",
    "title": "Execute the new enum suite and four previous regression suites",
    "body": "# From career/project; out directory available.\njavac -cp out -d out src/TypedSubmissionTest.java src/BatchSubmissionTest.java src/SubmissionTest.java src/AcceptedSurveyImport.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java\njava -cp out TypedSubmissionTest\njava -cp out BatchSubmissionTest\njava -cp out SubmissionTest\njava -cp out AcceptedSurveyTest\njava -cp out FullSurveyBatchTest",
    "te": "Compile test class and previous suites against out compiled dependencies. AcceptedSurveyImport required for earlier suite.\n\n```powershell\njavac -cp out -d out src/TypedSubmissionTest.java src/BatchSubmissionTest.java src/SubmissionTest.java src/AcceptedSurveyImport.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java\n```\n```text\n(No stdout/stderr)\nExit code: 0\n```\n```powershell\njava -cp out TypedSubmissionTest\n```\n```text\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nExit code: 0\n```\n\n17 checks passed. Notice repeated UNKNOWN_SOURCE and INVALID_SOURCE labels; those are distinct test inputs, not inflated assertions. Typed null source and legacy unchanged are independent important cases. Next earlier four suites re-run:\n\n```powershell\njava -cp out BatchSubmissionTest\n```\n```text\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\nExit code: 0\n```\n```powershell\njava -cp out SubmissionTest\n```\n```text\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\nExit code: 0\n```\n```powershell\njava -cp out AcceptedSurveyTest\n```\n```text\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\nExit code: 0\n```\n```powershell\njava -cp out FullSurveyBatchTest\n```\n```text\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\nExit code: 0\n```\n\n12 +10+12+10 =44 prior checks; 17 new +44 =61 total. All exit0. These verify selected cases, not concurrency or external database transactions. New typed adapter retains old behavior and adds stricter domain only for new API. Prior source unchanged. Actual reference Linux OpenJDK 21.0.12.1. No learner-local IDE run claimed.",
    "qs": [],
    "result": "[Verified reference]\njavac -cp out -d out src/TypedSubmissionTest.java src/BatchSubmissionTest.java src/SubmissionTest.java src/AcceptedSurveyImport.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out TypedSubmissionTest\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out BatchSubmissionTest\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out SubmissionTest\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out AcceptedSurveyTest\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out FullSurveyBatchTest\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\nExit code: 0",
    "verified": true,
    "step": 125,
    "day": 9,
    "screen": "PowerShell / 04-regression.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -cp out -d out src/TypedSubmissionTest.java src/BatchSubmissionTest.java src/SubmissionTest.java src/AcceptedSurveyImport.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out TypedSubmissionTest",
        "output": "PASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out BatchSubmissionTest",
        "output": "PASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out SubmissionTest",
        "output": "PASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out AcceptedSurveyTest",
        "output": "PASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out FullSurveyBatchTest",
        "output": "PASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      }
    ]
  },
  "D009-A13": {
    "time": "16:20",
    "app": "Workspace",
    "domain": "Typed submission",
    "path": "career/day-009/02-practice.md",
    "title": "Design independent enum and boundary-validation exercises",
    "body": "Create new raw records with distinct IDs and coordinates. Call the typed API with each of the three constants.\nPredict and run the external parser for IMPORT, import, EMAIL, empty string and null.\nUse a temporary fixture to pass a String to the enum parameter; capture the compiler diagnostic and correct it.\nVerify empty batch, a null record, and compatibility of the older free-text API.\nExplain why name and display label differ and why ordinal should not be a durable external identifier.",
    "te": "ఇప్పుడు sample IDs copy చేయకుండా కొత్త valid records create చేయండి. SourceCategory.MANUAL, IMPORT, PARTNER ప్రతి constant తో typed API call చేసి output capture. fromExternal(\"IMPORT\") successful; \"import\" UNKNOWN_SOURCE; \"EMAIL\" UNKNOWN_SOURCE; empty string, null INVALID_SOURCE. Predictions note చేసి actual output compare.\n\nTemporary fixture లో prepareAllFrom(\"PARTNER\") compile error reproduce; corrected SourceCategory.PARTNER call or prepareExternal(\"PARTNER\") use. First is enum argument, second String boundary; both valid but responsibilities differ. Empty typed batch returns length0 with valid source; null source fails even with no records. Old free-text method \"EMAIL\" still accepts: compatibility requirement explain.\n\nname() exact constant identifier, getLabel() human-readable description. ordinal() declaration order position; reorder enum constants చేస్తే ordinal changes. Therefore persistent external code కోసం ordinal వద్దు. ఈ exercise code reference files modify చేయకుండా separate class/fixture లో చేయండి. Actual outputs capture చేసిన తర్వాత My Experience competencies assess చేయండి.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 126,
    "day": 9,
    "screen": "Workspace / 02-practice.md",
    "questions": []
  },
  "D009-A14": {
    "time": "17:00",
    "app": "Workspace",
    "domain": "Typed submission",
    "path": "career/day-009/03-handover.md",
    "title": "Document typed source delivery and remaining design trade-offs",
    "body": "Delivered: SourceCategory, typed submission model, typed and external APIs, compile-failure fixture, demos and 17 assertions.\nVerified: exact enum values and labels, case-sensitive parser, type diagnostic and corrected output; 61 assertions total including 44 previous checks.\nOld free-text API unchanged. New typed API uses adapter and additional allocation; no external persistence.\nNext: switch statements and enum-driven routing.\nLearner assessment pending.",
    "te": "Day 009 లో arbitrary source String నుంచి controlled enum domain కి move అయ్యాం, existing API break చేయకుండా. Enum constants predefined instances, label custom field, constructor initialization. valueOf exact identifier parse; name code, getLabel description, == identity. External parser invalid vs unknown code differentiate; typed API null guard ఇంకా necessary. Compiler direct String argument reject చేసింది, corrected enum caller run అయ్యింది.\n\nAdapter existing strict batch service reuse చేసి AcceptedSurvey reference retain చేస్తుంది. Extra array conversion cost ఉంది; future optimize when requirements justify. Old API still accepts free text, new callers only defined categories. No production or database action. 61 reference assertions executed; independent local skill proof pending. Next day enum values ఆధారంగా switch statement/expression ద్వారా routing decisions implement చేస్తాం. అప్పటివరకు enum and boundary validation own experiments complete చేయండి.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 127,
    "day": 9,
    "screen": "Workspace / 03-handover.md",
    "questions": []
  },
  "D010-A01": {
    "time": "09:00",
    "app": "Workspace",
    "domain": "Routing policy",
    "path": "career/day-010/01-contract.md",
    "title": "Define source-driven processing routes and priority",
    "body": "# ATSJ-010 — Routing policy\nMANUAL -> REVIEW\nIMPORT -> BULK\nPARTNER -> PARTNER_CHECK\nIMPORT with at least 100 images -> HIGH; all other valid combinations -> NORMAL.\nReject null source and non-positive image count.\nRoutes are decision labels, not actual queue operations. Preserve existing enum and APIs.",
    "te": "నిన్న source ని String నుంచి SourceCategory enum గా మార్చాం. ఇప్పుడు ఆ source ని ఉపయోగించి ఒక survey ఏ processing route కి వెళ్లాలో decide చేద్దాం. Manual entry కి review, file import కి bulk processing, partner feed కి partner check. ఈ labels ఇప్పటికి Strings మాత్రమే; నిజంగా queue లో message publish చేయడం లేదు. ఈ రోజు business requirement ప్రకారం IMPORT లో image count 100 లేదా ఎక్కువైతే HIGH priority. 99 అయితే NORMAL; PARTNER లో 100 ఉన్నా NORMAL. Count positive ఉండాలి. ఇవి learning project కోసం define చేసిన rules.\n\nDay 003 if/else branches గుర్తున్నాయా? ఒక variable value ని multiple known constants తో compare చేయాలి అంటే switch syntax cleaner గా ఉండొచ్చు. మొదట traditional colon-style switch statement రాస్తాం. అందులో break మర్చిపోతే code compile అయినా wrong result రావచ్చు. తర్వాత actual failure reproduce, correction verify చేసి modern switch expression కి మారుదాం. Enum లో future constant add అయితే missing route compiler గుర్తించే విధంగా exhaustive expression design చేస్తాం. Code correction మరియు test verification మధ్య status red గానే ఉంటుంది; execution evidence వచ్చిన తర్వాతే green.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 128,
    "day": 10,
    "screen": "Workspace / 01-contract.md",
    "questions": []
  },
  "D010-A02": {
    "time": "09:30",
    "app": "IntelliJ IDEA",
    "domain": "Traditional switch",
    "path": "career/project/fixtures/RouteFallthroughDraft.java",
    "title": "Write the initial colon-style switch and identify its control flow",
    "body": "public class RouteFallthroughDraft {\n    static String route(SourceCategory source) {\n        String queue = \"UNASSIGNED\";\n        switch (source) {\n            case MANUAL: queue = \"REVIEW\";\n            case IMPORT: queue = \"BULK\"; break;\n            case PARTNER: queue = \"PARTNER_CHECK\"; break;\n        }\n        return queue;\n    }\n    public static void main(String[] args) {\n        for (SourceCategory source : SourceCategory.values()) {\n            System.out.println(source + \" -> \" + route(source));\n        }\n    }\n}",
    "te": "ముందు చిన్న routing method రాస్తున్నాం. ఇది deliberate defect fixture; normal source build లో వాడకూడదు.\n\n```java\nstatic String route(SourceCategory source) {\n    String queue = \"UNASSIGNED\";\n    switch (source) {\n        case MANUAL: queue = \"REVIEW\";\n        case IMPORT: queue = \"BULK\"; break;\n        case PARTNER: queue = \"PARTNER_CHECK\"; break;\n    }\n    return queue;\n}\n```\n\nstatic అంటే class method, String return type, route method పేరు. Parentheses లో SourceCategory source typed parameter. queue local variable ని మొదట UNASSIGNED తో initialize చేశాం. switch keyword తరువాత parentheses లో selector expression source. Java selector evaluate చేసి matching case label దగ్గర execution start చేస్తుంది. Enum case labels లో MANUAL అని unqualified name రాస్తున్నాం. Colon అంటే traditional case group; colon తరువాత statements execute అవుతాయి.\n\nMANUAL match అయితే queue=REVIEW assignment మొదట జరుగుతుంది. కానీ break లేదు! Java next label కి వచ్చిందని automatically stop చేయదు. IMPORT group లో queue=BULK కూడా execute చేసి break వద్ద switch నుంచి బయటపడుతుంది. IMPORT label రెండోసారి match check జరగదు. PARTNER input నేరుగా third case enter అవుతుంది. Return queue switch తరువాత current value caller కి ఇస్తుంది. Compiler కి ఇది legal fall-through behavior; business logic తప్పు అని compiler తెలుసుకోదు. Main లో values() loop ద్వారా మూడు enum constants independently call చేసి output print చేస్తున్నాం. Next terminal actual result తో prediction compare చేస్తాం.",
    "qs": [
      [
        2010,
        "A traditional switch evaluates a selector, transfers control to the matching case or default, and executes statements. Colon-style groups can fall through until break, return, throw, or the end of the switch."
      ],
      [
        2011,
        "Traditional Java switch selectors include byte, short, char, int, their corresponding wrappers, enum types and String. Traditional switch does not accept long, float, double or boolean selectors."
      ],
      [
        2012,
        "Fall-through occurs in colon-style switch groups when execution continues into the following group without a control transfer such as break, return or throw. It can be intentional or a logic defect."
      ],
      [
        2013,
        "break exits the nearest enclosing switch or loop. In a colon-style switch, it prevents unintended execution of subsequent case groups."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 129,
    "day": 10,
    "screen": "IntelliJ IDEA / RouteFallthroughDraft.java",
    "questions": [
      {
        "id": 2010,
        "code": "Q2010",
        "question": "How does a switch statement work in Java?",
        "answer": "A traditional switch evaluates a selector, transfers control to the matching case or default, and executes statements. Colon-style groups can fall through until break, return, throw, or the end of the switch.",
        "day": 10,
        "step": 129,
        "action": "D010-A02",
        "status": "introduced",
        "evidence": "career/project/fixtures/RouteFallthroughDraft.java"
      },
      {
        "id": 2011,
        "code": "Q2011",
        "question": "What data types can be used in a traditional switch statement?",
        "answer": "Traditional Java switch selectors include byte, short, char, int, their corresponding wrappers, enum types and String. Traditional switch does not accept long, float, double or boolean selectors.",
        "day": 10,
        "step": 129,
        "action": "D010-A02",
        "status": "introduced",
        "evidence": "career/project/fixtures/RouteFallthroughDraft.java"
      },
      {
        "id": 2012,
        "code": "Q2012",
        "question": "What is fall-through in a switch statement, and when can it happen?",
        "answer": "Fall-through occurs in colon-style switch groups when execution continues into the following group without a control transfer such as break, return or throw. It can be intentional or a logic defect.",
        "day": 10,
        "step": 129,
        "action": "D010-A02",
        "status": "introduced",
        "evidence": "career/project/fixtures/RouteFallthroughDraft.java"
      },
      {
        "id": 2013,
        "code": "Q2013",
        "question": "Why is break commonly used inside a traditional switch statement?",
        "answer": "break exits the nearest enclosing switch or loop. In a colon-style switch, it prevents unintended execution of subsequent case groups.",
        "day": 10,
        "step": 129,
        "action": "D010-A02",
        "status": "introduced",
        "evidence": "career/project/fixtures/RouteFallthroughDraft.java"
      }
    ]
  },
  "D010-A03": {
    "time": "10:10",
    "app": "PowerShell",
    "domain": "Traditional switch",
    "path": "career/day-010/setup/01-reproduce-fallthrough.ps1",
    "title": "Reproduce the incorrect MANUAL routing result",
    "body": "# From career/project; out directory available.\njavac -d out src/SourceCategory.java fixtures/RouteFallthroughDraft.java\njava -cp out RouteFallthroughDraft",
    "te": "ఇప్పుడు code compile చేసి run చేస్తున్నాం.\n\n```powershell\njavac -d out src/SourceCategory.java fixtures/RouteFallthroughDraft.java\n```\n```text\n(No stdout/stderr)\nExit code: 0\n```\n\njavac compiler కి SourceCategory.java and negative behavior fixture paths ఇచ్చాం. -d out generated .class files directory. Exit0 అంటే syntax/type checks pass అయ్యాయి. కానీ correct business result guarantee కాదు.\n\n```powershell\njava -cp out RouteFallthroughDraft\n```\n```text\nMANUAL -> BULK\nIMPORT -> BULK\nPARTNER -> PARTNER_CHECK\nExit code: 0\n```\n\nమొదటి line MANUAL -> BULK. Requirement MANUAL -> REVIEW. Actual state trace: UNASSIGNED → REVIEW → BULK → break → return BULK. IMPORT కి UNASSIGNED → BULK → break. PARTNER కి UNASSIGNED → PARTNER_CHECK → break. మూడు calls లో ఒక్కటి incorrect. Exit0 అయినా bug ఉంది! QA status red: BUG-010-A not yet fixed. ఇది compiler failure కాదు, semantic logic failure. Error message లేకపోవడం కూడా debugging లో important lesson. Next step correct case termination, then run same inputs; source code edit alone does not verify fix.",
    "qs": [],
    "result": "[Verified reference]\njavac -d out src/SourceCategory.java fixtures/RouteFallthroughDraft.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out RouteFallthroughDraft\nMANUAL -> BULK\nIMPORT -> BULK\nPARTNER -> PARTNER_CHECK\nExit code: 0",
    "verified": true,
    "step": 130,
    "day": 10,
    "screen": "PowerShell / 01-reproduce-fallthrough.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -d out src/SourceCategory.java fixtures/RouteFallthroughDraft.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out RouteFallthroughDraft",
        "output": "MANUAL -> BULK\nIMPORT -> BULK\nPARTNER -> PARTNER_CHECK",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      }
    ]
  },
  "D010-A04": {
    "time": "10:45",
    "app": "IntelliJ IDEA",
    "domain": "Traditional switch",
    "path": "career/project/src/RouteStatement.java",
    "title": "Correct case termination and guard missing sources",
    "body": "public class RouteStatement {\n    static String route(SourceCategory source) {\n        if (source == null) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n        String queue;\n        switch (source) {\n            case MANUAL: queue = \"REVIEW\"; break;\n            case IMPORT: queue = \"BULK\"; break;\n            case PARTNER: queue = \"PARTNER_CHECK\"; break;\n            default: throw new IllegalArgumentException(\"UNKNOWN_SOURCE\");\n        }\n        return queue;\n    }\n    public static void main(String[] args) {\n        for (SourceCategory source : SourceCategory.values()) {\n            System.out.println(source + \" -> \" + route(source));\n        }\n    }\n}",
    "te": "ఇప్పుడు source code లో defect కి smallest meaningful correction చేద్దాం.\n\n```java\ncase MANUAL: queue = \"REVIEW\"; break;\ncase IMPORT: queue = \"BULK\"; break;\ncase PARTNER: queue = \"PARTNER_CHECK\"; break;\n```\n\nప్రతి case లో assignment తరువాత break; ఉంది. break switch నుంచి బయటకు వస్తుంది, route method నుంచి return కాదు. Switch తరువాత return queue execute అవుతుంది. Day 004 loop break తో concept related కానీ ఇక్కడ nearest enclosing switch target. If break తీసేస్తే MANUAL assignment overwrite అవుతుంది. ఇప్పుడు String queue; initializer లేకుండా declare చేశాం. Compiler ప్రతి normally completing path queue assign అవుతుందా అనే definite assignment rule check చేస్తుంది.\n\n```java\nif (source == null) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n// ...\ndefault: throw new IllegalArgumentException(\"UNKNOWN_SOURCE\");\n```\n\nNull source guard switch ముందే. Null enum value కి traditional switch default automatically match అవదు. default is fallback when no case matches; currently all three constants covered. Throw abnormal completion కాబట్టి queue assignment unnecessary on that path. Explicit default future enum category వస్తే silently UNASSIGNED return కాకుండా error. Code now corrected, but status stays red until actual successful execution. Next run all three categories, same input as defective fixture.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 131,
    "day": 10,
    "screen": "IntelliJ IDEA / RouteStatement.java",
    "questions": []
  },
  "D010-A05": {
    "time": "11:15",
    "app": "PowerShell",
    "domain": "Traditional switch",
    "path": "career/day-010/setup/02-verify-fallthrough.ps1",
    "title": "Verify the corrected routing statement",
    "body": "# From career/project; out directory available.\njavac -cp out -d out src/RouteStatement.java\njava -cp out RouteStatement",
    "te": "ముందు compiled draft నుండి actual incorrect output చూశాం. ఇప్పుడు corrected class compile చేస్తున్నాం.\n\n```powershell\njavac -cp out -d out src/RouteStatement.java\n```\n```text\n(No stdout/stderr)\nExit code: 0\n```\n```powershell\njava -cp out RouteStatement\n```\n```text\nMANUAL -> REVIEW\nIMPORT -> BULK\nPARTNER -> PARTNER_CHECK\nExit code: 0\n```\n\nMANUAL -> REVIEW ఇప్పుడు requirement కి exact match. IMPORT, PARTNER previous correct values unchanged. Same three enum inputs compare చేశాం: only incorrect branch changed; other routes preserved. Exit0 plus observed expected values కలిసి fix evidence. BUG-010-A green FIXED now. Original negative fixture retain చేస్తున్నాం so previous lesson reproducible. ఈ statement style works, కానీ return value కోసం temporary variable and break repetition ఉంది. Modern switch expression direct value produce చేయగలదు. Next example compiler exhaustiveness ఎలా enforce చేస్తుందో చూద్దాం.",
    "qs": [],
    "result": "[Verified reference]\njavac -cp out -d out src/RouteStatement.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out RouteStatement\nMANUAL -> REVIEW\nIMPORT -> BULK\nPARTNER -> PARTNER_CHECK\nExit code: 0",
    "verified": true,
    "step": 132,
    "day": 10,
    "screen": "PowerShell / 02-verify-fallthrough.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -cp out -d out src/RouteStatement.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out RouteStatement",
        "output": "MANUAL -> REVIEW\nIMPORT -> BULK\nPARTNER -> PARTNER_CHECK",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      }
    ]
  },
  "D010-A06": {
    "time": "11:45",
    "app": "IntelliJ IDEA",
    "domain": "Switch expressions",
    "path": "career/project/fixtures/IncompleteRouteDraft.java",
    "title": "Investigate a non-exhaustive switch expression",
    "body": "public class IncompleteRouteDraft {\n    static String route(SourceCategory source) {\n        return switch (source) {\n            case MANUAL -> \"REVIEW\";\n            case IMPORT -> \"BULK\";\n        };\n    }\n}",
    "te": "Java modern switch expression లో switch itself value produce చేస్తుంది. Traditional statement control flow run చేస్తుంది; expression result ని variable కి assign లేదా method నుంచి return చేయవచ్చు.\n\n```java\nreturn switch (source) {\n    case MANUAL -> \"REVIEW\";\n    case IMPORT -> \"BULK\";\n};\n```\n\nreturn keyword తరువాత switch expression. Arrow -> అంటే matching rule యొక్క result expression; colon-style fall-through లేదు. String literals result values. Closing brace తరువాత semicolon ఎందుకంటే entire return statement ముగుస్తోంది. ఇక్కడ PARTNER case deliberately missing. SourceCategory మూడు constants కలిగి ఉంది. Switch expression exhaustive ఉండాలి: every possible non-null selector value handled, otherwise compiler reject. Null separate concern; exhaustive enum cases alone null safe కాదు. Negative fixture intentionally incomplete. Next javac diagnostic actual చూడాలి, status failure reproduced వరకు bug claim కాదు.",
    "qs": [
      [
        2256,
        "A switch expression produces a value and must be exhaustive. It can use arrow rules or colon groups; a traditional switch statement is primarily a control-flow statement and need not produce a value."
      ],
      [
        2258,
        "An arrow rule, case X -> expression or block, executes only its matching rule and does not fall through into the next case. A switch expression may use an expression directly or yield from a block."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 133,
    "day": 10,
    "screen": "IntelliJ IDEA / IncompleteRouteDraft.java",
    "questions": [
      {
        "id": 2256,
        "code": "Q2256",
        "question": "What is a switch expression, and how does it differ from a traditional switch statement?",
        "answer": "A switch expression produces a value and must be exhaustive. It can use arrow rules or colon groups; a traditional switch statement is primarily a control-flow statement and need not produce a value.",
        "day": 10,
        "step": 133,
        "action": "D010-A06",
        "status": "introduced",
        "evidence": "career/project/fixtures/IncompleteRouteDraft.java"
      },
      {
        "id": 2258,
        "code": "Q2258",
        "question": "What are arrow labels in modern switch syntax?",
        "answer": "An arrow rule, case X -> expression or block, executes only its matching rule and does not fall through into the next case. A switch expression may use an expression directly or yield from a block.",
        "day": 10,
        "step": 133,
        "action": "D010-A06",
        "status": "introduced",
        "evidence": "career/project/fixtures/IncompleteRouteDraft.java"
      }
    ]
  },
  "D010-A07": {
    "time": "12:05",
    "app": "PowerShell",
    "domain": "Switch expressions",
    "path": "career/day-010/setup/03-exhaustiveness-error.ps1",
    "title": "Capture the compiler's exhaustiveness diagnostic",
    "body": "# From career/project; out directory available.\njavac -cp out -d out fixtures/IncompleteRouteDraft.java",
    "te": "ఇప్పుడు existing SourceCategory compiled class classpath లో ఉంది. Negative source ని independently compile చేస్తాం.\n\n```powershell\njavac -cp out -d out fixtures/IncompleteRouteDraft.java\n```\n```text\nfixtures/IncompleteRouteDraft.java:3: error: the switch expression does not cover all possible input values\n        return switch (source) {\n               ^\n1 error\nExit code: 1\n```\n\nError line3 లో return switch expression దగ్గర ఉంది. \"does not cover all possible input values\" అంటే compiler possible enum constants లో at least one missing అని detect చేసింది. 1 error, exit1; method execute కాలేదు. BUG-010-B now red. Day 010 earlier fall-through compiler catch చేయలేదు; ఈసారి expression exhaustiveness compiler check చేసింది. రెండు failures difference: one legal code gives wrong output; other invalid source cannot compile. Fix missing PARTNER arrow rule. Default rule add చేయడం కూడా exhaustive చేయగలదు, కానీ అన్ని enum categories explicitly cover చేస్తే future source recompile లో new enum constant missing route compiler flag చేయగలదు. Next corrected policy and priority rule implement.",
    "qs": [],
    "result": "[Verified reference]\njavac -cp out -d out fixtures/IncompleteRouteDraft.java\nfixtures/IncompleteRouteDraft.java:3: error: the switch expression does not cover all possible input values\n        return switch (source) {\n               ^\n1 error\nExit code: 1",
    "verified": true,
    "step": 134,
    "day": 10,
    "screen": "PowerShell / 03-exhaustiveness-error.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -cp out -d out fixtures/IncompleteRouteDraft.java",
        "output": "fixtures/IncompleteRouteDraft.java:3: error: the switch expression does not cover all possible input values\n        return switch (source) {\n               ^\n1 error",
        "exit": 1,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      }
    ]
  },
  "D010-A08": {
    "time": "13:00",
    "app": "IntelliJ IDEA",
    "domain": "Switch expressions",
    "path": "career/project/src/RoutePolicy.java",
    "title": "Implement exhaustive arrow rules and yield-based priority",
    "body": "public final class RoutePolicy {\n    public static String queue(SourceCategory source) {\n        if (source == null) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n        return switch (source) {\n            case MANUAL -> \"REVIEW\";\n            case IMPORT -> \"BULK\";\n            case PARTNER -> \"PARTNER_CHECK\";\n        };\n    }\n    public static String priority(SourceCategory source, int imageCount) {\n        if (imageCount <= 0) throw new IllegalArgumentException(\"INVALID_COUNT\");\n        if (source == null) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n        return switch (source) {\n            case MANUAL, PARTNER -> \"NORMAL\";\n            case IMPORT -> {\n                if (imageCount >= 100) yield \"HIGH\";\n                yield \"NORMAL\";\n            }\n        };\n    }\n}",
    "te": "ఇప్పుడు production-like decision policy separate class లో define చేస్తున్నాం. Existing submission models మార్చడం లేదు. Caller typed source and count ఇస్తుంది; returned route label later queue integration కి ఉపయోగించవచ్చు.\n\n```java\npublic static String queue(SourceCategory source) {\n    if (source == null) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n    return switch (source) {\n        case MANUAL -> \"REVIEW\";\n        case IMPORT -> \"BULK\";\n        case PARTNER -> \"PARTNER_CHECK\";\n    };\n}\n```\n\nFirst guard null source ని controlled error గా reject చేస్తుంది. return switch expression లో selector value ఒక్కసారి evaluate అవుతుంది. MANUAL అయితే REVIEW result; IMPORT అయితే BULK; PARTNER అయితే PARTNER_CHECK. No break needed. Each arrow rule exclusive. All enum constants listed; no default by deliberate choice. Enum add చేసి policy recompile చేస్తే compiler missing case detect చేయగలదు. This is compile-time coverage, not general binary compatibility guarantee.\n\n```java\npublic static String priority(SourceCategory source, int imageCount) {\n    if (imageCount <= 0) throw new IllegalArgumentException(\"INVALID_COUNT\");\n    if (source == null) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n    return switch (source) {\n        case MANUAL, PARTNER -> \"NORMAL\";\n        case IMPORT -> {\n            if (imageCount >= 100) yield \"HIGH\";\n            yield \"NORMAL\";\n        }\n    };\n}\n```\n\nPriority method two parameters; source enum, imageCount primitive int. <=0 invalid guard first, null source second. Both invalid అయితే INVALID_COUNT first. case MANUAL, PARTNER comma-separated labels share one rule because same result. IMPORT block braces multiple statements allow చేస్తాయి. yield keyword switch expression కి value అందించి ఆ expression computation ముగిస్తుంది. return method నుంచి బయటకు వస్తుంది; yield surrounding switch expression value ఇస్తుంది. Count100 condition true అయితే yield HIGH; second yield execute కాదు. Count99 false అయితే next yield NORMAL. Both paths result produce చేస్తాయి. Count valid but source PARTNER అయితే threshold check branch enter కాదు. This is why priority rule is source-specific. Fix not yet green; next compile/run confirms.",
    "qs": [
      [
        2257,
        "yield supplies a result value from a block or statement group to the enclosing switch expression. It completes that expression rather than returning directly from the surrounding method."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 135,
    "day": 10,
    "screen": "IntelliJ IDEA / RoutePolicy.java",
    "questions": [
      {
        "id": 2257,
        "code": "Q2257",
        "question": "What is the yield keyword in a switch expression?",
        "answer": "yield supplies a result value from a block or statement group to the enclosing switch expression. It completes that expression rather than returning directly from the surrounding method.",
        "day": 10,
        "step": 135,
        "action": "D010-A08",
        "status": "introduced",
        "evidence": "career/project/src/RoutePolicy.java"
      }
    ]
  },
  "D010-A09": {
    "time": "13:50",
    "app": "IntelliJ IDEA",
    "domain": "Routing policy",
    "path": "career/project/src/RouteDemo.java",
    "title": "Build a runnable routing and threshold demonstration",
    "body": "public class RouteDemo {\n    public static void main(String[] args) {\n        for (SourceCategory source : SourceCategory.values()) {\n            System.out.println(source.name() + \" -> \" + RoutePolicy.queue(source));\n        }\n        System.out.println(\"IMPORT 99: \" + RoutePolicy.priority(SourceCategory.IMPORT, 99));\n        System.out.println(\"IMPORT 100: \" + RoutePolicy.priority(SourceCategory.IMPORT, 100));\n        System.out.println(\"PARTNER 100: \" + RoutePolicy.priority(SourceCategory.PARTNER, 100));\n        try { RoutePolicy.queue(null); }\n        catch (IllegalArgumentException e) { System.out.println(\"Null: \" + e.getMessage()); }\n    }\n}",
    "te": "ఇప్పుడు testable caller. values() returns SourceCategory[]; enhanced for each constant route method కి pass చేస్తుంది. \n\n```java\nSystem.out.println(source.name() + \" -> \" + RoutePolicy.queue(source));\n```\n\nsource.name exact enum identifier, + concatenates label, queue(source) returned String. Expected three lines same as corrected traditional statement. Priority boundary test design:\n\n```java\nRoutePolicy.priority(SourceCategory.IMPORT, 99)\nRoutePolicy.priority(SourceCategory.IMPORT, 100)\nRoutePolicy.priority(SourceCategory.PARTNER, 100)\n```\n\nఈ standalone expressions explanation కోసం, actual source println calls లో ఉన్నాయి. First 99 below threshold → NORMAL. Second 100 inclusive >= → HIGH. Third partner same count → NORMAL. Different source same numeric input isolates source condition. Then queue(null) call inside try; catch IllegalArgumentException prints message. Guard prevents NullPointerException. These predictions need actual output next. Actual route decision is just a label; no broker, threads, storage or real queue processing.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 136,
    "day": 10,
    "screen": "IntelliJ IDEA / RouteDemo.java",
    "questions": []
  },
  "D010-A10": {
    "time": "14:20",
    "app": "PowerShell",
    "domain": "Routing policy",
    "path": "career/day-010/setup/04-run-policy.ps1",
    "title": "Compile exhaustive switch and verify all routing outputs",
    "body": "# From career/project; out directory available.\njavac -cp out -d out src/RoutePolicy.java src/RouteDemo.java\njava -cp out RouteDemo",
    "te": "ఇప్పుడు RoutePolicy and RouteDemo compile/run చేస్తాం.\n\n```powershell\njavac -cp out -d out src/RoutePolicy.java src/RouteDemo.java\n```\n```text\n(No stdout/stderr)\nExit code: 0\n```\n```powershell\njava -cp out RouteDemo\n```\n```text\nMANUAL -> REVIEW\nIMPORT -> BULK\nPARTNER -> PARTNER_CHECK\nIMPORT 99: NORMAL\nIMPORT 100: HIGH\nPARTNER 100: NORMAL\nNull: INVALID_SOURCE\nExit code: 0\n```\n\nCompile exit0 now: incomplete expression error gone. Every enum route correct. IMPORT 99 NORMAL, IMPORT 100 HIGH prove inclusive threshold behavior; PARTNER 100 NORMAL proves grouped rule ignores import threshold. Null INVALID_SOURCE caught, main exits0. BUG-010-B green FIXED now, based on successful compilation and observed all-category outputs. BUG-010-A remains fixed. Next tests both traditional and modern implementations agree, so refactor behavior regression detect చేయొచ్చు.",
    "qs": [],
    "result": "[Verified reference]\njavac -cp out -d out src/RoutePolicy.java src/RouteDemo.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out RouteDemo\nMANUAL -> REVIEW\nIMPORT -> BULK\nPARTNER -> PARTNER_CHECK\nIMPORT 99: NORMAL\nIMPORT 100: HIGH\nPARTNER 100: NORMAL\nNull: INVALID_SOURCE\nExit code: 0",
    "verified": true,
    "step": 137,
    "day": 10,
    "screen": "PowerShell / 04-run-policy.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -cp out -d out src/RoutePolicy.java src/RouteDemo.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out RouteDemo",
        "output": "MANUAL -> REVIEW\nIMPORT -> BULK\nPARTNER -> PARTNER_CHECK\nIMPORT 99: NORMAL\nIMPORT 100: HIGH\nPARTNER 100: NORMAL\nNull: INVALID_SOURCE",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      }
    ]
  },
  "D010-A11": {
    "time": "15:00",
    "app": "IntelliJ IDEA",
    "domain": "Routing policy",
    "path": "career/project/src/RoutePolicyTest.java",
    "title": "Add twelve route, parity and boundary assertions",
    "body": "public class RoutePolicyTest {\n    private static void check(String label, boolean ok) {\n        if (!ok) throw new AssertionError(label);\n        System.out.println(\"PASS \" + label);\n    }\n    public static void main(String[] args) {\n        check(\"manual route\", RoutePolicy.queue(SourceCategory.MANUAL).equals(\"REVIEW\"));\n        check(\"import route\", RoutePolicy.queue(SourceCategory.IMPORT).equals(\"BULK\"));\n        check(\"partner route\", RoutePolicy.queue(SourceCategory.PARTNER).equals(\"PARTNER_CHECK\"));\n        for (SourceCategory source : SourceCategory.values()) {\n            check(\"statement parity \" + source, RoutePolicy.queue(source).equals(RouteStatement.route(source)));\n        }\n        check(\"import below threshold\", RoutePolicy.priority(SourceCategory.IMPORT, 99).equals(\"NORMAL\"));\n        check(\"import at threshold\", RoutePolicy.priority(SourceCategory.IMPORT, 100).equals(\"HIGH\"));\n        check(\"partner not import\", RoutePolicy.priority(SourceCategory.PARTNER, 100).equals(\"NORMAL\"));\n        boolean nullRejected = false;\n        try { RoutePolicy.queue(null); }\n        catch (IllegalArgumentException e) { nullRejected = \"INVALID_SOURCE\".equals(e.getMessage()); }\n        check(\"null route rejected\", nullRejected);\n        boolean countRejected = false;\n        try { RoutePolicy.priority(SourceCategory.IMPORT, 0); }\n        catch (IllegalArgumentException e) { countRejected = \"INVALID_COUNT\".equals(e.getMessage()); }\n        check(\"invalid count rejected\", countRejected);\n        check(\"external parser preserved\", SourceCategory.fromExternal(\"IMPORT\") == SourceCategory.IMPORT);\n        System.out.println(\"12 checks passed\");\n    }\n}",
    "te": "ముందు manually outputs compare చేశాం. ఇప్పుడు automated checks రాస్తాం. Day 009 check helper pattern reuse; no new test framework yet.\n\n```java\ncheck(\"manual route\", RoutePolicy.queue(SourceCategory.MANUAL).equals(\"REVIEW\"));\n```\n\nqueue call returns String; equals compares contents; boolean passed to check. false అయితే throw AssertionError(label), stops test run. First three assertions expected business labels independently verify చేస్తాయి. Next loop:\n\n```java\nfor (SourceCategory source : SourceCategory.values()) {\n    check(\"statement parity \" + source, RoutePolicy.queue(source).equals(RouteStatement.route(source)));\n}\n```\n\nప్రతి enum value కి modern vs old corrected statement outputs compare. Three iterations = three assertions, not one. Parity alone enough కాదు: both methods same wrong label return చేయవచ్చు, అందుకే first expected-value tests independent. Next three priority checks threshold99,100 and non-import100.\n\n```java\nboolean nullRejected = false;\ntry { RoutePolicy.queue(null); }\ncatch (IllegalArgumentException e) { nullRejected = \"INVALID_SOURCE\".equals(e.getMessage()); }\ncheck(\"null route rejected\", nullRejected);\n```\n\nFlag false; expected exception catches, exact message true అయితే only pass. No exception అయితే false remains. Invalid count uses same pattern for 0. Finally parser identity check existing SourceCategory.fromExternal(\"IMPORT\") still works. Total 3 expected +3 parity +3 priority +2 guards +1 parser =12. Test helper assertions are reference evidence, not learner skill completion.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 138,
    "day": 10,
    "screen": "IntelliJ IDEA / RoutePolicyTest.java",
    "questions": []
  },
  "D010-A12": {
    "time": "15:40",
    "app": "PowerShell",
    "domain": "Routing policy",
    "path": "career/day-010/setup/05-run-tests.ps1",
    "title": "Execute routing regression and verify both defect closures",
    "body": "# From career/project; out directory available.\njavac -cp out -d out src/RoutePolicyTest.java\njava -cp out RoutePolicyTest",
    "te": "ఇప్పుడు compiler -cp out existing policy classes locate చేస్తుంది. Test class out కి compile.\n\n```powershell\njavac -cp out -d out src/RoutePolicyTest.java\n```\n```text\n(No stdout/stderr)\nExit code: 0\n```\n```powershell\njava -cp out RoutePolicyTest\n```\n```text\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\nExit code: 0\n```\n\nAll twelve passed, including manual route direct expectation (original fall-through regression), three parity checks (refactor evidence), threshold and null/count conditions. Both defect chips remain green because actual correction runs happened at earlier steps and these assertions reinforce closure. Day 009 source enum unchanged; parser check passed. Previous five full test suites ఈ execution లో rerun చేయలేదు; so 12 verified new checks only, earlier 61 historical results separate. Linux JDK reference actual; Windows and IntelliJ UI replay.",
    "qs": [],
    "result": "[Verified reference]\njavac -cp out -d out src/RoutePolicyTest.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out RoutePolicyTest\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\nExit code: 0",
    "verified": true,
    "step": 139,
    "day": 10,
    "screen": "PowerShell / 05-run-tests.ps1",
    "questions": [],
    "responses": [
      {
        "command": "javac -cp out -d out src/RoutePolicyTest.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      },
      {
        "command": "java -cp out RoutePolicyTest",
        "output": "PASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.12.1",
        "verified": true
      }
    ]
  },
  "D010-A13": {
    "time": "16:15",
    "app": "Workspace",
    "domain": "Routing policy",
    "path": "career/day-010/02-practice.md",
    "title": "Practice control flow and test an independent routing rule",
    "body": "Create a temporary switch statement that intentionally falls through on a different enum case. Predict, run, correct and compare. Create a switch expression missing one case, capture compiler output, then add the missing rule. Test priority with 1, 99, 100, 101 and 0. Explain yield versus return. Keep temporary fixtures outside src/.",
    "te": "ఇప్పుడు మీరు independent example create చేయండి. Different case లో break omit చేసి state overwrite predict చేయండి. Actual output capture చేసి, break add చేసి same input run చేయండి. Red to green change అంటే code edited కాదు; verified correct behavior. Switch expression లో one category omit చేసి compiler diagnostic capture చేసి add చేయండి. Priority boundary count1,99,100,101 valid; 0 invalid. Source enum null case guard check. yield expression result ఇస్తుంది, return method exit చేస్తుంది అని own words లో explain చేయండి. Existing source files modify చేయకుండా separate practice fixture use చేయండి.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 140,
    "day": 10,
    "screen": "Workspace / 02-practice.md",
    "questions": []
  },
  "D010-A14": {
    "time": "17:00",
    "app": "Workspace",
    "domain": "Routing policy",
    "path": "career/day-010/03-handover.md",
    "title": "Record verified route policy delivery",
    "body": "Delivered: traditional switch correction, exhaustive switch expression, grouped labels, yield-based priority, demo and twelve assertions.\nBoth defects reproduced and corrected with actual verification.\nNext: package organization and separating domain/service responsibilities.\nLearner assessment pending.",
    "te": "ఈ రోజు రెండు bugs reproduce చేశాం: missing break వల్ల wrong route, incomplete switch expression వల్ల compile error. మొదట expected vs actual behavior establish, then change, verify same scenario. Status indicator replay step ఆధారంగా మారుతుంది; past step కి తిరిగితే future fix prematurely చూపదు. Arrow rules, grouped labels, yield and exhaustive coverage ద్వారా simpler policy create చేశాం. Next project code organization లో packages introduce చేసి domain and service responsibilities separate చేద్దాం. Independent practice తరువాత మాత్రమే personal competency mark చేయండి.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 141,
    "day": 10,
    "screen": "Workspace / 03-handover.md",
    "questions": []
  },
  "D011-A01": {
    "time": "09:00",
    "app": "Workspace",
    "domain": "Package organization",
    "path": "career/day-011/01-contract.md",
    "title": "Define package boundaries and preserve the previous implementation",
    "body": "# ATSJ-011 — Package organization\nPreserve the flat source tree for Days 001–010.\nIntroduce a parallel evolution at career/project/packaged.\nDomain owns survey data, validation and typed submissions.\nService owns preparation and routing orchestration; CLI calls public service APIs.\nKeep RoutePolicy internal to the service package.\nPreserve all previous route and validation behavior.\nUse separate main and test roots; build tooling is a later milestone dependency.",
    "te": "నిన్న enum ఆధారంగా survey కి ఏ route, ఏ priority ఇవ్వాలో నిర్ణయించాం. కానీ ఇప్పటివరకు అన్ని Java classes ఒకే unnamed package లో ఉన్నాయి. చిన్న project కి అది సరిపోతుంది; classes పెరిగినప్పుడు ఏది data model, ఏది validation, ఏది processing decision అని గుర్తించడం కష్టమవుతుంది. ఈరోజు కొత్త feature కోసం logic మొత్తం మళ్లీ రాయడం కాదు; ఇప్పటికే పనిచేసే code ని బాధ్యతల ఆధారంగా organize చేసి, దాని మీద కొత్త routing entry point నిర్మిద్దాం.\n\n```text\nraw SurveyRecord\n    -> validated AcceptedSurvey\n    -> TypedSubmission\n    -> RoutingService\n    -> RouteDecision\n```\n\nమూడు boundaries పెట్టుకుందాం. `domain` లో survey metadata, validation, accepted models, enum ఉంటాయి. `service` లో preparation, routing orchestration ఉంటాయి. `cli` లో main method, console output మాత్రమే. Domain కి CLI గురించి తెలియాల్సిన అవసరం లేదు. Dependency ఒక దిశలో ఉంటుంది: CLI → service → domain. ఇది packages మాత్రమే ఇచ్చే automatic architecture guarantee కాదు; imports ఎలా వాడుతున్నామో review చేయాలి.\n\nHistorical `career/project/src` untouched. కొత్త `career/project/packaged/src/main/java` tree లో evolution చేస్తాం. Tests వేరే `src/test/java` లో ఉంచుతాం. పాత day తెరిస్తే పాత source 그대로 కనిపించాలి. Build tool ఇంకా లేదు; milestone M06 మొత్తం complete అని mark చేయం. Day చివరికి real compilation, errors, regression outputs ద్వారా package boundary evidence చూస్తాం.",
    "qs": [
      [
        92,
        "Packages organize related types, provide distinct namespaces and support package-level access boundaries. In ATSJ, survey domain types live separately from service orchestration and CLI. Packages alone do not enforce all architectural dependency rules."
      ],
      [
        89,
        "Group cohesive types by responsibilities; choose stable lower-case namespaces, keep public APIs narrow and internal helpers package-private, and keep dependencies directed from clients to services to domain. Separate source and test roots while preserving package identity."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 142,
    "day": 11,
    "screen": "Workspace / 01-contract.md",
    "questions": [
      {
        "id": 92,
        "code": "Q0092",
        "question": "Can you tell me the use case of packages? Why do we use them?",
        "answer": "Packages organize related types, provide distinct namespaces and support package-level access boundaries. In ATSJ, survey domain types live separately from service orchestration and CLI. Packages alone do not enforce all architectural dependency rules.",
        "day": 11,
        "step": 142,
        "action": "D011-A01",
        "status": "introduced",
        "evidence": "career/day-011/01-contract.md"
      },
      {
        "id": 89,
        "code": "Q0089",
        "question": "In a complex project, how would you structure your Packages for maximum efficiency and maintainability?",
        "answer": "Group cohesive types by responsibilities; choose stable lower-case namespaces, keep public APIs narrow and internal helpers package-private, and keep dependencies directed from clients to services to domain. Separate source and test roots while preserving package identity.",
        "day": 11,
        "step": 142,
        "action": "D011-A01",
        "status": "introduced",
        "evidence": "career/day-011/01-contract.md"
      }
    ]
  },
  "D011-A02": {
    "time": "09:20",
    "app": "IntelliJ IDEA",
    "domain": "Package organization",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/domain/SourceCategory.java",
    "title": "Give the existing enum a named package",
    "body": "package com.atsj.survey.domain;\n\npublic enum SourceCategory {\n    MANUAL(\"Manual entry\"),\n    IMPORT(\"File import\"),\n    PARTNER(\"Partner feed\");\n\n    private final String label;\n\n    SourceCategory(String label) {\n        this.label = label;\n    }\n    public String getLabel() { return label; }\n\n    public static SourceCategory fromExternal(String text) {\n        if (text == null || text.isBlank()) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n        try {\n            return SourceCategory.valueOf(text);\n        } catch (IllegalArgumentException e) {\n            throw new IllegalArgumentException(\"UNKNOWN_SOURCE\", e);\n        }\n    }\n}",
    "te": "Day 009 లో నేర్చుకున్న `SourceCategory` enum ని ఇప్పుడు కొత్త package కి తీసుకెళ్తున్నాం. ముఖ్యమైన మార్పు class పైన ఉన్న మొదటి line మాత్రమే.\n\n```java\npackage com.atsj.survey.domain;\n```\n\n`package` Java keyword. తర్వాత dots తో విడిపోయే names logical namespace ని సూచిస్తాయి. చివర semicolon declaration ముగిసిందని చెబుతుంది. `com.atsj` project namespace; `survey` feature; `domain` responsibility. ఈ name ownership convention మాత్రమే, internet URL కాదు. Java package declaration comments తప్ప imports, type declarations కంటే ముందుంటుంది.\n\nమన source root `src/main/java` దృష్టిలో ఈ package path:\n\n```text\ncom/atsj/survey/domain/SourceCategory.java\n```\n\nPackage మరియు directory ఒకే concept కాదు; declaration type identity ని నిర్ణయిస్తుంది, directory convention tools కి locate చేయడం సులభం చేస్తుంది. Compiler `-d` తో package hierarchy లో .class సృష్టిస్తుంది. ఈ కొత్త enum యొక్క fully qualified name `com.atsj.survey.domain.SourceCategory`. గత unnamed-package enum కి ఇది వేరే type; వాటిని ఒక method argument లో interchangeable అనుకోకూడదు.\n\n`MANUAL`, `IMPORT`, `PARTNER`, label, strict `fromExternal` parser ఏదీ మార్చడం లేదు. Unknown text ఇప్పటికీ UNKNOWN_SOURCE. Next raw record ని ఇదే domain boundary లోకి తీసుకెళ్లి same-package references ఎలా పనిచేస్తాయో గమనిద్దాం.",
    "qs": [
      [
        85,
        "Use lower-case package segments, conventionally a reversed domain or stable organization prefix followed by project and feature/responsibility. For example, com.atsj.survey.domain. Align source directories with names under the source root; package declarations determine type identity."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 143,
    "day": 11,
    "screen": "IntelliJ IDEA / SourceCategory.java",
    "questions": [
      {
        "id": 85,
        "code": "Q0085",
        "question": "What are the best practices for naming Java Packages?",
        "answer": "Use lower-case package segments, conventionally a reversed domain or stable organization prefix followed by project and feature/responsibility. For example, com.atsj.survey.domain. Align source directories with names under the source root; package declarations determine type identity.",
        "day": 11,
        "step": 143,
        "action": "D011-A02",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/domain/SourceCategory.java"
      }
    ]
  },
  "D011-A03": {
    "time": "09:45",
    "app": "IntelliJ IDEA",
    "domain": "Domain boundary",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/domain/SurveyRecord.java",
    "title": "Migrate record data and its domain validation dependencies",
    "body": "package com.atsj.survey.domain;\n\npublic class SurveyRecord {\n    public final String id;\n    public final int count;\n    public final long bytes;\n    public final double latitude;\n    public final double longitude;\n\n    public SurveyRecord(String id, int count, long bytes, double latitude, double longitude) {\n        this.id = id;\n        this.count = count;\n        this.bytes = bytes;\n        this.latitude = latitude;\n        this.longitude = longitude;\n    }\n}",
    "te": "ఇప్పుడు enum ఒక్కటే package లో ఉండడం సరిపోదు. `SurveyRecord` raw input, `SurveyValidator` numeric checks, `FullSurveyBatch` record status, `BatchResult` batch summary — ఇవన్నీ survey domain లో ఉండాలి. ఈ action లో నాలుగు files కి ఒకే package declaration జోడిస్తున్నాం. Editor ప్రస్తుత focus raw record; మిగిలిన మూడు companion files packaged domain folder లో ఉన్నాయి.\n\n```java\npackage com.atsj.survey.domain;\n\npublic class SurveyRecord {\n    public final String id;\n    public final int count;\n    // other metadata fields\n}\n```\n\nఇది illustration; పూర్తి file లో bytes, latitude, longitude, constructor కూడా ఉన్నాయి. Field types, constructor order, validation codes పాత lesson లాగే ఉంటాయి. `FullSurveyBatch.status(record)` లో `SurveyValidator.validate(...)` ని simple class name తో call చేస్తాం. రెండూ ఒకే package కాబట్టి explicit import రాయాల్సిన పని లేదు. Java same-package types ని resolve చేస్తుంది. `public` class other packages కి accessible; `final` field reassignment అడ్డుకుంటుంది కానీ valid data అని guarantee చేయదు.\n\nఉదాహరణ count 0 ఉన్న raw record constructor కి వెళ్తే raw data object తయారవుతుంది; validation call INVALID_COUNT ఇస్తుంది. అందుకే raw మరియు accepted state వేరు ఉంచే Day 006 contract ఇంకా అవసరం. ఈ migration లో numeric conditions ని touch చేయకపోవడం intentional; తర్వాత compilation మరియు historical suites ద్వారా behavior check చేస్తాం. Next accepted factory తన dependencies ని same package నుంచే ఎలా ఉపయోగిస్తుందో చూద్దాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 144,
    "day": 11,
    "screen": "IntelliJ IDEA / SurveyRecord.java",
    "questions": []
  },
  "D011-A04": {
    "time": "10:10",
    "app": "IntelliJ IDEA",
    "domain": "Domain boundary",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/domain/AcceptedSurvey.java",
    "title": "Retain the validated factory within the domain package",
    "body": "package com.atsj.survey.domain;\n\npublic final class AcceptedSurvey {\n    private final String id;\n    private final int count;\n    private final long bytes;\n    private final double latitude;\n    private final double longitude;\n\n    private AcceptedSurvey(SurveyRecord raw) {\n        String status = FullSurveyBatch.status(raw);\n        if (!status.equals(\"VALID\")) throw new IllegalArgumentException(status);\n        this.id = raw.id;\n        this.count = raw.count;\n        this.bytes = raw.bytes;\n        this.latitude = raw.latitude;\n        this.longitude = raw.longitude;\n    }\n    public static AcceptedSurvey from(SurveyRecord raw) {\n        return new AcceptedSurvey(raw);\n    }\n    public String getId() { return id; }\n    public int getCount() { return count; }\n    public long getBytes() { return bytes; }\n    public double getLatitude() { return latitude; }\n    public double getLongitude() { return longitude; }\n    public double averageBytes() { return SurveyValidator.averageBytes(count, bytes); }\n}",
    "te": "Raw record domain లోకి వచ్చింది. ఇప్పుడు accepted state లోకి వెళ్లే boundary కూడా అక్కడే ఉండాలి. లేదంటే domain class validation కోసం service ని import చేసుకోవాల్సి వచ్చి dependency direction reverse అవుతుంది.\n\n```java\nprivate AcceptedSurvey(SurveyRecord raw) {\n    String status = FullSurveyBatch.status(raw);\n    if (!status.equals(\"VALID\")) throw new IllegalArgumentException(status);\n    // copy validated fields\n}\n```\n\nఈ code excerpt లో `FullSurveyBatch` same package class; import అవసరం లేదు. `private` constructor కాబట్టి same package లో ఉన్న ఇతర class కూడా దాన్ని direct గా call చేయలేదు; package-private కంటే private narrow. Existing public factory `AcceptedSurvey.from(raw)` మాత్రమే controlled entry. `new AcceptedSurvey(raw)` expression constructor run చేసి field assignments పూర్తి చేసిన తర్వాత reference return చేస్తుంది; exception వస్తే valid result రాదు.\n\nAcceptedSurvey లోని private final id, count, bytes, coordinates retained. Service కి direct raw fields కాకుండా `getId()`, `getCount()` వంటి public methods ఉపయోగించే అవకాశం ఉంది. Package introduce చేసినందుకు encapsulation తీసేయాల్సిన అవసరం లేదు. Java access control compiler check చేస్తుంది; developer responsibility మాత్రం ఏ method public గా expose చేయాలో నిర్ణయించడం.\n\nమనం ఇప్పుడు raw record count=100, bytes=400 అయితే VALID; factory snapshot count=100, average=4.0. count=0 అయితే constructor guard INVALID_COUNT throw చేస్తుంది. ఇది reasoning trace; actual new package tests తర్వాత వస్తాయి. Next source category తో accepted survey ని typed submission లో కలుపుదాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 145,
    "day": 11,
    "screen": "IntelliJ IDEA / AcceptedSurvey.java",
    "questions": []
  },
  "D011-A05": {
    "time": "10:35",
    "app": "IntelliJ IDEA",
    "domain": "Domain boundary",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/domain/TypedSubmission.java",
    "title": "Keep typed and legacy submission values in the domain",
    "body": "package com.atsj.survey.domain;\n\npublic final class TypedSubmission {\n    private final AcceptedSurvey survey;\n    private final SourceCategory source;\n\n    public TypedSubmission(AcceptedSurvey survey, SourceCategory source) {\n        if (survey == null) throw new IllegalArgumentException(\"MISSING_ACCEPTED_SURVEY\");\n        if (source == null) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n        this.survey = survey;\n        this.source = source;\n    }\n    public AcceptedSurvey getSurvey() { return survey; }\n    public SourceCategory getSource() { return source; }\n}",
    "te": "Day 007 లో String source తో `SurveySubmission`, Day 009 లో enum source తో `TypedSubmission` ఉన్నాయని గుర్తుంచుకోండి. ఇప్పుడు రెండూ same domain package కి migrate అవుతాయి. Legacy type ని delete చేయడం లేదు: batch adapter ఇంకా దాని contract మీద ఆధారపడుతోంది.\n\n```java\nprivate final AcceptedSurvey survey;\nprivate final SourceCategory source;\n```\n\nఇక్కడ fields రెండూ references. `AcceptedSurvey` validated metadata, `SourceCategory` allowed category. Constructor null survey ని MISSING_ACCEPTED_SURVEY, null source ని INVALID_SOURCE గా reject చేస్తుంది. `this.survey = survey` లో left side instance field, right side constructor parameter. Final field constructor లో initialize అయిన తర్వాత మరో reference తో replace చేయలేం. Public getters ద్వారా service చదవగలదు.\n\nSurveySubmission companion file లో source మాత్రం String. దాని constructor accepts nonblank text, పాత EMAIL ఉదాహరణ కూడా అలాగే ఉంటుంది. TypedSubmission మాత్రం enum required; కొత్త code raw external text ని `SourceCategory.fromExternal` ద్వారా convert చేస్తుంది. రెండు classes ఒక package లో ఉన్నా ఒకే type కావు. Domain level value contract preserve చేస్తున్నాం, conversion orchestration తర్వాత service లో ఉంటుంది.\n\nFor example raw SUR-701 → AcceptedSurvey → TypedSubmission(accepted, IMPORT). AcceptedSurvey validation లేకుండా typed submission తయారు చేయడానికి public constructor path లేదు, null కూడా reject అవుతుంది. Next మూడు preparation classes ని service package కి మార్చి same-domain classes ని explicit import చేయాల్సిన కొత్త syntax నేర్చుకుందాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 146,
    "day": 11,
    "screen": "IntelliJ IDEA / TypedSubmission.java",
    "questions": []
  },
  "D011-A06": {
    "time": "11:00",
    "app": "IntelliJ IDEA",
    "domain": "Service boundary",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/service/TypedSubmissionService.java",
    "title": "Move preparation orchestration behind explicit domain imports",
    "body": "package com.atsj.survey.service;\n\nimport com.atsj.survey.domain.SourceCategory;\nimport com.atsj.survey.domain.SurveyRecord;\nimport com.atsj.survey.domain.SurveySubmission;\nimport com.atsj.survey.domain.TypedSubmission;\n\npublic final class TypedSubmissionService {\n    public static TypedSubmission[] prepareAll(SurveyRecord... records) {\n        return prepareAllFrom(SourceCategory.MANUAL, records);\n    }\n    public static TypedSubmission[] prepareAllFrom(SourceCategory source, SurveyRecord... records) {\n        if (source == null) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n        SurveySubmission[] legacy = BatchSubmissionService.prepareAllFrom(source.name(), records);\n        TypedSubmission[] result = new TypedSubmission[legacy.length];\n        for (int i = 0; i < legacy.length; i++) {\n            result[i] = new TypedSubmission(legacy[i].getSurvey(), source);\n        }\n        return result;\n    }\n    public static TypedSubmission[] prepareExternal(String source, SurveyRecord... records) {\n        return prepareAllFrom(SourceCategory.fromExternal(source), records);\n    }\n}",
    "te": "ఇప్పటివరకు same package లో direct names వాడాం. `SubmissionService`, `BatchSubmissionService`, `TypedSubmissionService` ఇప్పుడు service package కి వస్తాయి. Domain types వేరే namespace లో ఉన్నాయి కాబట్టి ఈసారి import declarations అవసరం.\n\n```java\npackage com.atsj.survey.service;\n\nimport com.atsj.survey.domain.SourceCategory;\nimport com.atsj.survey.domain.SurveyRecord;\nimport com.atsj.survey.domain.SurveySubmission;\nimport com.atsj.survey.domain.TypedSubmission;\n```\n\n`import` అంటే ఆ fully qualified type ని ఈ source file లో short name తో refer చేయడానికి compiler కి సూచన. ఇది object create చేయదు, package code ని copy చేయదు, runtime dependency download కూడా చేయదు. Semicolon ప్రతి import ముగింపు. `java.lang` వంటి automatic imports కాకుండా మన project cross-package types explicit గా చేర్చడం readable. Wildcard import subpackages ని recursively import చేయదు.\n\nఇక్కడ main flow old logic నే ఉపయోగిస్తుంది. TypedSubmissionService కి SourceCategory.IMPORT, raw records వస్తే source.name() legacy String IMPORT అవుతుంది. `BatchSubmissionService.prepareAllFrom(...)` same service package లో ఉన్న method, అందుకే దానికి import లేదు. Returned SurveySubmission array ను loop చేసి typed objects గా convert చేస్తాం. Invalid raw record validation దగ్గరే exception; routing వరకు వెళ్లదు. Supporting SubmissionService, BatchSubmissionService files కూడా package/import-only migration.\n\nఈరోజు logic refactor తో behavior change కలపకుండా ఉంచుతున్నాం. అయితే dependency direction స్పష్టమైంది: service imports domain; domain service ని import చేయదు. Next route rules ను internal implementation గా restrict చేద్దాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 147,
    "day": 11,
    "screen": "IntelliJ IDEA / TypedSubmissionService.java",
    "questions": []
  },
  "D011-A07": {
    "time": "11:25",
    "app": "IntelliJ IDEA",
    "domain": "Service boundary",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/service/RoutePolicy.java",
    "title": "Restrict routing rules to the service package",
    "body": "package com.atsj.survey.service;\n\nimport com.atsj.survey.domain.SourceCategory;\n\nfinal class RoutePolicy {\n    static String queue(SourceCategory source) {\n        if (source == null) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n        return switch (source) {\n            case MANUAL -> \"REVIEW\";\n            case IMPORT -> \"BULK\";\n            case PARTNER -> \"PARTNER_CHECK\";\n        };\n    }\n    static String priority(SourceCategory source, int imageCount) {\n        if (imageCount <= 0) throw new IllegalArgumentException(\"INVALID_COUNT\");\n        if (source == null) throw new IllegalArgumentException(\"INVALID_SOURCE\");\n        return switch (source) {\n            case MANUAL, PARTNER -> \"NORMAL\";\n            case IMPORT -> {\n                if (imageCount >= 100) yield \"HIGH\";\n                yield \"NORMAL\";\n            }\n        };\n    }\n}",
    "te": "Day 010 RoutePolicy లో three queue labels, IMPORT threshold, exhaustive switch expressions verify చేశాం. అదే code ఇప్పుడు service package లో ఉంటుంది. Main change accessibility.\n\n```java\npackage com.atsj.survey.service;\n\nimport com.atsj.survey.domain.SourceCategory;\n\nfinal class RoutePolicy {\n    static String queue(SourceCategory source) {\n        // existing rules\n    }\n}\n```\n\nఈ excerpt లో `public` లేదు. Top-level class ముందు access modifier లేకపోతే package-private: అదే exact package లో ఉన్న code name ని access చేయగలదు. `default class` అని keyword రాయము. `com.atsj.survey.cli` sibling package కాబట్టి access లేదు; same first three segments అంటే same package కాదు. Subpackage కి కూడా special privilege ఉండదు. `final` inheritance ని నిరోధిస్తుంది; అది access modifier కాదు.\n\nMethods కూడా static package-private. Rules MANUAL→REVIEW, IMPORT→BULK, PARTNER→PARTNER_CHECK; IMPORT count >=100 HIGH. Null source, invalid count guards retained. Old flat RoutePolicy public API unchanged. New packaged implementation deliberately internal so clients cannot independently compose inconsistent queue and priority choices.\n\nWhy not make everything public? Public methods are a contract clients can rely on; internal helper can evolve while public boundary remains stable. Package-private is compiler boundary, security sandbox కాదు. తర్వాత CLI direct import ప్రయత్నిస్తే actual compiler error చూద్దాం. ముందు public route result shape రూపొందిద్దాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 148,
    "day": 11,
    "screen": "IntelliJ IDEA / RoutePolicy.java",
    "questions": []
  },
  "D011-A08": {
    "time": "11:50",
    "app": "IntelliJ IDEA",
    "domain": "Domain boundary",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/domain/RouteDecision.java",
    "title": "Represent a route and priority as a named result",
    "body": "package com.atsj.survey.domain;\n\npublic final class RouteDecision {\n    private final String surveyId;\n    private final String queue;\n    private final String priority;\n\n    public RouteDecision(String surveyId, String queue, String priority) {\n        this.surveyId = surveyId;\n        this.queue = queue;\n        this.priority = priority;\n    }\n    public String getSurveyId() { return surveyId; }\n    public String getQueue() { return queue; }\n    public String getPriority() { return priority; }\n}",
    "te": "Routing policy రెండు Strings return చేస్తుంది. Client కి queue, priority వేరువేరుగా call చేయించితే ఒక submission కోసం inconsistent arguments ఇచ్చే అవకాశం ఉంది. కొత్త value type `RouteDecision` ఒక survey identity తో రెండు decisions ని కలిపి ఉంచుతుంది.\n\n```java\nprivate final String surveyId;\nprivate final String queue;\nprivate final String priority;\n```\n\nఇవి instance fields; ప్రతి object తన values ఉంచుతుంది. `public RouteDecision(String surveyId, String queue, String priority)` constructor కి మూడు arguments order లో ఇవ్వాలి. `this.queue = queue` parameter ని current object's field కి assign చేస్తుంది. Getter `public String getQueue() { return queue; }` field value ని return చేస్తుంది, object state modify చేయదు. String immutable, fields final, setters లేవు.\n\nExample `new RouteDecision(\"SUR-701\", \"BULK\", \"HIGH\")`. Object లో surveyId SUR-701, queue BULK, priority HIGH. Output formatting CLI పని; domain object తన state ని print చేయదు. ఇది service-returned local decision DTO; public constructor అన్ని labels validate చేయడం లేదు, కాబట్టి arbitrary externally constructed RouteDecision ని actual job authorization గా treat చేయకూడదు. Actual service validated submission నుంచి values derive చేస్తుంది.\n\nEarlier BatchResult named result ఇచ్చింది; ఈరోజు concept repeat చేయడం కాదు, cross-package result contract గా apply చేస్తున్నాం. Next service method ఒకే TypedSubmission నుంచి queue and priority derive చేసి RouteDecision return చేస్తుంది.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 149,
    "day": 11,
    "screen": "IntelliJ IDEA / RouteDecision.java",
    "questions": []
  },
  "D011-A09": {
    "time": "13:00",
    "app": "IntelliJ IDEA",
    "domain": "Service boundary",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/service/RoutingService.java",
    "title": "Expose one public routing facade over the internal policy",
    "body": "package com.atsj.survey.service;\n\nimport com.atsj.survey.domain.AcceptedSurvey;\nimport com.atsj.survey.domain.RouteDecision;\nimport com.atsj.survey.domain.SourceCategory;\nimport com.atsj.survey.domain.TypedSubmission;\n\npublic final class RoutingService {\n    public static RouteDecision plan(TypedSubmission submission) {\n        if (submission == null) throw new IllegalArgumentException(\"MISSING_SUBMISSION\");\n        AcceptedSurvey survey = submission.getSurvey();\n        SourceCategory source = submission.getSource();\n        return new RouteDecision(survey.getId(), RoutePolicy.queue(source),\n                RoutePolicy.priority(source, survey.getCount()));\n    }\n}",
    "te": "ఇప్పుడు client కి usable public API ఇవ్వాలి. `RoutePolicy` intentionally internal. `RoutingService.plan` method typed submission తీసుకుని ఒక complete route decision ఇవ్వడం మన కొత్త integration.\n\n```java\npublic static RouteDecision plan(TypedSubmission submission) {\n    if (submission == null) throw new IllegalArgumentException(\"MISSING_SUBMISSION\");\n    AcceptedSurvey survey = submission.getSurvey();\n    SourceCategory source = submission.getSource();\n    return new RouteDecision(survey.getId(), RoutePolicy.queue(source),\n            RoutePolicy.priority(source, survey.getCount()));\n}\n```\n\nSignature చదివితే: public అంటే CLI కూడా call చేయవచ్చు; static అంటే service instance new చేయకుండా class name తో call; RouteDecision output type; TypedSubmission parameter input. Null guard ముందు ఉండడం వల్ల getSurvey() పై NullPointerException కాకుండా clear contract error వస్తుంది. `submission.getSurvey()` object నుంచి accepted snapshot reference తీస్తుంది, getSource() enum ఇస్తుంది.\n\nReturn expression లో Java arguments left-to-right evaluate చేస్తుంది: first survey ID, second queue, third priority (దానికి source and count required). IMPORT count=100 అయితే queue BULK, priority HIGH. Constructor వాటిని ఒక result గా పెడుతుంది. Caller మూడు values getters తో చదువుతుంది. ఇక్కడ internal `RoutePolicy` same service package లో ఉంది కాబట్టి import లేదు; domain types మాత్రం explicit imports. No broker calls, network, database or queue writes—labels మాత్రమే.\n\nNext CLI లో import మర్చిపోయినప్పుడు compiler ఎలా diagnostic ఇస్తుందో reproduce చేద్దాం. Source package మార్చితే old simple name usage ఎందుకు fail అవుతుందో అర్థమవుతుంది.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 150,
    "day": 11,
    "screen": "IntelliJ IDEA / RoutingService.java",
    "questions": []
  },
  "D011-A10": {
    "time": "13:20",
    "app": "IntelliJ IDEA",
    "domain": "Package diagnostics",
    "path": "career/project/packaged/fixtures/MissingImportDraft.java",
    "title": "Construct an isolated missing-import fixture",
    "body": "package com.atsj.survey.cli;\n\npublic class MissingImportDraft {\n    public static void main(String[] args) {\n        System.out.println(SourceCategory.IMPORT);\n    }\n}",
    "te": "మన domain types కి ఇప్పుడు named package ఉంది. CLI వేరే package లో ఉంది కాబట్టి simple name ని ఉపయోగించే ముందు type ఎక్కడుందో compiler కి తెలియాలి. దాన్ని నేర్చుకోవడానికి intentional broken fixture రాస్తున్నాం; normal source tree కి బయట ఉంది.\n\n```java\npackage com.atsj.survey.cli;\n\npublic class MissingImportDraft {\n    public static void main(String[] args) {\n        System.out.println(SourceCategory.IMPORT);\n    }\n}\n```\n\n`SourceCategory.IMPORT` left side type name, dot తర్వాత enum constant. Compiler current package లో SourceCategory వెతుకుతుంది; java.lang automatic imports లో లేదు; explicit domain import కూడా లేదు. Classpath లో class file ఉన్నా unqualified name ఏ package లోదో automatic గా project మొత్తం search చేయదు. ఏ source file name లో enum ఉందో తెలుసుకోవడం, Java name resolution రెండూ వేరు.\n\nExpected prediction: cannot find symbol. ఇప్పుడే observed error అని చెప్పం; next compile చేస్తాం. `fixtures` directory separate ఉంచడం వల్ల deliberate invalid program regular main build ని fail చేయదు. Corrective options: explicit import లేదా fully qualified name. But import access permission ఇవ్వదు — అది మన second diagnostic లో తెలుస్తుంది.\n\nఈ file కి BUG-011-A lifecycle actual compilation fail అయిన step వద్ద open అవుతుంది. ఇప్పటి వరకు code మాత్రమే సిద్ధం; red chip predicted failure కాదు, evidence తర్వాతే.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 151,
    "day": 11,
    "screen": "IntelliJ IDEA / MissingImportDraft.java",
    "questions": []
  },
  "D011-A11": {
    "time": "13:40",
    "app": "PowerShell",
    "domain": "Package diagnostics",
    "path": "career/day-011/setup/01-missing-import.ps1",
    "title": "Compile the packaged dependencies and reproduce the missing import",
    "body": "# Windows PowerShell guided replay (not executed); from career/project.\n# Actual Linux compiler module commands and results in VERIFICATION.md.\njavac -d packaged/out packaged/src/main/java/com/atsj/survey/domain/AcceptedSurvey.java packaged/src/main/java/com/atsj/survey/domain/BatchResult.java packaged/src/main/java/com/atsj/survey/domain/FullSurveyBatch.java packaged/src/main/java/com/atsj/survey/domain/RouteDecision.java packaged/src/main/java/com/atsj/survey/domain/SourceCategory.java packaged/src/main/java/com/atsj/survey/domain/SurveyRecord.java packaged/src/main/java/com/atsj/survey/domain/SurveySubmission.java packaged/src/main/java/com/atsj/survey/domain/SurveyValidator.java packaged/src/main/java/com/atsj/survey/domain/TypedSubmission.java packaged/src/main/java/com/atsj/survey/service/BatchSubmissionService.java packaged/src/main/java/com/atsj/survey/service/RoutePolicy.java packaged/src/main/java/com/atsj/survey/service/RoutingService.java packaged/src/main/java/com/atsj/survey/service/SubmissionService.java packaged/src/main/java/com/atsj/survey/service/TypedSubmissionService.java\n$LASTEXITCODE\njavac -cp packaged/out -d packaged/out packaged/fixtures/MissingImportDraft.java\n$LASTEXITCODE",
    "te": "మొదట domain/service files అన్నీ compile చేసి class output తయారు చేద్దాం; అప్పుడే error నిజంగా missing import వల్ల వచ్చిందా, dependency compile కాకపోవడం వల్ల వచ్చిందా వేరు చేయగలం.\n\nఈ Linux reference machine లో standalone javac executable లేదు, కానీ JDK compiler module ఉంది. `java -m jdk.compiler/com.sun.tools.javac.Main` అదే compiler entry point invoke చేస్తుంది. `-m` JVM module/main-class selector; `-d packaged/out` compiler output root. Bash `*.java` wildcard matching source files గా expand అవుతుంది. PowerShell panel లో explicit file arguments తో equivalent javac script ఉంది, అది guided replay మాత్రమే.\n\nమొదటి actual run exit 0, stdout/stderr లేదు. తర్వాత `-cp packaged/out` compiled dependencies locate చేయడానికి compiler classpath. Destination కూడా packaged/out. MissingImportDraft.java compile చేసే రెండో run exit 1. Diagnostic `cannot find symbol`, `symbol: variable SourceCategory`, `location: class MissingImportDraft` సూచిస్తున్నాయి compiler expression left name resolve చేయలేకపోయిందని. Caret exact expression కింద ఉంటుంది. Error wording లో variable అని ఉన్నా enum type missing import అనేది మన source inspection ద్వారా అర్థమవుతుంది.\n\nBUG-011-A ఇప్పుడు red. Correct type package తెలిసినా import అవసరం. Next another distinct compiler barrier పరీక్షిస్తాం: import ఉన్నా non-public class ని access చేయగలమా?\n\n```text\njava -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java\n(No stdout/stderr)\nExit code: 0\n```\n\n```text\njava -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/fixtures/MissingImportDraft.java\npackaged/fixtures/MissingImportDraft.java:5: error: cannot find symbol\n        System.out.println(SourceCategory.IMPORT);\n                           ^\n  symbol:   variable SourceCategory\n  location: class MissingImportDraft\n1 error\nExit code: 1\n```",
    "qs": [],
    "result": "[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/fixtures/MissingImportDraft.java\npackaged/fixtures/MissingImportDraft.java:5: error: cannot find symbol\n        System.out.println(SourceCategory.IMPORT);\n                           ^\n  symbol:   variable SourceCategory\n  location: class MissingImportDraft\n1 error\nExit code: 1",
    "verified": true,
    "step": 152,
    "day": 11,
    "screen": "PowerShell / 01-missing-import.ps1",
    "questions": [],
    "responses": [
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)",
        "verified": true
      },
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/fixtures/MissingImportDraft.java",
        "output": "packaged/fixtures/MissingImportDraft.java:5: error: cannot find symbol\n        System.out.println(SourceCategory.IMPORT);\n                           ^\n  symbol:   variable SourceCategory\n  location: class MissingImportDraft\n1 error",
        "exit": 1,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)",
        "verified": true
      }
    ]
  },
  "D011-A12": {
    "time": "14:00",
    "app": "PowerShell",
    "domain": "Package diagnostics",
    "path": "career/day-011/setup/02-internal-policy.ps1",
    "title": "Prove that imports cannot bypass package-private access",
    "body": "# Windows PowerShell guided replay (not executed); from career/project.\n# Actual Linux compiler module commands and results in VERIFICATION.md.\njavac -cp packaged/out -d packaged/out packaged/fixtures/InternalPolicyDraft.java\n$LASTEXITCODE",
    "te": "Missing import fix చేయడం చాలాసార్లు సరిపోతుంది. కానీ access modifier error కి import alone solution కాదు. ఈ separate fixture లో correct fully qualified import ఇచ్చాం.\n\n```java\npackage com.atsj.survey.cli;\n\nimport com.atsj.survey.service.RoutePolicy;\nimport com.atsj.survey.domain.SourceCategory;\n```\n\n`RoutePolicy.queue(SourceCategory.IMPORT)` ని main లో direct call చేస్తున్నాం. Class exists, package name correct, classpath output available. Yet `RoutePolicy` declaration public కాదు. Compiler exact diagnostic: RoutePolicy is not public in com.atsj.survey.service; cannot be accessed from outside package. ఒక error import line వద్ద, ఇంకొకటి call expression వద్ద వస్తుంది. రెండూ ఒకే underlying visibility restriction. Exit 1 అంటే fixture intentionally compile కాలేదు. ఇది Java package boundary enforcement కి actual evidence.\n\nBUG-011-B negative fixture open. Fix అంటే RoutePolicy కి blindly public జోడించడం కాదు; design requirement internal policy protect చేయడమే. Correct client should use public `RoutingService.plan` and public domain types. Day 006 private field diagnostic వేరే member visibility case; ఇప్పుడు class and package-level rule. Access rules logical namespace ఆధారంగా పని చేస్తాయి, disk parent folder ఆధారంగా కాదు.\n\nNext CLI ని two failures కి correct form లో రాస్తాం. Broken fixture అలాగే retain చేస్తాం so future developer can reproduce the diagnostics; no erroneous classes in normal main source.\n\n```text\njava -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/fixtures/InternalPolicyDraft.java\npackaged/fixtures/InternalPolicyDraft.java:4: error: RoutePolicy is not public in com.atsj.survey.service; cannot be accessed from outside package\nimport com.atsj.survey.service.RoutePolicy;\n                              ^\npackaged/fixtures/InternalPolicyDraft.java:8: error: RoutePolicy is not public in com.atsj.survey.service; cannot be accessed from outside package\n        System.out.println(RoutePolicy.queue(SourceCategory.IMPORT));\n                           ^\n2 errors\nExit code: 1\n```",
    "qs": [],
    "result": "[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/fixtures/InternalPolicyDraft.java\npackaged/fixtures/InternalPolicyDraft.java:4: error: RoutePolicy is not public in com.atsj.survey.service; cannot be accessed from outside package\nimport com.atsj.survey.service.RoutePolicy;\n                              ^\npackaged/fixtures/InternalPolicyDraft.java:8: error: RoutePolicy is not public in com.atsj.survey.service; cannot be accessed from outside package\n        System.out.println(RoutePolicy.queue(SourceCategory.IMPORT));\n                           ^\n2 errors\nExit code: 1",
    "verified": true,
    "step": 153,
    "day": 11,
    "screen": "PowerShell / 02-internal-policy.ps1",
    "questions": [],
    "responses": [
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/fixtures/InternalPolicyDraft.java",
        "output": "packaged/fixtures/InternalPolicyDraft.java:4: error: RoutePolicy is not public in com.atsj.survey.service; cannot be accessed from outside package\nimport com.atsj.survey.service.RoutePolicy;\n                              ^\npackaged/fixtures/InternalPolicyDraft.java:8: error: RoutePolicy is not public in com.atsj.survey.service; cannot be accessed from outside package\n        System.out.println(RoutePolicy.queue(SourceCategory.IMPORT));\n                           ^\n2 errors",
        "exit": 1,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)",
        "verified": true
      }
    ]
  },
  "D011-A13": {
    "time": "14:20",
    "app": "IntelliJ IDEA",
    "domain": "Service boundary",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/cli/PackageDemo.java",
    "title": "Correct the client with imports and the public service facade",
    "body": "package com.atsj.survey.cli;\n\nimport com.atsj.survey.domain.RouteDecision;\nimport com.atsj.survey.domain.SourceCategory;\nimport com.atsj.survey.domain.SurveyRecord;\nimport com.atsj.survey.domain.TypedSubmission;\nimport com.atsj.survey.service.RoutingService;\nimport com.atsj.survey.service.TypedSubmissionService;\n\npublic class PackageDemo {\n    public static void main(String[] args) {\n        SurveyRecord raw = new SurveyRecord(\"SUR-701\", 100, 400L, 0, 0);\n        TypedSubmission submission = TypedSubmissionService.prepareAllFrom(SourceCategory.IMPORT, raw)[0];\n        RouteDecision decision = RoutingService.plan(submission);\n        System.out.println(decision.getSurveyId() + \" | \" + decision.getQueue() + \" | \" + decision.getPriority());\n        System.out.println(com.atsj.survey.domain.SourceCategory.MANUAL);\n    }\n}",
    "te": "రెండు negative fixtures లోని సమస్యలకు ఒక usable client build చేద్దాం. `PackageDemo` cli package లో public class. Domain నుంచి SurveyRecord, SourceCategory, TypedSubmission, RouteDecision imports; service నుంచి TypedSubmissionService, RoutingService imports. RoutePolicy import లేదు.\n\n```java\nSurveyRecord raw = new SurveyRecord(\"SUR-701\", 100, 400L, 0, 0);\nTypedSubmission submission = TypedSubmissionService.prepareAllFrom(SourceCategory.IMPORT, raw)[0];\nRouteDecision decision = RoutingService.plan(submission);\n```\n\nFirst line raw metadata object: count 100, bytes 400L (long literal), coords 0,0 valid. Second line varargs call ఒక్క raw record తో array తయారు చేస్తుంది; method validated typed array return చేస్తుంది. `[0]` మొదటి element access — ఈ example లో ఒక valid record ఇచ్చాం కాబట్టి size one. Arbitrary batch లో empty array అయితే index access guard అవసరం. Third line public facade accepted submission నుంచి decision derive చేస్తుంది. No direct internal policy reference.\n\nConsole formatting లో `+` Strings concatenate చేస్తుంది. Getters route/priority values తీస్తాయి; output identityతో పాటు readable. చివర `com.atsj.survey.domain.SourceCategory.MANUAL` fully qualified name demonstration. Import లేకున్నా exact accessible type name రాయొచ్చు. Two packages same simple name ఉన్నప్పుడు both names fully qualify చేయవచ్చు; import conflict avoid అవుతుంది.\n\nఈ action source correction. రెండు chips ఇంకా red: compile and actual run next. Source code చూడగానే fix verified అని assume చేయము.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 154,
    "day": 11,
    "screen": "IntelliJ IDEA / PackageDemo.java",
    "questions": []
  },
  "D011-A14": {
    "time": "14:45",
    "app": "PowerShell",
    "domain": "Package diagnostics",
    "path": "career/day-011/setup/03-run-packaged.ps1",
    "title": "Compile and run the client using its fully qualified main class",
    "body": "# Windows PowerShell guided replay (not executed); from career/project.\n# Actual Linux compiler module commands and results in VERIFICATION.md.\njavac -cp packaged/out -d packaged/out packaged/src/main/java/com/atsj/survey/cli/PackageDemo.java\n$LASTEXITCODE\njava -cp packaged/out com.atsj.survey.cli.PackageDemo\n$LASTEXITCODE",
    "te": "Corrected source ని compiler కి ఇవ్వాలి. `-cp packaged/out` domain/service compiled classes కి root; `-d packaged/out` PackageDemo.class output location. Compiler path లో .java extension రాస్తాం; JVM launch command లో type యొక్క binary name రాస్తాం, .java/.class కాదు.\n\n```text\njava -cp packaged/out com.atsj.survey.cli.PackageDemo\n```\n\n`java` runtime; `-cp` next argument classpath root. JVM binary name dots ని classpath relative directory hierarchy కు map చేసి `com/atsj/survey/cli/PackageDemo.class` locate చేస్తుంది. Classpath ని packaged/out/com/atsj/survey/cli కి మార్చితే root తప్పుతుంది. Plain PackageDemo unnamed package class ని వెతుకుతుంది. Earlier class-name diagnostic కి ఇది named-package application.\n\nActual compilation exit 0 silent. Runtime prints SUR-701 | BULK | HIGH and MANUAL; exit 0. Trace: raw count 100 passes validator, typed source IMPORT, private policy returns BULK and inclusive threshold HIGH, facade returns both in RouteDecision, CLI getters print. Second line fully qualified enum constant resolve అవుతుంది. Missing-import and forbidden direct access fixtures కి corrected path actual compile/run verified అయింది. BUG-011-A, BUG-011-B chips green అవుతాయి; fixture source మాత్రం original negative evidence గా ఉంటుంది.\n\nSuccessful run ఒక scenario మాత్రమే prove చేస్తుంది. All categories, lower threshold, null and invalid count ఇంకా new package automated tests లో verify చేద్దాం.\n\n```text\njava -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/main/java/com/atsj/survey/cli/PackageDemo.java\n(No stdout/stderr)\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.cli.PackageDemo\nSUR-701 | BULK | HIGH\nMANUAL\nExit code: 0\n```",
    "qs": [
      [
        2236,
        "Use javac -cp <root-or-jar-list> -d <output-root> <sources> when compiling and java -cp <output-root> <fully.qualified.MainClass> when running. The classpath root is above the package hierarchy; use the OS path separator for multiple entries. The verified Day 011 compiler is invoked through its JDK module."
      ]
    ],
    "result": "[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/main/java/com/atsj/survey/cli/PackageDemo.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.cli.PackageDemo\nSUR-701 | BULK | HIGH\nMANUAL\nExit code: 0",
    "verified": true,
    "step": 155,
    "day": 11,
    "screen": "PowerShell / 03-run-packaged.ps1",
    "questions": [
      {
        "id": 2236,
        "code": "Q2236",
        "question": "How do you specify a classpath when compiling and running Java code from the command line?",
        "answer": "Use javac -cp <root-or-jar-list> -d <output-root> <sources> when compiling and java -cp <output-root> <fully.qualified.MainClass> when running. The classpath root is above the package hierarchy; use the OS path separator for multiple entries. The verified Day 011 compiler is invoked through its JDK module.",
        "day": 11,
        "step": 155,
        "action": "D011-A14",
        "status": "introduced",
        "evidence": "career/day-011/setup/03-run-packaged.ps1"
      }
    ],
    "responses": [
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/main/java/com/atsj/survey/cli/PackageDemo.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.cli.PackageDemo",
        "output": "SUR-701 | BULK | HIGH\nMANUAL",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)",
        "verified": true
      }
    ]
  },
  "D011-A15": {
    "time": "15:05",
    "app": "IntelliJ IDEA",
    "domain": "Service boundary",
    "path": "career/project/packaged/src/test/java/com/atsj/survey/service/RoutingServiceTest.java",
    "title": "Build package-aware routing integration and boundary tests",
    "body": "package com.atsj.survey.service;\n\nimport com.atsj.survey.domain.RouteDecision;\nimport com.atsj.survey.domain.SourceCategory;\nimport com.atsj.survey.domain.SurveyRecord;\nimport com.atsj.survey.domain.TypedSubmission;\n\npublic class RoutingServiceTest {\n    private static int passed;\n    private static void check(String label, boolean ok) {\n        if (!ok) throw new AssertionError(label);\n        passed++;\n        System.out.println(\"PASS \" + label);\n    }\n    private static RouteDecision plan(SourceCategory source, int count) {\n        SurveyRecord raw = new SurveyRecord(\"SUR-702\", count, 400L, 0, 0);\n        TypedSubmission submission = TypedSubmissionService.prepareAllFrom(source, raw)[0];\n        return RoutingService.plan(submission);\n    }\n    public static void main(String[] args) {\n        check(\"manual review\", plan(SourceCategory.MANUAL, 100).getQueue().equals(\"REVIEW\"));\n        check(\"import bulk\", plan(SourceCategory.IMPORT, 100).getQueue().equals(\"BULK\"));\n        check(\"partner check\", plan(SourceCategory.PARTNER, 100).getQueue().equals(\"PARTNER_CHECK\"));\n        check(\"import 99 normal\", plan(SourceCategory.IMPORT, 99).getPriority().equals(\"NORMAL\"));\n        check(\"import 100 high\", plan(SourceCategory.IMPORT, 100).getPriority().equals(\"HIGH\"));\n        check(\"partner normal\", plan(SourceCategory.PARTNER, 100).getPriority().equals(\"NORMAL\"));\n        check(\"manual normal\", plan(SourceCategory.MANUAL, 100).getPriority().equals(\"NORMAL\"));\n        check(\"survey identity\", plan(SourceCategory.IMPORT, 100).getSurveyId().equals(\"SUR-702\"));\n        check(\"internal policy accessible in service package\", RoutePolicy.queue(SourceCategory.IMPORT).equals(\"BULK\"));\n        boolean missing = false;\n        try { RoutingService.plan(null); }\n        catch (IllegalArgumentException e) { missing = \"MISSING_SUBMISSION\".equals(e.getMessage()); }\n        check(\"missing submission\", missing);\n        boolean invalid = false;\n        try { plan(SourceCategory.IMPORT, 0); }\n        catch (IllegalArgumentException e) { invalid = \"INVALID_COUNT\".equals(e.getMessage()); }\n        check(\"invalid record rejected before routing\", invalid);\n        System.out.println(passed + \" checks passed\");\n    }\n}",
    "te": "Demo ఒక్క IMPORT count100 మాత్రమే verify చేసింది. Regression suite లో routes, priorities, identity, null and invalid input అన్నీ cover చేయాలి. ఈ test production source కాదు; `src/test/java` కింద ఉంటుంది. కానీ package declaration కూడా `com.atsj.survey.service`. Source/test roots separate అయినా exact same package కాబట్టి internal RoutePolicy కి access ఉంది. Classpath mode లో root directory difference access ని మార్చదు.\n\n```java\nprivate static void check(String label, boolean ok) {\n    if (!ok) throw new AssertionError(label);\n    passed++;\n    System.out.println(\"PASS \" + label);\n}\n```\n\n`passed` static counter initial default 0. Condition false అయితే AssertionError throw అవుతుంది, counter increment కాదు. `passed++` success count పెంచుతుంది. Helper `plan(source,count)` raw record create చేసి real TypedSubmissionService then RoutingService call చేస్తుంది. Mock output కాదు.\n\n11 comparisons: all three queue labels, IMPORT 99 NORMAL and 100 HIGH, MANUAL/PARTNER 100 NORMAL, survey identity, same-package policy access, null submission rejection and count=0 rejection. Null case catch block error message exact equals check; unexpected exception suite fail అవుతుంది. `invalid` initially false, expected error caught అయితే true. Guard that invalid raw input stops before route planning.\n\nTest source reads class's getQueue()/getPriority() values, actual labels strings expected contract. Existing Day 010 parity test remains in flat history. Next test class compile + FQCN run ద్వారా new packaged integration evidence collect చేద్దాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 156,
    "day": 11,
    "screen": "IntelliJ IDEA / RoutingServiceTest.java",
    "questions": []
  },
  "D011-A16": {
    "time": "15:30",
    "app": "PowerShell",
    "domain": "Service boundary",
    "path": "career/day-011/setup/04-packaged-tests.ps1",
    "title": "Run all eleven packaged integration checks",
    "body": "# Windows PowerShell guided replay (not executed); from career/project.\n# Actual Linux compiler module commands and results in VERIFICATION.md.\njavac -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/RoutingServiceTest.java\n$LASTEXITCODE\njava -cp packaged/out com.atsj.survey.service.RoutingServiceTest\n$LASTEXITCODE",
    "te": "New test same package అయినా main output classes already compiled ఉన్నాయి. Compiler `-cp packaged/out` ద్వారా వాటిని link చేసి test source compile చేస్తుంది. Test path main tree కాదు: packaged/src/test/java/com/atsj/survey/service/RoutingServiceTest.java. JVM launch పేరు `com.atsj.survey.service.RoutingServiceTest`. Package visibility compile-time గా check అయ్యింది, execution assert behaviors check చేస్తుంది.\n\nActual test output లో ప్రతి PASS ఒక్క checked condition. Eleven passed summary counter actual successful calls నుంచి వస్తుంది, hardcoded count కాదు. IMPORT 99 normal, 100 high అంటే inclusive >=100 condition migrate అయిన తర్వాత కూడా intact. MANUAL and PARTNER 100 normal అంటే threshold అన్ని sources కి apply కాలేదు. Three queue labels match original requirements. Survey id unchanged. Same-package test direct RoutePolicy access compile అయి run కావడం, earlier cross-package fixture compile failure తో కలిపి boundary ని prove చేస్తుంది.\n\nMissing submission error MISSING_SUBMISSION; invalid raw count కి INVALID_COUNT. Second one preparation phase లో reject అయింది, service planner invalid submission process చేయలేదు. Exit 0 and eleven checks passed. Actual compiler module run Linux; guided IDE/PowerShell view వేరు.\n\nఇది new package slice కి verified evidence. కానీ పాత default-package project unintentionally break కాలేదా? All eight existing test programs ని separately old out root లో rerun చేద్దాం; one test result ని మొత్తం compatibility కి substitute చేయకూడదు.\n\n```text\njava -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/RoutingServiceTest.java\n(No stdout/stderr)\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.service.RoutingServiceTest\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\nExit code: 0\n```",
    "qs": [],
    "result": "[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/RoutingServiceTest.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.service.RoutingServiceTest\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\nExit code: 0",
    "verified": true,
    "step": 157,
    "day": 11,
    "screen": "PowerShell / 04-packaged-tests.ps1",
    "questions": [],
    "responses": [
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/RoutingServiceTest.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.service.RoutingServiceTest",
        "output": "PASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)",
        "verified": true
      }
    ]
  },
  "D011-A17": {
    "time": "15:55",
    "app": "PowerShell",
    "domain": "Package organization",
    "path": "career/day-011/setup/05-legacy-regression.ps1",
    "title": "Re-run all eight historical test programs without changing their sources",
    "body": "# Windows PowerShell guided replay (not executed); from career/project.\n# Actual Linux compiler module commands and results in VERIFICATION.md.\njavac -d out src/AcceptedImportDemo.java src/AcceptedSurvey.java src/AcceptedSurveyDemo.java src/AcceptedSurveyImport.java src/AcceptedSurveyTest.java src/BatchResult.java src/BatchSubmissionDemo.java src/BatchSubmissionService.java src/BatchSubmissionTest.java src/ExplicitNullDemo.java src/FullSurveyBatch.java src/FullSurveyBatchTest.java src/FullSurveyDemo.java src/LoopAuditDemo.java src/LoopChecks.java src/OverloadResolution.java src/RecordArrayDemo.java src/RecordBatchDraft.java src/ReferenceDemo.java src/ReturnTypeDemo.java src/RouteDemo.java src/RoutePolicy.java src/RoutePolicyTest.java src/RouteStatement.java src/SourceCategory.java src/SourceCategoryDemo.java src/SubmissionDemo.java src/SubmissionService.java src/SubmissionTest.java src/SurveyBatch.java src/SurveyBatchTest.java src/SurveyDetails.java src/SurveyDiagnostic.java src/SurveyRecord.java src/SurveySubmission.java src/SurveyTypeChecks.java src/SurveyValidationDraft.java src/SurveyValidationTest.java src/SurveyValidator.java src/TypedSubmission.java src/TypedSubmissionDemo.java src/TypedSubmissionService.java src/TypedSubmissionTest.java src/VarargsDemo.java src/VarargsOrderDemo.java\n$LASTEXITCODE\njava -cp out AcceptedSurveyTest\n$LASTEXITCODE\njava -cp out BatchSubmissionTest\n$LASTEXITCODE\njava -cp out FullSurveyBatchTest\n$LASTEXITCODE\njava -cp out RoutePolicyTest\n$LASTEXITCODE\njava -cp out SubmissionTest\n$LASTEXITCODE\njava -cp out SurveyBatchTest\n$LASTEXITCODE\njava -cp out SurveyValidationTest\n$LASTEXITCODE\njava -cp out TypedSubmissionTest\n$LASTEXITCODE",
    "te": "Backward compatibility అంటే past code unchanged అని మాత్రమే చెప్పడం కాదు; actual older behavior కూడా execute చేసి check చేయాలి. New package classes `packaged/out`, historical flat classes `out` — separate output roots. Compile command `-d out src/*.java` old source files only. Bash wildcard old main/test Java files ని expand చేస్తుంది, fixtures excluded. Compiler exit 0 silent.\n\nప్రతి old test JVM invocation కి separate process, `java -cp out ClassName`. Old types unnamed package లో ఉన్నందున class simple name సరిపోతుంది. ఈరోజు captured outputs:\n```text\nAcceptedSurveyTest      12\nBatchSubmissionTest     12\nFullSurveyBatchTest     10\nRoutePolicyTest         12\nSubmissionTest          10\nSurveyBatchTest          9\nSurveyValidationTest    12\nTypedSubmissionTest     17\nTotal                   94\n```\n\nఈ counts actual PASS summaries నుంచి తీసుకున్నాం. Each command output, error-free exit code Terminal and execution evidence లో ఉన్నాయి. Accepted invariants, invalid coordinates, full batch counts, enum parser, legacy string contract, switch parity, varargs అన్నీ tested historical ground మీదే ఉన్నాయి. 94 historical + 11 new = 105 passing assertions today. 94 ని కొత్త concepts అని count చేయం; prior behavior reverified.\n\nNew package version లో every legacy API method independently retested అని claim చేయం —11 integrated checks మాత్రమే new tree లో. Formal Maven/Gradle build లేదు; manual compilation. Next independent mini-practice ద్వారా namespace, import, visibility concepts yourself demonstrate చేయాలి.\n\n```text\njava -m jdk.compiler/com.sun.tools.javac.Main -d out src/*.java\n(No stdout/stderr)\nExit code: 0\n```\n\nAll eight individual commands, complete output and exit codes are in the Terminal and reference evidence.",
    "qs": [],
    "result": "[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -d out src/*.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out AcceptedSurveyTest\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out BatchSubmissionTest\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out FullSurveyBatchTest\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out RoutePolicyTest\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out SubmissionTest\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out SurveyBatchTest\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out SurveyValidationTest\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out TypedSubmissionTest\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nExit code: 0",
    "verified": true,
    "step": 158,
    "day": 11,
    "screen": "PowerShell / 05-legacy-regression.ps1",
    "questions": [],
    "responses": [
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -d out src/*.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out AcceptedSurveyTest",
        "output": "PASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out BatchSubmissionTest",
        "output": "PASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out FullSurveyBatchTest",
        "output": "PASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out RoutePolicyTest",
        "output": "PASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out SubmissionTest",
        "output": "PASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out SurveyBatchTest",
        "output": "PASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out SurveyValidationTest",
        "output": "PASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out TypedSubmissionTest",
        "output": "PASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)",
        "verified": true
      }
    ]
  },
  "D011-A18": {
    "time": "16:25",
    "app": "Workspace",
    "domain": "Package organization",
    "path": "career/day-011/02-practice.md",
    "title": "Practice namespace collisions, imports and access boundaries independently",
    "body": "# Independent practice\nCreate two temporary classes with the same simple name in different named packages; refer to each by its fully qualified name.\nRemove an import from a temporary CLI copy and reproduce the compiler error; restore it.\nTry calling the internal RoutePolicy from a different package, then use RoutingService.plan instead.\nPredict route and priority for IMPORT 99 and 100, MANUAL 100, and PARTNER 100.\nCompare actual output with the contract; do not edit the historical flat files or mark skills mastered until independently demonstrated.",
    "te": "ఇప్పటివరకు మన code లో ఒక SourceCategory పేరు రెండు versions లో చూసాం: unnamed package historical type మరియు named package type. Independent exercise కోసం two temporary named packages లో same simple class name create చేయండి; source history ని edit చేయవద్దు.\n\n```java\ncom.atsj.survey.domain.SourceCategory a;\ncom.example.demo.SourceCategory b;\n```\n\nSecond type hypothetical practice type; ముందుగా create చేయాలి. Fully qualified names different కాబట్టి compiler distinguishes types. రెండింటినీ same simple name తో single-type import చేస్తే conflict; ఒకదాన్ని import చేసి ఇంకోదాన్ని fully qualify చేయండి. Variable declaration object allocate చేయదు; actual value assign చేసి use చేయాలి.\n\nఇప్పుడు temporary CLI copy లో SourceCategory import remove చేసి compile diagnostic capture చేయండి. తర్వాత restore. మరో experiment లో internal RoutePolicy direct import చేసి access error observe చేయండి; correct facade usage కి switch చేయండి. Rule ని bypass చేయడానికి helper public చేయొద్దు. Command arguments classpath root, source path, FQCN launch name explain చేయగలగాలి.\n\nRoute prediction exercise: IMPORT 99 NORMAL; IMPORT 100 HIGH; MANUAL 100 NORMAL; PARTNER 100 NORMAL. First predict, then test changed input. Expected labels contract, your output independent evidence తర్వాతే. My Experience checkbox actual own result చూసి mark చేయండి. ఇవి కొత్త learner tasks; ఈ release లో మీ machine run లేదా mastery verify చేయలేదు. Next day exceptions structure and error contracts కి ready అవుతాం.",
    "qs": [
      [
        93,
        "Types in distinct named packages have distinct fully qualified names even when their simple names match. Importing both with the same simple name conflicts; use fully qualified names, or import one and fully qualify the other. They are distinct types."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 159,
    "day": 11,
    "screen": "Workspace / 02-practice.md",
    "questions": [
      {
        "id": 93,
        "code": "Q0093",
        "question": "What happens if two packages have the same class name?",
        "answer": "Types in distinct named packages have distinct fully qualified names even when their simple names match. Importing both with the same simple name conflicts; use fully qualified names, or import one and fully qualify the other. They are distinct types.",
        "day": 11,
        "step": 159,
        "action": "D011-A18",
        "status": "introduced",
        "evidence": "career/day-011/02-practice.md"
      }
    ]
  },
  "D011-A19": {
    "time": "17:00",
    "app": "Workspace",
    "domain": "Package organization",
    "path": "career/day-011/03-handover.md",
    "title": "Record package-boundary delivery and the next engineering dependency",
    "body": "# Day 011 handover\nPackaged domain, service and CLI slice; source/test roots separated.\nPublic routing facade verified with eleven checks; package import and visibility diagnostics retained as negative fixtures.\nThe flat Day 001–010 sources remain intact and all existing test suites are rerun.\nM06 remains in progress: formal build tooling is still outstanding.\nNext: structured exception handling and error contracts across the new package boundary.\nLearner assessment pending.",
    "te": "ఈరోజు outcome ఒక కొత్త folder tree మాత్రమే కాదు. Survey metadata validation మరియు typed submissions domain లో ఉన్నాయి; preparation, routing rules and orchestration service లో ఉన్నాయి; PackageDemo cli లో ఉంది. RoutePolicy visibility result actual compiler errors ద్వారా establish చేశాం. CLI public facade ఉపయోగించడంతో రెండు negative fixture corrections compile/run verify అయ్యాయి.\n\n```text\nDomain -> validated survey and category\nService -> prepares submission and plans route\nCLI -> invokes public service and displays result\n```\n\nDependency direction CLI → service → domain. Domain CLI ని import చేయదు. New service returns RouteDecision, actual queue create చేయదు. New 11 assertions passed; historical 8 suites 94 checks rerun succeeded. Separate source/test roots and output roots preserve old lessons and prove organization. Negative fixtures intentionally retain compiler errors; chips fixed when corrected client ran, not because fixture deleted.\n\nRoadmap M06 in progress, package/visibility part delivered; formal build tooling still pending. Day 012 లో error handling structure, exception propagation and contracts across service boundary explore చేద్దాం — ఇక్కడ INVALID_COUNT, MISSING_SUBMISSION, UNKNOWN_SOURCE codes ఉన్నాయిగా, వాటిని caller ఎలా handle చేయాలో systematically నేర్చుకోవాలి. No current production deployment. Mentor replay completion personal skill mastery కాదు; independent practice చేసి checklist update చేయండి.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 160,
    "day": 11,
    "screen": "Workspace / 03-handover.md",
    "questions": []
  },
  "D012-A01": {
    "time": "09:00",
    "app": "Workspace",
    "domain": "Exception contracts",
    "path": "career/day-012/01-contract.md",
    "title": "Define the recoverable external intake contract",
    "body": "# ATSJ-012 — Recoverable survey intake failures\nKeep Day 011 packages and all existing public methods unchanged.\nAt the new external intake boundary, invalid source or survey metadata must produce a stable error code.\nAn invalid item must not stop unrelated items; no route is returned for rejected input.\nRetain the original parser exception as a cause; handle only known input failures.\nDo not mask unexpected runtime defects or errors; no broker or network operations today.",
    "te": "నిన్న domain, service, CLI వేరు చేశాం. RoutingService.plan కి valid TypedSubmission ఇస్తే నిర్ణయం వస్తుంది. కానీ బయట నుంచి source text, raw survey వస్తున్నప్పుడు invalid input రావడం సహజం. ఇప్పటివరకు AcceptedSurvey invalid count అయితే IllegalArgumentException throw చేస్తుంది. Caller దాన్ని handle చేయకపోతే ఒక record వల్ల మొత్తం program ఆగొచ్చు. ఈ రోజు business requirement అదే మార్చడం: ఒక rejected survey వల్ల మిగిలిన valid surveys processing ఆగకూడదు.\n\nఇక్కడ రెండు failures వేరు. User input తప్పు (count zero, unknown source) అయితే ఆ item reject చేసి తదుపరి item తీసుకోవచ్చు. Programmer bug (unexpected null, broken invariant) అయితే దాన్ని కూడా INVALID_COUNT అని చెప్పడం ప్రమాదం; అసలు bug దాక్కుంటుంది. కాబట్టి కొత్త public external boundary లో తెలిసిన validation failures మాత్రమే structured code తో ప్రకటిస్తాం; పాత methods signature మార్చం.\n\n```text\nexternal source + raw SurveyRecord\n  -> source parsing -> metadata validation\n  -> typed submission -> RoutingService -> RouteDecision\n  -> known invalid input: SurveyInputException\n```\n\nException అంటే JVM లో throw అయ్యే object; సాధారణ return value కాదు. RouteDecision రాలేదంటే job queue అయిందని pretend చేయం. Failure reason machine-readable గా ఉండాలి; diagnosis కోసం original parser cause అవసరం. First reproduce existing failure, then implement and test correction. Today's output local route decisions మాత్రమే, actual queue/network లేదు.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 161,
    "day": 12,
    "screen": "Workspace / 01-contract.md",
    "questions": []
  },
  "D012-A02": {
    "time": "09:25",
    "app": "IntelliJ IDEA",
    "domain": "Exception diagnostics",
    "path": "career/project/packaged/fixtures/UncaughtIntakeDraft.java",
    "title": "Create a two-row intake that has no recovery",
    "body": "package com.atsj.survey.cli;\n\nimport com.atsj.survey.domain.SurveyRecord;\nimport com.atsj.survey.service.RoutingService;\nimport com.atsj.survey.service.TypedSubmissionService;\n\npublic class UncaughtIntakeDraft {\n    public static void main(String[] args) {\n        SurveyRecord[] rows = {\n                new SurveyRecord(\"SUR-801\", 0, 400L, 0, 0),\n                new SurveyRecord(\"SUR-802\", 100, 400L, 0, 0)\n        };\n        for (SurveyRecord row : rows) {\n            System.out.println(\"Attempt \" + row.id);\n            var submission = TypedSubmissionService.prepareExternal(\"IMPORT\", row)[0];\n            var decision = RoutingService.plan(submission);\n            System.out.println(decision.getSurveyId() + \" | \" + decision.getQueue());\n        }\n    }\n}",
    "te": "ఈ contract పెట్టాం కానీ actual problem ఇంకా చూపించాలి. Existing packaged services నుంచే చిన్న isolated fixture తీసుకున్నాం. Main source root ని intentionally break చేయడం కాదు. fixtures directory normal source root బయట ఉంచడం వల్ల negative reproduction వేరుగా run చేయగలం.\n\n```java\nSurveyRecord[] rows = {\n    new SurveyRecord(\"SUR-801\", 0, 400L, 0, 0),\n    new SurveyRecord(\"SUR-802\", 100, 400L, 0, 0)\n};\n```\n\nమొదటి row count 0 invalid, రెండోది 100 valid. రెండింటికీ IMPORT source. Enhanced for loop లో `SurveyRecord row : rows` అంటే ప్రతి array element reference ను row variable లో పెట్టి loop body execute చేయమని. Attempt print తర్వాత `prepareExternal(\"IMPORT\", row)[0]` calls existing varargs method. ఒక్క row ఇవ్వడం వల్ల one-element array తయారవుతుంది; [0] return లో మొదటి element. `var` local variable type ని compiler initializer నుంచే infer చేస్తుంది (Java 10+); ఇది dynamic type కాదు. ఇక్కడ submission static type TypedSubmission, decision RouteDecision.\n\nఇక్కడ try/catch లేదు. మొదటి row validation failure లో method normal return చేయదని predict చేయాలి; [0] access లేదా route call జరగవు. రెండో row print కనిపించకపోతే fault isolation requirement fail అని concrete గా చెప్పగలం. Next terminal run ఈ prediction ని verify చేస్తుంది.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 162,
    "day": 12,
    "screen": "IntelliJ IDEA / UncaughtIntakeDraft.java",
    "questions": []
  },
  "D012-A03": {
    "time": "09:45",
    "app": "PowerShell",
    "domain": "Exception diagnostics",
    "path": "career/day-012/setup/01-reproduce.ps1",
    "title": "Capture the uncaught runtime failure and stack trace",
    "body": "# Windows PowerShell guided replay (not executed); from career/project.\njavac -sourcepath packaged/src/main/java -d packaged/out packaged/fixtures/UncaughtIntakeDraft.java\n$LASTEXITCODE\njava -cp packaged/out com.atsj.survey.cli.UncaughtIntakeDraft\n$LASTEXITCODE",
    "te": "ముందు fixture compile చేసి runtime behavior చూద్దాం. Windows PowerShell guide లో `javac -sourcepath packaged/src/main/java -d packaged/out ...` ఉంది. `-sourcepath` compiler referenced source classes ఎక్కడ search చేయాలో చెబుతుంది; అవసరమైన dependent .java files కూడా compile చేస్తుంది. `-d` class output root. Linux reference లో standalone javac binary లేదు కాబట్టి JDK compiler module ని `java -m jdk.compiler/com.sun.tools.javac.Main` ద్వారా invoke చేశాం. `-cp` runtime కి compiled class root; main class fully qualified name.\n\nActual compile exit 0 అయినా runtime exit 1! Exception in thread main తో మొదటి row మాత్రమే attempted. `IllegalArgumentException: INVALID_COUNT` లో class name error type, colon తర్వాత message. Stack trace top లో AcceptedSurvey.<init> line 12 (constructor); దాని కింద from, prepare, batch method, typed method, main — error వచ్చిన చోటు నుంచి caller chain వెనక్కి trace అవుతోంది. Stack unwinding అంటే matching catch లేకపోతే current method abruptly completes, caller కి exception propagate అవుతుంది. Main నుంచి escape అయితే JVM uncaught exception handler trace print చేస్తుంది; ఈ command exit 1.\n\nరెండో valid SUR-802 attempt output లో లేదు. అది మన intake bug; INVALID_COUNT rejection మాత్రం expected. BUG-012-A red. Count rule మార్చితే మొదటి record invalid అయినా route అవుతుంది; అది fix కాదు. Catch సరైన boundary లో పెట్టి known invalid items మాత్రమే recover చేయాలి. తర్వాత custom checked exception రూపొందిద్దాం.\n\n```text\njava -m jdk.compiler/com.sun.tools.javac.Main -sourcepath packaged/src/main/java -d packaged/out packaged/fixtures/UncaughtIntakeDraft.java\n(No stdout/stderr)\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.cli.UncaughtIntakeDraft\nAttempt SUR-801\nException in thread \"main\" java.lang.IllegalArgumentException: INVALID_COUNT\n\tat com.atsj.survey.domain.AcceptedSurvey.<init>(AcceptedSurvey.java:12)\n\tat com.atsj.survey.domain.AcceptedSurvey.from(AcceptedSurvey.java:20)\n\tat com.atsj.survey.service.SubmissionService.prepare(SubmissionService.java:12)\n\tat com.atsj.survey.service.BatchSubmissionService.prepareAllFrom(BatchSubmissionService.java:15)\n\tat com.atsj.survey.service.TypedSubmissionService.prepareAllFrom(TypedSubmissionService.java:14)\n\tat com.atsj.survey.service.TypedSubmissionService.prepareExternal(TypedSubmissionService.java:22)\n\tat com.atsj.survey.cli.UncaughtIntakeDraft.main(UncaughtIntakeDraft.java:15)\nExit code: 1\n```",
    "qs": [
      [
        260,
        "An uncaught exception propagates until a compatible handler is found. If it escapes the main thread, the JVM default handler prints diagnostic information; our fixture terminated with exit 1 and never attempted its second row."
      ],
      [
        270,
        "An exception causes abrupt completion rather than a normal return. Java unwinds the call stack, searching enclosing try/catch handlers for a compatible type; finally blocks run during normal unwinding. The Day 12 trace connects AcceptedSurvey construction through preparation services to the uncaught CLI caller."
      ]
    ],
    "result": "[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -sourcepath packaged/src/main/java -d packaged/out packaged/fixtures/UncaughtIntakeDraft.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.cli.UncaughtIntakeDraft\nAttempt SUR-801\nException in thread \"main\" java.lang.IllegalArgumentException: INVALID_COUNT\n\tat com.atsj.survey.domain.AcceptedSurvey.<init>(AcceptedSurvey.java:12)\n\tat com.atsj.survey.domain.AcceptedSurvey.from(AcceptedSurvey.java:20)\n\tat com.atsj.survey.service.SubmissionService.prepare(SubmissionService.java:12)\n\tat com.atsj.survey.service.BatchSubmissionService.prepareAllFrom(BatchSubmissionService.java:15)\n\tat com.atsj.survey.service.TypedSubmissionService.prepareAllFrom(TypedSubmissionService.java:14)\n\tat com.atsj.survey.service.TypedSubmissionService.prepareExternal(TypedSubmissionService.java:22)\n\tat com.atsj.survey.cli.UncaughtIntakeDraft.main(UncaughtIntakeDraft.java:15)\nExit code: 1",
    "verified": true,
    "step": 163,
    "day": 12,
    "screen": "PowerShell / 01-reproduce.ps1",
    "questions": [
      {
        "id": 260,
        "code": "Q0260",
        "question": "Do you know about uncaught exceptions?",
        "answer": "An uncaught exception propagates until a compatible handler is found. If it escapes the main thread, the JVM default handler prints diagnostic information; our fixture terminated with exit 1 and never attempted its second row.",
        "day": 12,
        "step": 163,
        "action": "D012-A03",
        "status": "introduced",
        "evidence": "career/day-012/setup/01-reproduce.ps1"
      },
      {
        "id": 270,
        "code": "Q0270",
        "question": "How does Exception Propagation work in Java?",
        "answer": "An exception causes abrupt completion rather than a normal return. Java unwinds the call stack, searching enclosing try/catch handlers for a compatible type; finally blocks run during normal unwinding. The Day 12 trace connects AcceptedSurvey construction through preparation services to the uncaught CLI caller.",
        "day": 12,
        "step": 163,
        "action": "D012-A03",
        "status": "introduced",
        "evidence": "career/day-012/setup/01-reproduce.ps1"
      }
    ],
    "responses": [
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -sourcepath packaged/src/main/java -d packaged/out packaged/fixtures/UncaughtIntakeDraft.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.cli.UncaughtIntakeDraft",
        "output": "Attempt SUR-801\nException in thread \"main\" java.lang.IllegalArgumentException: INVALID_COUNT\n\tat com.atsj.survey.domain.AcceptedSurvey.<init>(AcceptedSurvey.java:12)\n\tat com.atsj.survey.domain.AcceptedSurvey.from(AcceptedSurvey.java:20)\n\tat com.atsj.survey.service.SubmissionService.prepare(SubmissionService.java:12)\n\tat com.atsj.survey.service.BatchSubmissionService.prepareAllFrom(BatchSubmissionService.java:15)\n\tat com.atsj.survey.service.TypedSubmissionService.prepareAllFrom(TypedSubmissionService.java:14)\n\tat com.atsj.survey.service.TypedSubmissionService.prepareExternal(TypedSubmissionService.java:22)\n\tat com.atsj.survey.cli.UncaughtIntakeDraft.main(UncaughtIntakeDraft.java:15)",
        "exit": 1,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      }
    ]
  },
  "D012-A04": {
    "time": "10:05",
    "app": "IntelliJ IDEA",
    "domain": "Exception contracts",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/error/SurveyInputException.java",
    "title": "Introduce a checked exception carrying a stable rejection code",
    "body": "package com.atsj.survey.error;\n\npublic final class SurveyInputException extends Exception {\n    private final String code;\n\n    public SurveyInputException(String code) {\n        super(code);\n        this.code = code;\n    }\n\n    public SurveyInputException(String code, Throwable cause) {\n        super(code, cause);\n        this.code = code;\n    }\n\n    public String getCode() {\n        return code;\n    }\n}",
    "te": "మన service contract ని Java type system లో express చేద్దాం. Package `com.atsj.survey.error` కొత్తది, source folder hierarchy తో match అవుతుంది. ఇప్పుడు inheritance syntax పరిచయం.\n\n```java\npublic final class SurveyInputException extends Exception {\n    private final String code;\n```\n\n`extends Exception` అంటే ఈ class Exception superclass నుంచి behavior inherit చేస్తుంది. Java exception hierarchy లో Throwable base, Exception recoverable conditions కోసం, RuntimeException Exception subclass; RuntimeException మరియు Error subclasses unchecked. Direct Exception subclass అయిన మన class checked — callers catch చేయాలి లేదా throws తో declare చేయాలి. Class final అంటే subclass సృష్టించలేం; field final అంటే constructor తర్వాత code reference మార్చలేం.\n\n```java\npublic SurveyInputException(String code) {\n    super(code);\n    this.code = code;\n}\npublic SurveyInputException(String code, Throwable cause) {\n    super(code, cause);\n    this.code = code;\n}\n```\n\nConstructor మొదటి statement `super(...)` parent constructor ని call చేస్తుంది. Throwable cause అంటే actual earlier failure object; super(code, cause) message మరియు cause chain parent లో store చేస్తుంది. One-argument path validation status కోసం, two-argument path underlying parser failure కోసం. Getter stable code ని return చేస్తుంది. Caller message text parse చేయాల్సిన అవసరం లేదు. Future structured response లో code field use చెయ్యగలం, కానీ ఈ రోజు HTTP లేదు. Checked type design choice: external failures recover చేయాలని caller కి compiler-level signal; programming misuse కోసం existing unchecked contracts అలాగే.",
    "qs": [
      [
        249,
        "Create a named class extending Exception for a checked exception or RuntimeException for an unchecked one. Add constructors calling the superclass with a message and optional cause, and expose structured fields. Throw the new type; checked callers must catch or declare it."
      ],
      [
        269,
        "Use a custom checked exception when the caller is expected to handle or explicitly propagate a recoverable condition, as ExternalIntakeService does for survey input. Use an unchecked exception for a programming contract violation or when mandatory handling offers no useful recovery. Preserve the cause and avoid broad conversions."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 164,
    "day": 12,
    "screen": "IntelliJ IDEA / SurveyInputException.java",
    "questions": [
      {
        "id": 249,
        "code": "Q0249",
        "question": "What are the steps to create a custom exception?",
        "answer": "Create a named class extending Exception for a checked exception or RuntimeException for an unchecked one. Add constructors calling the superclass with a message and optional cause, and expose structured fields. Throw the new type; checked callers must catch or declare it.",
        "day": 12,
        "step": 164,
        "action": "D012-A04",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/error/SurveyInputException.java"
      },
      {
        "id": 269,
        "code": "Q0269",
        "question": "In what scenarios would you create a custom checked Exception versus a custom unchecked Exception?",
        "answer": "Use a custom checked exception when the caller is expected to handle or explicitly propagate a recoverable condition, as ExternalIntakeService does for survey input. Use an unchecked exception for a programming contract violation or when mandatory handling offers no useful recovery. Preserve the cause and avoid broad conversions.",
        "day": 12,
        "step": 164,
        "action": "D012-A04",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/error/SurveyInputException.java"
      }
    ]
  },
  "D012-A05": {
    "time": "10:40",
    "app": "IntelliJ IDEA",
    "domain": "Exception contracts",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/service/ExternalIntakeService.java",
    "title": "Translate only the existing source-parser rejection",
    "body": "package com.atsj.survey.service;\n\nimport com.atsj.survey.domain.FullSurveyBatch;\nimport com.atsj.survey.domain.RouteDecision;\nimport com.atsj.survey.domain.SourceCategory;\nimport com.atsj.survey.domain.SurveyRecord;\nimport com.atsj.survey.domain.TypedSubmission;\nimport com.atsj.survey.error.SurveyInputException;\n\npublic final class ExternalIntakeService {\n    public static RouteDecision plan(String sourceText, SurveyRecord raw)\n            throws SurveyInputException {\n        SourceCategory source;\n        try {\n            source = SourceCategory.fromExternal(sourceText);\n        } catch (IllegalArgumentException cause) {\n            throw new SurveyInputException(cause.getMessage(), cause);\n        }",
    "te": "Custom exception ఉంది; ఇప్పుడు public service boundary దాన్ని ఉపయోగించాలి. Day 009 SourceCategory.fromExternal strict parser గుర్తుందా? Null/blank కి INVALID_SOURCE, unknown token కి UNKNOWN_SOURCE. Internal parser మార్చకుండా error contract adapt చేస్తున్నాం.\n\n```java\npublic static RouteDecision plan(String sourceText, SurveyRecord raw)\n        throws SurveyInputException {\n    SourceCategory source;\n    try {\n        source = SourceCategory.fromExternal(sourceText);\n    } catch (IllegalArgumentException cause) {\n        throw new SurveyInputException(cause.getMessage(), cause);\n    }\n```\n\nReturn type RouteDecision normal success path; `throws SurveyInputException` method signature లో checked failure propagate కావచ్చని ప్రకటిస్తుంది. `throw` statement actual exception instance ని JVM కి ఇస్తుంది; throws declaration మాత్రమే, అది failure సృష్టించదు. `SourceCategory source;` declaration assign చేయలేదు; try block success అయితే assign అవుతుంది. Parser throws చేస్తే catch parameter cause ఆ exception object reference. Catches type-compatible IllegalArgumentException మాత్రమే. Catch లో new fresh wrapper create చేస్తుంది; `cause.getMessage()` existing stable parser code, second argument original cause.\n\nUnknown OTHER input లో enum valueOf IllegalArgumentException → SourceCategory wrapper UNKNOWN_SOURCE → SurveyInputException. Chain ద్వారా root enum exception దొరుకుతుంది. Broad catch మొత్తం route method మీద పెడితే unexpected IllegalArgumentException ని business rejection అని classify చేసే ప్రమాదం; అందుకే catch scope ఒక్క audited parser call. Catch abruptly completes with throw; success path source definitely assigned. Next raw record validation and routing.",
    "qs": [
      [
        272,
        "Exception chaining preserves the underlying failure while adding boundary-specific context, using constructors such as super(message, cause). getCause() exposes the prior exception. Our known parser rejection becomes SurveyInputException; UNKNOWN_SOURCE retains the parser wrapper and original enum failure."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 165,
    "day": 12,
    "screen": "IntelliJ IDEA / ExternalIntakeService.java",
    "questions": [
      {
        "id": 272,
        "code": "Q0272",
        "question": "What is Exception Chaining, and why is it important in our projects?",
        "answer": "Exception chaining preserves the underlying failure while adding boundary-specific context, using constructors such as super(message, cause). getCause() exposes the prior exception. Our known parser rejection becomes SurveyInputException; UNKNOWN_SOURCE retains the parser wrapper and original enum failure.",
        "day": 12,
        "step": 165,
        "action": "D012-A05",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/service/ExternalIntakeService.java"
      }
    ]
  },
  "D012-A06": {
    "time": "11:10",
    "app": "IntelliJ IDEA",
    "domain": "Exception contracts",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/service/ExternalIntakeService.java",
    "title": "Validate the raw record and delegate success to existing services",
    "body": "\n        String status = FullSurveyBatch.status(raw);\n        if (!\"VALID\".equals(status)) {\n            throw new SurveyInputException(status);\n        }\n\n        TypedSubmission submission = TypedSubmissionService.prepareAllFrom(source, raw)[0];\n        return RoutingService.plan(submission);\n    }\n}",
    "te": "Source parse successfully పూర్తి అయ్యాక only then record metadata validate చేస్తాం. అదే Day 009 external preparation order; both inputs invalid అయినా source error first. Contract deterministic గా ఉండటం callers/tests కి useful.\n\n```java\nString status = FullSurveyBatch.status(raw);\nif (!\"VALID\".equals(status)) {\n    throw new SurveyInputException(status);\n}\nTypedSubmission submission = TypedSubmissionService.prepareAllFrom(source, raw)[0];\nreturn RoutingService.plan(submission);\n```\n\nStatus method null, blank ID, count, bytes, coordinates అన్నీ ఇప్పటికే handle చేస్తుంది. String literal receiver `\"VALID\".equals(status)` value comparison; `!` boolean result reverse. status VALID కాకపోతే structured exception with that code; cause లేదు ఎందుకంటే underlying failure object create కాలేదు. అది expected validation rejection. Broad catch లేదు: valid record పై preparation లో unexpected RuntimeException వస్తే hide చేయము.\n\nSuccess trace: IMPORT + count 100 → validation VALID → typed array one element → routing facade BULK and HIGH. [0] safe because one validated raw passed, existing method contract one result per supplied record. Rule logic duplicate చేయలేదు; AcceptedSurvey factory own invariant ని మళ్లీ enforce చేస్తుంది. public static method; caller instance create చేయనవసరం లేదు. Source complete but not compiled; verified evidence next.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 166,
    "day": 12,
    "screen": "IntelliJ IDEA / ExternalIntakeService.java",
    "questions": []
  },
  "D012-A07": {
    "time": "11:40",
    "app": "IntelliJ IDEA",
    "domain": "Exception diagnostics",
    "path": "career/project/packaged/fixtures/UncheckedCallerDraft.java",
    "title": "Create an isolated caller that ignores the declared checked exception",
    "body": "package com.atsj.survey.cli;\n\nimport com.atsj.survey.domain.SurveyRecord;\nimport com.atsj.survey.service.ExternalIntakeService;\n\npublic class UncheckedCallerDraft {\n    public static void main(String[] args) {\n        ExternalIntakeService.plan(\"IMPORT\", new SurveyRecord(\"SUR-803\", 100, 400L, 0, 0));\n    }\n}",
    "te": "New API కి contract compiler నిజంగా enforce చేస్తుందా? Deliberately tiny negative fixture రాస్తున్నాం. Valid survey argument ఇచ్చినా compiler checked exception analysis చేస్తుంది; runtime values predict చేసి exception ఎప్పుడూ రాదని conclude చేయదు.\n\n```java\npublic static void main(String[] args) {\n    ExternalIntakeService.plan(\"IMPORT\",\n        new SurveyRecord(\"SUR-803\", 100, 400L, 0, 0));\n}\n```\n\nMethod result ఉపయోగించకపోవడం legal: method-call expression statement గా semicolon తో end చేయొచ్చు. కానీ plan declaration లో throws SurveyInputException ఉంది. Main signature throws లేదు; surrounding try/catch లేదు. Unhandled checked exception diagnostic expected. This is compile-time test, unlike previous exit 1 runtime failure. Fixture normal compilation root బయటే. Deleting after fix అవసరం లేదు — reproducible evidence. Next compiler exact wording చూడాలి; code change మాత్రమే verified fix కాదు.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 167,
    "day": 12,
    "screen": "IntelliJ IDEA / UncheckedCallerDraft.java",
    "questions": []
  },
  "D012-A08": {
    "time": "13:00",
    "app": "PowerShell",
    "domain": "Exception diagnostics",
    "path": "career/day-012/setup/02-checked-diagnostic.ps1",
    "title": "Compile the boundary and reproduce the unhandled checked-exception diagnostic",
    "body": "# Windows PowerShell guided replay (not executed); from career/project.\njavac -sourcepath packaged/src/main/java -d packaged/out packaged/src/main/java/com/atsj/survey/service/ExternalIntakeService.java\n$LASTEXITCODE\njavac -cp packaged/out -d packaged/out packaged/fixtures/UncheckedCallerDraft.java\n$LASTEXITCODE",
    "te": "New service source + imported error class ని compiler కి ఇస్తాం. `-sourcepath packaged/src/main/java` source dependencies resolve చేస్తుంది. First command exit 0; service signature and implementation checked exception type compile అవుతోంది. తర్వాత compiled classes classpath లో పెట్టి negative fixture compile చేశాం.\n\nActual compiler message: `unreported exception SurveyInputException; must be caught or declared to be thrown`. Caret plan call వద్ద ఉంది. One error, exit 1. JVM runtime exception కాదు — executable class build కాలేదు. BUG-012-B red. Java checked exceptions కి catch-or-declare rule compile time లో enforce అవుతుంది. రెండు options: local `catch (SurveyInputException e)` recovery, లేదా `main(...) throws SurveyInputException` propagation. Second option compile అవుతుంది కానీ invalid row వస్తే main terminate అవుతుంది; per-row goal కి suitable కాదు.\n\nUnchecked IllegalArgumentException కి compiler catch demand చేయదు; A03 లో compile 0, runtime 1 చూశాం. Checked exception కూడా runtime లోనే throw అవుతుంది; difference compiler obligation. Error subclasses unchecked, usually serious failures. Blanket catch Exception లేదా Throwable తో compilation fix చేయొచ్చు అనిపించినా expected input failure ని unexpected bug నుంచి differentiate చేయదు. Next exact type catch around each individual input.\n\n```text\njava -m jdk.compiler/com.sun.tools.javac.Main -sourcepath packaged/src/main/java -d packaged/out packaged/src/main/java/com/atsj/survey/service/ExternalIntakeService.java\n(No stdout/stderr)\nExit code: 0\n```\n\n```text\njava -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/fixtures/UncheckedCallerDraft.java\npackaged/fixtures/UncheckedCallerDraft.java:8: error: unreported exception SurveyInputException; must be caught or declared to be thrown\n        ExternalIntakeService.plan(\"IMPORT\", new SurveyRecord(\"SUR-803\", 100, 400L, 0, 0));\n                                  ^\n1 error\nExit code: 1\n```",
    "qs": [
      [
        256,
        "Checked exceptions are Throwable subclasses other than RuntimeException, Error and their subclasses; Java requires handling or declaration. Unchecked exceptions are RuntimeException and Error families, with no mandatory catch/throws declaration. All thrown exceptions occur at runtime; compile-time checking is the difference. SurveyInputException is checked; IllegalArgumentException is unchecked."
      ]
    ],
    "result": "[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -sourcepath packaged/src/main/java -d packaged/out packaged/src/main/java/com/atsj/survey/service/ExternalIntakeService.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/fixtures/UncheckedCallerDraft.java\npackaged/fixtures/UncheckedCallerDraft.java:8: error: unreported exception SurveyInputException; must be caught or declared to be thrown\n        ExternalIntakeService.plan(\"IMPORT\", new SurveyRecord(\"SUR-803\", 100, 400L, 0, 0));\n                                  ^\n1 error\nExit code: 1",
    "verified": true,
    "step": 168,
    "day": 12,
    "screen": "PowerShell / 02-checked-diagnostic.ps1",
    "questions": [
      {
        "id": 256,
        "code": "Q0256",
        "question": "Can you discuss exception handling and what are checked and unchecked exceptions?",
        "answer": "Checked exceptions are Throwable subclasses other than RuntimeException, Error and their subclasses; Java requires handling or declaration. Unchecked exceptions are RuntimeException and Error families, with no mandatory catch/throws declaration. All thrown exceptions occur at runtime; compile-time checking is the difference. SurveyInputException is checked; IllegalArgumentException is unchecked.",
        "day": 12,
        "step": 168,
        "action": "D012-A08",
        "status": "introduced",
        "evidence": "career/day-012/setup/02-checked-diagnostic.ps1"
      }
    ],
    "responses": [
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -sourcepath packaged/src/main/java -d packaged/out packaged/src/main/java/com/atsj/survey/service/ExternalIntakeService.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/fixtures/UncheckedCallerDraft.java",
        "output": "packaged/fixtures/UncheckedCallerDraft.java:8: error: unreported exception SurveyInputException; must be caught or declared to be thrown\n        ExternalIntakeService.plan(\"IMPORT\", new SurveyRecord(\"SUR-803\", 100, 400L, 0, 0));\n                                  ^\n1 error",
        "exit": 1,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      }
    ]
  },
  "D012-A09": {
    "time": "13:25",
    "app": "IntelliJ IDEA",
    "domain": "Recovery workflow",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/cli/IntakeDemo.java",
    "title": "Prepare a mixed intake scenario with per-row counters",
    "body": "package com.atsj.survey.cli;\n\nimport com.atsj.survey.domain.RouteDecision;\nimport com.atsj.survey.domain.SurveyRecord;\nimport com.atsj.survey.error.SurveyInputException;\nimport com.atsj.survey.service.ExternalIntakeService;\n\npublic class IntakeDemo {\n    public static void main(String[] args) {\n        SurveyRecord[] rows = {\n                new SurveyRecord(\"SUR-801\", 0, 400L, 0, 0),\n                new SurveyRecord(\"SUR-802\", 100, 400L, 0, 0),\n                new SurveyRecord(\"SUR-803\", 1, 100L, 0, 0)\n        };\n        String[] sources = {\"IMPORT\", \"IMPORT\", \"UNKNOWN\"};\n        int accepted = 0, rejected = 0, attempted = 0;\n",
    "te": "Compiler constraint అర్థమైంది. Actual corrected CLI build చేద్దాం. First design sample inputs and counters. Two arrays: SurveyRecord[] rows contains survey metadata; String[] sources contains external labels. Same index identifies each row's source. Controlled fixture మాత్రమే; production data mapping later use a single request object so parallel arrays cannot drift.\n\n```java\nString[] sources = {\"IMPORT\", \"IMPORT\", \"UNKNOWN\"};\nint accepted = 0, rejected = 0, attempted = 0;\n```\n\nThree rows deliberately: first count zero (invalid metadata), second 100 (valid route), third valid metadata but unknown source. Count and source validation separate. Int declarations one line with commas; three distinct local variables initialization happens once before loop. accepted successful route decisions; rejected known input failures; attempted number of times we enter processing try. A rejection counts as attempted but not accepted. Predict attempted 3, accepted 1, rejected 2 — prediction only; run తర్వాత actual result.\n\nRouteDecision, SurveyInputException, ExternalIntakeService imports public boundaries from earlier actions, no RoutePolicy direct import. We have not yet written try/catch loop, so incomplete source in replay. Next isolate exception handling around each iteration, not around entire loop.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 169,
    "day": 12,
    "screen": "IntelliJ IDEA / IntakeDemo.java",
    "questions": []
  },
  "D012-A10": {
    "time": "13:50",
    "app": "IntelliJ IDEA",
    "domain": "Recovery workflow",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/cli/IntakeDemo.java",
    "title": "Recover per row with try, catch and finally",
    "body": "        for (int i = 0; i < rows.length; i++) {\n            try {\n                RouteDecision result = ExternalIntakeService.plan(sources[i], rows[i]);\n                System.out.println(\"ACCEPT \" + result.getSurveyId() + \" | \"\n                        + result.getQueue() + \" | \" + result.getPriority());\n                accepted++;\n            } catch (SurveyInputException e) {\n                System.out.println(\"REJECT row \" + i + \" | \" + e.getCode());\n                rejected++;\n            } finally {\n                attempted++;\n            }\n        }\n        System.out.println(\"Attempted=\" + attempted + \" Accepted=\" + accepted + \" Rejected=\" + rejected);\n    }\n}",
    "te": "ఇదే recovery workflow లో కీలకమైన భాగం. Try/catch loop బయట ఉంటే first exception వచ్చాక whole loop terminate అయి catch కి jump అవుతుంది. Requirement కోసం try ప్రతి iteration లో ఉండాలి.\n\n```java\nfor (int i = 0; i < rows.length; i++) {\n    try {\n        RouteDecision result = ExternalIntakeService.plan(sources[i], rows[i]);\n        // display success and increment accepted\n    } catch (SurveyInputException e) {\n        // display e.getCode() and increment rejected\n    } finally {\n        attempted++;\n    }\n}\n```\n\nFor loop i starts 0; condition array length కన్నా చిన్నది; each completed iteration తర్వాత i++ జరుగుతుంది. try లో failure-prone operation. Success అయితే returned RouteDecision getters print చేసి accepted++ (value one increase). Failure throws అయితే remaining try lines skip; matching `catch (SurveyInputException e)` లో e thrown object reference; getCode stable rejection reason, rejected++ only. No accepted route for rejected item.\n\nfinally block normal try completion లేదా handled exception తర్వాత రెండింటిలో execute అవుతుంది, propagation జరుగుతున్నప్పుడూ normal JVM unwinding లో run అవుతుంది. Here attempted++ once per try entry. It is not a catch and does not suppress an uncaught runtime defect. Hard process termination/JVM crash లో finally guarantee లేదు; finally నుంచి return/throw original result/error obscure చేస్తుంది కాబట్టి avoid. Real resource cleanup later try-with-resources; ఇక్కడ resource open చేయడం లేదు.\n\nTrace prediction: i=0 catch -> rejected 1, attempted 1; i=1 success -> accepted 1, attempted 2; i=2 catch -> rejected 2, attempted 3. Ending summary prints counters. Both bug chips red until actual compile and run.",
    "qs": [
      [
        263,
        "try encloses code that may fail; a compatible catch handles a thrown exception; finally executes after normal or abrupt completion during ordinary JVM unwinding. In the per-row loop, try returns a route, catch records known rejection, and finally counts attempted rows without masking unexpected defects."
      ],
      [
        268,
        "try encloses code that may fail; a compatible catch handles a thrown exception; finally executes after normal or abrupt completion during ordinary JVM unwinding. In the per-row loop, try returns a route, catch records known rejection, and finally counts attempted rows without masking unexpected defects."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 170,
    "day": 12,
    "screen": "IntelliJ IDEA / IntakeDemo.java",
    "questions": [
      {
        "id": 263,
        "code": "Q0263",
        "question": "Can you explain the role of try, catch and finally blocks?",
        "answer": "try encloses code that may fail; a compatible catch handles a thrown exception; finally executes after normal or abrupt completion during ordinary JVM unwinding. In the per-row loop, try returns a route, catch records known rejection, and finally counts attempted rows without masking unexpected defects.",
        "day": 12,
        "step": 170,
        "action": "D012-A10",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/cli/IntakeDemo.java",
        "answerGroup": "Q0263"
      },
      {
        "id": 268,
        "code": "Q0268",
        "question": "How does a try-catch block work in Java, and what is the purpose of the finally block?",
        "answer": "try encloses code that may fail; a compatible catch handles a thrown exception; finally executes after normal or abrupt completion during ordinary JVM unwinding. In the per-row loop, try returns a route, catch records known rejection, and finally counts attempted rows without masking unexpected defects.",
        "day": 12,
        "step": 170,
        "action": "D012-A10",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/cli/IntakeDemo.java",
        "answerGroup": "Q0263"
      }
    ]
  },
  "D012-A11": {
    "time": "14:20",
    "app": "PowerShell",
    "domain": "Exception diagnostics",
    "path": "career/day-012/setup/03-run-intake.ps1",
    "title": "Compile and execute the corrected mixed intake flow",
    "body": "# Windows PowerShell guided replay (not executed); from career/project.\njavac -d packaged/out (Get-ChildItem packaged/src/main/java -Recurse -Filter *.java).FullName\n$LASTEXITCODE\njava -cp packaged/out com.atsj.survey.cli.IntakeDemo\n$LASTEXITCODE",
    "te": "Source correction complete. Actual command domain, service, error, CLI packages into common packaged/out root. Shell wildcard `*.java` matches each .java file in directory before invocation; does not include fixtures. PowerShell guide Get-ChildItem -Recurse -Filter *.java .FullName gets equivalent recursive source paths; Windows guide not executed. `$LASTEXITCODE` previous external command exit status. Linux captured compiler no stdout/stderr and exit 0.\n\nLaunch IntakeDemo with fully qualified binary name. Observe actual output: row 0 rejected INVALID_COUNT, second SUR-802 accepted BULK HIGH, row 2 rejected UNKNOWN_SOURCE, final Attempted=3 Accepted=1 Rejected=2, exit 0. Original fixture had no SUR-802 output and exit 1; now row-level error isolation visibly preserves valid route. Checked caller also compiled because catch matches exactly. BUG-012-A/B turn green at this verified step. Negative fixture source retained.\n\nExit 0 doesn't mean all inputs valid; CLI handled known input failures as defined. Summary accepted + rejected = attempted in this controlled case. Future unexpected unchecked failure may abort and not print summary; intentional, not silent masking. No queue contacted. Need tests for more than three demo cases, including cause chain and package regression.\n\n```text\njava -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java packaged/src/main/java/com/atsj/survey/error/*.java packaged/src/main/java/com/atsj/survey/cli/*.java\n(No stdout/stderr)\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.cli.IntakeDemo\nREJECT row 0 | INVALID_COUNT\nACCEPT SUR-802 | BULK | HIGH\nREJECT row 2 | UNKNOWN_SOURCE\nAttempted=3 Accepted=1 Rejected=2\nExit code: 0\n```",
    "qs": [],
    "result": "[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java packaged/src/main/java/com/atsj/survey/error/*.java packaged/src/main/java/com/atsj/survey/cli/*.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.cli.IntakeDemo\nREJECT row 0 | INVALID_COUNT\nACCEPT SUR-802 | BULK | HIGH\nREJECT row 2 | UNKNOWN_SOURCE\nAttempted=3 Accepted=1 Rejected=2\nExit code: 0",
    "verified": true,
    "step": 171,
    "day": 12,
    "screen": "PowerShell / 03-run-intake.ps1",
    "questions": [],
    "responses": [
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java packaged/src/main/java/com/atsj/survey/error/*.java packaged/src/main/java/com/atsj/survey/cli/*.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.cli.IntakeDemo",
        "output": "REJECT row 0 | INVALID_COUNT\nACCEPT SUR-802 | BULK | HIGH\nREJECT row 2 | UNKNOWN_SOURCE\nAttempted=3 Accepted=1 Rejected=2",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      }
    ]
  },
  "D012-A12": {
    "time": "14:45",
    "app": "IntelliJ IDEA",
    "domain": "Recovery verification",
    "path": "career/project/packaged/src/test/java/com/atsj/survey/service/ExternalIntakeServiceTest.java",
    "title": "Build reusable assertion and rejection test helpers",
    "body": "package com.atsj.survey.service;\n\nimport com.atsj.survey.domain.RouteDecision;\nimport com.atsj.survey.domain.SurveyRecord;\nimport com.atsj.survey.error.SurveyInputException;\n\npublic class ExternalIntakeServiceTest {\n    private static int passed;\n\n    private static void check(boolean condition, String label) {\n        if (!condition) throw new AssertionError(label);\n        passed++;\n        System.out.println(\"PASS \" + label);\n    }\n\n    private static SurveyInputException rejection(String source, SurveyRecord raw,\n                                                  String code) {\n        try {\n            ExternalIntakeService.plan(source, raw);\n            throw new AssertionError(\"Expected \" + code);\n        } catch (SurveyInputException e) {\n            check(code.equals(e.getCode()), code);\n            return e;\n        }\n    }\n",
    "te": "Demo output visually correct, కానీ machine-checkable tests అవసరం. Earlier RoutingServiceTest helpers మాదిరే standalone main based tests వాడుతున్నాం. No JUnit dependency introduced. `private static int passed` starts 0 automatically (static int default). check(boolean condition, String label) false అయితే AssertionError throw; successful check increments count and prints label. Explicit AssertionError means checks active even without JVM -ea flag.\n\nNew helper `private static SurveyInputException rejection(String source, SurveyRecord raw, String code)` expected failure verify చేసి caught object return చేస్తుంది.\n\n```java\ntry {\n    ExternalIntakeService.plan(source, raw);\n    throw new AssertionError(\"Expected \" + code);\n} catch (SurveyInputException e) {\n    check(code.equals(e.getCode()), code);\n    return e;\n}\n```\n\nWhy throw AssertionError after call? Method incorrectly accepts invalid input అయితే test fail కావాలి. Expected checked type thrown అయితే control directly catch కి వెళ్తుంది. Code.equals precise reason verify చేస్తుంది, not just any exception. AssertionError Error subclass, SurveyInputException catch చేయదు; unexpected unchecked exceptions కూడా fail test. Return caught object allows next test inspect cause. Normal success return లేకపోవడం okay because either throws AssertionError or returns in matching catch; incompatible exceptions propagate. No false-positive catch-all. Next main uses helper for concrete scenarios.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 172,
    "day": 12,
    "screen": "IntelliJ IDEA / ExternalIntakeServiceTest.java",
    "questions": []
  },
  "D012-A13": {
    "time": "15:05",
    "app": "IntelliJ IDEA",
    "domain": "Recovery verification",
    "path": "career/project/packaged/src/test/java/com/atsj/survey/service/ExternalIntakeServiceTest.java",
    "title": "Cover success, rejection codes, causes and precedence",
    "body": "    public static void main(String[] args) throws SurveyInputException {\n        SurveyRecord valid = new SurveyRecord(\"SUR-810\", 100, 400L, 0, 0);\n        RouteDecision route = ExternalIntakeService.plan(\"IMPORT\", valid);\n        check(\"SUR-810\".equals(route.getSurveyId()), \"survey identity\");\n        check(\"BULK\".equals(route.getQueue()), \"import route\");\n        check(\"HIGH\".equals(route.getPriority()), \"inclusive threshold\");\n        check(\"REVIEW\".equals(ExternalIntakeService.plan(\"MANUAL\", valid).getQueue()),\n                \"manual route\");\n        check(\"PARTNER_CHECK\".equals(ExternalIntakeService.plan(\"PARTNER\", valid).getQueue()),\n                \"partner route\");\n        SurveyInputException sourceError = rejection(\"OTHER\", valid, \"UNKNOWN_SOURCE\");\n        check(sourceError.getCause() instanceof IllegalArgumentException, \"parser cause retained\");\n        check(sourceError.getCause().getCause() instanceof IllegalArgumentException,\n                \"original enum cause retained\");\n        rejection(null, valid, \"INVALID_SOURCE\");\n        rejection(\" \", valid, \"INVALID_SOURCE\");\n        rejection(\"IMPORT\", null, \"MISSING_RECORD\");\n        rejection(\"IMPORT\", new SurveyRecord(\"\", 1, 1L, 0, 0), \"INVALID_ID\");\n        SurveyInputException countError = rejection(\"IMPORT\",\n                new SurveyRecord(\"SUR-811\", 0, 1L, 0, 0), \"INVALID_COUNT\");\n        check(countError.getCause() == null, \"no invented cause for status rejection\");\n        rejection(\"IMPORT\", new SurveyRecord(\"SUR-811\", 1, -1L, 0, 0), \"INVALID_BYTES\");\n        rejection(\"IMPORT\", new SurveyRecord(\"SUR-811\", 1, 1L, Double.NaN, 0), \"INVALID_LATITUDE\");\n        rejection(\"IMPORT\", new SurveyRecord(\"SUR-811\", 1, 1L, 0, 181), \"INVALID_LONGITUDE\");\n        rejection(\"OTHER\", null, \"UNKNOWN_SOURCE\");\n        check(\"BULK\".equals(ExternalIntakeService.plan(\"IMPORT\", valid).getQueue()),\n                \"valid request after rejection\");\n        System.out.println(passed + \" checks passed\");\n    }\n}",
    "te": "Test helper ready; choose cases based on contract, not artificial quota. First valid IMPORT count 100: three assertions identity, route BULK, inclusive priority HIGH. MANUAL and PARTNER routes verify Day 011 behavior. Test main declares `throws SurveyInputException` because success fixtures should never throw; unexpected checked error escapes, JVM test command fails. Contrast CLI where recovery required.\n\n```java\nSurveyInputException sourceError = rejection(\"OTHER\", valid, \"UNKNOWN_SOURCE\");\ncheck(sourceError.getCause() instanceof IllegalArgumentException, \"parser cause retained\");\n```\n\n`instanceof` true only if object non-null and assignable to named type; chain second getCause original enum error. Count status error cause should be null: no fabricated underlying exception. Assertions distinguish paths.\n\nOther tests: null/blank source → INVALID_SOURCE; null raw → MISSING_RECORD; blank ID → INVALID_ID; zero count, negative bytes, NaN latitude, longitude 181 → exact respective codes. Both source and raw invalid → UNKNOWN_SOURCE first (source precedence). Last check another valid request after rejection, proving no persistent poisoned state. Getter strings equals not == reference identity. Test sources complete, no pass claim until running. Next compile tests in separate source root against main classes.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 173,
    "day": 12,
    "screen": "IntelliJ IDEA / ExternalIntakeServiceTest.java",
    "questions": []
  },
  "D012-A14": {
    "time": "15:30",
    "app": "PowerShell",
    "domain": "Recovery verification",
    "path": "career/day-012/setup/04-regressions.ps1",
    "title": "Run new exception tests and Day 11 packaged regression",
    "body": "# Windows PowerShell guided replay (not executed); from career/project.\njavac -cp packaged/out -d packaged/out (Get-ChildItem packaged/src/test/java -Recurse -Filter *.java).FullName\n$LASTEXITCODE\njava -cp packaged/out com.atsj.survey.service.ExternalIntakeServiceTest\n$LASTEXITCODE\njava -cp packaged/out com.atsj.survey.service.RoutingServiceTest\n$LASTEXITCODE",
    "te": "Test command uses already compiled main classes via `-cp packaged/out` for type resolution; tests compiled into same output using `-d packaged/out` but source roots stay different. Wildcard selects test sources in service test directory. No stdout/stderr, exit 0. Launch each full test class name separately, inspect command exit and count.\n\nExternalIntakeServiceTest actual 19 checks passed. Source chain two checks confirm both wrapper and root cause retained. INVALID_COUNT no invented cause. Unknown source with null raw gives first error UNKNOWN_SOURCE, valid request after rejection succeeds. Existing RoutingServiceTest also 11 checks passed: route thresholds, identity and boundary rules unchanged. That's 30 packaged checks from two executable test programs. Test output every assertion label visible; one failing check throw చేసి exit non-zero అవుతుంది.\n\nFormal dependency-managed build or production deployment claim చేయము. Re-run historical flat source suites as well to ensure additive changes preserve previous teaching and contract behavior. Prior tests output separate from new packaged evidence.\n\n```text\njava -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/*.java\n(No stdout/stderr)\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.service.ExternalIntakeServiceTest\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.service.RoutingServiceTest\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\nExit code: 0\n```",
    "qs": [],
    "result": "[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/*.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.service.ExternalIntakeServiceTest\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.service.RoutingServiceTest\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\nExit code: 0",
    "verified": true,
    "step": 174,
    "day": 12,
    "screen": "PowerShell / 04-regressions.ps1",
    "questions": [],
    "responses": [
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/*.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.service.ExternalIntakeServiceTest",
        "output": "PASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.service.RoutingServiceTest",
        "output": "PASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      }
    ]
  },
  "D012-A15": {
    "time": "15:55",
    "app": "PowerShell",
    "domain": "Recovery verification",
    "path": "career/day-012/setup/05-legacy-regression.ps1",
    "title": "Re-run the eight historical flat-source test programs",
    "body": "# Windows PowerShell guided replay (not executed); from career/project.\n# Actual Linux compiler module commands and results in VERIFICATION.md.\njavac -d out (Get-ChildItem src -Filter *.java).FullName\n$LASTEXITCODE\njava -cp out AcceptedSurveyTest\n$LASTEXITCODE\njava -cp out BatchSubmissionTest\n$LASTEXITCODE\njava -cp out FullSurveyBatchTest\n$LASTEXITCODE\njava -cp out RoutePolicyTest\n$LASTEXITCODE\njava -cp out SubmissionTest\n$LASTEXITCODE\njava -cp out SurveyBatchTest\n$LASTEXITCODE\njava -cp out SurveyValidationTest\n$LASTEXITCODE\njava -cp out TypedSubmissionTest\n$LASTEXITCODE",
    "te": "Day 011 introduced package boundary without replacing old files. Day 012 also additive. Ensure historical code still builds/run, use separate classpath out (not packaged/out); default package class names plain e.g. SurveyValidationTest. `src/*.java` all historical runnable source files passed to compiler, no isolated fixtures. Windows guide .FullName path list, reference Linux compiler module. Silent compilation exit 0.\n\nAll eight actual outputs visible: AcceptedSurveyTest 12, BatchSubmissionTest 12, FullSurveyBatchTest 10, RoutePolicyTest 12, SubmissionTest 10, SurveyBatchTest 9, SurveyValidationTest 12, TypedSubmissionTest 17. Sum 94 checks, exit 0 for each. With 11 prior packaged + 19 new checks, reference run has 124 successful assertions.\n\nRegression and new coverage difference: 105 prior checks rerun, 19 new, not 124 newly learned skills. Two expected negative commands intentionally exit 1; support diagnostics, not failed release suite. Earlier source and replay link IDs unchanged. Next independent practice uses temporary files, not destructive edits.\n\nActual complete command-by-command output is visible in the terminal panel, including all eight test programs.",
    "qs": [],
    "result": "[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -d out src/*.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out AcceptedSurveyTest\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out BatchSubmissionTest\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out FullSurveyBatchTest\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out RoutePolicyTest\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out SubmissionTest\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out SurveyBatchTest\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out SurveyValidationTest\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out TypedSubmissionTest\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nExit code: 0",
    "verified": true,
    "step": 175,
    "day": 12,
    "screen": "PowerShell / 05-legacy-regression.ps1",
    "questions": [],
    "responses": [
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -d out src/*.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out AcceptedSurveyTest",
        "output": "PASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out BatchSubmissionTest",
        "output": "PASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out FullSurveyBatchTest",
        "output": "PASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out RoutePolicyTest",
        "output": "PASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out SubmissionTest",
        "output": "PASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out SurveyBatchTest",
        "output": "PASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out SurveyValidationTest",
        "output": "PASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out TypedSubmissionTest",
        "output": "PASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      }
    ]
  },
  "D012-A16": {
    "time": "16:25",
    "app": "Workspace",
    "domain": "Recovery verification",
    "path": "career/day-012/02-practice.md",
    "title": "Practice exception propagation, recovery and counters independently",
    "body": "# Independent exercises\nPredict the first rejection when both source and record are invalid; run that input and explain precedence.\nIn a temporary caller, remove the catch and reproduce the checked-exception compiler error; then declare or catch the exception.\nReplace the first invalid row with a valid one; predict attempted, accepted and rejected counts before running.\nTrace the two levels of cause for an unknown enum token; compare with a status-based INVALID_COUNT rejection.\nExplain why catching Exception around the entire loop could conceal a programming error.",
    "te": "ఇప్పుడు మీరు independently try చేయాలి. First predict invalid source + invalid record result without running. Source parser ముందుంది కాబట్టి UNKNOWN_SOURCE first అని reason చెప్పాలి. Temporary caller లో catch remove చేసి exact compile diagnostic compare; catch back add and verify. Main కి throws declaration add చేయడం alternative compile fix, but no local recovery అని explain చేయండి. Permanent negative fixtures edit చేయకండి.\n\nControlled IntakeDemo copy లో row 0 count 0 ని 1 చేస్తే predicted attempted=3, accepted=2, rejected=1. Actual output మీ environment లో run చేసి compare చేసుకోండి; replay evidence original input కి మాత్రమే. finally ఎందుకు every attempted row count చేస్తుందో trace. Unknown source chain getCause twice vs status rejection with null cause. Unexpected exceptions catch చేయడం వల్ల bugs hide అవుతాయనే example ని reason చేయండి.\n\nPractice output మీరు produce చేయాలి; replay auto-check చేయదు. Java console result and compiler message save చేసుకోండి, own explanation ఇవ్వగలిగితే My Experience checklist adjust చేసుకోండి. No learner mastery automatically assigned. Next handover current evidence, gaps and next objective.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 176,
    "day": 12,
    "screen": "Workspace / 02-practice.md",
    "questions": []
  },
  "D012-A17": {
    "time": "17:00",
    "app": "Workspace",
    "domain": "Exception contracts",
    "path": "career/day-012/03-handover.md",
    "title": "Record exception recovery evidence and the next dependency",
    "body": "# Day 012 handover\nNew external intake facade with checked SurveyInputException, stable codes and retained parser causes.\nThe CLI recovers per item and counts attempts in finally; existing domain and route policy are untouched.\nReference tests and exact execution evidence accompany this day; no external processing has occurred.\nM07 exceptions component in progress; collections, interfaces, equality and input remain outstanding.\nM06 package organization remains in progress pending build tooling.\nNext: collection-based survey registry foundations, with stable identifiers and duplicate policy.\nLearner assessment pending.",
    "te": "ఈరోజు changes chain connect చేద్దాం. Day 011 named packages public facade ఇచ్చింది. Day 012 old single-row preparation exception handling లేక CLI ఆపింది — actual trace proof. Checked SurveyInputException ద్వారా recoverable input code declared; parser exception narrow catch లో cause preserve; metadata failure stable status, no invented cause. CLI per-item try/catch/finally valid row continue చేసింది. Compiler diagnostic and runtime abort both corrected via executed command, not just edits.\n\n```text\nREJECT row 0 | INVALID_COUNT\nACCEPT SUR-802 | BULK | HIGH\nREJECT row 2 | UNKNOWN_SOURCE\nAttempted=3 Accepted=1 Rejected=2\n```\n\n19 new assertions + 11 packaged + 94 historical passed. Local decision not a submitted queue job. M07 core domain behavior in progress (exception contract evidence) but collections, interfaces, equality, file input remain. M06 formal build tooling pending. Roadmap milestones don't become verified just because day completes. Day 013 next collection-based registry for stable survey identifiers and duplicate handling; current structure supports incremental work. Question introduction and self-assessed skill mastery different. Independent practice first; then day review.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 177,
    "day": 12,
    "screen": "Workspace / 03-handover.md",
    "questions": []
  },
  "D013-A01": {
    "time": "09:00",
    "app": "Workspace",
    "domain": "Registry design",
    "path": "career/day-013/01-contract.md",
    "title": "Define the in-memory survey registry contract",
    "body": "# Day 013 — Survey registry acceptance contract\nRegister only AcceptedSurvey objects; invalid raw inputs still belong to the existing validated factory and external intake boundary.\nUse the exact, case-sensitive survey ID as the key; no trimming or normalization is introduced.\nA duplicate ID must return false and leave the original object untouched; updates are a separate future operation.\nProvide direct lookup (null for a missing valid ID), reject null/blank lookup arguments, report size and preserve registration order.\nReturn an unmodifiable point-in-time List of immutable survey references, not the live map.\nThe registry is per-instance, in-memory, single-threaded; no database persistence or dispatch.",
    "te": "ఇప్పటివరకు survey record వచ్చాక దానిలో count, bytes, coordinates validate చేసి AcceptedSurvey గా మార్చాం. Day 12 లో ఒక invalid input వచ్చినా మిగిలిన rows process అవుతాయని చూశాం. కానీ valid surveys ని తర్వాత మళ్లీ ID ద్వారా retrieve చేయాలంటే ఇప్పటి arrays సరిపడే abstraction కాదు. Array length creation సమయంలో fix అవుతుంది; కొత్త records కోసం capacity మార్చాలంటే కొత్త array allocate/copy చేయాలి. ID తో search చేస్తే elements ఒక్కొక్కటిగా inspect చేయవలసి రావచ్చు.\n\nJava Collections Framework అంటే objects ని group చేయడానికి reusable interfaces, implementations, algorithms. `List` అంటే ordered sequence, elements కి zero-based index; duplicates ఉండవచ్చు. `Set` అంటే unique elements collection; order implementation మీద ఆధారపడుతుంది. `Map` అంటే key → value association; duplicate keys ఉండవు, values duplicate కావచ్చు. Map collections framework లో భాగమే కానీ Collection interface కి subtype కాదు. ఈ రోజు మనకు unique survey ID → AcceptedSurvey అవసరం కాబట్టి Map సరైన foundation.\n\n```text\nSUR-902 -> AcceptedSurvey(count=10)\nSUR-901 -> AcceptedSurvey(count=20)\nDuplicate SUR-902 -> reject, original unchanged\n```\n\nమూడు requirements: ID తో direct lookup, first successful registration order, duplicate rejection. Data memory లో మాత్రమే ఉంటుంది, process close అయితే registry పోతుంది. DB, multiple threads, updates ఇంకా చేయడం లేదు. Raw data validity existing AcceptedSurvey factory responsibility; registry already accepted object మాత్రమే store చేస్తుంది. Exact ID text (case, spaces) preserve చేస్తాం; null/blank query invalid. ఈ contract ని first demonstrate చేసి తరువాత implementation, verification చేద్దాం.",
    "qs": [
      [
        304,
        "The Java Collections Framework provides reusable interfaces, concrete implementations and algorithms for representing and processing groups of objects. List represents an ordered indexed sequence, Set represents unique elements, and Map associates unique keys with values; Map belongs to the framework but is not a Collection subtype. Our registry uses a Map for ID lookup and returns a List for ordered reporting."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 178,
    "day": 13,
    "screen": "Workspace / 01-contract.md",
    "questions": [
      {
        "id": 304,
        "code": "Q0304",
        "question": "Can you explain the concept of the Java Collection Framework?",
        "answer": "The Java Collections Framework provides reusable interfaces, concrete implementations and algorithms for representing and processing groups of objects. List represents an ordered indexed sequence, Set represents unique elements, and Map associates unique keys with values; Map belongs to the framework but is not a Collection subtype. Our registry uses a Map for ID lookup and returns a List for ordered reporting.",
        "day": 13,
        "step": 178,
        "action": "D013-A01",
        "status": "introduced",
        "evidence": "career/day-013/01-contract.md"
      }
    ]
  },
  "D013-A02": {
    "time": "09:25",
    "app": "IntelliJ IDEA",
    "domain": "Registry diagnostics",
    "path": "career/project/packaged/fixtures/OverwriteRegistryDraft.java",
    "title": "Reproduce a silent-overwrite design using Map.put",
    "body": "package com.atsj.survey.cli;\n\nimport java.util.Map;\nimport java.util.LinkedHashMap;\nimport com.atsj.survey.domain.AcceptedSurvey;\nimport com.atsj.survey.domain.SurveyRecord;\n\npublic class OverwriteRegistryDraft {\n    public static void main(String[] args) {\n        Map<String, AcceptedSurvey> byId = new LinkedHashMap<>();\n        AcceptedSurvey original = AcceptedSurvey.from(new SurveyRecord(\"SUR-901\", 10, 100L, 0, 0));\n        AcceptedSurvey duplicate = AcceptedSurvey.from(new SurveyRecord(\"SUR-901\", 99, 990L, 0, 0));\n        byId.put(original.getId(), original);\n        AcceptedSurvey previous = byId.put(duplicate.getId(), duplicate);\n        System.out.println(\"Previous count=\" + previous.getCount());\n        System.out.println(\"Stored count=\" + byId.get(\"SUR-901\").getCount());\n        System.out.println(\"Registry size=\" + byId.size());\n        if (byId.get(\"SUR-901\") != original) {\n            throw new AssertionError(\"Duplicate replaced original survey\");\n        }\n    }\n}",
    "te": "ముందు చిన్న trial fixture రాస్తున్నాం. Java source package CLI లో ఉన్నా file fixtures directory లోనే ఉంటుంది; normal production compile కి include చేయము. Map and LinkedHashMap java.util package నుంచి import చేస్తున్నాం. Full class hierarchy details later; ఇప్పుడు type-safe storage ఎలా declare చేయాలో చూద్దాం.\n\n```java\nMap<String, AcceptedSurvey> byId = new LinkedHashMap<>();\n```\n\nMap ఒక interface, అంటే operations contract. Angle brackets లో first argument key type String, second value type AcceptedSurvey. Variable ద్వారా compatible values మాత్రమే put చేయగలం; compiler types enforce చేస్తుంది. `new LinkedHashMap<>()` actual object allocate చేస్తుంది; diamond syntax <> declared types నుంచి compiler infer చేస్తుంది. LinkedHashMap hash-based lookup తో పాటు insertion order maintain చేస్తుంది.\n\nరెండు accepted objects create చేస్తున్నాం: ఇద్దరిదీ SUR-901 ID, original count 10, duplicate count 99. Metadata పరంగా రెండూ valid కావచ్చు; business identity మాత్రం same. `put(key, value)` absent key అయితే add, equal key already ఉంటే value replace చేస్తుంది; previous value return అవుతుంది. ఇక్కడ previous accepted object reference capture చేసి count print చేస్తున్నాం. Map size ఒకటే కనుక count ని మాత్రమే test చేస్తే bug miss అవుతుంది. చివర `byId.get(\"SUR-901\") != original` reference comparison ద్వారా original record retain అయ్యిందా check; false కావాల్సిన expression true అయితే AssertionError. ఇది intentional negative fixture. Actual output next.",
    "qs": [
      [
        375,
        "For an existing equal key, a HashMap locates the corresponding mapping using the key hash and equality and replaces its value; put returns the old value and the number of mappings does not increase. LinkedHashMap inherits this logical behavior. Our fixture visibly changes count 10 to 99 without changing size, so registration must not use unconditional put."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 179,
    "day": 13,
    "screen": "IntelliJ IDEA / OverwriteRegistryDraft.java",
    "questions": [
      {
        "id": 375,
        "code": "Q0375",
        "question": "What happens internally when you put a key into a HashMap that already exists?",
        "answer": "For an existing equal key, a HashMap locates the corresponding mapping using the key hash and equality and replaces its value; put returns the old value and the number of mappings does not increase. LinkedHashMap inherits this logical behavior. Our fixture visibly changes count 10 to 99 without changing size, so registration must not use unconditional put.",
        "day": 13,
        "step": 179,
        "action": "D013-A02",
        "status": "introduced",
        "evidence": "career/project/packaged/fixtures/OverwriteRegistryDraft.java"
      }
    ]
  },
  "D013-A03": {
    "time": "09:45",
    "app": "PowerShell",
    "domain": "Registry diagnostics",
    "path": "career/day-013/setup/01-reproduce-overwrite.ps1",
    "title": "Compile and expose the duplicate replacement defect",
    "body": "# Windows PowerShell guided replay (not executed); from career/project.\njavac -sourcepath packaged/src/main/java -d packaged/out packaged/fixtures/OverwriteRegistryDraft.java\n$LASTEXITCODE\njava -cp packaged/out com.atsj.survey.cli.OverwriteRegistryDraft\n$LASTEXITCODE",
    "te": "ఇప్పుడు draft compile/run చేద్దాం. Windows PowerShell guide లో `javac -sourcepath packaged/src/main/java -d packaged/out packaged/fixtures/OverwriteRegistryDraft.java`. -sourcepath dependency source classes ఎక్కడ search చేయాలో compiler కి చెబుతుంది; -d compiled class output root. Reference Linux machine standalone javac లేదు కాబట్టి JDK compiler module invoke చేశాం. Actual compile exit 0; compile-time type checks pass అయ్యాయి. అది business contract correct అని మాత్రం కాదు.\n\n```text\nPrevious count=10\nStored count=99\nRegistry size=1\nException in thread \"main\" java.lang.AssertionError: Duplicate replaced original survey\n```\n\njava -cp packaged/out fully qualified class run చేస్తే actual exit 1. Previous count 10 అంటే put existing mapping old value return చేసిందని అర్థం. Stored count 99 అంటే same key కి కొత్త reference set అయింది. Registry size 1 అంటే duplicate key map లో separate slot కాలేదు; overwrite జరిగింది. AssertionError line 19 points to our explicit contract check. Java Map itself incorrectly పనిచేయలేదు; మన chosen operation requirement కి wrong. BUG-013-A open at this step, editor change alone fix కాదు. Need insert-only semantics plus confirmation old count remains 10, new unique record accepted. Status indicator independent; quiet communication step లో panel open కాదు.\n\n```text\njava -m jdk.compiler/com.sun.tools.javac.Main -sourcepath packaged/src/main/java -d packaged/out packaged/fixtures/OverwriteRegistryDraft.java\n(No stdout/stderr)\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.cli.OverwriteRegistryDraft\nPrevious count=10\nStored count=99\nRegistry size=1\nException in thread \"main\" java.lang.AssertionError: Duplicate replaced original survey\n\tat com.atsj.survey.cli.OverwriteRegistryDraft.main(OverwriteRegistryDraft.java:19)\nExit code: 1\n```",
    "qs": [],
    "result": "[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -sourcepath packaged/src/main/java -d packaged/out packaged/fixtures/OverwriteRegistryDraft.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.cli.OverwriteRegistryDraft\nPrevious count=10\nStored count=99\nRegistry size=1\nException in thread \"main\" java.lang.AssertionError: Duplicate replaced original survey\n\tat com.atsj.survey.cli.OverwriteRegistryDraft.main(OverwriteRegistryDraft.java:19)\nExit code: 1",
    "verified": true,
    "step": 180,
    "day": 13,
    "screen": "PowerShell / 01-reproduce-overwrite.ps1",
    "questions": [],
    "responses": [
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -sourcepath packaged/src/main/java -d packaged/out packaged/fixtures/OverwriteRegistryDraft.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.cli.OverwriteRegistryDraft",
        "output": "Previous count=10\nStored count=99\nRegistry size=1\nException in thread \"main\" java.lang.AssertionError: Duplicate replaced original survey\n\tat com.atsj.survey.cli.OverwriteRegistryDraft.main(OverwriteRegistryDraft.java:19)",
        "exit": 1,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      }
    ]
  },
  "D013-A04": {
    "time": "10:10",
    "app": "IntelliJ IDEA",
    "domain": "Registry implementation",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/service/SurveyRegistry.java",
    "title": "Introduce typed, instance-owned LinkedHashMap storage",
    "body": "package com.atsj.survey.service;\n\nimport java.util.LinkedHashMap;\nimport java.util.List;\nimport java.util.Map;\nimport com.atsj.survey.domain.AcceptedSurvey;\n\npublic final class SurveyRegistry {\n    private final Map<String, AcceptedSurvey> byId = new LinkedHashMap<>();",
    "te": "ఇప్పుడు fixture lesson ని real service లో apply చేద్దాం. Registry class final అంటే ఇంకో class extend చేసి behavior మార్చలేం. Existing AcceptedSurvey final immutable value; registry మాత్రం mutable state owner. `private final Map<String, AcceptedSurvey> byId = new LinkedHashMap<>();` లో private callers direct map mutation చేయకుండా hide చేస్తుంది; final map reference ని మరో map కి reassign చేయనివ్వదు, entries change కావడం మాత్రం allowed. final reference అంటే immutable collection అని కాదు.\n\n```java\nprivate final Map<String, AcceptedSurvey> byId = new LinkedHashMap<>();\n```\n\nMap interface type గా field declare చేయడం వల్ల public code implementation details మీద depend కాదు. LinkedHashMap concrete implementation hash-based table తో entries insertion sequence track చేస్తుంది. Ordinary HashMap iteration order contract లేదు; sorted order కావాలంటే TreeMap వంటి option, మనకు registration sequence కావాలి. Hash-based lookup expected constant time under good hash distribution, but not guaranteed worst case; no benchmark ran today.\n\nGenerics అంటే compile-time type parameterization. String key కి int ఇవ్వడం లేదా AcceptedSurvey value స్థానంలో RouteDecision ఇవ్వడం compile issue. Retrieval కి manually cast చేయనవసరం లేదు. String immutable and equality content-based కాబట్టి same ID text stable key. Field static కాదు; ప్రతి new SurveyRegistry instance own map పొందుతుంది. Constructor explicitly define చేయలేదు కాబట్టి compiler default no-arg constructor ఇస్తుంది. Concurrent access safe కాదు; separate instances and memory lifetime tests later verify. Next insert policy.",
    "qs": [
      [
        428,
        "Generics parameterize a Java type with type arguments, providing compile-time type checking, type-safe retrieval without explicit casts and reusable code. Map<String, AcceptedSurvey> restricts keys and values to the intended types; <> lets the compiler infer type arguments from context."
      ],
      [
        299,
        "For data that fits in memory, LinkedHashMap is suitable when unique-key lookup is frequent and first insertion order must be preserved. Its hash-based lookup is expected constant time with well-distributed hashes; it uses extra memory for linked ordering, is not sorted and is not thread-safe. Large data beyond memory needs a different storage approach."
      ],
      [
        311,
        "A variable typed as an interface such as Map<String, AcceptedSurvey> can hold any compatible implementation, including LinkedHashMap. Calls use the common interface contract; choose the implementation for ordering/performance needs. Replacing implementations still requires respecting the business contract."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 181,
    "day": 13,
    "screen": "IntelliJ IDEA / SurveyRegistry.java",
    "questions": [
      {
        "id": 428,
        "code": "Q0428",
        "question": "What are the benefits of using Generics in Java?",
        "answer": "Generics parameterize a Java type with type arguments, providing compile-time type checking, type-safe retrieval without explicit casts and reusable code. Map<String, AcceptedSurvey> restricts keys and values to the intended types; <> lets the compiler infer type arguments from context.",
        "day": 13,
        "step": 181,
        "action": "D013-A04",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/service/SurveyRegistry.java"
      },
      {
        "id": 299,
        "code": "Q0299",
        "question": "You need to store large data, preserve insertion order and perform fast lookups. Which collection would you choose and why?",
        "answer": "For data that fits in memory, LinkedHashMap is suitable when unique-key lookup is frequent and first insertion order must be preserved. Its hash-based lookup is expected constant time with well-distributed hashes; it uses extra memory for linked ordering, is not sorted and is not thread-safe. Large data beyond memory needs a different storage approach.",
        "day": 13,
        "step": 181,
        "action": "D013-A04",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/service/SurveyRegistry.java"
      },
      {
        "id": 311,
        "code": "Q0311",
        "question": "How does polymorphism benefit the Java Collections Framework?",
        "answer": "A variable typed as an interface such as Map<String, AcceptedSurvey> can hold any compatible implementation, including LinkedHashMap. Calls use the common interface contract; choose the implementation for ordering/performance needs. Replacing implementations still requires respecting the business contract.",
        "day": 13,
        "step": 181,
        "action": "D013-A04",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/service/SurveyRegistry.java"
      }
    ]
  },
  "D013-A05": {
    "time": "10:40",
    "app": "IntelliJ IDEA",
    "domain": "Registry implementation",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/service/SurveyRegistry.java",
    "title": "Implement duplicate-safe registration with putIfAbsent",
    "body": "\n    public boolean register(AcceptedSurvey survey) {\n        if (survey == null) throw new IllegalArgumentException(\"MISSING_ACCEPTED_SURVEY\");\n        return byId.putIfAbsent(survey.getId(), survey) == null;\n    }",
    "te": "Draft bug కి direct correction ఇదే. Method declaration public boolean register(AcceptedSurvey survey) లో caller కి true/false result వస్తుంది; boolean success of registration only, raw survey validity already validated. Static కాదు, so method calls belong to one registry instance. Null object ఇచ్చినప్పుడు `survey == null` checks reference before getId; existing internal misuse convention ప్రకారం IllegalArgumentException with stable MISSING_ACCEPTED_SURVEY code. Day 12 checked external input contract ని ఇక్కడ మార్చట్లేదు.\n\n```java\npublic boolean register(AcceptedSurvey survey) {\n    if (survey == null) throw new IllegalArgumentException(\"MISSING_ACCEPTED_SURVEY\");\n    return byId.putIfAbsent(survey.getId(), survey) == null;\n}\n```\n\nStep-by-step: survey.getId() returns immutable String. putIfAbsent map లో key check చేస్తుంది. Absent అయితే supplied value associate చేసి prior value null return చేస్తుంది. Existing non-null mapping అయితే overwrite చేయకుండా existing value return చేస్తుంది. మన map never stores null values — null argument rejected, accepted factory ensures valid ID. కాబట్టి returned null అంటే exactly fresh registration. `== null` turns that result into boolean true. Existing value reference returned అయితే false. First record 10 stays; duplicate 99 rejected. Key comparison content-based, not object-reference identity.\n\nputIfAbsent అనే method name concurrency guarantee కాదు; LinkedHashMap single-threaded assumption లోనే use చేస్తున్నాం. Multiple threads కోసం future design different. Explicit update later method కావాలి; register silently replace చేయకూడదు. Bug status stays red until runtime proof.",
    "qs": [
      [
        361,
        "Immutable Map keys keep the equality and hashCode inputs stable after insertion. If fields used for equality/hashing change, lookup may fail even when the same object reference still exists in the map. String IDs are immutable and use content equality; the registry does not use mutable survey objects as keys."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 182,
    "day": 13,
    "screen": "IntelliJ IDEA / SurveyRegistry.java",
    "questions": [
      {
        "id": 361,
        "code": "Q0361",
        "question": "Why should we use immutable objects as keys in a Map?",
        "answer": "Immutable Map keys keep the equality and hashCode inputs stable after insertion. If fields used for equality/hashing change, lookup may fail even when the same object reference still exists in the map. String IDs are immutable and use content equality; the registry does not use mutable survey objects as keys.",
        "day": 13,
        "step": 182,
        "action": "D013-A05",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/service/SurveyRegistry.java"
      }
    ]
  },
  "D013-A06": {
    "time": "11:10",
    "app": "IntelliJ IDEA",
    "domain": "Registry implementation",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/service/SurveyRegistry.java",
    "title": "Add exact ID lookup and size without exposing storage",
    "body": "\n    public AcceptedSurvey find(String id) {\n        if (id == null || id.isBlank()) throw new IllegalArgumentException(\"INVALID_ID\");\n        return byId.get(id);\n    }\n\n    public int size() {\n        return byId.size();\n    }",
    "te": "Registration path సిద్ధమైంది. Next caller ఇచ్చిన ID ద్వారా already accepted survey ని retrieve చేయాలి. `public AcceptedSurvey find(String id)` return type object reference; return null for a valid but absent ID explicitly contract. Bad query (null or blank) vs normal missing key distinguish చెయ్యాలి.\n\n```java\npublic AcceptedSurvey find(String id) {\n    if (id == null || id.isBlank()) throw new IllegalArgumentException(\"INVALID_ID\");\n    return byId.get(id);\n}\npublic int size() {\n    return byId.size();\n}\n```\n\nShort-circuit ||: left condition true అయితే right evaluation skip అవుతుంది, so null ID మీద isBlank() call కాదు. Java String isBlank considers empty or whitespace-only. Exact ID policy: SUR-902 and sur-902 different. Nonblank spaces around ID are not trimmed. Normalization silently introduce చేస్తే previously distinct keys merge అయ్యే ప్రమాదం; later domain migration separate decision. String equality/comparison Map does based on equals and hashCode; even new String(\"SUR-902\") distinct reference అయినా same text mapping. No need loop through array.\n\nMap.get returns null for missing key; Map generally may allow null value too, but registry forbids null so ambiguity లేదు. Caller missing result check చేసి మాత్రమే getter call చేయాలి. size() current key-value mappings count, capacity కాదు. Neither method mutates map. Return original AcceptedSurvey reference safe because class immutable; we do not expose byId. Next list snapshot for ordered UI/reporting.",
    "qs": [
      [
        386,
        "In this ATSJ learning project the Map associates a stable String survey ID with an immutable AcceptedSurvey. register uses putIfAbsent to refuse duplicate IDs, find uses get for direct lookup, size counts mappings, and an ordered List snapshot supports display without exposing the mutable map."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 183,
    "day": 13,
    "screen": "IntelliJ IDEA / SurveyRegistry.java",
    "questions": [
      {
        "id": 386,
        "code": "Q0386",
        "question": "What's the usage of Map in your project?",
        "answer": "In this ATSJ learning project the Map associates a stable String survey ID with an immutable AcceptedSurvey. register uses putIfAbsent to refuse duplicate IDs, find uses get for direct lookup, size counts mappings, and an ordered List snapshot supports display without exposing the mutable map.",
        "day": 13,
        "step": 183,
        "action": "D013-A06",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/service/SurveyRegistry.java"
      }
    ]
  },
  "D013-A07": {
    "time": "11:40",
    "app": "IntelliJ IDEA",
    "domain": "Registry implementation",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/service/SurveyRegistry.java",
    "title": "Return an independent unmodifiable ordered List snapshot",
    "body": "\n    public List<AcceptedSurvey> snapshot() {\n        return List.copyOf(byId.values());\n    }\n}",
    "te": "Map లో lookup efficient కానీ report లో records first registration order లో iterate చేయాలి. Public byId return చేస్తే caller put/remove చేసి invariants bypass చేయగలడు. byId.values() కూడా live view: map మారితే view కూడా మారుతుంది; operations through values view potentially remove mappings. మన caller కి stable read-only point-in-time list ఇవ్వాలి.\n\n```java\npublic List<AcceptedSurvey> snapshot() {\n    return List.copyOf(byId.values());\n}\n```\n\nList<AcceptedSurvey> అంటే indexed ordered sequence; get(0) first element, size() number of elements. Unlike map, List duplicate elements allow (our source unique IDs). List.copyOf static factory Java 10+ accepts a Collection. Map.values() Collection of values in LinkedHashMap insertion order. copyOf creates unmodifiable list containing element references in that iteration order. Caller list.add/remove/set attempt చేస్తే UnsupportedOperationException. Map later new record register చేసినా old list membership/size change కాదు. This is a shallow snapshot, not deep cloning: AcceptedSurvey immutable fields so reference share safe. Null elements copyOf rejects; our registry never inserts null.\n\nOrder means defined sequence, not necessarily sorted. Register SUR-902 then SUR-901, list should stay 902 then 901. Sorting by ID requirement future independent. LinkedHashMap stores ordered entry links in addition to hash structure; HashMap alone doesn't guarantee traversal order. Snapshot construction iterates all elements, cost linear in size, so don't call per single lookup. Tests check old snapshot independent and modification rejected.",
    "qs": [
      [
        307,
        "An ordered collection has a defined traversal sequence, such as first insertion order in a LinkedHashMap. A sorted collection imposes a comparison order, such as key order in a TreeMap. Registering SUR-902 before SUR-901 demonstrates insertion order is not alphabetical sorting."
      ],
      [
        362,
        "HashMap does not promise an iteration sequence. LinkedHashMap maintains a linked order among its entries in addition to the hash table, normally preserving insertion order (or access order when explicitly configured). This registry uses the default insertion ordering."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 184,
    "day": 13,
    "screen": "IntelliJ IDEA / SurveyRegistry.java",
    "questions": [
      {
        "id": 307,
        "code": "Q0307",
        "question": "What is the difference between a Sorted Collection and an Ordered Collection?",
        "answer": "An ordered collection has a defined traversal sequence, such as first insertion order in a LinkedHashMap. A sorted collection imposes a comparison order, such as key order in a TreeMap. Registering SUR-902 before SUR-901 demonstrates insertion order is not alphabetical sorting.",
        "day": 13,
        "step": 184,
        "action": "D013-A07",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/service/SurveyRegistry.java"
      },
      {
        "id": 362,
        "code": "Q0362",
        "question": "Why is HashMap not ordered like LinkedHashMap?",
        "answer": "HashMap does not promise an iteration sequence. LinkedHashMap maintains a linked order among its entries in addition to the hash table, normally preserving insertion order (or access order when explicitly configured). This registry uses the default insertion ordering.",
        "day": 13,
        "step": 184,
        "action": "D013-A07",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/service/SurveyRegistry.java"
      }
    ]
  },
  "D013-A08": {
    "time": "13:00",
    "app": "IntelliJ IDEA",
    "domain": "Registry workflow",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/cli/RegistryDemo.java",
    "title": "Exercise unique and duplicate registration by ID",
    "body": "package com.atsj.survey.cli;\n\nimport java.util.List;\nimport com.atsj.survey.domain.AcceptedSurvey;\nimport com.atsj.survey.domain.SurveyRecord;\nimport com.atsj.survey.service.SurveyRegistry;\n\npublic class RegistryDemo {\n    public static void main(String[] args) {\n        SurveyRegistry registry = new SurveyRegistry();\n        AcceptedSurvey original = AcceptedSurvey.from(new SurveyRecord(\"SUR-902\", 10, 100L, 0, 0));\n        AcceptedSurvey second = AcceptedSurvey.from(new SurveyRecord(\"SUR-901\", 20, 200L, 0, 0));\n        AcceptedSurvey duplicate = AcceptedSurvey.from(new SurveyRecord(\"SUR-902\", 99, 990L, 0, 0));\n\n        System.out.println(\"Register SUR-902=\" + registry.register(original));\n        System.out.println(\"Register SUR-901=\" + registry.register(second));\n        System.out.println(\"Duplicate SUR-902=\" + registry.register(duplicate));\n        System.out.println(\"Stored count=\" + registry.find(new String(\"SUR-902\")).getCount());",
    "te": "Service implementation complete; now caller-facing scenario. New independent RegistryDemo builds one instance and three AcceptedSurvey objects through existing factory. Counts 10,20,99 all valid metadata. Notice first ID SUR-902 then SUR-901; intentionally nonalphabetical so insertion vs sorting observable. Third duplicate uses same SUR-902 but count 99, same identity from Map viewpoint though separate object.\n\n```java\nSystem.out.println(\"Register SUR-902=\" + registry.register(original));\nSystem.out.println(\"Register SUR-901=\" + registry.register(second));\nSystem.out.println(\"Duplicate SUR-902=\" + registry.register(duplicate));\nSystem.out.println(\"Stored count=\" + registry.find(new String(\"SUR-902\")).getCount());\n```\n\nEach line first evaluate argument expression, register once and returned boolean concatenate with label then print. Predict true, true, false. In last line new String used only as explicit demonstration distinct object reference and identical text. Map equality matches original ID based on content; getCount 10 should be retained. In everyday code string literal enough; no need new String allocation. Chained getter safe here because earlier successfully registered; arbitrary lookup requires null guard.\n\nNo DB/queue or actual survey processing; valid immutable metadata in memory only. Day 12 intake facade still exists unchanged. CLI just starts with accepted data rather than duplicating parser logic. Next illustrate missing query and snapshot.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 185,
    "day": 13,
    "screen": "IntelliJ IDEA / RegistryDemo.java",
    "questions": []
  },
  "D013-A09": {
    "time": "13:25",
    "app": "IntelliJ IDEA",
    "domain": "Registry workflow",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/cli/RegistryDemo.java",
    "title": "Compare a missing lookup and an earlier snapshot to new registry state",
    "body": "\n        AcceptedSurvey missing = registry.find(\"SUR-999\");\n        System.out.println(\"Missing SUR-999=\" + (missing == null));\n        List<AcceptedSurvey> before = registry.snapshot();\n        AcceptedSurvey third = AcceptedSurvey.from(new SurveyRecord(\"SUR-903\", 30, 300L, 0, 0));\n        registry.register(third);\n        System.out.println(\"Snapshot size=\" + before.size() + \" Registry size=\" + registry.size());\n        for (AcceptedSurvey survey : registry.snapshot()) {\n            System.out.println(survey.getId() + \" count=\" + survey.getCount());\n        }\n    }\n}",
    "te": "ఇప్పుడు a valid ID that's not registered test చేస్తున్నాం. `AcceptedSurvey missing = registry.find(\"SUR-999\");` null return normal absence. `(missing == null)` boolean check true; getter call చేయకూడదు. Parentheses important: + string concatenation precedence same expression లో higher than equality; parentheses force boolean evaluation before print.\n\n```java\nList<AcceptedSurvey> before = registry.snapshot();\nAcceptedSurvey third = AcceptedSurvey.from(new SurveyRecord(\"SUR-903\", 30, 300L, 0, 0));\nregistry.register(third);\nSystem.out.println(\"Snapshot size=\" + before.size() + \" Registry size=\" + registry.size());\n```\n\nbefore variable holds earlier unmodifiable list point-in-time 2 records. Third valid distinct ID append, map size 3. before size stays 2, new snapshot size 3. We call snapshot again inside enhanced for; expression evaluated once for loop's iterable, not per element. Each iteration survey variable holds reference to AcceptedSurvey; getter values print ID and count. Since LinkedHashMap insertion order, expected output 902,901,903. 902 count still 10. If snapshot were live view, before size would become 3; if caller could modify our map invariant would leak. This scenario shows both. The output here is prediction until next actual command; tests later verify mutation refused and separate instance state.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 186,
    "day": 13,
    "screen": "IntelliJ IDEA / RegistryDemo.java",
    "questions": []
  },
  "D013-A10": {
    "time": "13:50",
    "app": "PowerShell",
    "domain": "Registry diagnostics",
    "path": "career/day-013/setup/02-run-registry.ps1",
    "title": "Execute the corrected duplicate-safe registry flow",
    "body": "# Windows PowerShell guided replay (not executed); from career/project.\njavac -d packaged/out (Get-ChildItem packaged/src/main/java -Recurse -Filter *.java).FullName\n$LASTEXITCODE\njava -cp packaged/out com.atsj.survey.cli.RegistryDemo\n$LASTEXITCODE",
    "te": "ఇప్పుడు source changes exact run తో verify చేద్దాం. PowerShell guide Get-ChildItem packaged/src/main/java -Recurse -Filter *.java collects Java source files; .FullName list passes paths to javac. Linux command uses shell wildcard per package; JDK compiler module actual available. -d packaged/out compiles all domain/service/error/CLI source into package folders; fixtures excluded. No output plus exit 0 indicates compile succeeded.\n\nActual RegistryDemo run exit 0. Register SUR-902=true, Register SUR-901=true, Duplicate SUR-902=false, Stored count=10. Previous fixture stored 99 and threw AssertionError; now first accepted object retained and second unique record present. BUG-013-A verified FIXED here — no future leakage into earlier steps. Missing SUR-999=true means null result, not a fabricated record. Snapshot size=2 Registry size=3 confirms separate snapshot membership. Output ID order SUR-902, SUR-901, SUR-903, values 10,20,30. This is observed actual response, not expected placeholder.\n\nBut successful demo alone doesn't prove complete contract. It doesn't cover blank/null lookup, null registration, caller list modification, separate instances. So next tests cover these exact distinct requirements. No benchmark for lookup performance or concurrency implied.\n\n```text\njava -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java packaged/src/main/java/com/atsj/survey/error/*.java packaged/src/main/java/com/atsj/survey/cli/*.java\n(No stdout/stderr)\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.cli.RegistryDemo\nRegister SUR-902=true\nRegister SUR-901=true\nDuplicate SUR-902=false\nStored count=10\nMissing SUR-999=true\nSnapshot size=2 Registry size=3\nSUR-902 count=10\nSUR-901 count=20\nSUR-903 count=30\nExit code: 0\n```",
    "qs": [],
    "result": "[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java packaged/src/main/java/com/atsj/survey/error/*.java packaged/src/main/java/com/atsj/survey/cli/*.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.cli.RegistryDemo\nRegister SUR-902=true\nRegister SUR-901=true\nDuplicate SUR-902=false\nStored count=10\nMissing SUR-999=true\nSnapshot size=2 Registry size=3\nSUR-902 count=10\nSUR-901 count=20\nSUR-903 count=30\nExit code: 0",
    "verified": true,
    "step": 187,
    "day": 13,
    "screen": "PowerShell / 02-run-registry.ps1",
    "questions": [],
    "responses": [
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java packaged/src/main/java/com/atsj/survey/error/*.java packaged/src/main/java/com/atsj/survey/cli/*.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.cli.RegistryDemo",
        "output": "Register SUR-902=true\nRegister SUR-901=true\nDuplicate SUR-902=false\nStored count=10\nMissing SUR-999=true\nSnapshot size=2 Registry size=3\nSUR-902 count=10\nSUR-901 count=20\nSUR-903 count=30",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      }
    ]
  },
  "D013-A11": {
    "time": "14:15",
    "app": "IntelliJ IDEA",
    "domain": "Registry verification",
    "path": "career/project/packaged/src/test/java/com/atsj/survey/service/SurveyRegistryTest.java",
    "title": "Define registry assertions and valid-survey fixture helper",
    "body": "package com.atsj.survey.service;\n\nimport java.util.List;\nimport com.atsj.survey.domain.AcceptedSurvey;\nimport com.atsj.survey.domain.SurveyRecord;\n\npublic class SurveyRegistryTest {\n    private static int passed;\n\n    private static void check(boolean condition, String label) {\n        if (!condition) throw new AssertionError(label);\n        passed++;\n        System.out.println(\"PASS \" + label);\n    }\n\n    private static AcceptedSurvey survey(String id, int count) {\n        return AcceptedSurvey.from(new SurveyRecord(id, count, 100L, 0, 0));\n    }\n",
    "te": "Day 12 లో test helper pattern established; same style use చేస్తున్నాం. `private static int passed;` class-level count initialized zero by Java. check(condition,label) false అయితే AssertionError throws; true అయితే passed++ followed by PASS label. Unlike Java assert keyword, this check active regardless of -ea. Previous tests unchanged; new separate class.\n\n```java\nprivate static AcceptedSurvey survey(String id, int count) {\n    return AcceptedSurvey.from(new SurveyRecord(id, count, 100L, 0, 0));\n}\n```\n\nHelper method test input creation concise చేస్తుంది; no duplicated validation or fake bypass. Parameters id/count vary; bytes, coordinates constant valid. Calls factory which returns immutable accepted object only after existing validation. Test data helper isn't production API. Main test creates one fresh registry and starts empty. Core duplicate test separate equal String via new allocation; compare original reference and count. Why both? Size alone didn't catch overwrite in negative fixture. Reference identity demonstrates original not just a different object with same fields; count demonstrates meaningful value preservation. We'll explicitly compare queried values to ensure exact contract and boundaries rather than many redundant checks.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 188,
    "day": 13,
    "screen": "IntelliJ IDEA / SurveyRegistryTest.java",
    "questions": []
  },
  "D013-A12": {
    "time": "14:40",
    "app": "IntelliJ IDEA",
    "domain": "Registry verification",
    "path": "career/project/packaged/src/test/java/com/atsj/survey/service/SurveyRegistryTest.java",
    "title": "Test ID-value equality, duplicate preservation and invalid lookup inputs",
    "body": "    public static void main(String[] args) {\n        SurveyRegistry registry = new SurveyRegistry();\n        check(registry.size() == 0 && registry.snapshot().isEmpty(), \"empty registry\");\n        AcceptedSurvey first = survey(\"SUR-902\", 10);\n        AcceptedSurvey second = survey(\"SUR-901\", 20);\n        check(registry.register(first), \"first registration\");\n        check(registry.register(second), \"second registration\");\n        check(!registry.register(survey(new String(\"SUR-902\"), 99)), \"duplicate refused by ID value\");\n        check(registry.size() == 2, \"duplicate leaves size unchanged\");\n        check(registry.find(new String(\"SUR-902\")) == first, \"original reference retained\");\n        check(registry.find(\"SUR-902\").getCount() == 10, \"original metadata retained\");\n        check(registry.find(\"SUR-999\") == null, \"missing valid ID\");\n        check(registry.find(\"sur-902\") == null, \"case-sensitive lookup\");\n        check(registry.find(\" SUR-902 \") == null, \"no silent trimming\");\n        check(new SurveyRegistry().size() == 0, \"separate registry instance\");\n\n        try {\n            registry.register(null);\n            throw new AssertionError(\"Expected missing accepted survey\");\n        } catch (IllegalArgumentException e) {\n            check(\"MISSING_ACCEPTED_SURVEY\".equals(e.getMessage()), \"null survey rejected\");\n        }\n        for (String id : new String[]{null, \"\", \" \"}) {\n            try {\n                registry.find(id);\n                throw new AssertionError(\"Expected invalid ID\");\n            } catch (IllegalArgumentException e) {\n                check(\"INVALID_ID\".equals(e.getMessage()), \"invalid lookup ID: \" + String.valueOf(id));\n            }\n        }\n",
    "te": "Now first main segment. Empty size==0 and snapshot.isEmpty() both expected before inserts. First/second registrations return true. `!registry.register(survey(new String(\"SUR-902\"), 99))` uses unary ! to invert boolean: test true only if duplicate returns false. Next size==2 checks not added extra mapping; `registry.find(new String(\"SUR-902\")) == first` checks original object identity; getCount==10 checks original metadata. Distinct tests target earlier bug not arbitrary count.\n\nMissing \"SUR-999\" returns null. Lowercase and surrounding spaces query returns null because we deliberately didn't normalize. New SurveyRegistry size 0 confirms per-instance map, not static shared. Null registration expected IllegalArgumentException with MISSING_ACCEPTED_SURVEY. If register unexpectedly returns, immediately throw AssertionError; catch IllegalArgumentException doesn't catch assertion. Same negative-contract pattern Day 12.\n\n```java\nfor (String id : new String[]{null, \"\", \" \"}) {\n    try {\n        registry.find(id);\n        throw new AssertionError(\"Expected invalid ID\");\n    } catch (IllegalArgumentException e) {\n        check(\"INVALID_ID\".equals(e.getMessage()), \"invalid lookup ID: \" + String.valueOf(id));\n    }\n}\n```\n\nnew String[]{...} inline array three separate boundary values, not new String constructor. String.valueOf(id) handles null by printable \"null\"; empty/space output visually blank by design, actual preserved. Catch confirms exact code. Valid missing ID returns null vs malformed query throws, intentional distinction. No defect chips for expected negative validations.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 189,
    "day": 13,
    "screen": "IntelliJ IDEA / SurveyRegistryTest.java",
    "questions": []
  },
  "D013-A13": {
    "time": "15:05",
    "app": "IntelliJ IDEA",
    "domain": "Registry verification",
    "path": "career/project/packaged/src/test/java/com/atsj/survey/service/SurveyRegistryTest.java",
    "title": "Test list ordering, snapshot isolation and mutation rejection",
    "body": "        List<AcceptedSurvey> before = registry.snapshot();\n        check(before.get(0) == first && before.get(1) == second, \"insertion order not sorted\");\n        AcceptedSurvey third = survey(\"SUR-903\", 30);\n        check(registry.register(third), \"registration after rejected inputs\");\n        check(before.size() == 2 && registry.size() == 3, \"snapshot independent of later additions\");\n        check(registry.snapshot().get(2) == third, \"new snapshot includes third survey\");\n        try {\n            before.add(third);\n            throw new AssertionError(\"Expected unmodifiable snapshot\");\n        } catch (UnsupportedOperationException e) {\n            check(true, \"snapshot mutation refused\");\n        }\n        check(before.size() == 2 && registry.size() == 3, \"failed mutation leaves state unchanged\");\n        System.out.println(passed + \" checks passed\");\n    }\n}",
    "te": "Remaining contract: List snapshot unmodifiable and independent. First snapshot position checks `before.get(0) == first && before.get(1) == second`: zero-based indexing, test exact insertion order rather than just contains. After valid third register returns true, both old and current counts compare. Then fresh snapshot.get(2) is third. This shows rejected items did not poison registry.\n\n```java\ntry {\n    before.add(third);\n    throw new AssertionError(\"Expected unmodifiable snapshot\");\n} catch (UnsupportedOperationException e) {\n    check(true, \"snapshot mutation refused\");\n}\n```\n\nList interface has add method; compiler allows call based on interface, runtime concrete immutable implementation rejects operation. UnsupportedOperationException is unchecked; expected contract outcome, not bug. check(true...) only executed in matching catch; if add succeeds AssertionError fails test, not swallowed. Finally size assertions verify registry and snapshot unaffected after failed operation. Exception type tests exact behavioral expectation without relying on exception message (can vary across implementations). List.copyOf references not deep clones; AcceptedSurvey immutable makes that safe under today's domain. Print passed count only if all checks completed. Next real compilation and run verifies all 21 checks or exposes failures.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 190,
    "day": 13,
    "screen": "IntelliJ IDEA / SurveyRegistryTest.java",
    "questions": []
  },
  "D013-A14": {
    "time": "15:30",
    "app": "PowerShell",
    "domain": "Registry verification",
    "path": "career/day-013/setup/03-registry-tests.ps1",
    "title": "Compile and run all registry contract assertions",
    "body": "# Windows PowerShell guided replay (not executed); from career/project.\njavac -cp packaged/out -d packaged/out (Get-ChildItem packaged/src/test/java -Recurse -Filter *.java).FullName\n$LASTEXITCODE\njava -cp packaged/out com.atsj.survey.service.SurveyRegistryTest\n$LASTEXITCODE",
    "te": "Main code already compiled, now test files compile against packaged/out using -cp packaged/out. -d packaged/out output directory same classpath root for executing tests. Linux reference command includes all packaged service tests; Windows script guided only. Compile output silent exit 0. java -cp packaged/out com.atsj.survey.service.SurveyRegistryTest invokes main. Actual output shows 21 checks passed, exit 0, every PASS label visible.\n\nObserve duplicate refused by ID value, duplicate size unchanged, original reference and metadata retained. Normal absent valid ID, case-sensitive comparison, no trimming, separate instance checks all passed. Three invalid lookup cases output null/empty/space — empty line tail is actual value not missing evidence. Snapshot tests show insertion not sorted, old list independent of later additions, new list includes new record. UnsupportedOperationException caught deliberately and post-mutation state unchanged.\n\nThis confirms our local single-threaded contract, not learner mastery or persistence. Registry doesn't mutate AcceptedSurvey, doesn't alter RoutePolicy or external checked facade. Need regressions to assert those earlier packages and flat lessons still build/run; this is compatibility, not duplicate lesson content.\n\n```text\njava -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/*.java\n(No stdout/stderr)\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.service.SurveyRegistryTest\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\nExit code: 0\n```",
    "qs": [],
    "result": "[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/*.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.service.SurveyRegistryTest\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\nExit code: 0",
    "verified": true,
    "step": 191,
    "day": 13,
    "screen": "PowerShell / 03-registry-tests.ps1",
    "questions": [],
    "responses": [
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/*.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.service.SurveyRegistryTest",
        "output": "PASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      }
    ]
  },
  "D013-A15": {
    "time": "15:55",
    "app": "PowerShell",
    "domain": "Registry verification",
    "path": "career/day-013/setup/04-regression.ps1",
    "title": "Re-run packaged and historical core Java regression suites",
    "body": "# Windows PowerShell guided replay (not executed); from career/project.\njava -cp packaged/out com.atsj.survey.service.RoutingServiceTest\n$LASTEXITCODE\njava -cp packaged/out com.atsj.survey.service.ExternalIntakeServiceTest\n$LASTEXITCODE\njavac -d out (Get-ChildItem src -Filter *.java).FullName\n$LASTEXITCODE\nforeach ($test in @(\"AcceptedSurveyTest\", \"BatchSubmissionTest\", \"FullSurveyBatchTest\", \"RoutePolicyTest\", \"SubmissionTest\", \"SurveyBatchTest\", \"SurveyValidationTest\", \"TypedSubmissionTest\")) {\n    java -cp out $test\n    $LASTEXITCODE\n}",
    "te": "Day 13 added new service and demo only; no original source class changed. అయినప్పటికీ older systems compile with today additions, so run both packaged suites. RoutingServiceTest 11 checks, ExternalIntakeServiceTest 19 checks; actual outputs confirm route/threshold and checked codes/cause chains preserved.\n\nNext historical flat sources compile independently using -d out src/*.java. We deliberately don't mix package classpath roots. PowerShell guide foreach ($test in @(…)) iterates class-name strings and executes java -cp out $test; $LASTEXITCODE previous command return. Linux reference used separate commands so exact stdout and exit available for each. All eight historical programs run: AcceptedSurveyTest 12, BatchSubmissionTest 12, FullSurveyBatchTest 10, RoutePolicyTest 12, SubmissionTest 10, SurveyBatchTest 9, SurveyValidationTest 12, TypedSubmissionTest 17; all exit 0. Total 94 historical + 30 packaged = 124 previous checks; 21 new = 145 passing assertions. One intentional overwrite fixture exit 1 stays separate, not a failing release test. Real build tooling pending, reference compiler module execution today only.\n\nActual complete command-by-command output is visible in the terminal panel, including both packaged suites and eight historical test programs.",
    "qs": [],
    "result": "[Verified reference]\njava -cp packaged/out com.atsj.survey.service.RoutingServiceTest\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.service.ExternalIntakeServiceTest\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\nExit code: 0\n\n[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -d out src/*.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out AcceptedSurveyTest\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out BatchSubmissionTest\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out FullSurveyBatchTest\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out RoutePolicyTest\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out SubmissionTest\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out SurveyBatchTest\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out SurveyValidationTest\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out TypedSubmissionTest\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nExit code: 0",
    "verified": true,
    "step": 192,
    "day": 13,
    "screen": "PowerShell / 04-regression.ps1",
    "questions": [],
    "responses": [
      {
        "command": "java -cp packaged/out com.atsj.survey.service.RoutingServiceTest",
        "output": "PASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.service.ExternalIntakeServiceTest",
        "output": "PASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -d out src/*.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out AcceptedSurveyTest",
        "output": "PASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out BatchSubmissionTest",
        "output": "PASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out FullSurveyBatchTest",
        "output": "PASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out RoutePolicyTest",
        "output": "PASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out SubmissionTest",
        "output": "PASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out SurveyBatchTest",
        "output": "PASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out SurveyValidationTest",
        "output": "PASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out TypedSubmissionTest",
        "output": "PASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      }
    ]
  },
  "D013-A16": {
    "time": "16:25",
    "app": "Workspace",
    "domain": "Registry verification",
    "path": "career/day-013/02-practice.md",
    "title": "Practice collection selection and state traces independently",
    "body": "# Independent practice\n1. Register three accepted records in nonalphabetical ID order. Predict and then confirm the snapshot order.\n2. Create a new accepted record with the same ID text but a different image count, using new String for the ID. Confirm register returns false, original count and size are unchanged.\n3. Retrieve a missing exact ID, then try null and blank lookup inputs separately. Explain the difference.\n4. Take a snapshot, register another record and compare both sizes. Attempt snapshot.add and handle the expected UnsupportedOperationException; verify registry state.\n5. In an isolated draft replace putIfAbsent with put and reproduce the overwrite; restore the original implementation and rerun the assertions. Explain why this is not an explicit update.",
    "te": "ఇప్పుడు replay చూసినంత మాత్రానికి experience tick చేయకండి. మీ own temporary scenario build చేయాలి. First register IDs in reverse alphabetical order, predict each true/false, list membership sequence. Then new String with same text and changed count, predict false and original value retained, run and compare. Explain why put would overwrite even if size unchanged. Debugger లేకుండా map state table draw చేయండి: each operation key → value and prior return.\n\nLookup missing valid ID vs null/blank: first gives null, next cases exception. Why no null dereference in short-circuit? Snapshot before/after new record check, then try add expecting UnsupportedOperationException; if you want mutable local working list you could make a separate copy with ArrayList in future, don't modify registry by returning its map. Tie this to encapsulation prior days.\n\nIsolated fixture change putIfAbsent to put, reproduce actual incorrect state; restore original and rerun tests. Never edit saved previous source/replay blocks. These are independent exercises; outputs must be your actual run. Not auto-mastered. If confused, revisit specific code block and terminal evidence rather than memorizing definitions.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 193,
    "day": 13,
    "screen": "Workspace / 02-practice.md",
    "questions": []
  },
  "D013-A17": {
    "time": "17:00",
    "app": "Workspace",
    "domain": "Registry design",
    "path": "career/day-013/03-handover.md",
    "title": "Record registry acceptance evidence and next engineering assignment",
    "body": "# Day 013 handover\nSingle-threaded per-instance in-memory registry for immutable AcceptedSurvey values, keyed by exact String ID.\nDuplicate registration refuses replacement, lookup returns null for missing valid ID, null/blank input is rejected.\nRegistration order is retained; returned List snapshots are unmodifiable and independent of later inserts.\nNo external intake contract change; previous APIs and reference behavior remain intact.\nM07 collections component has additional evidence; interfaces, value equality and file input remain outstanding.\nM08 full registry milestone stays planned pending explicit update behavior and phase prerequisites.\nNext: explicit update semantics, ID and value equality contracts; no silent replacement.\nLearner assessment pending.",
    "te": "ఈరోజు end-to-end chain గుర్తు పెట్టుకోండి. Raw SurveyRecord validated into immutable AcceptedSurvey previous days. Today persistent storage కాదు, object registry in memory. Map keyed by String ID gives direct lookup. Negative draft ordinary put overwrote count 10 to 99; state contract violation captured actual exit 1. Then private LinkedHashMap, putIfAbsent for insert-only, exact get, size and immutable List snapshot. Corrected demo exit 0 confirms duplicate false and stored count 10, insertion sequence and snapshot size difference.\n\n```text\nRegistry size=3 / earlier snapshot size=2\nNew registry tests: 21 passed\nPrevious reference checks: 124 passed\nTotal: 145 passed\n```\n\nM07 core-domain collections evidence added, milestone still in progress (interfaces, equality and file input remain). Full M08 registry includes explicit update and phase prerequisites; still planned. No actual production DB or queue, single-threaded memory only. Next explicit update by ID and equals/hashCode/value semantics: register should never quietly change an existing record; update must declare behavior when missing and preserve order. Learner assessment still pending. Check My Experience only after independently demonstrating tasks and explaining the output. Handover evidence exact commands retained in VERIFICATION.md.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 194,
    "day": 13,
    "screen": "Workspace / 03-handover.md",
    "questions": []
  },
  "D014-A01": {
    "time": "09:00",
    "app": "Workspace",
    "domain": "Update contract",
    "path": "career/day-014/01-contract.md",
    "title": "Define update-only behavior and distinguish registry identity from value equality",
    "body": "# Day 014 — Explicit update and value-equality contract\nRegistry identity: exact case-sensitive ID; register remains insert-only.\nUpdate: replace the existing accepted value for its own ID; return false if absent; reject null; never insert, rename or reorder.\nReplacement is a new immutable AcceptedSurvey; old snapshots retain their previous object values.\nValue equality: compare ID, count, bytes, latitude and longitude; same ID alone is not equal metadata.\nUse Double.compare for coordinates (signed zeros distinct); accepted validation already rejects non-finite values.\nEqual objects must have equal hash codes; unequal objects may collide. No persistence or concurrent write guarantee.",
    "te": "నిన్న మనం registry కి `register` contract పెట్టాం. ID ఇప్పటికే ఉంటే false రావాలి, original record change కాకూడదు. ఇప్పుడు తప్పుగా submit అయిన image count ని authorized correction ద్వారా మార్చాలని అనుకుందాం. అదే register మళ్లీ వాడితే నిన్నటి protection పోతుంది. అందుకే రెండు actions కి వేర్వేరు meaning: register అంటే కొత్త ID, update అంటే ఉన్న ID కి మాత్రమే replacement. ID లేకపోతే false, null replacement అయితే explicit exception. ID ని rename చేయడం, కొత్త record insert చేయడం ఈ method పని కాదు.\n\nConcrete trace: SUR-1402 count 10, SUR-1401 count 20. Correction లో SUR-1402 count 12 వస్తే registry order [SUR-1402, SUR-1401] అలాగే ఉండాలి, size 2 ఉండాలి. గత snapshot లో count 10 కనిపించాలి; latest snapshot లో 12. ఇది ఎందుకు possible? AcceptedSurvey immutable; పాత object fields మార్చకుండా కొత్త accepted object reference ని map లో పెడతాం.\n\nఇంకో difference: ID domain identity; రెండు surveys ID ఒకటే అయినా మొత్తం metadata ఒకేలా ఉండాల్సిన అవసరం లేదు. Value equality కోసం ID, count, bytes, latitude, longitude ఐదూ compare చేస్తాం. Coordinates కి exact Double.compare; 0.0, -0.0 distinct అని explicit policy. Hash code కూడా అదే fields. ఇది persistence, optimistic locking, thread safety కాదు. ఈ contract ప్రకారం ముందుగా existing equality behavior ని test చేద్దాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 195,
    "day": 14,
    "screen": "Workspace / 01-contract.md",
    "questions": []
  },
  "D014-A02": {
    "time": "09:25",
    "app": "IntelliJ IDEA",
    "domain": "Equality diagnostics",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/cli/EqualityDemo.java",
    "title": "Build a value-equality probe with independent objects and a HashSet",
    "body": "package com.atsj.survey.cli;\n\nimport java.util.HashSet;\nimport java.util.Set;\nimport com.atsj.survey.domain.AcceptedSurvey;\nimport com.atsj.survey.domain.SurveyRecord;\n\npublic class EqualityDemo {\n    public static void main(String[] args) {\n        AcceptedSurvey first = AcceptedSurvey.from(new SurveyRecord(\"SUR-1401\", 10, 100L, 0, 0));\n        AcceptedSurvey copy = AcceptedSurvey.from(new SurveyRecord(new String(\"SUR-1401\"), 10, 100L, 0, 0));\n        AcceptedSurvey changed = AcceptedSurvey.from(new SurveyRecord(\"SUR-1401\", 12, 120L, 0, 0));\n        Set<AcceptedSurvey> values = new HashSet<>();\n        values.add(first);\n        values.add(copy);\n        System.out.println(\"Same reference=\" + (first == copy));\n        System.out.println(\"Same metadata=\" + first.equals(copy));\n        System.out.println(\"Changed metadata equal=\" + first.equals(changed));\n        System.out.println(\"Distinct values=\" + values.size());\n        if (!first.equals(copy) || values.size() != 1) {\n            throw new AssertionError(\"Equal survey metadata must behave as one value\");\n        }\n        System.out.println(\"Changed value added=\" + values.add(changed));\n        System.out.println(\"Distinct values after change=\" + values.size());\n    }\n}",
    "te": "ఇప్పుడు same ID ఉన్న రెండు independent objects తయారు చేద్దాం. `AcceptedSurvey.from(new SurveyRecord(...))` factory ద్వారా first, copy వస్తాయి. copy ID కి `new String(\"SUR-1401\")` intentionally వాడుతున్నాం: characters same, String reference వేరు. SurveyRecord కూడా వేరు, AcceptedSurvey కూడా వేరు. changed అనే third object లో ID అదే కానీ count 12, bytes 120. `first == copy` object references compare చేస్తుంది; both references ఒకే object కి point చేస్తేనే true. `first.equals(copy)` method call — class custom implementation ఇచ్చిందా లేదా అనేదానిపై result ఆధారపడుతుంది. Object నుండి inherited default equals reference identity ఆధారంగా పనిచేస్తుంది.\n\n```java\nSet<AcceptedSurvey> values = new HashSet<>();\nvalues.add(first);\nvalues.add(copy);\n```\n\nSet అంటే duplicate elements ఉండకూడదనే collection contract. HashSet hash-based implementation; insertion order promise చేయదు. Generic type వల్ల AcceptedSurvey values మాత్రమే. `add` return boolean: member కొత్తగా చేరితే true; equivalent value ఉంటే false. HashSet కి logical equivalence తెలుసుకోవడానికి class equality/hashing అవసరం. `size()` distinct membership count.\n\nచివరి if లో `!` boolean invert, `||` either condition true అయితే assertion error. Same metadata equality false లేదా size 1 కాకపోతే probe fail. ఇది deliberately newly specified acceptance check, application crash గా దాచడం లేదు. Next run చేసి నిజమైన result చూద్దాం.",
    "qs": [
      [
        208,
        "For primitive operands, == compares primitive values; for references, it compares whether they refer to the same object (or are both null). equals is an instance method with class-defined logical equality; Object’s default implementation uses identity. Independently created AcceptedSurvey objects can be unequal by == but equal by metadata after overriding equals."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 196,
    "day": 14,
    "screen": "IntelliJ IDEA / EqualityDemo.java",
    "questions": [
      {
        "id": 208,
        "code": "Q0208",
        "question": "What's the difference between == and .equals() in Java?",
        "answer": "For primitive operands, == compares primitive values; for references, it compares whether they refer to the same object (or are both null). equals is an instance method with class-defined logical equality; Object’s default implementation uses identity. Independently created AcceptedSurvey objects can be unequal by == but equal by metadata after overriding equals.",
        "day": 14,
        "step": 196,
        "action": "D014-A02",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/cli/EqualityDemo.java"
      }
    ]
  },
  "D014-A03": {
    "time": "09:45",
    "app": "PowerShell",
    "domain": "Equality diagnostics",
    "path": "career/day-014/setup/01-reproduce-equality.ps1",
    "title": "Run the pre-change probe and reproduce the metadata-equality failure",
    "body": "# Windows PowerShell guided replay (not executed); from career/project.\n# Run before Day 014 equals/hashCode changes; current source has the correction.\njavac -cp packaged/out -d packaged/out packaged/src/main/java/com/atsj/survey/cli/EqualityDemo.java\n$LASTEXITCODE\njava -cp packaged/out com.atsj.survey.cli.EqualityDemo\n$LASTEXITCODE",
    "te": "ఈ probe ని ఇంకా equals/hashCode override చేయని Day 13 baseline తో compile చేశాం. `-cp packaged/out` existing compiled domain classes lookup కోసం classpath. `-d packaged/out` compiler output directory. Standalone javac ఈ Linux environment లో లేదు; equivalent JDK compiler module వాడాం. Java launcher కి full package name కావాలి. PowerShell guide లో `$LASTEXITCODE` last native command status. Compile success అంటే logic correct అని మాత్రం కాదు.\n\nObserved output: Same reference=false సరైనదే — two independent objects. కానీ Same metadata=false మన new contract కి wrong. Changed metadata equal=false correct, yet Distinct values=2 అంటే same metadata రెండుసార్లు HashSet లో ఉంది. `AssertionError` intentional acceptance failure; stack trace EqualityDemo.java:21 దగ్గర error raise అయినట్టు చూపిస్తుంది. Exit 1 failure. BUG-014-A ఈ step లో red అవుతుంది, correction execute చేసి actual proof వచ్చే వరకూ red ఉంటుంది.\n\nఈ response లో null, raw input, wrong survey ID issue ఏదీ లేదు. Valid immutable objects కి inherited identity equality మాత్రమే ఉంది. ID lookup ఇప్పటికే String key equality తో పనిచేసేది; దాన్ని తప్పుగా మార్చకూడదు. మొదట map update contract implement చేసి, తర్వాత value equality మరియు hash consistency add చేద్దాం. Current published source corrected; ఈ pre-change result actual historical execution, Day 13 source తో అదే probe ని మళ్లీ run చేయవచ్చు.\n\n```text\njava -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/main/java/com/atsj/survey/cli/EqualityDemo.java\n(No stdout/stderr)\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.cli.EqualityDemo\nSame reference=false\nSame metadata=false\nChanged metadata equal=false\nDistinct values=2\nException in thread \"main\" java.lang.AssertionError: Equal survey metadata must behave as one value\n\tat com.atsj.survey.cli.EqualityDemo.main(EqualityDemo.java:21)\nExit code: 1\n```",
    "qs": [],
    "result": "[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/main/java/com/atsj/survey/cli/EqualityDemo.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.cli.EqualityDemo\nSame reference=false\nSame metadata=false\nChanged metadata equal=false\nDistinct values=2\nException in thread \"main\" java.lang.AssertionError: Equal survey metadata must behave as one value\n\tat com.atsj.survey.cli.EqualityDemo.main(EqualityDemo.java:21)\nExit code: 1",
    "verified": true,
    "step": 197,
    "day": 14,
    "screen": "PowerShell / 01-reproduce-equality.ps1",
    "questions": [],
    "responses": [
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/main/java/com/atsj/survey/cli/EqualityDemo.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.cli.EqualityDemo",
        "output": "Same reference=false\nSame metadata=false\nChanged metadata equal=false\nDistinct values=2\nException in thread \"main\" java.lang.AssertionError: Equal survey metadata must behave as one value\n\tat com.atsj.survey.cli.EqualityDemo.main(EqualityDemo.java:21)",
        "exit": 1,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      }
    ]
  },
  "D014-A04": {
    "time": "10:15",
    "app": "IntelliJ IDEA",
    "domain": "Update implementation",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/service/SurveyRegistry.java",
    "title": "Add an existing-ID-only update method using Map.replace",
    "body": "    public boolean update(AcceptedSurvey replacement) {\n        if (replacement == null) throw new IllegalArgumentException(\"MISSING_ACCEPTED_SURVEY\");\n        return byId.replace(replacement.getId(), replacement) != null;\n    }\n}",
    "te": "నిన్నటి register method ని untouched గా ఉంచి కొత్త public method add చేస్తున్నాం. `public boolean update(AcceptedSurvey replacement)` లో replacement raw record కాదు; factory validated immutable object. Caller ఓ కొత్త accepted value తయారు చేసి pass చేయాలి. Method parameter లో separate ID తీసుకోలేదు; replacement.getId() నే key గా వాడటం వల్ల path ID, object ID mismatch రాదు.\n\n```java\nreturn byId.replace(replacement.getId(), replacement) != null;\n```\n\nMap.replace(key,value) existing mapping ఉంటే దానిని replace చేసి previous value return చేస్తుంది; absent అయితే null return చేసి insertion చేయదు. మన map null value store చేయదు. కాబట్టి `!= null` అంటే old value ఉన్నది, replacement జరిగింది. Existing count 10 నుంచి 12 అయితే return true. Missing SUR-1499 అయితే false, size unchanged. `put` use చేస్తే absent case లో entry insert అవుతుంది, అది update contract కి wrong. `putIfAbsent` use చేస్తే present update జరగదు. Method name ఎంపికే business rule ని express చేస్తుంది.\n\n`replacement == null` guard ముందే చేయడం వల్ల getId మీద null dereference రాదు; existing MISSING_ACCEPTED_SURVEY code maintain. Default insertion-order LinkedHashMap లో existing value replace చేస్తే first registration position మారదు. Object immutable కాబట్టి old snapshot reference కి old metadata ఉంటుంది. Same values తిరిగి ఇచ్చినా matching key exists అంటే true; changed fields necessarily అని కాదు. Single-thread scope, version check లేదు. Verification demo తర్వాత వస్తుంది.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 198,
    "day": 14,
    "screen": "IntelliJ IDEA / SurveyRegistry.java",
    "questions": []
  },
  "D014-A05": {
    "time": "10:50",
    "app": "IntelliJ IDEA",
    "domain": "Equality implementation",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/domain/AcceptedSurvey.java",
    "title": "Override equals with a complete immutable metadata comparison",
    "body": "    @Override\n    public boolean equals(Object other) {\n        if (this == other) return true;\n        if (!(other instanceof AcceptedSurvey)) return false;\n        AcceptedSurvey that = (AcceptedSurvey) other;\n        return id.equals(that.id)\n                && count == that.count\n                && bytes == that.bytes\n                && Double.compare(latitude, that.latitude) == 0\n                && Double.compare(longitude, that.longitude) == 0;\n    }",
    "te": "ID lookup గురించి previous day లో String equality నేర్చుకున్నాం. ఇప్పుడు custom object equality define చేస్తున్నాం. Object class నుండి వచ్చే `equals(Object other)` signature ని exactly override చేయాలి. `@Override` annotation compiler కి parent method నిజంగా override అవుతుందా అని check చేయమంటుంది. `equals(AcceptedSurvey other)` అని రాస్తే overload అవుతుంది; generic collection Object signature call చేసినప్పుడు మన intended logic ఉపయోగించకపోవచ్చు.\n\n```java\nif (this == other) return true;\nif (!(other instanceof AcceptedSurvey)) return false;\nAcceptedSurvey that = (AcceptedSurvey) other;\n```\n\n`this` current receiver. Same reference అయితే reflexive true, early return. instanceof అంటే runtime type check; null కి false, String లాంటి unrelated type కి false. `!` result invert. Cast syntax (AcceptedSurvey) other compiler కి known type ఇస్తుంది; guard లేకుండా cast చేస్తే ClassCastException వచ్చే chance. AcceptedSurvey final కాబట్టి subclass equality asymmetry ఇక్కడ లేదు. Private fields same class యొక్క another instance నుండి చదవవచ్చు.\n\nReturn expression లో `id.equals(that.id)` character values; int count, long bytes కి primitive ==; && left-to-right short circuit, ఏదైనా false అయితే remaining work skip. `Double.compare(latitude, that.latitude) == 0` numerical comparison result zero అయితే equal; deliberate exact double policy signed zeros distinct. NaN/infinity factory reject చేస్తుంది. Same ID count 10 vs 12 అంటే false; all five equal అంటే true. equals ని hashCode లేకుండా మార్చి deploy చేయకూడదు. Next method అదే field policy enforce చేస్తుంది.",
    "qs": [
      [
        195,
        "Override the exact public boolean equals(Object other) signature; check this == other, reject null and incompatible types, cast safely, then compare the fields in the documented equality contract. For a final immutable AcceptedSurvey, compare the ID, count, bytes and coordinates. Ensure reflexivity, symmetry, transitivity, consistency and false for null. Override hashCode consistently."
      ],
      [
        207,
        "Override the exact public boolean equals(Object other) signature; check this == other, reject null and incompatible types, cast safely, then compare the fields in the documented equality contract. For a final immutable AcceptedSurvey, compare the ID, count, bytes and coordinates. Ensure reflexivity, symmetry, transitivity, consistency and false for null. Override hashCode consistently."
      ],
      [
        209,
        "For a non-null reference under a correct equals contract, == true means both references denote the same object, so equals must be reflexively true. A false result indicates a broken equals implementation (such as one that always returns false). If both references are null, == is true but calling equals on null throws NullPointerException rather than returning false."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 199,
    "day": 14,
    "screen": "IntelliJ IDEA / AcceptedSurvey.java",
    "questions": [
      {
        "id": 195,
        "code": "Q0195",
        "question": "How would you handle a situation where you need to compare the content equality of two custom object instances?",
        "answer": "Override the exact public boolean equals(Object other) signature; check this == other, reject null and incompatible types, cast safely, then compare the fields in the documented equality contract. For a final immutable AcceptedSurvey, compare the ID, count, bytes and coordinates. Ensure reflexivity, symmetry, transitivity, consistency and false for null. Override hashCode consistently.",
        "day": 14,
        "step": 199,
        "action": "D014-A05",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/domain/AcceptedSurvey.java",
        "answerGroup": 195
      },
      {
        "id": 207,
        "code": "Q0207",
        "question": "How can we override the equals() method?",
        "answer": "Override the exact public boolean equals(Object other) signature; check this == other, reject null and incompatible types, cast safely, then compare the fields in the documented equality contract. For a final immutable AcceptedSurvey, compare the ID, count, bytes and coordinates. Ensure reflexivity, symmetry, transitivity, consistency and false for null. Override hashCode consistently.",
        "day": 14,
        "step": 199,
        "action": "D014-A05",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/domain/AcceptedSurvey.java",
        "answerGroup": 195
      },
      {
        "id": 209,
        "code": "Q0209",
        "question": "Tell me a scenario where == gives a true result and .equals() gives a false result.",
        "answer": "For a non-null reference under a correct equals contract, == true means both references denote the same object, so equals must be reflexively true. A false result indicates a broken equals implementation (such as one that always returns false). If both references are null, == is true but calling equals on null throws NullPointerException rather than returning false.",
        "day": 14,
        "step": 199,
        "action": "D014-A05",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/domain/AcceptedSurvey.java"
      }
    ]
  },
  "D014-A06": {
    "time": "11:20",
    "app": "IntelliJ IDEA",
    "domain": "Equality implementation",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/domain/AcceptedSurvey.java",
    "title": "Implement hashCode using the same five immutable fields",
    "body": "    @Override\n    public int hashCode() {\n        return java.util.Objects.hash(id, count, bytes, latitude, longitude);\n    }\n}",
    "te": "equals true వస్తే HashSet లో duplicate remove అవుతుందా? Hash-based collections మొదట hash ద్వారా candidate bucket/region locate చేస్తాయి, తర్వాత అవసరమైన equality comparison. Equal objects కి hashes వేరుగా వస్తే collection వాటిని వేర్వేరు places లో search చేయొచ్చు; equals correct ఉన్నా lookup broken అవుతుంది. అందుకే Java contract: a.equals(b) true అయితే a.hashCode() == b.hashCode() తప్పనిసరి. Reverse నిజం కాదు; int range finite కాబట్టి unequal values కూడా same hash (collision) పొందవచ్చు. Collection equality check ద్వారా distinguish చేస్తుంది.\n\n```java\n@Override\npublic int hashCode() {\n    return java.util.Objects.hash(id, count, bytes, latitude, longitude);\n}\n```\n\n`java.util.Objects` fully qualified class name, import add చేయాల్సిన అవసరం లేదు. hash static method కి receiver object create చేయం. Comma separated arguments varargs Object... (Day 8 concept) గా pass అవుతాయి; primitives boxed అవుతాయి. Utility ordered field hash combination నుండి int return చేస్తుంది. Absolute hash number unique identifier కాదు, persistent ID కాదు. Equal Double semantics తో consistent; +0.0 మరియు -0.0 distinct equality, hash collide అవ్వొచ్చు కానీ contract issue కాదు. Field values immutable కాబట్టి equal/hash inputs remain stable during object's lifetime. \n\nmain registry ఇప్పటికీ String ID key; AcceptedSurvey hash logic అక్కడ key compare కి అవసరం లేదు. Set లేదా separate Map<AcceptedSurvey,...> లో full-value uniqueness కోసం useful. Metadata change అంటే new object, old object's hash mutate కాదు. Next runtime probe will prove both contract and distinction.",
    "qs": [
      [
        196,
        "Equal objects must have equal hash codes. Hash-based collections use the hash to locate candidate entries and equals to establish the match. Overriding equals without a consistent hashCode may place logically equal instances in different lookup regions, allowing duplicates in a HashSet or causing a HashMap lookup by an equal key to fail. Use the same immutable fields in both methods."
      ],
      [
        198,
        "Equal objects must have equal hash codes. Hash-based collections use the hash to locate candidate entries and equals to establish the match. Overriding equals without a consistent hashCode may place logically equal instances in different lookup regions, allowing duplicates in a HashSet or causing a HashMap lookup by an equal key to fail. Use the same immutable fields in both methods."
      ],
      [
        201,
        "Equal objects must have equal hash codes. Hash-based collections use the hash to locate candidate entries and equals to establish the match. Overriding equals without a consistent hashCode may place logically equal instances in different lookup regions, allowing duplicates in a HashSet or causing a HashMap lookup by an equal key to fail. Use the same immutable fields in both methods."
      ],
      [
        205,
        "No: if a.equals(b) is true, a.hashCode() and b.hashCode() must match. Repeated hashing must be consistent while equality-relevant state is unchanged. Unequal values may have equal hashes; collisions are permitted, not evidence of equality. equals must be reflexive, symmetric, transitive and consistent, with false for null."
      ],
      [
        206,
        "No: if a.equals(b) is true, a.hashCode() and b.hashCode() must match. Repeated hashing must be consistent while equality-relevant state is unchanged. Unequal values may have equal hashes; collisions are permitted, not evidence of equality. equals must be reflexive, symmetric, transitive and consistent, with false for null."
      ],
      [
        204,
        "Define the equality fields, override public boolean equals(Object other) with identity/type guards and field comparisons, then override public int hashCode() combining the same fields. For AcceptedSurvey the explicit comparisons use String.equals, primitive ==, and Double.compare; Objects.hash combines all five fields without an IDE generator. Verify distinct references with identical values, changed fields, equal hashes, null, and hashed collection behavior."
      ],
      [
        212,
        "Define the equality fields, override public boolean equals(Object other) with identity/type guards and field comparisons, then override public int hashCode() combining the same fields. For AcceptedSurvey the explicit comparisons use String.equals, primitive ==, and Double.compare; Objects.hash combines all five fields without an IDE generator. Verify distinct references with identical values, changed fields, equal hashes, null, and hashed collection behavior."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 200,
    "day": 14,
    "screen": "IntelliJ IDEA / AcceptedSurvey.java",
    "questions": [
      {
        "id": 196,
        "code": "Q0196",
        "question": "Why is it important to override hashCode() when you are overriding equals()?",
        "answer": "Equal objects must have equal hash codes. Hash-based collections use the hash to locate candidate entries and equals to establish the match. Overriding equals without a consistent hashCode may place logically equal instances in different lookup regions, allowing duplicates in a HashSet or causing a HashMap lookup by an equal key to fail. Use the same immutable fields in both methods.",
        "day": 14,
        "step": 200,
        "action": "D014-A06",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/domain/AcceptedSurvey.java",
        "answerGroup": 196
      },
      {
        "id": 198,
        "code": "Q0198",
        "question": "In a HashMap, if you override equals() but not hashCode() in a class used as a key, what problems could arise?",
        "answer": "Equal objects must have equal hash codes. Hash-based collections use the hash to locate candidate entries and equals to establish the match. Overriding equals without a consistent hashCode may place logically equal instances in different lookup regions, allowing duplicates in a HashSet or causing a HashMap lookup by an equal key to fail. Use the same immutable fields in both methods.",
        "day": 14,
        "step": 200,
        "action": "D014-A06",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/domain/AcceptedSurvey.java",
        "answerGroup": 196
      },
      {
        "id": 201,
        "code": "Q0201",
        "question": "Why is it a bad idea to override equals() without overriding hashCode() in a class used in a HashMap?",
        "answer": "Equal objects must have equal hash codes. Hash-based collections use the hash to locate candidate entries and equals to establish the match. Overriding equals without a consistent hashCode may place logically equal instances in different lookup regions, allowing duplicates in a HashSet or causing a HashMap lookup by an equal key to fail. Use the same immutable fields in both methods.",
        "day": 14,
        "step": 200,
        "action": "D014-A06",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/domain/AcceptedSurvey.java",
        "answerGroup": 196
      },
      {
        "id": 205,
        "code": "Q0205",
        "question": "If two objects are equal according to equals(), can their hash codes be different?",
        "answer": "No: if a.equals(b) is true, a.hashCode() and b.hashCode() must match. Repeated hashing must be consistent while equality-relevant state is unchanged. Unequal values may have equal hashes; collisions are permitted, not evidence of equality. equals must be reflexive, symmetric, transitive and consistent, with false for null.",
        "day": 14,
        "step": 200,
        "action": "D014-A06",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/domain/AcceptedSurvey.java",
        "answerGroup": 205
      },
      {
        "id": 206,
        "code": "Q0206",
        "question": "Do you know the contract between hashCode() and equals()?",
        "answer": "No: if a.equals(b) is true, a.hashCode() and b.hashCode() must match. Repeated hashing must be consistent while equality-relevant state is unchanged. Unequal values may have equal hashes; collisions are permitted, not evidence of equality. equals must be reflexive, symmetric, transitive and consistent, with false for null.",
        "day": 14,
        "step": 200,
        "action": "D014-A06",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/domain/AcceptedSurvey.java",
        "answerGroup": 205
      },
      {
        "id": 204,
        "code": "Q0204",
        "question": "How can we override hashCode() and equals()? Can you tell me the steps?",
        "answer": "Define the equality fields, override public boolean equals(Object other) with identity/type guards and field comparisons, then override public int hashCode() combining the same fields. For AcceptedSurvey the explicit comparisons use String.equals, primitive ==, and Double.compare; Objects.hash combines all five fields without an IDE generator. Verify distinct references with identical values, changed fields, equal hashes, null, and hashed collection behavior.",
        "day": 14,
        "step": 200,
        "action": "D014-A06",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/domain/AcceptedSurvey.java",
        "answerGroup": 204
      },
      {
        "id": 212,
        "code": "Q0212",
        "question": "How would you implement equals() and hashCode() methods manually?",
        "answer": "Define the equality fields, override public boolean equals(Object other) with identity/type guards and field comparisons, then override public int hashCode() combining the same fields. For AcceptedSurvey the explicit comparisons use String.equals, primitive ==, and Double.compare; Objects.hash combines all five fields without an IDE generator. Verify distinct references with identical values, changed fields, equal hashes, null, and hashed collection behavior.",
        "day": 14,
        "step": 200,
        "action": "D014-A06",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/domain/AcceptedSurvey.java",
        "answerGroup": 204
      }
    ]
  },
  "D014-A07": {
    "time": "11:50",
    "app": "IntelliJ IDEA",
    "domain": "Update workflow",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/cli/UpdateDemo.java",
    "title": "Trace update, duplicate refusal, missing ID and previous snapshot",
    "body": "package com.atsj.survey.cli;\n\nimport java.util.List;\nimport com.atsj.survey.domain.AcceptedSurvey;\nimport com.atsj.survey.domain.SurveyRecord;\nimport com.atsj.survey.service.SurveyRegistry;\n\npublic class UpdateDemo {\n    public static void main(String[] args) {\n        SurveyRegistry registry = new SurveyRegistry();\n        AcceptedSurvey original = AcceptedSurvey.from(new SurveyRecord(\"SUR-1402\", 10, 100L, 0, 0));\n        AcceptedSurvey second = AcceptedSurvey.from(new SurveyRecord(\"SUR-1401\", 20, 200L, 0, 0));\n        AcceptedSurvey corrected = AcceptedSurvey.from(new SurveyRecord(new String(\"SUR-1402\"), 12, 120L, 0, 0));\n        registry.register(original);\n        registry.register(second);\n        List<AcceptedSurvey> before = registry.snapshot();\n        System.out.println(\"Duplicate registration=\" + registry.register(corrected));\n        System.out.println(\"Explicit update=\" + registry.update(corrected));\n        System.out.println(\"Old snapshot count=\" + before.get(0).getCount());\n        System.out.println(\"Current count=\" + registry.find(\"SUR-1402\").getCount());\n        AcceptedSurvey missing = AcceptedSurvey.from(new SurveyRecord(\"SUR-1499\", 5, 50L, 0, 0));\n        System.out.println(\"Missing update=\" + registry.update(missing));\n        System.out.println(\"Registry size=\" + registry.size());\n        for (AcceptedSurvey value : registry.snapshot()) {\n            System.out.println(value.getId() + \" count=\" + value.getCount());\n        }\n    }\n}",
    "te": "ఇప్పుడు separate caller demo ద్వారా map state compare చేద్దాం. ID order deliberately SUR-1402 then SUR-1401. original count 10, second count 20. corrected ID content same కానీ new String reference, count 12, bytes 120. Register calls first two objects మాత్రమే insert చేస్తాయి. `List<AcceptedSurvey> before = registry.snapshot();` immutable list copy తీసుకుంటుంది. List లో accepted objects reference share అవుతాయి; objects కూడా immutable కాబట్టి old values safe.\n\n```java\nregistry.register(corrected);\nregistry.update(corrected);\n```\n\nActual code లో println ద్వారా ప్రతి boolean capture చేస్తున్నాం. First duplicate should be false — otherwise prior protection regress అయింది. Update should true, old snapshot first get(0) count 10; current find exact ID count 12. `get(0)` zero-based list index; `find(...).getCount()` chain లో lookup result known existing ID కాబట్టి non-null. Missing update కి lookup null risk కాదు ఎందుకంటే return boolean directly inspect.\n\nMissing accepted object SUR-1499 valid data అయినా registry లో key లేదు. Validity, existence రెండూ different; update false return చేయాలి. `for (AcceptedSurvey value : registry.snapshot())` enhanced for each element registration order లో prints. Expected trace first ID same location, count updated; second untouched. Next compile actual outputs చూసే వరకు ఇవి predictions మాత్రమే.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 201,
    "day": 14,
    "screen": "IntelliJ IDEA / UpdateDemo.java",
    "questions": []
  },
  "D014-A08": {
    "time": "13:00",
    "app": "PowerShell",
    "domain": "Equality diagnostics",
    "path": "career/day-014/setup/02-run-update-equality.ps1",
    "title": "Execute corrected equality and explicit-update demos",
    "body": "# Windows PowerShell guided replay (not executed); from career/project.\njavac -d packaged/out (Get-ChildItem packaged/src/main/java -Recurse -Filter *.java).FullName\n$LASTEXITCODE\njava -cp packaged/out com.atsj.survey.cli.EqualityDemo\n$LASTEXITCODE\njava -cp packaged/out com.atsj.survey.cli.UpdateDemo\n$LASTEXITCODE",
    "te": "ఇప్పుడు full packaged main sources compile చేసి old classes replace చేస్తాం. Linux compiler command లో package wildcard *.java each folder files include చేస్తుంది; -d output root, compiled class packages అక్కడ generate అవుతాయి. PowerShell equivalent Get-ChildItem -Recurse -Filter *.java .FullName all source paths collect చేస్తుంది; actual Windows run కాదు. Silent compile plus exit 0, followed by both Java launchers exit 0 — concrete runtime proof.\n\nEqualityDemo output కి మొదటి run తో compare చేయండి. Same reference=false ఇప్పటికీ same, కానీ Same metadata=true, Distinct values=1. అంటే object identity మారలేదు; logical equality/hashing correct అయ్యాయి. Changed metadata equal=false and Changed value added=true, Distinct values after change=2. BUG-014-A ఇక్కడ verified fixed; previous step code మాత్రమే proof కాదు. \n\nUpdateDemo: Duplicate registration=false, Explicit update=true. Old snapshot count=10, Current count=12. Missing update=false, Registry size=2, order SUR-1402 then SUR-1401. ఇది insert-only contract తో update coexists అని actual observed evidence. Still two happy-path commands alone cover every boundary కాదు — null, case mismatch, reflexive/symmetric/transitive, every field, HashMap key lookup test చేయాలి. Next tests అదే exact contracts assert చేస్తాయి.\n\n```text\njava -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java packaged/src/main/java/com/atsj/survey/error/*.java packaged/src/main/java/com/atsj/survey/cli/*.java\n(No stdout/stderr)\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.cli.EqualityDemo\nSame reference=false\nSame metadata=true\nChanged metadata equal=false\nDistinct values=1\nChanged value added=true\nDistinct values after change=2\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.cli.UpdateDemo\nDuplicate registration=false\nExplicit update=true\nOld snapshot count=10\nCurrent count=12\nMissing update=false\nRegistry size=2\nSUR-1402 count=12\nSUR-1401 count=20\nExit code: 0\n```",
    "qs": [],
    "result": "[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java packaged/src/main/java/com/atsj/survey/error/*.java packaged/src/main/java/com/atsj/survey/cli/*.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.cli.EqualityDemo\nSame reference=false\nSame metadata=true\nChanged metadata equal=false\nDistinct values=1\nChanged value added=true\nDistinct values after change=2\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.cli.UpdateDemo\nDuplicate registration=false\nExplicit update=true\nOld snapshot count=10\nCurrent count=12\nMissing update=false\nRegistry size=2\nSUR-1402 count=12\nSUR-1401 count=20\nExit code: 0",
    "verified": true,
    "step": 202,
    "day": 14,
    "screen": "PowerShell / 02-run-update-equality.ps1",
    "questions": [],
    "responses": [
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java packaged/src/main/java/com/atsj/survey/error/*.java packaged/src/main/java/com/atsj/survey/cli/*.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.cli.EqualityDemo",
        "output": "Same reference=false\nSame metadata=true\nChanged metadata equal=false\nDistinct values=1\nChanged value added=true\nDistinct values after change=2",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.cli.UpdateDemo",
        "output": "Duplicate registration=false\nExplicit update=true\nOld snapshot count=10\nCurrent count=12\nMissing update=false\nRegistry size=2\nSUR-1402 count=12\nSUR-1401 count=20",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      }
    ]
  },
  "D014-A09": {
    "time": "13:30",
    "app": "IntelliJ IDEA",
    "domain": "Equality verification",
    "path": "career/project/packaged/src/test/java/com/atsj/survey/service/SurveyUpdateEqualityTest.java",
    "title": "Prepare assertion helpers and independent replacement fixtures",
    "body": "package com.atsj.survey.service;\n\nimport java.util.HashMap;\nimport java.util.HashSet;\nimport java.util.List;\nimport java.util.Map;\nimport java.util.Set;\nimport com.atsj.survey.domain.AcceptedSurvey;\nimport com.atsj.survey.domain.SurveyRecord;\n\npublic class SurveyUpdateEqualityTest {\n    private static int passed;\n\n    private static void check(boolean condition, String label) {\n        if (!condition) throw new AssertionError(label);\n        passed++;\n        System.out.println(\"PASS \" + label);\n    }\n\n    private static AcceptedSurvey survey(String id, int count, long bytes, double lat, double lon) {\n        return AcceptedSurvey.from(new SurveyRecord(id, count, bytes, lat, lon));\n    }\n\n    public static void main(String[] args) {\n        SurveyRegistry registry = new SurveyRegistry();\n        AcceptedSurvey first = survey(\"SUR-1402\", 10, 100L, 0, 0);\n        AcceptedSurvey second = survey(\"SUR-1401\", 20, 200L, 0, 0);\n        AcceptedSurvey replacement = survey(new String(\"SUR-1402\"), 12, 120L, 0, 0);\n        registry.register(first);\n        registry.register(second);\n        List<AcceptedSurvey> before = registry.snapshot();",
    "te": "Demo print output మనం చదివి compare చేశాం. Automated regression లో machine conditions check చేయాలి. కొత్త SurveyUpdateEqualityTest test class packaged service test root లో పెడుతున్నాం; Day 13 suite files modify చేయలేదు. `private static int passed;` class-level count Java default 0. check(boolean condition, String label) helper test failed అయితే AssertionError throw చేసి nonzero execution పొందుతుంది; success అయితే passed++ count increment, label print. ఇది JVM -ea option మీద depend అయ్యే Java assert keyword కాదు; explicit condition always evaluated.\n\n```java\nprivate static AcceptedSurvey survey(String id, int count, long bytes, double lat, double lon) {\n    return AcceptedSurvey.from(new SurveyRecord(id, count, bytes, lat, lon));\n}\n```\n\nFixture helper ఐదు parameters accept చేస్తుంది; one field change isolate చేయగలం. `100L` long literal, 0 int literal double parameter కి widening conversion. Existing factory validation bypass చేయట్లేదు. First, second, replacement create చేసి before snapshot capture చేస్తున్నాం. Separate test instance వల్ల demo state leakage లేదు. \n\nఈ setup లో count 10/20/12 deliberately different; tests లో object identity కోసం ==, values కోసం equals. Test యొక్క setup మాత్రమే pass count గా count చేయం. తర్వాత update contract and equality properties separate groups లో assert చేస్తాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 203,
    "day": 14,
    "screen": "IntelliJ IDEA / SurveyUpdateEqualityTest.java",
    "questions": []
  },
  "D014-A10": {
    "time": "14:00",
    "app": "IntelliJ IDEA",
    "domain": "Equality verification",
    "path": "career/project/packaged/src/test/java/com/atsj/survey/service/SurveyUpdateEqualityTest.java",
    "title": "Assert update-only semantics, stable order, old snapshot and invalid input",
    "body": "        check(!registry.register(replacement), \"register still refuses duplicate\");\n        check(registry.find(\"SUR-1402\") == first, \"duplicate retains original reference\");\n        check(registry.update(replacement), \"explicit existing update succeeds\");\n        check(registry.find(\"SUR-1402\") == replacement, \"replacement stored by exact ID\");\n        check(registry.size() == 2, \"update maintains size\");\n        check(registry.snapshot().get(0) == replacement && registry.snapshot().get(1) == second,\n                \"update preserves insertion order\");\n        check(before.get(0) == first && before.get(0).getCount() == 10, \"old snapshot keeps old value\");\n        check(!registry.update(survey(\"SUR-1499\", 1, 10L, 0, 0)), \"missing update refused\");\n        check(registry.find(\"SUR-1499\") == null && registry.size() == 2, \"missing update does not insert\");\n        check(!registry.update(survey(\"sur-1402\", 1, 10L, 0, 0)), \"case-sensitive update\");\n        try {\n            registry.update(null);\n            throw new AssertionError(\"Expected missing accepted survey\");\n        } catch (IllegalArgumentException e) {\n            check(\"MISSING_ACCEPTED_SURVEY\".equals(e.getMessage()), \"null replacement rejected\");\n        }",
    "te": "మొదటి assertion `!registry.register(replacement)` boolean false expected, ! వల్ల true అవుతుంది. వెంటనే find result == first — reference exact same ఉండాలి. ఇది value equality override వల్ల changed result deceptively pass కాకుండా specifically identity verify చేస్తుంది. Next update true, find == replacement, size 2, snapshot indices 0/1 same first-registration positions. `&&` conjunction రెండూ true కావాలి; left false అయితే right evaluation skip. Size test ముందే ఉంది కాబట్టి expected second index exists.\n\nbefore.get(0) == first and count 10 పరీక్ష പഴయ snapshot values preserved అని verify. List copy shallow అయినా objects immutable — new replacement map లో మాత్రమే. Missing ID update false; `find(\"SUR-1499\") == null && size == 2` means no new entry. Lowercase sur-1402 different key; map exact string rules intact.\n\nNull replacement కి try/catch: update(null) exception throw కావాలి; throw కాకపోతే explicit AssertionError. catch only IllegalArgumentException, stable message compare via constant.equals(e.getMessage()) — actual exception type and code verify. Broad Exception catch చేసి failure swallow చేయడం లేదు. These are 11 distinct checks, no repeated print-only steps. Next full equality contract properties verify.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 204,
    "day": 14,
    "screen": "IntelliJ IDEA / SurveyUpdateEqualityTest.java",
    "questions": []
  },
  "D014-A11": {
    "time": "14:30",
    "app": "IntelliJ IDEA",
    "domain": "Equality verification",
    "path": "career/project/packaged/src/test/java/com/atsj/survey/service/SurveyUpdateEqualityTest.java",
    "title": "Assert equality laws, every field and signed-zero policy",
    "body": "        AcceptedSurvey copy = survey(new String(\"SUR-1402\"), 10, 100L, 0, 0);\n        AcceptedSurvey third = survey(\"SUR-1402\", 10, 100L, 0, 0);\n        check(first != copy && first.equals(copy), \"distinct references equal by value\");\n        check(first.equals(first), \"reflexive\");\n        check(first.equals(copy) && copy.equals(first), \"symmetric\");\n        check(first.equals(copy) && copy.equals(third) && first.equals(third), \"transitive\");\n        check(first.equals(copy) && first.equals(copy), \"consistent immutable comparison\");\n        check(!first.equals(null), \"not equal to null\");\n        check(!first.equals(\"SUR-1402\"), \"not equal to another type\");\n        check(!first.equals(replacement), \"same ID with changed metadata is unequal\");\n        check(!first.equals(survey(\"SUR-1403\", 10, 100L, 0, 0)), \"ID participates in equality\");\n        check(!first.equals(survey(\"SUR-1402\", 11, 100L, 0, 0)), \"count participates in equality\");\n        check(!first.equals(survey(\"SUR-1402\", 10, 101L, 0, 0)), \"bytes participate in equality\");\n        check(!first.equals(survey(\"SUR-1402\", 10, 100L, 1, 0)), \"latitude participates in equality\");\n        check(!first.equals(survey(\"SUR-1402\", 10, 100L, 0, 1)), \"longitude participates in equality\");\n        check(!first.equals(survey(\"SUR-1402\", 10, 100L, -0.0, 0)), \"signed zero is distinct\");",
    "te": "ఇప్పుడు copy and third fresh value objects, first same metadata. first != copy confirms different references, first.equals(copy) true confirms logical equality. Reflexive అంటే object itself equal. Symmetric: a.equals(b) true అయితే b.equals(a) కూడా true. Transitive: first=copy, copy=third అయితే first=third. Consistency: fields change లేకపోతే repeated calls same result. Null కి false, unrelated String కి false; exception కాకూడదు. Override method లో guards accurate ఉన్నాయో verify.\n\n```java\ncheck(!first.equals(survey(\"SUR-1402\", 10, 101L, 0, 0)),\n        \"bytes participates in equality\");\n```\n\nఇక్కడ bytes మాత్రమే 100 నుంచి 101, rest same — false expected. Individual field tests ID, count, bytes, latitude, longitude compare lines లో ఏదైనా accidentally omit చేస్తే test fails. Same ID + changed metadata also unequal; registry identity different concept. \n\nSigned zero test: primitive double == +0.0/-0.0 equal గా చూస్తుంది, Double.compare distinct order ఇస్తుంది. Chosen exact metadata policy కి negative zero unequal. This is intentional, not physical geographic difference claim; future domain may choose coordinate canonicalization with explicit tests. No NaN test accepted because raw validation already rejects it. All these equality tests run after actual hash implementation; next collection tests verify contract consequences, not just method output.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 205,
    "day": 14,
    "screen": "IntelliJ IDEA / SurveyUpdateEqualityTest.java",
    "questions": []
  },
  "D014-A12": {
    "time": "15:00",
    "app": "IntelliJ IDEA",
    "domain": "Equality verification",
    "path": "career/project/packaged/src/test/java/com/atsj/survey/service/SurveyUpdateEqualityTest.java",
    "title": "Prove hash compatibility and value-key collection behavior",
    "body": "        check(first.hashCode() == copy.hashCode(), \"equal values have equal hashes\");\n        check(first.hashCode() == first.hashCode(), \"hash stable for immutable value\");\n        Set<AcceptedSurvey> set = new HashSet<>();\n        check(set.add(first) && !set.add(copy) && set.size() == 1, \"HashSet deduplicates equal values\");\n        check(set.add(replacement) && set.size() == 2, \"HashSet keeps changed metadata\");\n        Map<AcceptedSurvey, String> valueIndex = new HashMap<>();\n        valueIndex.put(first, \"original\");\n        check(\"original\".equals(valueIndex.get(copy)), \"HashMap finds equal value key\");\n        check(valueIndex.get(replacement) == null, \"different metadata is a different value key\");\n        check(registry.find(\"SUR-1402\") == replacement && registry.size() == 2,\n                \"registry identity remains ID based\");\n        System.out.println(passed + \" checks passed\");\n    }\n}",
    "te": "`first.hashCode() == copy.hashCode()` equal values must produce same hash; unequal values కి different hash అని assert చేయడం contract wrong. `first.hashCode() == first.hashCode()` consistent immutable value check. HashSet typed same as demo, but test now boolean add results AND size verify. First add true, copy add false, set size 1. Replacement same ID different metadata add true, size 2 — set tracks values, not survey IDs.\n\n```java\nMap<AcceptedSurvey, String> valueIndex = new HashMap<>();\nvalueIndex.put(first, \"original\");\ncheck(\"original\".equals(valueIndex.get(copy)), \"HashMap finds equal value key\");\n```\n\nSeparate map key now AcceptedSurvey; Day 13 registry key String. Hash-based map candidate selection hash ఆధారంగా, matching key equality ఆధారంగా. copy object reference first తో same కాకపోయినా hash/equality consistent కాబట్టి original string retrieve అవుతుంది. replacement metadata different => no matching full value key, null. Hash collisions theoretically possible, equal check resolves. \n\nLast assertion deliberately production registry find(\"SUR-1402\") == replacement and size 2. New equality implementation వల్ల registry key behavior మార్చలేదు. HashSet/HashMap tests deterministic behavior assert చేస్తాయి; hash values, iteration order, exact bucket layout internal details assert చేయం. Next compile and execute whole test class, output proof తీసుకుందాం.",
    "qs": [
      [
        197,
        "HashMap and HashSet use a hash of a key/element to locate candidates and equality to establish a logical match when needed. The exact invocation sequence and number of calls are implementation-dependent; hash collisions are resolved using equality. In the reference HashMap<AcceptedSurvey,String>, a different instance with equal metadata retrieves the original mapped value, while changed metadata is a different key."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 206,
    "day": 14,
    "screen": "IntelliJ IDEA / SurveyUpdateEqualityTest.java",
    "questions": [
      {
        "id": 197,
        "code": "Q0197",
        "question": "Can you describe how hashCode() and equals() work together in Collections?",
        "answer": "HashMap and HashSet use a hash of a key/element to locate candidates and equality to establish a logical match when needed. The exact invocation sequence and number of calls are implementation-dependent; hash collisions are resolved using equality. In the reference HashMap<AcceptedSurvey,String>, a different instance with equal metadata retrieves the original mapped value, while changed metadata is a different key.",
        "day": 14,
        "step": 206,
        "action": "D014-A12",
        "status": "introduced",
        "evidence": "career/project/packaged/src/test/java/com/atsj/survey/service/SurveyUpdateEqualityTest.java"
      }
    ]
  },
  "D014-A13": {
    "time": "15:30",
    "app": "PowerShell",
    "domain": "Equality verification",
    "path": "career/day-014/setup/03-update-equality-tests.ps1",
    "title": "Compile and execute the 32 update and equality assertions",
    "body": "# Windows PowerShell guided replay (not executed); from career/project.\njavac -cp packaged/out -d packaged/out (Get-ChildItem packaged/src/test/java -Recurse -Filter *.java).FullName\n$LASTEXITCODE\njava -cp packaged/out com.atsj.survey.service.SurveyUpdateEqualityTest\n$LASTEXITCODE",
    "te": "Source editing పూర్తయింది; test classes main compiled outputs మీద depend అవుతాయి. `-cp packaged/out` compiler కి AcceptedSurvey, SurveyRegistry classes resolution; `-d packaged/out` test bytecode same package output layout. Linux actual command service test files all compile చేసింది, silent output and exit 0. Java -cp ... full qualified SurveyUpdateEqualityTest runs main, explicit check helper outputs each PASS.\n\n32 checks passed, exit 0. First 11 update/duplicate/ordering/snapshot/input — same string ID lookup and no insert missing. Next equality law/field boundaries; signed zero intentional exact policy. Last hash consistency and collection behaviors, registry identity unchanged. Output individual labels చూసి which acceptance case passed identify చేయండి; only \"test passed\" summary తో evidence finish కాదు. \n\nFailure వస్తే first failed label and stack trace inspect చేసి relevant stage isolate చేయాలి. New tests passing alone old API compatibility prove చేయవు. Because AcceptedSurvey equals global behavior changed, packaged routing and intake and previous registry test especially important. Next regression runs prior suites with packaged sources updated, historical un-packaged sources unchanged. Reference environment execution verified; learner independently run చేయాలి.\n\n```text\njava -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/*.java\n(No stdout/stderr)\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.service.SurveyUpdateEqualityTest\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\nExit code: 0\n```",
    "qs": [],
    "result": "[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/*.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.service.SurveyUpdateEqualityTest\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\nExit code: 0",
    "verified": true,
    "step": 207,
    "day": 14,
    "screen": "PowerShell / 03-update-equality-tests.ps1",
    "questions": [],
    "responses": [
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/*.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.service.SurveyUpdateEqualityTest",
        "output": "PASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      }
    ]
  },
  "D014-A14": {
    "time": "15:55",
    "app": "PowerShell",
    "domain": "Equality verification",
    "path": "career/day-014/setup/04-regression.ps1",
    "title": "Re-run all prior packaged and historical Java regression suites",
    "body": "# Windows PowerShell guided replay (not executed); from career/project.\nforeach ($test in @(\"SurveyRegistryTest\", \"RoutingServiceTest\", \"ExternalIntakeServiceTest\")) {\n    java -cp packaged/out \"com.atsj.survey.service.$test\"\n    $LASTEXITCODE\n}\njavac -d out (Get-ChildItem src -Filter *.java).FullName\n$LASTEXITCODE\nforeach ($test in @(\"AcceptedSurveyTest\", \"BatchSubmissionTest\", \"FullSurveyBatchTest\", \"RoutePolicyTest\", \"SubmissionTest\", \"SurveyBatchTest\", \"SurveyValidationTest\", \"TypedSubmissionTest\")) {\n    java -cp out $test\n    $LASTEXITCODE\n}",
    "te": "ఈరోజు change రెండు classes లో మాత్రమే కనిపించినా, AcceptedSurvey factory/value అనేక callers లో ఉంది. అందుకే existing tests without edits run చేస్తున్నాం. Packaged SurveyRegistryTest 21, RoutingServiceTest 11, ExternalIntakeServiceTest 19 checks — duplicate protection, routes, checked input handling intact. `java -cp packaged/out ...` run already compiled test bytecode. Historical src folder un-packaged classes separate; compile with -d out then run eight original test mains using `-cp out`, fully qualified package prefix అవసరం లేదు.\n\nPowerShell foreach script లో array @(...), $test variable per name, dynamic package class name string; each command exit captured. Actual Linux equivalent uses explicit commands below. Historical 94 checks plus packaged 51 = 145 prior. Today's 32 + 145 = 177 total, all exit 0; intentional failure in pre-change probe was separately captured. \n\nImportant distinction: packaged class now has value equality, earlier historical code remains unchanged for replay history. Current tests support backward compatibility in tested boundaries, not guarantee every possible behavior. No concurrency, DB, runtime UI verification implied. We can now record handover and only independent learner practice qualifies personal assessment.\n\n```text\njava -cp packaged/out com.atsj.survey.service.SurveyRegistryTest\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.service.RoutingServiceTest\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.service.ExternalIntakeServiceTest\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\nExit code: 0\n```\n\n```text\njava -m jdk.compiler/com.sun.tools.javac.Main -d out src/*.java\n(No stdout/stderr)\nExit code: 0\n```\n\n```text\njava -cp out AcceptedSurveyTest\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\nExit code: 0\n```\n\n```text\njava -cp out BatchSubmissionTest\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\nExit code: 0\n```\n\n```text\njava -cp out FullSurveyBatchTest\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\nExit code: 0\n```\n\n```text\njava -cp out RoutePolicyTest\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\nExit code: 0\n```\n\n```text\njava -cp out SubmissionTest\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\nExit code: 0\n```\n\n```text\njava -cp out SurveyBatchTest\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\nExit code: 0\n```\n\n```text\njava -cp out SurveyValidationTest\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\nExit code: 0\n```\n\n```text\njava -cp out TypedSubmissionTest\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nExit code: 0\n```",
    "qs": [],
    "result": "[Verified reference]\njava -cp packaged/out com.atsj.survey.service.SurveyRegistryTest\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.service.RoutingServiceTest\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.service.ExternalIntakeServiceTest\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\nExit code: 0\n\n[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -d out src/*.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out AcceptedSurveyTest\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out BatchSubmissionTest\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out FullSurveyBatchTest\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out RoutePolicyTest\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out SubmissionTest\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out SurveyBatchTest\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out SurveyValidationTest\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out TypedSubmissionTest\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nExit code: 0",
    "verified": true,
    "step": 208,
    "day": 14,
    "screen": "PowerShell / 04-regression.ps1",
    "questions": [],
    "responses": [
      {
        "command": "java -cp packaged/out com.atsj.survey.service.SurveyRegistryTest",
        "output": "PASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.service.RoutingServiceTest",
        "output": "PASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.service.ExternalIntakeServiceTest",
        "output": "PASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -d out src/*.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out AcceptedSurveyTest",
        "output": "PASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out BatchSubmissionTest",
        "output": "PASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out FullSurveyBatchTest",
        "output": "PASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out RoutePolicyTest",
        "output": "PASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out SubmissionTest",
        "output": "PASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out SurveyBatchTest",
        "output": "PASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out SurveyValidationTest",
        "output": "PASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out TypedSubmissionTest",
        "output": "PASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      }
    ]
  },
  "D014-A15": {
    "time": "16:25",
    "app": "Workspace",
    "domain": "Update contract",
    "path": "career/day-014/02-practice.md",
    "title": "Practice update traces and equality independently",
    "body": "# Independent practice — explicit replacement and equality\nOn a separate registry, insert SUR-77 then SUR-22; take a snapshot; replace SUR-77 with different accepted metadata.\nPredict and then verify order, size, previous and current count; try a missing ID and a duplicate register.\nMake three independent AcceptedSurvey instances with identical values; check reference equality, value equality, symmetry and transitivity.\nChange each field independently, including +0.0 versus -0.0; predict HashSet membership and HashMap lookup before running.\nExplain why the production registry still uses String IDs, even though a separate value-indexed Map can use AcceptedSurvey keys.\nWrite an independent test and compare its actual command/output with your predicted state; only then assess the relevant competencies.",
    "te": "ఇప్పుడు output copy చేసి memorize చేయడం కంటే new IDs తో independent task చేయండి. SUR-77 then SUR-22 insertion; original count 7 అని choose చేసి replacement count 9 చేయండి. snapshot ముందు capture. Predict register duplicate false, update true, size 2 and order unchanged. Old snapshot 7 vs latest 9. Missing update false; registry size same. Actual commands run చేసి predicted trace తో compare చేయండి.\n\nThree different objects same ID and identical five fields: reference false, equals true, symmetric/transitive true, equal hash. HashSet size 1. Then one field change only; set member count 2. HashMap value index first → \"original\"; copy lookup returns original; changed object lookup null. Signed zero case predict using chosen exact compare; if unexpected output inspect Double.compare and factory inputs.\n\nPractice question: why same ID doesn't imply same value? Survey correction belongs to existing identity but metadata version differs. Registry uses String key to replace by identity, value-index uses object key to distinguish complete metadata. Try to explain without reading notes. Write your own tests with meaningful labels, execute and save actual stdout and exit code. My Experience checklist self-assessment only after independent evidence; this reference replay doesn't automatically mark mastered.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 209,
    "day": 14,
    "screen": "Workspace / 02-practice.md",
    "questions": []
  },
  "D014-A16": {
    "time": "17:00",
    "app": "Workspace",
    "domain": "Update contract",
    "path": "career/day-014/03-handover.md",
    "title": "Record acceptance evidence and next interface assignment",
    "body": "# Day 014 handover\nExplicit update is existing-ID-only; register stays insert-only. Order and size are unchanged by updates.\nAcceptedSurvey has exact five-field value equality and a consistent hashCode; stable String registry identity remains distinct.\nObserved identity-equality failure (exit 1), corrected equality and update demos (exit 0).\n32 new assertions and 145 prior checks passed (177 total).\nM07 equality and collection evidence extended; interfaces and file input remain outstanding. M06 in progress; M08 remains planned until phase prerequisites.\nNext assignment: introduce an interface contract over the registry, keeping implementation and caller responsibilities separate; retain reference behavior.\nSingle-threaded in-memory reference only. Learner assessment pending.",
    "te": "Day 13 insert-only registry నుండి today evolution recap: register still safe, explicit update for existing ID only; replace returns previous value so success can be expressed as boolean. Old immutable value persists in old snapshot, current map value new. Identity remains String key with exact comparison. Equality probe before fix same metadata=false, Set size=2, exit 1. Implemented equals(Object) with guarded cast, all fields and Double.compare; hashCode same fields. Corrected run same metadata=true, Set size=1, changed metadata separate. BUG-014-A verified closed step 202; quiet steps లో communication panel open అవ్వకూడదు.\n\nToday's 32 new assertions, all prior 145 checks = 177 passing. M07 evidence extends collections + equality; interfaces and file input still pending. M06 build tooling remains open, formal P02 M08 acceptance not auto-completed. Current registry memory only and single-threaded, no external DB or deployment. \n\nNext interface contract: caller registry capability మీద depend అవ్వాలి, concrete implementation detail మీద కాదు. But implementation behavior (register/update/find/snapshot) preserve చేయాలి; new interface tests verify contract. Before move on, independently practice update trace and hash/equality explanation. Learner status not assessed. Actual verification file contains exact commands, error, output, and exit statuses.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 210,
    "day": 14,
    "screen": "Workspace / 03-handover.md",
    "questions": []
  },
  "D015-A01": {
    "time": "09:00",
    "app": "Workspace",
    "domain": "Interface design",
    "path": "career/day-015/01-contract.md",
    "title": "Separate registry capabilities from consumers without changing the contract",
    "body": "# Day 015 — Interface-based registry contract\nKeep the registry's exact-ID insert, replace-only update, lookup, size and ordered snapshot semantics.\nExpose a narrow read capability, SurveySnapshotSource, and the full SurveyStore interface that extends it.\nAdapt SurveyRegistry to implement SurveyStore without changing its storage or validation logic.\nBuild a read-only inventory report that receives a snapshot source in its constructor and totals image counts from one fresh snapshot per invocation.\nUse a long accumulator; empty snapshot gives zero. Reject a null report dependency.\nVerify the same report against the real store and a test-only fixed snapshot source. No Spring, persistence, concurrent writes or dispatch.",
    "te": "నిన్నటి వరకు SurveyRegistry class లో insert-only register, existing-ID update, exact lookup, size, ordered snapshot అన్నీ implement చేసి test చేశాం. AcceptedSurvey immutable value; ID domain identity. ఈరోజు ఆ behavior rewrite చేయడం కాదు. కొత్త requirement: inventory report కి register/update privileges లేదా LinkedHashMap implementation details అవసరం లేదు. Available accepted records తీసుకుని total images calculate చేయాలి. Registry map లో values ఎలా store అవుతాయో report తెలుసుకోవాల్సిన అవసరం ఎందుకు?\n\nఇక్కడ interface అంటే caller మరియు implementation మధ్య agreement. Method signatures ఏవి usable అనేది compiler enforce చేస్తుంది; method behavior (duplicate reject, missing update refuse, ordered immutable snapshot) documented contract, tests తో verify చేస్తాం. Full SurveyStore కి register/update/find/size plus snapshot capability ఉంటుంది. Read-only SurveySnapshotSource మాత్రం snapshot ఒక్కటే expose చేస్తుంది. Report constructor కి రెండో capability ఇవ్వడం వల్ల accidental update call compile అవదు.\n\nConcrete example: SUR-1502 count 10, SUR-1501 count 20. Report total 30. First ID correction to 12 accepted తర్వాత కొత్త report call 32. Old snapshot count 10 retain. Empty source total 0. Two max int counts sum int range దాటవచ్చు, accumulator long. Real registry తో report work అవ్వాలి; separate fixed test source తో కూడా. Storage database/threads introduce చేయడం లేదు. Existing checks all pass again before touching Day 14 code. Next first read capability define చేద్దాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 211,
    "day": 15,
    "screen": "Workspace / 01-contract.md",
    "questions": []
  },
  "D015-A02": {
    "time": "09:25",
    "app": "IntelliJ IDEA",
    "domain": "Interface design",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/service/SurveySnapshotSource.java",
    "title": "Declare a minimal read-only snapshot interface",
    "body": "package com.atsj.survey.service;\n\nimport java.util.List;\nimport com.atsj.survey.domain.AcceptedSurvey;\n\npublic interface SurveySnapshotSource {\n    // Independent, unmodifiable values in first-registration order; never null.\n    List<AcceptedSurvey> snapshot();\n}",
    "te": "ఇప్పుడు `SurveySnapshotSource.java` file లో first own interface declare చేస్తున్నాం. Map and List interfaces previous days లో users గా చూశాం; ఇప్పుడు మన product కి required capability design చేస్తున్నాం. `public interface SurveySnapshotSource` లో public ఇతర packages use చేయడానికి visibility ఇస్తుంది. interface keyword class లా storage fields and constructor ఇవ్వదు; contract type ను define చేస్తుంది. `new SurveySnapshotSource()` directly instantiate చేయలేం; implementing class object కావాలి. Modern Java interfaces default/static/private methods కూడా support చేస్తాయి, కానీ ఈ contract లో వాటి implementation అవసరం లేదు.\n\n```java\nList<AcceptedSurvey> snapshot();\n```\n\nMethod signature return type typed List, name snapshot, empty parentheses no arguments, semicolon body లేదు. Interface abstract instance method implicit public abstract; explicit keywords అవసరం లేదు. Any concrete implementation must supply compatible public method. Import java.util.List and AcceptedSurvey compile-time reference resolution కోసం. Comment behavior important: independent unmodifiable snapshot, first-registration order, never null. Interface syntax alone collection mutability/order guarantee enforce చేయదు; implementation and tests enforce చేయాలి.\n\nRead-only reference అంటే exposed methods ద్వారా writes లేవు, underlying registry immutable అని కాదు. Other full-store reference updates చేస్తే next snapshot reflect అవుతుంది. Earlier captured list still stable, accepted values immutable. Report needs this capability alone. Next full interface inherits it without duplicating declaration.",
    "qs": [
      [
        161,
        "A Java interface is a reference type declaring a contract that implementing classes satisfy. Abstract instance methods specify signatures without bodies; concrete implementations provide behavior. Modern Java also permits default, static and private methods under their rules, so the premise that an interface cannot contain concrete code is incomplete. SurveySnapshotSource exposes only snapshot(), allowing a report to use any compatible source without knowing storage internals."
      ],
      [
        178,
        "A Java interface is a reference type declaring a contract that implementing classes satisfy. Abstract instance methods specify signatures without bodies; concrete implementations provide behavior. Modern Java also permits default, static and private methods under their rules, so the premise that an interface cannot contain concrete code is incomplete. SurveySnapshotSource exposes only snapshot(), allowing a report to use any compatible source without knowing storage internals."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 212,
    "day": 15,
    "screen": "IntelliJ IDEA / SurveySnapshotSource.java",
    "questions": [
      {
        "id": 161,
        "code": "Q0161",
        "question": "What is an Interface?",
        "answer": "A Java interface is a reference type declaring a contract that implementing classes satisfy. Abstract instance methods specify signatures without bodies; concrete implementations provide behavior. Modern Java also permits default, static and private methods under their rules, so the premise that an interface cannot contain concrete code is incomplete. SurveySnapshotSource exposes only snapshot(), allowing a report to use any compatible source without knowing storage internals.",
        "day": 15,
        "step": 212,
        "action": "D015-A02",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/service/SurveySnapshotSource.java",
        "answerGroup": 161
      },
      {
        "id": 178,
        "code": "Q0178",
        "question": "What is an interface in Java, and why do we use it if you cannot write anything concrete in it?",
        "answer": "A Java interface is a reference type declaring a contract that implementing classes satisfy. Abstract instance methods specify signatures without bodies; concrete implementations provide behavior. Modern Java also permits default, static and private methods under their rules, so the premise that an interface cannot contain concrete code is incomplete. SurveySnapshotSource exposes only snapshot(), allowing a report to use any compatible source without knowing storage internals.",
        "day": 15,
        "step": 212,
        "action": "D015-A02",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/service/SurveySnapshotSource.java",
        "answerGroup": 161
      }
    ]
  },
  "D015-A03": {
    "time": "09:55",
    "app": "IntelliJ IDEA",
    "domain": "Interface design",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/service/SurveyStore.java",
    "title": "Extend the read capability with full exact-ID registry operations",
    "body": "package com.atsj.survey.service;\n\nimport com.atsj.survey.domain.AcceptedSurvey;\n\npublic interface SurveyStore extends SurveySnapshotSource {\n    // Insert-only: false for an existing exact ID. Null: IllegalArgumentException(\"MISSING_ACCEPTED_SURVEY\").\n    boolean register(AcceptedSurvey survey);\n\n    // Replace an existing exact ID only; false if absent. Null: IllegalArgumentException(\"MISSING_ACCEPTED_SURVEY\").\n    boolean update(AcceptedSurvey replacement);\n\n    // Exact case-sensitive ID; null if missing. Null/blank key: IllegalArgumentException(\"INVALID_ID\").\n    AcceptedSurvey find(String id);\n\n    // Number of distinct registered IDs.\n    int size();\n}",
    "te": "`public interface SurveyStore extends SurveySnapshotSource` లో extends interface-to-interface inheritance. Child interface parent contract పొందుతుంది. కాబట్టి snapshot() మళ్లీ declare చేయకుండా register, update, find, size signatures మాత్రమే add చేస్తున్నాం. SurveyStore reference ఉన్న caller ఈ ఐదు methods access చేయగలడు; SurveySnapshotSource typed caller మాత్రం snapshot() మాత్రమే. Class inheritance extends తో confusion వద్దు: interface extends interface, class implements interface (next step).\n\n```java\nboolean register(AcceptedSurvey survey);\nboolean update(AcceptedSurvey replacement);\nAcceptedSurvey find(String id);\nint size();\n```\n\nregister and update boolean meanings existing semantics: register true only new key, duplicate false. update true existing key replace, missing false; never upsert. Null input IllegalArgumentException(\"MISSING_ACCEPTED_SURVEY\"). find valid missing ID null return; null/blank query throws INVALID_ID. size distinct IDs count. Method declarations omit algorithm deliberately — map.putIfAbsent, Map.replace belongs to class, not this signature.\n\nImplementation selection independent కానీ behavior interchangeable ఉండాలి. Different implementation returning false on every register would compile yet violate semantic contract. That's why tests still essential. Interface extension full store has snapshot capability, so full store object can be supplied to report that only needs read interface. Report need not know any concrete registry constructor. Next constructor injection explicit Java code లో చూద్దాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 213,
    "day": 15,
    "screen": "IntelliJ IDEA / SurveyStore.java",
    "questions": []
  },
  "D015-A04": {
    "time": "10:25",
    "app": "IntelliJ IDEA",
    "domain": "Interface consumer",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/service/SurveyInventoryReport.java",
    "title": "Inject only the snapshot dependency through the report constructor",
    "body": "package com.atsj.survey.service;\n\nimport java.util.List;\nimport com.atsj.survey.domain.AcceptedSurvey;\n\npublic final class SurveyInventoryReport {\n    private final SurveySnapshotSource source;\n\n    public SurveyInventoryReport(SurveySnapshotSource source) {\n        if (source == null) throw new IllegalArgumentException(\"MISSING_SNAPSHOT_SOURCE\");\n        this.source = source;\n    }",
    "te": "Report service లో `private final SurveySnapshotSource source;` field type concrete SurveyRegistry కాదు. private అంటే external code direct access కాదు; final means initialized reference reassign చేయలేం, source backing state change కాకూడదు అని కాదు. Class final prohibits subclassing, not interface participation. Constructor same class name SurveyInventoryReport with no return type; caller source object supplied.\n\n```java\npublic SurveyInventoryReport(SurveySnapshotSource source) {\n    if (source == null) throw new IllegalArgumentException(\"MISSING_SNAPSHOT_SOURCE\");\n    this.source = source;\n}\n```\n\nParameter source and instance field source same name. `this.source` receiver field, right-side source constructor argument. Null guard before assignment: valid report always has source reference; invalid null dependency fails early with stable message. New constructor does not call snapshot or make own SurveyRegistry. Dependency injection means object receives dependency from outside instead of creating it itself; no Spring, decorators or magic. Caller explicitly chooses implementation with new and passes it in.\n\nIf field was SurveyRegistry and constructor created `new SurveyRegistry()` internally, report would be tied to empty private registry, existing registered entries visible కావు. If type SurveyStore, report could access writes unnecessarily. Narrow type only read methods exposes. Concrete registry state changes through external writer; report asks current snapshot when used. Test with fixed source later proves decoupling. First implement actual calculation.",
    "qs": [
      [
        176,
        "Abstraction separates what a component needs from how it is supplied. SurveyInventoryReport declares a SurveySnapshotSource dependency rather than a SurveyRegistry; it calls snapshot() without depending on LinkedHashMap or creating storage. A compatible implementation can be supplied without changing the report, while behavioral contract tests protect substitutes."
      ],
      [
        803,
        "Tight coupling means a consumer depends on specific implementation details, for example constructing SurveyRegistry internally and accessing its map. Loose coupling means depending on a stable, narrow capability and selecting the implementation externally. The report accepts SurveySnapshotSource by constructor, so a real registry or test source can provide snapshots; it still depends on the documented snapshot contract."
      ],
      [
        1136,
        "Manual constructor injection: declare a private final field typed as the needed interface, accept that interface in the constructor, reject null, assign this.source = source, and let the caller instantiate and pass the implementation. For example new SurveyInventoryReport(new SurveyRegistry()) after the registry implements SurveyStore, or pass a FixedSnapshotSource in tests. No Spring container is required."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 214,
    "day": 15,
    "screen": "IntelliJ IDEA / SurveyInventoryReport.java",
    "questions": [
      {
        "id": 176,
        "code": "Q0176",
        "question": "How does abstraction help in achieving loose coupling in a software application?",
        "answer": "Abstraction separates what a component needs from how it is supplied. SurveyInventoryReport declares a SurveySnapshotSource dependency rather than a SurveyRegistry; it calls snapshot() without depending on LinkedHashMap or creating storage. A compatible implementation can be supplied without changing the report, while behavioral contract tests protect substitutes.",
        "day": 15,
        "step": 214,
        "action": "D015-A04",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/service/SurveyInventoryReport.java"
      },
      {
        "id": 803,
        "code": "Q0803",
        "question": "What is the difference between Loose Coupling and Tight Coupling?",
        "answer": "Tight coupling means a consumer depends on specific implementation details, for example constructing SurveyRegistry internally and accessing its map. Loose coupling means depending on a stable, narrow capability and selecting the implementation externally. The report accepts SurveySnapshotSource by constructor, so a real registry or test source can provide snapshots; it still depends on the documented snapshot contract.",
        "day": 15,
        "step": 214,
        "action": "D015-A04",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/service/SurveyInventoryReport.java"
      },
      {
        "id": 1136,
        "code": "Q1136",
        "question": "How would you implement Dependency Injection without using a Framework like Spring?",
        "answer": "Manual constructor injection: declare a private final field typed as the needed interface, accept that interface in the constructor, reject null, assign this.source = source, and let the caller instantiate and pass the implementation. For example new SurveyInventoryReport(new SurveyRegistry()) after the registry implements SurveyStore, or pass a FixedSnapshotSource in tests. No Spring container is required.",
        "day": 15,
        "step": 214,
        "action": "D015-A04",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/service/SurveyInventoryReport.java"
      }
    ]
  },
  "D015-A05": {
    "time": "10:55",
    "app": "IntelliJ IDEA",
    "domain": "Interface consumer",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/service/SurveyInventoryReport.java",
    "title": "Calculate inventory image total from one fresh ordered snapshot",
    "body": "    public long totalImages() {\n        List<AcceptedSurvey> surveys = source.snapshot();\n        long total = 0L;\n        for (AcceptedSurvey survey : surveys) {\n            total += survey.getCount();\n        }\n        return total;\n    }\n}",
    "te": "Constructor dependency ready, now report method. `public long totalImages()` no arguments; result long. Each invocation first `List<AcceptedSurvey> surveys = source.snapshot();` calls declared method on source reference. At runtime implementing class method runs; this is dynamic dispatch. Store implementation creates independent unmodifiable list, test source can provide fixed list. We call once per report, not once per survey or in loop condition. Therefore one consistent snapshot for this calculation under current sequential scope.\n\n```java\nlong total = 0L;\nfor (AcceptedSurvey survey : surveys) {\n    total += survey.getCount();\n}\nreturn total;\n```\n\n0L long literal. Enhanced for each accepted value; count int from getter. Compound assignment += adds and stores result; long + int promotes int to long (no int-only overflow before assignment). If two int maximums 2,147,483,647 each, total 4,294,967,294 fits long but not int. Empty list loop zero iterations -> 0L. Counts already positive validated at factory; report doesn't revalidate existing accepted metadata. No map size substitution because size records not images.\n\nTrace 10 + 20 = 30. After replacement 12 + 20 = 32. total is local variable each call, no stale cached value, no cumulative double count. Previous snapshot values don't mutate. Scope single-threaded; one snapshot does not guarantee thread safety of underlying map. Next link full caller so compiler checks relationship.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 215,
    "day": 15,
    "screen": "IntelliJ IDEA / SurveyInventoryReport.java",
    "questions": []
  },
  "D015-A06": {
    "time": "11:25",
    "app": "IntelliJ IDEA",
    "domain": "Interface workflow",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/cli/RegistryInterfaceDemo.java",
    "title": "Wire a full-store reference and a read-only report into one caller",
    "body": "package com.atsj.survey.cli;\n\nimport com.atsj.survey.domain.AcceptedSurvey;\nimport com.atsj.survey.domain.SurveyRecord;\nimport com.atsj.survey.service.SurveyRegistry;\nimport com.atsj.survey.service.SurveyStore;\nimport com.atsj.survey.service.SurveyInventoryReport;\n\npublic class RegistryInterfaceDemo {\n    public static void main(String[] args) {\n        SurveyStore store = new SurveyRegistry();\n        SurveyInventoryReport report = new SurveyInventoryReport(store);\n        AcceptedSurvey first = AcceptedSurvey.from(new SurveyRecord(\"SUR-1502\", 10, 100L, 0, 0));\n        AcceptedSurvey second = AcceptedSurvey.from(new SurveyRecord(\"SUR-1501\", 20, 200L, 0, 0));\n        System.out.println(\"Empty inventory=\" + report.totalImages());\n        System.out.println(\"Registered first=\" + store.register(first));\n        System.out.println(\"Registered second=\" + store.register(second));\n        System.out.println(\"Before correction total=\" + report.totalImages());\n        AcceptedSurvey corrected = AcceptedSurvey.from(new SurveyRecord(\"SUR-1502\", 12, 120L, 0, 0));\n        System.out.println(\"Duplicate refused=\" + !store.register(corrected));\n        System.out.println(\"Correction accepted=\" + store.update(corrected));\n        System.out.println(\"After correction total=\" + report.totalImages());\n        System.out.println(\"Stored count=\" + store.find(\"SUR-1502\").getCount());\n        System.out.println(\"Registry size=\" + store.size());\n    }\n}",
    "te": "ఇప్పుడు consuming CLI లో type declarations read చేయండి. `SurveyStore store = new SurveyRegistry();` left side interface reference, right side concrete object creation. We expect SurveyRegistry to implement contract; currently Day 14 class declaration hasn't been adapted yet. Compiler will require nominal relationship even when public methods names match. Next step compile చేసి real error inspect చేద్దాం; code ఇంకా successful అని claim కాదు.\n\n```java\nSurveyInventoryReport report = new SurveyInventoryReport(store);\n```\n\nConstructor accepts SurveySnapshotSource; SurveyStore extends parent so same reference value can widen implicitly. No new store copy, both writer store and read dependency refer to same underlying instance. report cannot call register through its field type. Store uses register first/second, then report reads 30. Corrected object same ID count 12; println duplicate refused = !store.register(corrected) so true means actual register result false, not duplicate inserted. store.update(corrected) expected true. Report same object instance invoked again to read fresh snapshot, 32. find accesses current accepted value and size 2. \n\nEmpty inventory before registration 0; no null source. Exact same previous update contract retained. We anticipate real compile error because class currently not implements SurveyStore; distinguish type checking from runtime behavior. Once adaptation done, rerun exact compile and execute demo before marking fixed.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 216,
    "day": 15,
    "screen": "IntelliJ IDEA / RegistryInterfaceDemo.java",
    "questions": []
  },
  "D015-A07": {
    "time": "11:50",
    "app": "PowerShell",
    "domain": "Interface diagnostics",
    "path": "career/day-015/setup/01-reproduce-interface.ps1",
    "title": "Compile the client against the unadapted registry and inspect the type error",
    "body": "# Windows PowerShell guided replay (not executed); from career/project.\n# Historical failure: before SurveyRegistry declared implements SurveyStore.\njavac -d packaged/out (Get-ChildItem packaged/src/main/java -Recurse -Filter *.java).FullName\n$LASTEXITCODE",
    "te": "ఇప్పుడు actual build attempt. PowerShell guided syntax Get-ChildItem ... -Recurse -Filter *.java collects all main source file full paths, javac -d packaged/out outputs class files. $LASTEXITCODE native compiler status. Linux లో standalone javac executable లేదు; JDK compiler module `java -m jdk.compiler/com.sun.tools.javac.Main` used. Source wildcard per package; classpath not needed for full independent source build. \n\nObserved compiler response: RegistryInterfaceDemo.java:11 incompatible types: SurveyRegistry cannot be converted to SurveyStore. Caret new SurveyRegistry expression మీద. Exit code 1. JVM execution stage కాదు, compile stage unsuccessful; do not run stale classes and claim current build works. Class has correct methods already but Java nominal typing makes declaration relationship explicit. Java structural typing లా names match automatically compatible అవ్వదు. \n\nBUG-015-A opens red now. Problem cast తో suppress చేయకూడదు; `(SurveyStore) ...` unsupported actual relationship would not solve. Correct fix existing class explicitly implements interface, methods compatible public signatures; no behavioral changes required. Existing Day 14 compiled code did behave correctly. Current new client is migration failing until class adapts. After code edit compile success and demo evidence needed before green chip.\n\n```text\njava -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java packaged/src/main/java/com/atsj/survey/error/*.java packaged/src/main/java/com/atsj/survey/cli/*.java\npackaged/src/main/java/com/atsj/survey/cli/RegistryInterfaceDemo.java:11: error: incompatible types: SurveyRegistry cannot be converted to SurveyStore\n        SurveyStore store = new SurveyRegistry();\n                            ^\n1 error\nExit code: 1\n```",
    "qs": [],
    "result": "[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java packaged/src/main/java/com/atsj/survey/error/*.java packaged/src/main/java/com/atsj/survey/cli/*.java\npackaged/src/main/java/com/atsj/survey/cli/RegistryInterfaceDemo.java:11: error: incompatible types: SurveyRegistry cannot be converted to SurveyStore\n        SurveyStore store = new SurveyRegistry();\n                            ^\n1 error\nExit code: 1",
    "verified": true,
    "step": 217,
    "day": 15,
    "screen": "PowerShell / 01-reproduce-interface.ps1",
    "questions": [],
    "responses": [
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java packaged/src/main/java/com/atsj/survey/error/*.java packaged/src/main/java/com/atsj/survey/cli/*.java",
        "output": "packaged/src/main/java/com/atsj/survey/cli/RegistryInterfaceDemo.java:11: error: incompatible types: SurveyRegistry cannot be converted to SurveyStore\n        SurveyStore store = new SurveyRegistry();\n                            ^\n1 error",
        "exit": 1,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      }
    ]
  },
  "D015-A08": {
    "time": "13:00",
    "app": "IntelliJ IDEA",
    "domain": "Interface implementation",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/service/SurveyRegistry.java",
    "title": "Adapt the existing final registry with implements and Override annotations",
    "body": "public final class SurveyRegistry implements SurveyStore {\n    private final Map<String, AcceptedSurvey> byId = new LinkedHashMap<>();\n    @Override\n    public boolean register(AcceptedSurvey survey) {\n        if (survey == null) throw new IllegalArgumentException(\"MISSING_ACCEPTED_SURVEY\");\n        return byId.putIfAbsent(survey.getId(), survey) == null;\n    }\n    @Override\n    public AcceptedSurvey find(String id) {\n        if (id == null || id.isBlank()) throw new IllegalArgumentException(\"INVALID_ID\");\n        return byId.get(id);\n    }\n    @Override\n    public int size() {\n        return byId.size();\n    }\n    @Override\n    public List<AcceptedSurvey> snapshot() {\n        return List.copyOf(byId.values());\n    }\n    @Override\n    public boolean update(AcceptedSurvey replacement) {\n        if (replacement == null) throw new IllegalArgumentException(\"MISSING_ACCEPTED_SURVEY\");\n        return byId.replace(replacement.getId(), replacement) != null;\n    }\n}",
    "te": "Compiler type error root cause resolve చేద్దాం. `public final class SurveyRegistry implements SurveyStore` లో implements explicitly satisfies interface. final class can implement interfaces, cannot be extended. Java class can implement multiple interfaces if needed, but here one full SurveyStore inherits snapshot parent, class must fulfill all five. Interface itself final declare చేయలేం because implementations needed. Class public allows CLI different package use.\n\nExisting method bodies untouched: register putIfAbsent; find exact key; size; snapshot List.copyOf; update replace. Previous guard messages, ordering same. Each method కి @Override annotation now existing blank lines లో add చేశాం (old stable code ranges retained). Compiler validates method signature overrides inherited interface method: name, parameter types, compatible return type and public access. Typo change or missing abstract method means concrete class compile failure. Method body semantics compiler cannot prove correct; regression verifies. \n\nA caller typed SurveyStore is now legal; `SurveySnapshotSource readOnly = store` also legal via extension chain. At runtime same SurveyRegistry object, dispatch from reference to actual implementation. Implementation remains private LinkedHashMap, no public data access. We don't extend a new class or duplicate storage. Next compile and run the previously failing client; code edit alone not sufficient proof, defect stays red until observed success.",
    "qs": [
      [
        179,
        "No. An interface cannot be declared final, because an interface contract is intended to be implemented or extended. A final concrete class can implement interfaces; SurveyRegistry is final and implements SurveyStore. final prevents subclassing that class, not interface implementation."
      ],
      [
        183,
        "Use an interface when consumers need a capability contract across potentially unrelated classes; use class inheritance when a true is-a relationship and shared state or behavior justify it. SurveySnapshotSource defines read capability without storage; SurveyRegistry and a fixed test source both implement it. Neither needs to inherit the other’s storage or constructors."
      ],
      [
        148,
        "Java supports compile-time method overloading and runtime polymorphism through overriding and interface implementations. A reference typed as an interface may hold a compatible concrete object. A call such as source.snapshot() is checked against the declared interface at compile time and dispatched to the concrete implementation at runtime. SurveyStore extends SurveySnapshotSource; SurveyRegistry implements it."
      ],
      [
        150,
        "Java supports compile-time method overloading and runtime polymorphism through overriding and interface implementations. A reference typed as an interface may hold a compatible concrete object. A call such as source.snapshot() is checked against the declared interface at compile time and dispatched to the concrete implementation at runtime. SurveyStore extends SurveySnapshotSource; SurveyRegistry implements it."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 218,
    "day": 15,
    "screen": "IntelliJ IDEA / SurveyRegistry.java",
    "questions": [
      {
        "id": 179,
        "code": "Q0179",
        "question": "Can an Interface be declared final?",
        "answer": "No. An interface cannot be declared final, because an interface contract is intended to be implemented or extended. A final concrete class can implement interfaces; SurveyRegistry is final and implements SurveyStore. final prevents subclassing that class, not interface implementation.",
        "day": 15,
        "step": 218,
        "action": "D015-A08",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/service/SurveyRegistry.java"
      },
      {
        "id": 183,
        "code": "Q0183",
        "question": "Can you provide examples of when to use an interface versus when to extend a class?",
        "answer": "Use an interface when consumers need a capability contract across potentially unrelated classes; use class inheritance when a true is-a relationship and shared state or behavior justify it. SurveySnapshotSource defines read capability without storage; SurveyRegistry and a fixed test source both implement it. Neither needs to inherit the other’s storage or constructors.",
        "day": 15,
        "step": 218,
        "action": "D015-A08",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/service/SurveyRegistry.java"
      },
      {
        "id": 148,
        "code": "Q0148",
        "question": "How does Java achieve polymorphism?",
        "answer": "Java supports compile-time method overloading and runtime polymorphism through overriding and interface implementations. A reference typed as an interface may hold a compatible concrete object. A call such as source.snapshot() is checked against the declared interface at compile time and dispatched to the concrete implementation at runtime. SurveyStore extends SurveySnapshotSource; SurveyRegistry implements it.",
        "day": 15,
        "step": 218,
        "action": "D015-A08",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/service/SurveyRegistry.java",
        "answerGroup": 148
      },
      {
        "id": 150,
        "code": "Q0150",
        "question": "Can you tell me how Java implements polymorphism?",
        "answer": "Java supports compile-time method overloading and runtime polymorphism through overriding and interface implementations. A reference typed as an interface may hold a compatible concrete object. A call such as source.snapshot() is checked against the declared interface at compile time and dispatched to the concrete implementation at runtime. SurveyStore extends SurveySnapshotSource; SurveyRegistry implements it.",
        "day": 15,
        "step": 218,
        "action": "D015-A08",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/service/SurveyRegistry.java",
        "answerGroup": 148
      }
    ]
  },
  "D015-A09": {
    "time": "13:25",
    "app": "PowerShell",
    "domain": "Interface diagnostics",
    "path": "career/day-015/setup/02-run-interface.ps1",
    "title": "Recompile and execute the interface-based registry and inventory workflow",
    "body": "# Windows PowerShell guided replay (not executed); from career/project.\njavac -d packaged/out (Get-ChildItem packaged/src/main/java -Recurse -Filter *.java).FullName\n$LASTEXITCODE\njava -cp packaged/out com.atsj.survey.cli.RegistryInterfaceDemo\n$LASTEXITCODE",
    "te": "ఇప్పుడు same compilation command retry చేశాం after implements addition and @Override checks. Actual response no stdout/stderr, exit 0: prior incompatible types error no longer present. Then Java launcher `java -cp packaged/out com.atsj.survey.cli.RegistryInterfaceDemo` package-qualified main name, classpath compiled root. Exit 0. BUG-015-A closes at this exact verified action 219, not at source edit. \n\nOutput interpretation line by line: empty inventory=0 because snapshot empty. Registered first/second=true, two entries inserted. Before correction total=30 (10+20). Duplicate refused=true because !false; original remains. Correction accepted=true existing key replacement. After correction total=32 (12+20); stored count=12 and Registry size=2. Report object same, no new constructor, each invocation reads current accepted snapshot. \n\nThis proves interface assignment and runtime behavior across both capabilities. It doesn't prove alternative implementation substitution or int boundary yet. Could still be a hidden hard dependency on concrete class inside report. Need test-only independent implementation of narrow contract, then report with both sources. Existing update and equality baseline check also re-run after tests. Real command evidence included, PowerShell guide not executed.\n\n```text\njava -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java packaged/src/main/java/com/atsj/survey/error/*.java packaged/src/main/java/com/atsj/survey/cli/*.java\n(No stdout/stderr)\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.cli.RegistryInterfaceDemo\nEmpty inventory=0\nRegistered first=true\nRegistered second=true\nBefore correction total=30\nDuplicate refused=true\nCorrection accepted=true\nAfter correction total=32\nStored count=12\nRegistry size=2\nExit code: 0\n```",
    "qs": [],
    "result": "[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java packaged/src/main/java/com/atsj/survey/error/*.java packaged/src/main/java/com/atsj/survey/cli/*.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.cli.RegistryInterfaceDemo\nEmpty inventory=0\nRegistered first=true\nRegistered second=true\nBefore correction total=30\nDuplicate refused=true\nCorrection accepted=true\nAfter correction total=32\nStored count=12\nRegistry size=2\nExit code: 0",
    "verified": true,
    "step": 219,
    "day": 15,
    "screen": "PowerShell / 02-run-interface.ps1",
    "questions": [],
    "responses": [
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java packaged/src/main/java/com/atsj/survey/error/*.java packaged/src/main/java/com/atsj/survey/cli/*.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.cli.RegistryInterfaceDemo",
        "output": "Empty inventory=0\nRegistered first=true\nRegistered second=true\nBefore correction total=30\nDuplicate refused=true\nCorrection accepted=true\nAfter correction total=32\nStored count=12\nRegistry size=2",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      }
    ]
  },
  "D015-A10": {
    "time": "14:00",
    "app": "IntelliJ IDEA",
    "domain": "Interface verification",
    "path": "career/project/packaged/src/test/java/com/atsj/survey/service/SurveyInterfaceTest.java",
    "title": "Create a test-only fixed snapshot implementation and assertion helpers",
    "body": "package com.atsj.survey.service;\n\nimport java.util.List;\nimport com.atsj.survey.domain.AcceptedSurvey;\nimport com.atsj.survey.domain.SurveyRecord;\n\npublic class SurveyInterfaceTest {\n    private static int passed;\n\n    private static void check(boolean condition, String label) {\n        if (!condition) throw new AssertionError(label);\n        passed++;\n        System.out.println(\"PASS \" + label);\n    }\n\n    private static AcceptedSurvey survey(String id, int count) {\n        return AcceptedSurvey.from(new SurveyRecord(id, count, 0L, 0, 0));\n    }\n\n    // Test-only implementation of the read capability, not a writable store.\n    private static final class FixedSnapshotSource implements SurveySnapshotSource {\n        private final List<AcceptedSurvey> values;\n        private int calls;\n\n        private FixedSnapshotSource(List<AcceptedSurvey> values) {\n            this.values = List.copyOf(values);\n        }\n\n        @Override\n        public List<AcceptedSurvey> snapshot() {\n            calls++;\n            return values;\n        }\n    }",
    "te": "New test class లో existing check helper pattern familiar: boolean condition false => AssertionError, else passed count and label. survey(...) helper accepted raw via factory; bytes zero allowed, coordinates valid. New concept test double: real registry setup అవసరం లేకుండా report expected input control చేయడం. \n\n```java\nprivate static final class FixedSnapshotSource implements SurveySnapshotSource {\n    private final List<AcceptedSurvey> values;\n    private int calls;\n    ...\n}\n```\n\nThis is a nested class inside test class. private means enclosing test only uses it; static nested type doesn't require enclosing SurveyInterfaceTest instance (static main can create directly). final prohibits subclass; implements narrow interface only, not SurveyStore. Constructor copies supplied list with List.copyOf, guaranteeing unmodifiable stored snapshot. Immutable AcceptedSurvey values, no writer operations. `calls` starts zero by default for instance int. snapshot override increments calls and returns immutable values. Counter measures how many times report reads data, not real registry count; return type List<AcceptedSurvey>. \n\nThis isn't another production store and shouldn't fake register/update methods. Only snapshot contract needed. If report constructor required concrete SurveyRegistry, new FixedSnapshotSource could not pass, making coupling apparent. Test double lets us verify report in isolation using 7+11 and overflow boundary. Next real store contract test and same report behavior.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 220,
    "day": 15,
    "screen": "IntelliJ IDEA / SurveyInterfaceTest.java",
    "questions": []
  },
  "D015-A11": {
    "time": "14:30",
    "app": "IntelliJ IDEA",
    "domain": "Interface verification",
    "path": "career/project/packaged/src/test/java/com/atsj/survey/service/SurveyInterfaceTest.java",
    "title": "Verify the full and read-only references observe the same registry state",
    "body": "    public static void main(String[] args) {\n        SurveyStore store = new SurveyRegistry();\n        SurveySnapshotSource readOnly = store;\n        SurveyInventoryReport report = new SurveyInventoryReport(readOnly);\n        check(store.size() == 0 && readOnly.snapshot().isEmpty(), \"empty store through interface\");\n        check(report.totalImages() == 0L, \"empty inventory reports zero\");\n        AcceptedSurvey first = survey(\"SUR-1502\", 10);\n        AcceptedSurvey second = survey(\"SUR-1501\", 20);\n        check(store.register(first) && store.register(second), \"register through interface\");\n        check(store.find(new String(\"SUR-1502\")) == first, \"exact ID lookup through interface\");\n        check(report.totalImages() == 30L, \"real inventory sum\");\n        List<AcceptedSurvey> before = readOnly.snapshot();\n        AcceptedSurvey replacement = survey(\"SUR-1502\", 12);\n        check(!store.register(replacement), \"interface preserves insert-only rule\");\n        check(store.update(replacement), \"interface accepts existing correction\");\n        check(report.totalImages() == 32L, \"existing report reads fresh snapshot after update\");\n        check(store.find(\"SUR-1502\") == replacement && store.size() == 2, \"updated value and same size\");\n        check(before.get(0) == first && readOnly.snapshot().get(0) == replacement,\n                \"old snapshot retains old value\");\n        check(readOnly.snapshot().get(1) == second, \"first-registration order retained\");\n        check(!store.update(survey(\"SUR-1599\", 1)) && store.find(\"SUR-1599\") == null,\n                \"missing correction does not insert\");\n        check(report.totalImages() == 32L, \"rejected change leaves inventory intact\");",
    "te": "Test real implementation via declared interfaces. `SurveyStore store = new SurveyRegistry(); SurveySnapshotSource readOnly = store;` second assignment is reference widening, not cloning. Both point to same object, different accessible method sets. Report takes readOnly, never needs register. First check empty size/snapshot and total zero. Register values 10/20, find via distinct String same text compares reference to first object, report sum 30. \n\nCapture readOnly.snapshot before update. Register corrected false, update true, existing report.totalImages() returns 32. find returns replacement ref and size remains 2. `before.get(0) == first && readOnly.snapshot().get(0) == replacement` tests independent old membership/value, no alias mutation. Next index second same order. Missing update false && find null; report still 32. These assertions reuse specific prior contract via new interface reference, not mark day 13/14 concepts newly learned.\n\nFocus on abstraction preserving observable behavior: type adaptation shouldn't silently change business semantics. Report does not cache stale total and doesn't create separate registry. Runtime output follows same path through interface methods. Now alternate read-only source verifies substitute input without needing writer operations.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 221,
    "day": 15,
    "screen": "IntelliJ IDEA / SurveyInterfaceTest.java",
    "questions": []
  },
  "D015-A12": {
    "time": "15:00",
    "app": "IntelliJ IDEA",
    "domain": "Interface verification",
    "path": "career/project/packaged/src/test/java/com/atsj/survey/service/SurveyInterfaceTest.java",
    "title": "Test alternate source substitution, snapshot call count and long range",
    "body": "        FixedSnapshotSource stub = new FixedSnapshotSource(\n                List.of(survey(\"SUR-A\", 7), survey(\"SUR-B\", 11)));\n        SurveyInventoryReport testReport = new SurveyInventoryReport(stub);\n        check(stub.calls == 0, \"constructor does not read data\");\n        check(testReport.totalImages() == 18L, \"report accepts a different snapshot implementation\");\n        check(stub.calls == 1, \"one snapshot per report invocation\");\n        check(testReport.totalImages() == 18L && stub.calls == 2, \"second invocation takes a fresh snapshot\");\n        check(new SurveyInventoryReport(new FixedSnapshotSource(List.of())).totalImages() == 0L,\n                \"empty read-only source\");\n        FixedSnapshotSource large = new FixedSnapshotSource(\n                List.of(survey(\"SUR-C\", Integer.MAX_VALUE), survey(\"SUR-D\", Integer.MAX_VALUE)));\n        check(new SurveyInventoryReport(large).totalImages() == 4294967294L,\n                \"long total avoids int overflow\");\n        try {\n            new SurveyInventoryReport(null);\n            throw new AssertionError(\"Expected missing snapshot source\");\n        } catch (IllegalArgumentException e) {\n            check(\"MISSING_SNAPSHOT_SOURCE\".equals(e.getMessage()), \"null dependency rejected\");\n        }\n        System.out.println(passed + \" checks passed\");\n    }\n}",
    "te": "Create FixedSnapshotSource using `List.of(survey(\"SUR-A\", 7), survey(\"SUR-B\", 11))`; List.of factory creates unmodifiable list (no null elements). New SurveyInventoryReport(stub) legal because stub implements read interface. Same report class as real registry; no special test branch. `stub.calls == 0` constructor must not read snapshot before total invoked. total=18, calls=1: exactly one snapshot per calculation. Repeated call total=18 and calls=2: fresh snapshot on next invocation rather than cache. Fixed source data stays same deliberately; real registry test proves changes visible.\n\n```java\ncheck(new SurveyInventoryReport(large).totalImages() == 4294967294L,\n        \"long total avoids int overflow\");\n```\n\nlarge holds two AcceptedSurvey counts Integer.MAX_VALUE = 2,147,483,647, valid count positive. Expected combined long exact 4,294,967,294. Suffix L tells compiler literal long, cannot fit int. Test catches wrong int accumulator even if returned long (would already overflow). Empty List.of inferred type by constructor, total zero. null report dependency constructor must throw expected IllegalArgumentException with stable code. \n\nFull test proves substitution of narrow capability and correct aggregation, not general equivalence of two writable stores. Concrete behavior comes from implementation object. Next compile and run 20 explicit assertions, actual stdout shows labels.",
    "qs": [
      [
        149,
        "For an inventory report, the same SurveyInventoryReport can consume snapshots from a live in-memory SurveyRegistry or a test-only FixedSnapshotSource. The caller supplies one implementation of SurveySnapshotSource. The report invokes snapshot() and totals the counts without changing its own implementation; this is runtime polymorphism applied to a practical reporting workflow."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 222,
    "day": 15,
    "screen": "IntelliJ IDEA / SurveyInterfaceTest.java",
    "questions": [
      {
        "id": 149,
        "code": "Q0149",
        "question": "Can you provide a real-life example where polymorphism is beneficial?",
        "answer": "For an inventory report, the same SurveyInventoryReport can consume snapshots from a live in-memory SurveyRegistry or a test-only FixedSnapshotSource. The caller supplies one implementation of SurveySnapshotSource. The report invokes snapshot() and totals the counts without changing its own implementation; this is runtime polymorphism applied to a practical reporting workflow.",
        "day": 15,
        "step": 222,
        "action": "D015-A12",
        "status": "introduced",
        "evidence": "career/project/packaged/src/test/java/com/atsj/survey/service/SurveyInterfaceTest.java"
      }
    ]
  },
  "D015-A13": {
    "time": "15:30",
    "app": "PowerShell",
    "domain": "Interface verification",
    "path": "career/day-015/setup/03-interface-tests.ps1",
    "title": "Compile and run the 20 interface and inventory assertions",
    "body": "# Windows PowerShell guided replay (not executed); from career/project.\njavac -cp packaged/out -d packaged/out (Get-ChildItem packaged/src/test/java -Recurse -Filter *.java).FullName\n$LASTEXITCODE\njava -cp packaged/out com.atsj.survey.service.SurveyInterfaceTest\n$LASTEXITCODE",
    "te": "Time to execute test code, not just read it. `-cp packaged/out` main bytecode available to compiler, `-d packaged/out` compiled test classes go into matching package folders. Test root wildcard service/*.java builds all service tests; Linux actual compiler module equivalent, no stdout/stderr and exit 0. Then java -cp packaged/out with full SurveyInterfaceTest name executes main. Each assertion helper checks behavior; failure would throw AssertionError and stop with nonzero exit.\n\nActual 20 checks passed. First group empty/register/find/total and existing correction through interface, old snapshot, order, missing update, unchanged report. Second group constructor no read, alternative source accepted, one snapshot per call, empty source, long total, null dependency. Important new evidence: report is genuinely coupled only to read capability, reference assignment alone isn't enough — both runtime implementations work. \n\nA passed boundary with long avoids silent int overflow; previous day's equals/hash remains outside this new feature but must pass regression. New test-only stub isn't verified full writable implementation; exact claim only snapshot contract consumer. Next execute prior packaged tests plus historical core suites. Learner assessment not automatic.\n\n```text\njava -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/*.java\n(No stdout/stderr)\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.service.SurveyInterfaceTest\nPASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed\nExit code: 0\n```",
    "qs": [],
    "result": "[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/*.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.service.SurveyInterfaceTest\nPASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed\nExit code: 0",
    "verified": true,
    "step": 223,
    "day": 15,
    "screen": "PowerShell / 03-interface-tests.ps1",
    "questions": [],
    "responses": [
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/*.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.service.SurveyInterfaceTest",
        "output": "PASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      }
    ]
  },
  "D015-A14": {
    "time": "15:55",
    "app": "PowerShell",
    "domain": "Interface verification",
    "path": "career/day-015/setup/04-regression.ps1",
    "title": "Re-run prior registry, equality, routing, intake and historical test suites",
    "body": "# Windows PowerShell guided replay (not executed); from career/project.\nforeach ($test in @(\"SurveyUpdateEqualityTest\", \"SurveyRegistryTest\", \"RoutingServiceTest\", \"ExternalIntakeServiceTest\")) {\n    java -cp packaged/out \"com.atsj.survey.service.$test\"\n    $LASTEXITCODE\n}\njavac -d out (Get-ChildItem src -Filter *.java).FullName\n$LASTEXITCODE\nforeach ($test in @(\"AcceptedSurveyTest\", \"BatchSubmissionTest\", \"FullSurveyBatchTest\", \"RoutePolicyTest\", \"SubmissionTest\", \"SurveyBatchTest\", \"SurveyValidationTest\", \"TypedSubmissionTest\")) {\n    java -cp out $test\n    $LASTEXITCODE\n}",
    "te": "ఇప్పుడు main SurveyRegistry declaration changed; method bodies same అయినా existing clients still use concrete type. Need evidence all previous paths still compile and run. Four packaged suites run against today's compiled classes: SurveyUpdateEqualityTest 32, SurveyRegistryTest 21, RoutingServiceTest 11, ExternalIntakeServiceTest 19 = 83. This retains Day 14 equality/hash contract and correction semantics, Day 13 collection behavior, earlier routes and error handling. \n\nHistorical un-packaged Java src separate; compile `-d out src/*.java` with JDK compiler module; no output exit 0. Eight original test mains via `java -cp out TestName` return 94 checks. Total 83+94=177 prior checks, with today's 20 = 197. Actual command outputs and exit status below. PowerShell equivalent foreach uses array of test class names, each native exit captured; no real Windows claims. \n\nWhy both? Interface API evolution should preserve compatible concrete callers; packaged tests actual verify. Historical source files remain unchanged. Earlier source history and 210 original replay IDs preserved. This is quality regression for tested contract, not database performance/concurrency proof. Next independent practice and review, then file input assignment.\n\n```text\njava -cp packaged/out com.atsj.survey.service.SurveyUpdateEqualityTest\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.service.SurveyRegistryTest\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.service.RoutingServiceTest\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.service.ExternalIntakeServiceTest\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\nExit code: 0\n```\n\n```text\njava -m jdk.compiler/com.sun.tools.javac.Main -d out src/*.java\n(No stdout/stderr)\nExit code: 0\n```\n\n```text\njava -cp out AcceptedSurveyTest\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\nExit code: 0\n```\n\n```text\njava -cp out BatchSubmissionTest\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\nExit code: 0\n```\n\n```text\njava -cp out FullSurveyBatchTest\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\nExit code: 0\n```\n\n```text\njava -cp out RoutePolicyTest\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\nExit code: 0\n```\n\n```text\njava -cp out SubmissionTest\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\nExit code: 0\n```\n\n```text\njava -cp out SurveyBatchTest\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\nExit code: 0\n```\n\n```text\njava -cp out SurveyValidationTest\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\nExit code: 0\n```\n\n```text\njava -cp out TypedSubmissionTest\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nExit code: 0\n```",
    "qs": [],
    "result": "[Verified reference]\njava -cp packaged/out com.atsj.survey.service.SurveyUpdateEqualityTest\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.service.SurveyRegistryTest\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.service.RoutingServiceTest\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.service.ExternalIntakeServiceTest\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\nExit code: 0\n\n[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -d out src/*.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out AcceptedSurveyTest\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out BatchSubmissionTest\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out FullSurveyBatchTest\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out RoutePolicyTest\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out SubmissionTest\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out SurveyBatchTest\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out SurveyValidationTest\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out TypedSubmissionTest\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nExit code: 0",
    "verified": true,
    "step": 224,
    "day": 15,
    "screen": "PowerShell / 04-regression.ps1",
    "questions": [],
    "responses": [
      {
        "command": "java -cp packaged/out com.atsj.survey.service.SurveyUpdateEqualityTest",
        "output": "PASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.service.SurveyRegistryTest",
        "output": "PASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.service.RoutingServiceTest",
        "output": "PASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.service.ExternalIntakeServiceTest",
        "output": "PASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -d out src/*.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out AcceptedSurveyTest",
        "output": "PASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out BatchSubmissionTest",
        "output": "PASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out FullSurveyBatchTest",
        "output": "PASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out RoutePolicyTest",
        "output": "PASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out SubmissionTest",
        "output": "PASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out SurveyBatchTest",
        "output": "PASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out SurveyValidationTest",
        "output": "PASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out TypedSubmissionTest",
        "output": "PASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      }
    ]
  },
  "D015-A15": {
    "time": "16:25",
    "app": "Workspace",
    "domain": "Interface design",
    "path": "career/day-015/02-practice.md",
    "title": "Practice type substitution and snapshot reporting independently",
    "body": "# Independent practice — interface substitution\nDeclare a SurveyStore reference assigned to a SurveyRegistry; create a SurveySnapshotSource reference to the same object.\nUse the store to register two nonalphabetical IDs and correct one accepted survey. Verify report total, size, exact lookup and old snapshot.\nTry calling update through the read-only reference in a separate scratch file; inspect the compiler error, then use the full store reference.\nImplement your own test-only snapshot source using a fixed unmodifiable list; supply it to the same report constructor and predict the result.\nTest an empty source, a null source and two Integer.MAX_VALUE counts. Compare the command responses with your predictions before assessment.",
    "te": "Independent exercise: choose different IDs and counts (e.g. SUR-42 count 4, SUR-11 count 6). `SurveyStore store = new SurveyRegistry(); SurveySnapshotSource readOnly = store;` pass readOnly to report. Predict 10, correct SUR-42 count 8, predict 14 while old snapshot still 4. Verify missing update false, size and order unchanged. Do not assume red negative example from prior replay covers your new code. \n\nIn a separate scratch source, try calling `readOnly.update(...)`. Compiler will reject method not in declared type (prediction; execute yourself and inspect actual diagnostic). Then use full store typed reference instead; don't cast to defeat capability. Explain compile-time type vs runtime object. Build own FixedSnapshotSource implementing only snapshot, input 3 accepted values; same report class receives it. Predict sum, empty result, long boundary. Test null guard and count snapshot calls. \n\nAs you work, explain why interface method signatures alone do not enforce business rules; tests prove behavior. Constructor injection means caller owns dependency selection, not necessarily framework. A read-only reference is not a frozen registry; external write visible on next snapshot. Record actual commands, stdout, exit status, then mark My Experience only after independent proof.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 225,
    "day": 15,
    "screen": "Workspace / 02-practice.md",
    "questions": []
  },
  "D015-A16": {
    "time": "17:00",
    "app": "Workspace",
    "domain": "Interface design",
    "path": "career/day-015/03-handover.md",
    "title": "Record interface adoption evidence and the next file-input assignment",
    "body": "# Day 015 handover\nSurveySnapshotSource exposes ordered unmodifiable snapshots; SurveyStore extends it with exact-ID registry operations.\nSurveyRegistry implements both capabilities through the full interface; existing methods retain their behavior.\nSurveyInventoryReport takes a read capability via its constructor and totals one fresh snapshot using long.\nPre-adaptation client failed compilation; explicit implementation corrected it. The corrected demo printed 0, 30 and 32 images for empty, registered and corrected state.\n20 new assertions and 177 prior checks passed (197 total); test-only fixed source proves report substitution, not a second writable store.\nM07 interface evidence added; file input remains outstanding. M06 and advanced-phase prerequisites remain open.\nNext: safe local manifest file input, resource ownership and per-row validation; no change to registry semantics.\nLearner assessment pending.",
    "te": "Day 15 chain recap: Day 14 registry already validated exact-ID replacement and full value equality. Today interface split distinguishes read snapshot from full store. SurveyStore extends SurveySnapshotSource; SurveyRegistry explicitly implements, no existing method behavior rewrite. Pre-adaptation client failed compile with incompatible types, corrected build/CLI exit 0: totals 0/30/32, duplicate refused true, update true, same size. BUG-015-A verified at step 219. \n\nReport constructor takes read capability; totalImages reads one fresh snapshot and sums long. Separate test-only FixedSnapshotSource proves caller works without real registry; 20 new assertions pass, 177 prior pass, 197 total. No storage/persistence/threads introduced. M07 interfaces evidence extends equality and collections; local file input remains. M06 formal build tooling open; do not automatically mark advanced milestones verified. \n\nNext assignment: reading local survey manifest file into raw records, resource closure, line-specific diagnostics and per-row validation via existing factory. Must preserve existing checked error contract and avoid silently accepting malformed rows. For now complete independent exercise, explain interface reference, injection and runtime dispatch. Review question answers and competency checklist, but learner level not assessed automatically. Verification file contains actual command-by-command evidence.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 226,
    "day": 15,
    "screen": "Workspace / 03-handover.md",
    "questions": []
  },
  "D016-A01": {
    "time": "09:00",
    "app": "Workspace",
    "domain": "Manifest design",
    "path": "career/day-016/01-contract.md",
    "title": "Define a restricted local UTF-8 manifest contract and failure boundaries",
    "body": "# Day 016 — Local manifest input contract\nAccept a trusted local UTF-8 tab-separated (TSV) file with exactly the header id, count, bytes, latitude, longitude (tab-delimited).\nOne physical line per record; no quoted or multiline fields, no header trimming or BOM. Five fields exactly; blank line is a rejected row.\nPreserve ID text verbatim; strip surrounding whitespace from numeric fields and use Java numeric parsing, then existing domain validation.\nRead with BufferedReader; owned file reader closes on success or failure. Borrowed reader stays open for its caller.\nValid rows use insert-only SurveyStore.register; duplicate IDs never overwrite. Return immutable line-number/code outcomes and counts.\nMissing or unreadable files, decoding errors, and missing/wrong headers are file-level failures; late I/O failure preserves prior writes. No transaction or untrusted upload support.",
    "te": "Day 15 లో SurveyStore interface మీద registry operations expose చేశాం, report కి read-only snapshot ఇచ్చాం. ఇప్పుడు manually Java code లో SurveyRecord objects create చేయకుండా external local text file నుంచి survey metadata తీసుకురావాలి. కొత్త input format precisely define చేయకపోతే parser behavior arbitrary అవుతుంది. ఈరోజు restricted TSV (tab-separated values), UTF-8 encoding, exact header with five fields: id, count, bytes, latitude, longitude. CSV quoted fields లేదా multiline records scope కాదు. File చిన్నది, local trusted input; arbitrary untrusted upload pipeline కాదు.\n\nRow level vs file level distinguish చేయాలి. Count parse fail, invalid latitude, wrong field count, duplicate ID — row-level rejection. Next physical line process అవ్వాలి, earlier accepted data safe. Missing file, wrong/missing header, malformed UTF-8 and read failure — file-level exception; cannot confidently continue. Header line 1 validated before any writes. Physical line number diagnostics include header, blank lines counted and rejected. ID exact text preserve, numeric surrounding whitespace strip. Existing factory validates accepted domain values; no alternate validation.\n\nImporter gets SurveyStore dependency, register only, update never called. Result immutable list of physical line/code, counts derive. Reader resource owner closes automatically; borrowed reader caller closes. Late I/O failure after some successful writes won't rollback — explicitly non-atomic, not production batch transaction. Next representative mixed manifest create చేసి actual behavior verify చేద్దాం.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 227,
    "day": 16,
    "screen": "Workspace / 01-contract.md",
    "questions": []
  },
  "D016-A02": {
    "time": "09:20",
    "app": "Workspace",
    "domain": "Manifest design",
    "path": "career/project/packaged/fixtures/manifest/mixed.tsv",
    "title": "Prepare a mixed TSV fixture with real accepted and rejected physical rows",
    "body": "id\tcount\tbytes\tlatitude\tlongitude\nSUR-1602\t10\t100\t0\t0\nSUR-1601\t20\t200\t17.3\t78.4\nSUR-1602\t99\t990\t0\t0\nSUR-BAD\toops\t10\t0\t0\nSUR-TRAIL\t1\t10\t0\t\nSUR-SHAPE\t1\t10\nSUR-NEG\t0\t10\t0\t0\nSUR-NAN\t1\t10\tNaN\t0\n\nSUR-1603\t3\t30\t90\t-180\nSUR-తెలుగు\t4\t40\t-90\t180",
    "te": "ఈ file source data, Java program కాదు. First line లో field names tabs తో separated. Editor visually spaces లా కనిపించినా delimiter real tab character. Row 2 SUR-1602 count 10, bytes 100, latitude/longitude 0. Row 3 SUR-1601 count 20. Input order deliberately nonalphabetical — map insertion order retain కావాలి. Row 4 same ID SUR-1602 count 99: valid metadata అయినా duplicate register refuse, original 10 retain. Row 5 count oops numeric text invalid. Row 6 last longitude empty — final tab ఉన్నందువల్ల five fields, last value empty; INVALID_NUMERIC_FIELD, not missing column. Row 7 three fields only, shape error.\n\nRow 8 count 0 invalid domain. Row 9 NaN valid Java double parse అయినా domain rejects nonfinite lat. Row 10 blank line is counted with INVALID_COLUMN_COUNT. Row 11 latitude +90 longitude -180 inclusive boundary; row 12 UTF-8 Telugu ID and opposite boundaries. Four valid rows counts 10+20+3+4=37. Eleven attempted, seven rejected (prediction now; actual execution later). Header-only and wrong-header fixtures also committed; missing path deliberately absent. Format strict header no BOM, quotes/multiline unsupported. This fixture reveals different error layers and proves later valid rows still accepted. Next parser.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 228,
    "day": 16,
    "screen": "Workspace / mixed.tsv",
    "questions": []
  },
  "D016-A03": {
    "time": "09:45",
    "app": "IntelliJ IDEA",
    "domain": "Manifest parser",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/service/ManifestRowParser.java",
    "title": "Convert a row into typed raw metadata and preserve numeric parsing errors",
    "body": "package com.atsj.survey.service;\n\nimport com.atsj.survey.domain.AcceptedSurvey;\nimport com.atsj.survey.domain.FullSurveyBatch;\nimport com.atsj.survey.domain.SurveyRecord;\nimport com.atsj.survey.error.SurveyInputException;\n\nfinal class ManifestRowParser {\n    static AcceptedSurvey parse(String row) throws SurveyInputException {\n        String[] fields = row.split(\"\\t\");\n        if (fields.length != 5) throw new SurveyInputException(\"INVALID_COLUMN_COUNT\");\n\n        SurveyRecord raw;\n        try {\n            raw = new SurveyRecord(fields[0], Integer.parseInt(fields[1].strip()),\n                    Long.parseLong(fields[2].strip()), Double.parseDouble(fields[3].strip()),\n                    Double.parseDouble(fields[4].strip()));\n        } catch (NumberFormatException cause) {\n            throw new SurveyInputException(\"INVALID_NUMERIC_FIELD\", cause);\n        }",
    "te": "ఇప్పుడు package-private final class ManifestRowParser; CLI direct access అవసరం లేదు, service package uses. static parse(String row) accepts exactly one physical line; checked SurveyInputException declared (previous Day 12 stable code type). Initial implementation `row.split(\"\\t\")` Java string escape backslash-t actual tab; split accepts regex delimiter and returns String[] fields. First check fields.length != 5 before indexing so malformed row never leaks ArrayIndexOutOfBoundsException. ఈ initial one-argument split trailing empty fields behavior ఇంకా test చేయాలి.\n\n```java\nraw = new SurveyRecord(fields[0], Integer.parseInt(fields[1].strip()),\n        Long.parseLong(fields[2].strip()), Double.parseDouble(fields[3].strip()),\n        Double.parseDouble(fields[4].strip()));\n```\n\nArray indexes 0..4 correspond id/count/bytes/lat/lon. ID unchanged; .strip() removes surrounding whitespace only for numeric text. int 32-bit signed for count, long 64-bit bytes, double for coordinates. Java parse methods throw NumberFormatException on invalid text or integer range overflow. We catch only specific exception, wrap into existing checked SurveyInputException(\"INVALID_NUMERIC_FIELD\", cause) preserving original cause for debugging. Don't catch all RuntimeException; programming bugs must propagate. This initial code conversion succeeded for nominal row, but blank last column probe will inspect split behavior. Next validate parsed raw record rather than trusting successful conversion.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 229,
    "day": 16,
    "screen": "IntelliJ IDEA / ManifestRowParser.java",
    "questions": []
  },
  "D016-A04": {
    "time": "10:05",
    "app": "IntelliJ IDEA",
    "domain": "Manifest parser",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/service/ManifestRowParser.java",
    "title": "Reuse domain validation before creating an immutable accepted survey",
    "body": "        String status = FullSurveyBatch.status(raw);\n        if (!\"VALID\".equals(status)) throw new SurveyInputException(status);\n        return AcceptedSurvey.from(raw);\n    }\n}",
    "te": "Parser numeric conversion only establishes types; doesn't establish business validity. Example `Integer.parseInt(\"0\")` succeeds and returns 0; count required positive. Double.parseDouble(\"NaN\") succeeds, but validator rejects non-finite latitude. Negative bytes syntax valid long, domain still invalid. Therefore use existing domain function `FullSurveyBatch.status(raw)` to determine stable code, not new ad hoc validation. \n\n```java\nString status = FullSurveyBatch.status(raw);\nif (!\"VALID\".equals(status)) throw new SurveyInputException(status);\nreturn AcceptedSurvey.from(raw);\n```\n\nString.equals content comparison, ! inverts. If invalid, checked exception code forwarded as is: INVALID_ID, INVALID_COUNT, INVALID_BYTES, INVALID_LATITUDE etc. No invented cause for a business-status rejection (unlike numeric exception chaining). Factory again guards immutable constructor; parser returns accepted value only, raw data not stored. Day 13 registry register requires AcceptedSurvey, so this forms type-safe boundary. Null row is not received from reader (readLine null means EOF, loop handles).\n\nKeep source/routing separate: this file contains accepted survey metadata only; no source category and no route queue dispatch. Existing ExternalIntakeService remains untouched. Next build focused test for trailing-empty column problem before creating importer.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 230,
    "day": 16,
    "screen": "IntelliJ IDEA / ManifestRowParser.java",
    "questions": []
  },
  "D016-A05": {
    "time": "10:25",
    "app": "IntelliJ IDEA",
    "domain": "Manifest diagnostics",
    "path": "career/project/packaged/src/test/java/com/atsj/survey/service/ManifestParserProbe.java",
    "title": "Build a focused probe for a present but empty last column",
    "body": "package com.atsj.survey.service;\n\nimport com.atsj.survey.error.SurveyInputException;\n\npublic final class ManifestParserProbe {\n    public static void main(String[] args) throws SurveyInputException {\n        String trailingEmpty = \"SUR-TRAIL\\t1\\t10\\t0\\t\";\n        try {\n            ManifestRowParser.parse(trailingEmpty);\n            throw new AssertionError(\"Blank longitude must be rejected\");\n        } catch (SurveyInputException e) {\n            System.out.println(\"Trailing empty longitude code: \" + e.getCode());\n            if (!\"INVALID_NUMERIC_FIELD\".equals(e.getCode())) {\n                throw new AssertionError(\"Expected preserved fifth field; got \" + e.getCode(), e);\n            }\n            System.out.println(\"Numeric cause preserved: \" + (e.getCause() instanceof NumberFormatException));\n        }\n    }\n}",
    "te": "ఒక subtle ambiguity check చేద్దాం. `\"SUR-TRAIL\\t1\\t10\\t0\\t\"` literal లో final tab present. Field count five logically, longitude empty string. Wrong column count code వస్తే user file లో delimiter missing అని mistakenly fix చేయడానికి వెళ్తారు; actual issue blank longitude. Probe creates exact string without filesystem, calls parser, success unexpected => AssertionError. \n\n```java\ncatch (SurveyInputException e) {\n    System.out.println(\"Trailing empty longitude code: \" + e.getCode());\n    if (!\"INVALID_NUMERIC_FIELD\".equals(e.getCode())) {\n        throw new AssertionError(\"Expected preserved fifth field; got \" + e.getCode(), e);\n    }\n    ...\n}\n```\n\nExpected correct numeric error and cause NumberFormatException. instanceof verifies actual cause runtime type. First branch parse success throw AssertionError, catch SurveyInputException doesn't swallow it. Wrong code throws AssertionError with original checked exception as cause; launcher nonzero. This is a meaningful failing test of classification, not merely invalid input expected error. Initial parser uses split one-arg, so prediction may differ; run actual compile & probe before deciding fix. We keep the same probe after correction as regression.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 231,
    "day": 16,
    "screen": "IntelliJ IDEA / ManifestParserProbe.java",
    "questions": []
  },
  "D016-A06": {
    "time": "10:45",
    "app": "PowerShell",
    "domain": "Manifest diagnostics",
    "path": "career/day-016/setup/01-reproduce-parser.ps1",
    "title": "Run the initial parser probe and capture its actual semantic failure",
    "body": "# Windows PowerShell guided replay (not executed); from career/project.\n# Historical failure: before adding -1 to split.\njavac -cp packaged/out -d packaged/out packaged/src/main/java/com/atsj/survey/service/ManifestRowParser.java packaged/src/test/java/com/atsj/survey/service/ManifestParserProbe.java\n$LASTEXITCODE\njava -cp packaged/out com.atsj.survey.service.ManifestParserProbe\n$LASTEXITCODE",
    "te": "Actual historical command compiles parser and probe with prior packaged classes on classpath. Linux standalone javac not installed; JDK compiler module equivalent run. -cp packaged/out finds AcceptedSurvey, FullSurveyBatch and checked exception; -d packaged/out output root. PowerShell guide not executed. Compile no stdout/stderr exit 0, syntax fine. Runtime probe exit 1.\n\nObserved: Trailing empty longitude code: INVALID_COLUMN_COUNT, then AssertionError Expected preserved fifth field; got INVALID_COLUMN_COUNT. Stack trace ManifestParserProbe.java:14, caused by SurveyInputException at parser line 11. There is no NumberFormatException because field count check failed before numeric parser. Read stack trace from first assertion to cause, not generic “file invalid.” \n\nWhy? Java String.split(regex) effectively limit 0: trailing empty strings discarded. Input with final tab becomes four array elements. Contract says fifth field exists but empty. BUG-016-A red here because actual outcome differs from specified diagnostics. User correct repair should fill longitude, not add extra delimiter. We must preserve all textual columns; next code change add explicit negative limit. Don't mark green from edit only, run same probe at integration checkpoint.\n\n```text\njava -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/main/java/com/atsj/survey/service/ManifestRowParser.java packaged/src/test/java/com/atsj/survey/service/ManifestParserProbe.java\n(No stdout/stderr)\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.service.ManifestParserProbe\nTrailing empty longitude code: INVALID_COLUMN_COUNT\nException in thread \"main\" java.lang.AssertionError: Expected preserved fifth field; got INVALID_COLUMN_COUNT\n\tat com.atsj.survey.service.ManifestParserProbe.main(ManifestParserProbe.java:14)\nCaused by: com.atsj.survey.error.SurveyInputException: INVALID_COLUMN_COUNT\n\tat com.atsj.survey.service.ManifestRowParser.parse(ManifestRowParser.java:11)\n\tat com.atsj.survey.service.ManifestParserProbe.main(ManifestParserProbe.java:9)\nExit code: 1\n```",
    "qs": [],
    "result": "[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/main/java/com/atsj/survey/service/ManifestRowParser.java packaged/src/test/java/com/atsj/survey/service/ManifestParserProbe.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.service.ManifestParserProbe\nTrailing empty longitude code: INVALID_COLUMN_COUNT\nException in thread \"main\" java.lang.AssertionError: Expected preserved fifth field; got INVALID_COLUMN_COUNT\n\tat com.atsj.survey.service.ManifestParserProbe.main(ManifestParserProbe.java:14)\nCaused by: com.atsj.survey.error.SurveyInputException: INVALID_COLUMN_COUNT\n\tat com.atsj.survey.service.ManifestRowParser.parse(ManifestRowParser.java:11)\n\tat com.atsj.survey.service.ManifestParserProbe.main(ManifestParserProbe.java:9)\nExit code: 1",
    "verified": true,
    "step": 232,
    "day": 16,
    "screen": "PowerShell / 01-reproduce-parser.ps1",
    "questions": [],
    "responses": [
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/main/java/com/atsj/survey/service/ManifestRowParser.java packaged/src/test/java/com/atsj/survey/service/ManifestParserProbe.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.service.ManifestParserProbe",
        "output": "Trailing empty longitude code: INVALID_COLUMN_COUNT\nException in thread \"main\" java.lang.AssertionError: Expected preserved fifth field; got INVALID_COLUMN_COUNT\n\tat com.atsj.survey.service.ManifestParserProbe.main(ManifestParserProbe.java:14)\nCaused by: com.atsj.survey.error.SurveyInputException: INVALID_COLUMN_COUNT\n\tat com.atsj.survey.service.ManifestRowParser.parse(ManifestRowParser.java:11)\n\tat com.atsj.survey.service.ManifestParserProbe.main(ManifestParserProbe.java:9)",
        "exit": 1,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      }
    ]
  },
  "D016-A07": {
    "time": "11:05",
    "app": "IntelliJ IDEA",
    "domain": "Manifest parser",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/service/ManifestRowParser.java",
    "title": "Preserve trailing empty columns with an explicit negative split limit",
    "body": "        String[] fields = row.split(\"\\t\", -1);\n        if (fields.length != 5) throw new SurveyInputException(\"INVALID_COLUMN_COUNT\");",
    "te": "Root cause isolated. Change only split call, not field count check or domain rules.\n\n```java\nString[] fields = row.split(\"\\t\", -1);\n```\n\nTwo-argument split takes regex delimiter and limit. Negative limit means as many matches as possible and all trailing empty strings retained. Example input A<TAB>1<TAB>10<TAB>0<TAB> gives [A,1,10,0,\"\"] length 5. If missing delimiter genuinely (A<TAB>1<TAB>10), length 3. Empty row becomes a single empty field, not five. Too many separated fields length >5 rejected. This correctly separates structural error from empty numeric token.\n\nFor trailing empty longitude, fields[4].strip() still \"\" then Double.parseDouble throws NumberFormatException. Checked wrapper code INVALID_NUMERIC_FIELD with cause. No new special case specific to last field, all trailing empty columns preserved. Existing ID exact text semantics retained. Don't silently fill missing values like 0 coordinate; that would invent geographic data. Correction source visible now, actual corrected run later step 240; bug stays open until proof. Next create line-level outcome so importer can continue and expose these codes.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 233,
    "day": 16,
    "screen": "IntelliJ IDEA / ManifestRowParser.java",
    "questions": []
  },
  "D016-A08": {
    "time": "11:25",
    "app": "IntelliJ IDEA",
    "domain": "Manifest results",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/service/ManifestRowOutcome.java",
    "title": "Model an immutable physical-line outcome with a stable result code",
    "body": "package com.atsj.survey.service;\n\npublic final class ManifestRowOutcome {\n    private final long lineNumber;\n    private final String code;\n\n    ManifestRowOutcome(long lineNumber, String code) {\n        this.lineNumber = lineNumber;\n        this.code = code;\n    }\n\n    public long getLineNumber() { return lineNumber; }\n    public String getCode() { return code; }\n    public boolean isAccepted() { return \"ACCEPTED\".equals(code); }\n}",
    "te": "ఇప్పటివరకు parser error exception. But batch importer ఒక row invalid అయినప్పుడు whole file stop చేయకుండా result collect చేయాలి. Outcome is one object per physical data line. `private final long lineNumber; private final String code;` immutable fields after constructor. long line counter avoids int wrap for physical line index; code stable String from validation, duplicate or accepted. Constructor package-private: only service package constructs outcomes; CLI receives read-only getters. Public final class type can be returned across packages, subclass cannot modify behavior.\n\n```java\npublic boolean isAccepted() { return \"ACCEPTED\".equals(code); }\n```\n\nCode is business outcome not exception itself. Accepted true only for successful store insert. A valid duplicate row not accepted because registry refused; code DUPLICATE_ID. Numeric/validation codes not silently turned into generic false. getLineNumber refers original file line (header line 1, first data line 2), not zero-based array index. This makes user locate exact problem without echoing untrusted raw text. Code list contains rejected outcomes and accepted ones; no raw record string retained by report. Since fields final String immutable, returning object references in snapshot safe. Next aggregate immutable result.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 234,
    "day": 16,
    "screen": "IntelliJ IDEA / ManifestRowOutcome.java",
    "questions": []
  },
  "D016-A09": {
    "time": "11:45",
    "app": "IntelliJ IDEA",
    "domain": "Manifest results",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/service/ManifestImportResult.java",
    "title": "Return an immutable ordered outcome list and derived batch counts",
    "body": "package com.atsj.survey.service;\n\nimport java.util.List;\n\npublic final class ManifestImportResult {\n    private final List<ManifestRowOutcome> outcomes;\n\n    ManifestImportResult(List<ManifestRowOutcome> outcomes) {\n        this.outcomes = List.copyOf(outcomes);\n    }\n\n    public List<ManifestRowOutcome> getOutcomes() { return outcomes; }\n    public int getAttempted() { return outcomes.size(); }\n    public int getAccepted() {\n        int count = 0;\n        for (ManifestRowOutcome outcome : outcomes) {\n            if (outcome.isAccepted()) count++;\n        }\n        return count;\n    }\n    public int getRejected() { return getAttempted() - getAccepted(); }\n}",
    "te": "`ManifestImportResult` represents completed file pass. Constructor takes list of outcomes and copies with List.copyOf; caller cannot add/remove entries via returned list and subsequent list changes don't mutate result. Remember Day 13 snapshot same concept, here immutable diagnostic list, not registry values. This makes a reliable report independent of future imports. List order matches physical file processing order.\n\n```java\npublic int getAttempted() { return outcomes.size(); }\npublic int getAccepted() {\n    int count = 0;\n    for (ManifestRowOutcome outcome : outcomes) {\n        if (outcome.isAccepted()) count++;\n    }\n    return count;\n}\npublic int getRejected() { return getAttempted() - getAccepted(); }\n```\n\nCounts derive from single source of truth instead of independent counters that might drift during exception handling. getAttempted number data lines processed successfully to EOF; header excluded. getAccepted count accepted code; rejected subtraction because each row exactly one outcome. 11 rows, 4 accepted => 7 rejected. Header-only list size 0 gives all zeros. Result not returned on file-level IOException; previous accepted writes may exist in registry, not transactional. Complexity scans outcomes per getAccepted; local small manifests intended. For giant files one may choose streaming diagnostics and counters later. Next resource ownership.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 235,
    "day": 16,
    "screen": "IntelliJ IDEA / ManifestImportResult.java",
    "questions": []
  },
  "D016-A10": {
    "time": "13:00",
    "app": "IntelliJ IDEA",
    "domain": "Manifest I/O",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/service/ManifestImporter.java",
    "title": "Inject the store and open an owned UTF-8 BufferedReader safely",
    "body": "package com.atsj.survey.service;\n\nimport java.io.BufferedReader;\nimport java.io.IOException;\nimport java.nio.charset.StandardCharsets;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\nimport java.util.ArrayList;\nimport java.util.List;\nimport com.atsj.survey.domain.AcceptedSurvey;\nimport com.atsj.survey.error.SurveyInputException;\n\npublic final class ManifestImporter {\n    static final String HEADER = \"id\\tcount\\tbytes\\tlatitude\\tlongitude\";\n    private final SurveyStore store;\n\n    public ManifestImporter(SurveyStore store) {\n        if (store == null) throw new IllegalArgumentException(\"MISSING_SURVEY_STORE\");\n        this.store = store;\n    }\n\n    public ManifestImportResult importFile(Path path) throws IOException, SurveyInputException {\n        if (path == null) throw new IllegalArgumentException(\"MISSING_MANIFEST_PATH\");\n        try (BufferedReader reader = Files.newBufferedReader(path, StandardCharsets.UTF_8)) {\n            return importRows(reader);\n        }\n    }",
    "te": "Importer is service using SurveyStore, not hardcoded SurveyRegistry. Constructor null guard MISSING_SURVEY_STORE, same dependency injection as report but full write capability required. Static final header string exact tab-separated contract. importFile accepts java.nio.file.Path; Path represents filesystem location, not content. Files is utility class with static methods, StandardCharsets.UTF_8 explicit charset to decode bytes into chars. java.io.BufferedReader reads character data with buffer to reduce low-level read calls and support readLine; byte stream deals raw bytes instead. UTF-8 enables Telugu ID without platform-default guessing.\n\n```java\npublic ManifestImportResult importFile(Path path) throws IOException, SurveyInputException {\n    if (path == null) throw new IllegalArgumentException(\"MISSING_MANIFEST_PATH\");\n    try (BufferedReader reader = Files.newBufferedReader(path, StandardCharsets.UTF_8)) {\n        return importRows(reader);\n    }\n}\n```\n\ntry-with-resources: declaration inside parentheses creates AutoCloseable resource. JVM-generated finally-like cleanup calls close when block exits, including return or exception. We own reader opened here; importRows borrows it, doesn't close. If opening fails, no allocated reader to close. IOException checked for missing/read/decode failures; SurveyInputException checked header failure. Null path programmer misuse unchecked. Explicit decoding error propagates rather than replace unknown bytes silently. No external network or arbitrary upload support. Next line-by-line iteration.",
    "qs": [
      [
        2099,
        "InputStream is a byte-oriented input abstraction (raw bytes); Reader is a character-oriented abstraction, appropriate for decoded text. OutputStream and Writer are the corresponding output abstractions. A charset converts between bytes and characters; Files.newBufferedReader(path, StandardCharsets.UTF_8) decodes this manifest explicitly and returns a BufferedReader. Raw imagery files instead require byte-oriented handling."
      ],
      [
        2100,
        "InputStream is a byte-oriented input abstraction (raw bytes); Reader is a character-oriented abstraction, appropriate for decoded text. OutputStream and Writer are the corresponding output abstractions. A charset converts between bytes and characters; Files.newBufferedReader(path, StandardCharsets.UTF_8) decodes this manifest explicitly and returns a BufferedReader. Raw imagery files instead require byte-oriented handling."
      ],
      [
        2103,
        "BufferedReader buffers decoded characters and provides readLine(), reducing small underlying reads. BufferedWriter buffers character output to reduce small writes; flush/close sends buffered output. This read-only importer uses BufferedReader to process one physical UTF-8 line at a time; it does not write the manifest."
      ],
      [
        2107,
        "Try-with-resources declares resources implementing AutoCloseable in the try parentheses. Java closes successfully initialized resources automatically when the block exits, including return or exception. The importer owns the BufferedReader opened by Files.newBufferedReader, so it uses try-with-resources; its internal importRows method borrows the reader and leaves closure to the caller."
      ],
      [
        2108,
        "AutoCloseable is the interface defining close(), allowing a resource to be managed by try-with-resources. A class such as BufferedReader implements the resource contract via Closeable, which extends AutoCloseable. Resource ownership still matters: the creator closes its owned reader; a borrowed reader must not be closed by the borrower unless its contract says so."
      ],
      [
        2118,
        "A charset defines the mapping between encoded bytes and characters. Explicit UTF-8 avoids depending on a machine’s default encoding; non-ASCII identifiers can be read consistently. The verified manifest includes a Telugu identifier; malformed UTF-8 propagates as a file-level IOException rather than being silently accepted."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 236,
    "day": 16,
    "screen": "IntelliJ IDEA / ManifestImporter.java",
    "questions": [
      {
        "id": 2099,
        "code": "Q2099",
        "question": "What is the difference between byte streams and character streams in Java?",
        "answer": "InputStream is a byte-oriented input abstraction (raw bytes); Reader is a character-oriented abstraction, appropriate for decoded text. OutputStream and Writer are the corresponding output abstractions. A charset converts between bytes and characters; Files.newBufferedReader(path, StandardCharsets.UTF_8) decodes this manifest explicitly and returns a BufferedReader. Raw imagery files instead require byte-oriented handling.",
        "day": 16,
        "step": 236,
        "action": "D016-A10",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/service/ManifestImporter.java",
        "answerGroup": 2099
      },
      {
        "id": 2100,
        "code": "Q2100",
        "question": "What is the difference between InputStream and Reader?",
        "answer": "InputStream is a byte-oriented input abstraction (raw bytes); Reader is a character-oriented abstraction, appropriate for decoded text. OutputStream and Writer are the corresponding output abstractions. A charset converts between bytes and characters; Files.newBufferedReader(path, StandardCharsets.UTF_8) decodes this manifest explicitly and returns a BufferedReader. Raw imagery files instead require byte-oriented handling.",
        "day": 16,
        "step": 236,
        "action": "D016-A10",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/service/ManifestImporter.java",
        "answerGroup": 2099
      },
      {
        "id": 2103,
        "code": "Q2103",
        "question": "What is the purpose of BufferedReader and BufferedWriter?",
        "answer": "BufferedReader buffers decoded characters and provides readLine(), reducing small underlying reads. BufferedWriter buffers character output to reduce small writes; flush/close sends buffered output. This read-only importer uses BufferedReader to process one physical UTF-8 line at a time; it does not write the manifest.",
        "day": 16,
        "step": 236,
        "action": "D016-A10",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/service/ManifestImporter.java"
      },
      {
        "id": 2107,
        "code": "Q2107",
        "question": "What is try-with-resources, and which objects can be used with it?",
        "answer": "Try-with-resources declares resources implementing AutoCloseable in the try parentheses. Java closes successfully initialized resources automatically when the block exits, including return or exception. The importer owns the BufferedReader opened by Files.newBufferedReader, so it uses try-with-resources; its internal importRows method borrows the reader and leaves closure to the caller.",
        "day": 16,
        "step": 236,
        "action": "D016-A10",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/service/ManifestImporter.java"
      },
      {
        "id": 2108,
        "code": "Q2108",
        "question": "What is AutoCloseable, and how does it support resource management?",
        "answer": "AutoCloseable is the interface defining close(), allowing a resource to be managed by try-with-resources. A class such as BufferedReader implements the resource contract via Closeable, which extends AutoCloseable. Resource ownership still matters: the creator closes its owned reader; a borrowed reader must not be closed by the borrower unless its contract says so.",
        "day": 16,
        "step": 236,
        "action": "D016-A10",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/service/ManifestImporter.java"
      },
      {
        "id": 2118,
        "code": "Q2118",
        "question": "What is a Charset, and why does character encoding matter in file I/O?",
        "answer": "A charset defines the mapping between encoded bytes and characters. Explicit UTF-8 avoids depending on a machine’s default encoding; non-ASCII identifiers can be read consistently. The verified manifest includes a Telugu identifier; malformed UTF-8 propagates as a file-level IOException rather than being silently accepted.",
        "day": 16,
        "step": 236,
        "action": "D016-A10",
        "status": "introduced",
        "evidence": "career/project/packaged/src/main/java/com/atsj/survey/service/ManifestImporter.java"
      }
    ]
  },
  "D016-A11": {
    "time": "13:30",
    "app": "IntelliJ IDEA",
    "domain": "Manifest I/O",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/service/ManifestImporter.java",
    "title": "Validate the exact header and iterate physical lines until EOF",
    "body": "    // Borrowed reader: the caller owns closing it. Successful writes are not rolled back.\n    ManifestImportResult importRows(BufferedReader reader) throws IOException, SurveyInputException {\n        if (!HEADER.equals(reader.readLine())) throw new SurveyInputException(\"INVALID_MANIFEST_HEADER\");\n        List<ManifestRowOutcome> outcomes = new ArrayList<>();\n        long lineNumber = 1;\n        String row;\n        while ((row = reader.readLine()) != null) {\n            lineNumber++;\n            outcomes.add(importRow(lineNumber, row));\n        }\n        return new ManifestImportResult(outcomes);\n    }",
    "te": "importRows package-private helper accepts borrowed reader. It can also be used from same-package test with controlled failing reader. First `HEADER.equals(reader.readLine())` uses constant as receiver, safe when readLine returns null (empty file) => false, throw INVALID_MANIFEST_HEADER. Header exact compare no trimming, no UTF-8 BOM handling. Validate before register to ensure wrong schema never writes. I/O while reading header propagates independently.\n\n```java\nlong lineNumber = 1;\nString row;\nwhile ((row = reader.readLine()) != null) {\n    lineNumber++;\n    outcomes.add(importRow(lineNumber, row));\n}\nreturn new ManifestImportResult(outcomes);\n```\n\nreadLine returns String without line terminators; empty line \"\" distinct from null EOF. Assignment expression (row = reader.readLine()) returns assigned value, parentheses ensure comparison != null. Loop starts header line1, increments to2 before first data. Each iteration produces one outcome even malformed row. ArrayList preserves processing order, List interface variable. Line-by-line avoids loading all input text upfront, though outcomes and accepted registry contents still retained in memory. readLine can throw IOException; do not catch as row validation because no reliable next record. Earlier register writes remain. Borrower method never closes reader; owner try-with-resources handles it. Next define importRow.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 237,
    "day": 16,
    "screen": "IntelliJ IDEA / ManifestImporter.java",
    "questions": []
  },
  "D016-A12": {
    "time": "14:00",
    "app": "IntelliJ IDEA",
    "domain": "Manifest I/O",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/service/ManifestImporter.java",
    "title": "Register valid rows once and convert checked row failures to diagnostics",
    "body": "    private ManifestRowOutcome importRow(long lineNumber, String row) {\n        try {\n            AcceptedSurvey survey = ManifestRowParser.parse(row);\n            String code = store.register(survey) ? \"ACCEPTED\" : \"DUPLICATE_ID\";\n            return new ManifestRowOutcome(lineNumber, code);\n        } catch (SurveyInputException e) {\n            return new ManifestRowOutcome(lineNumber, e.getCode());\n        }\n    }\n}",
    "te": "Now each row call uses `ManifestRowParser.parse(row)`. If successful returns immutable AcceptedSurvey. Register typed store only after parser and validator passed. `String code = store.register(survey) ? \"ACCEPTED\" : \"DUPLICATE_ID\";` ternary operator: condition boolean, true branch accepted, false duplicate, choose one. Day 13 putIfAbsent semantics already tested; importer never calls update. A duplicated ID with invalid metadata rejects parse/validation first, not duplicate, because can't produce valid accepted survey. Valid duplicate metadata refusal preserves initial value.\n\n```java\n} catch (SurveyInputException e) {\n    return new ManifestRowOutcome(lineNumber, e.getCode());\n}\n```\n\nCatch scoped within one physical row; earlier code checked error, returns result rather than rethrow so while loop continues. Not broad catch all RuntimeException; unanticipated programmer defects propagate. Header validation happens outside this catch, so file-level SurveyInputException propagates. IOException comes only from read calls, also outside row function. Line numbers stable even blank lines. Outcome constructor same shape for success or rejection. Registry stores no raw invalid metadata; report can later operate on accepted snapshot. Next wire CLI with explicit argument and distinct exit status.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 238,
    "day": 16,
    "screen": "IntelliJ IDEA / ManifestImporter.java",
    "questions": []
  },
  "D016-A13": {
    "time": "14:25",
    "app": "IntelliJ IDEA",
    "domain": "Manifest workflow",
    "path": "career/project/packaged/src/main/java/com/atsj/survey/cli/ManifestImportDemo.java",
    "title": "Wire the local path argument, row output and file-level exit handling",
    "body": "package com.atsj.survey.cli;\n\nimport java.io.IOException;\nimport java.nio.file.InvalidPathException;\nimport java.nio.file.Path;\nimport com.atsj.survey.error.SurveyInputException;\nimport com.atsj.survey.service.ManifestImporter;\nimport com.atsj.survey.service.ManifestImportResult;\nimport com.atsj.survey.service.ManifestRowOutcome;\nimport com.atsj.survey.service.SurveyInventoryReport;\nimport com.atsj.survey.service.SurveyRegistry;\nimport com.atsj.survey.service.SurveyStore;\n\npublic final class ManifestImportDemo {\n    public static void main(String[] args) {\n        if (args.length != 1) {\n            System.err.println(\"Usage: ManifestImportDemo <local-manifest.tsv>\");\n            System.exit(2);\n            return;\n        }\n        SurveyStore store = new SurveyRegistry();\n        try {\n            ManifestImportResult result = new ManifestImporter(store).importFile(Path.of(args[0]));\n            for (ManifestRowOutcome outcome : result.getOutcomes()) {\n                System.out.println(\"Line \" + outcome.getLineNumber() + \": \" + outcome.getCode());\n            }\n            System.out.println(\"Attempted=\" + result.getAttempted() + \" Accepted=\"\n                    + result.getAccepted() + \" Rejected=\" + result.getRejected());\n            System.out.println(\"Registry size=\" + store.size() + \" Total images=\"\n                    + new SurveyInventoryReport(store).totalImages());\n        } catch (IOException e) {\n            System.err.println(\"FILE_IO_ERROR: \" + e.getClass().getSimpleName()\n                    + \" Registry size=\" + store.size());\n            System.exit(2);\n        } catch (SurveyInputException e) {\n            System.err.println(\"FILE_HEADER_ERROR: \" + e.getCode() + \" Registry size=\" + store.size());\n            System.exit(2);\n        } catch (InvalidPathException e) {\n            System.err.println(\"FILE_PATH_ERROR: InvalidPathException Registry size=\" + store.size());\n            System.exit(2);\n        }\n    }\n}",
    "te": "CLI main(String[] args) receives strings after class name in launcher command. Require exactly one local manifest path, otherwise stderr Usage and System.exit(2); return after exit keeps control-flow explicit. Path.of(args[0]) converts local path string, relative path resolved at process working directory (career/project). One new concrete SurveyRegistry assigned to SurveyStore interface, injected importer. Each invocation separate local store — repeated CLI processes do not share persistence; test repeat same importer later. \n\nSuccessful complete pass iterate result.getOutcomes(), print \"Line \" + lineNumber + code for every data row. Then attempted/accepted/rejected and actual registry size & inventory report total. Note count surveys vs total images distinct (Day 15). Row rejections are expected input outcomes; complete processed manifest exit 0, not hidden errors. File-level IOException catch prints FILE_IO_ERROR + concrete exception simple name and store size, exit 2. SurveyInputException escaping importFile means header invalid, FILE_HEADER_ERROR. InvalidPathException from Path.of guarded separately. System.err differentiates errors from normal stdout; Linux evidence captures both. Unanticipated defects not swallowed, no fake successful summary if partial read. The size on I/O failure shows previously successful writes if any; no rollback. Next run actual commands, including wrong header and missing file.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 239,
    "day": 16,
    "screen": "IntelliJ IDEA / ManifestImportDemo.java",
    "questions": []
  },
  "D016-A14": {
    "time": "14:50",
    "app": "PowerShell",
    "domain": "Manifest diagnostics",
    "path": "career/day-016/setup/02-run-manifest.ps1",
    "title": "Execute corrected parser, mixed manifest, empty manifest and file failures",
    "body": "# Windows PowerShell guided replay (not executed); from career/project.\njavac -d packaged/out (Get-ChildItem packaged/src/main/java -Recurse -Filter *.java).FullName\n$LASTEXITCODE\njavac -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/ManifestParserProbe.java\n$LASTEXITCODE\njava -cp packaged/out com.atsj.survey.service.ManifestParserProbe\n$LASTEXITCODE\nforeach ($file in @(\"mixed\", \"header-only\", \"wrong-header\", \"missing\")) {\n    java -cp packaged/out com.atsj.survey.cli.ManifestImportDemo \"packaged/fixtures/manifest/$file.tsv\"\n    $LASTEXITCODE\n}\njava -cp packaged/out com.atsj.survey.cli.ManifestImportDemo\n$LASTEXITCODE",
    "te": "Full main compile with JDK compiler module, no stdout/stderr exit 0. Then compile focused probe against updated classes. Actual corrected probe: Trailing empty longitude code INVALID_NUMERIC_FIELD; Numeric cause preserved true; exit 0. BUG-016-A verified fixed at this step, not at earlier source change.\n\nCLI argument packaged/fixtures/manifest/mixed.tsv resolved from career/project. Output line 2 & 3 accepted; line4 duplicate; line5 invalid numeric oops, line6 invalid numeric missing longitude; line7 wrong column count, line8 invalid count, line9 invalid latitude; line10 blank row wrong shape; line11 and 12 accepted. Attempted=11 Accepted=4 Rejected=7, registry size4 total images37. Actual exit0 confirms pass reached EOF and all outcomes produced. Bad rows not considered application bugs. Header-only file no data, counts zero exit0. Wrong header file exists but schema fails before writes, FILE_HEADER_ERROR ... size0 exit2. Missing file triggers NoSuchFileException FILE_IO_ERROR size0 exit2. No argument prints usage and exit2. \n\nObserve distinction missing vs empty file; expected file failure does not mean parser defect. Each CLI process fresh store. Test repeat same store and error halfway through next. Every command and response captured actual Linux; Windows guidance not executed.\n\n```text\njava -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java packaged/src/main/java/com/atsj/survey/error/*.java packaged/src/main/java/com/atsj/survey/cli/*.java\n(No stdout/stderr)\nExit code: 0\n```\n\n```text\njava -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/ManifestParserProbe.java\n(No stdout/stderr)\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.service.ManifestParserProbe\nTrailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.cli.ManifestImportDemo packaged/fixtures/manifest/mixed.tsv\nLine 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.cli.ManifestImportDemo packaged/fixtures/manifest/header-only.tsv\nAttempted=0 Accepted=0 Rejected=0\nRegistry size=0 Total images=0\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.cli.ManifestImportDemo packaged/fixtures/manifest/wrong-header.tsv\nFILE_HEADER_ERROR: INVALID_MANIFEST_HEADER Registry size=0\nExit code: 2\n```\n\n```text\njava -cp packaged/out com.atsj.survey.cli.ManifestImportDemo packaged/fixtures/manifest/missing.tsv\nFILE_IO_ERROR: NoSuchFileException Registry size=0\nExit code: 2\n```\n\n```text\njava -cp packaged/out com.atsj.survey.cli.ManifestImportDemo\nUsage: ManifestImportDemo <local-manifest.tsv>\nExit code: 2\n```",
    "qs": [],
    "result": "[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java packaged/src/main/java/com/atsj/survey/error/*.java packaged/src/main/java/com/atsj/survey/cli/*.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/ManifestParserProbe.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.service.ManifestParserProbe\nTrailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.cli.ManifestImportDemo packaged/fixtures/manifest/mixed.tsv\nLine 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.cli.ManifestImportDemo packaged/fixtures/manifest/header-only.tsv\nAttempted=0 Accepted=0 Rejected=0\nRegistry size=0 Total images=0\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.cli.ManifestImportDemo packaged/fixtures/manifest/wrong-header.tsv\nFILE_HEADER_ERROR: INVALID_MANIFEST_HEADER Registry size=0\nExit code: 2\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.cli.ManifestImportDemo packaged/fixtures/manifest/missing.tsv\nFILE_IO_ERROR: NoSuchFileException Registry size=0\nExit code: 2\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.cli.ManifestImportDemo\nUsage: ManifestImportDemo <local-manifest.tsv>\nExit code: 2",
    "verified": true,
    "step": 240,
    "day": 16,
    "screen": "PowerShell / 02-run-manifest.ps1",
    "questions": [],
    "responses": [
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java packaged/src/main/java/com/atsj/survey/error/*.java packaged/src/main/java/com/atsj/survey/cli/*.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/ManifestParserProbe.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.service.ManifestParserProbe",
        "output": "Trailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.cli.ManifestImportDemo packaged/fixtures/manifest/mixed.tsv",
        "output": "Line 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.cli.ManifestImportDemo packaged/fixtures/manifest/header-only.tsv",
        "output": "Attempted=0 Accepted=0 Rejected=0\nRegistry size=0 Total images=0",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.cli.ManifestImportDemo packaged/fixtures/manifest/wrong-header.tsv",
        "output": "FILE_HEADER_ERROR: INVALID_MANIFEST_HEADER Registry size=0",
        "exit": 2,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.cli.ManifestImportDemo packaged/fixtures/manifest/missing.tsv",
        "output": "FILE_IO_ERROR: NoSuchFileException Registry size=0",
        "exit": 2,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.cli.ManifestImportDemo",
        "output": "Usage: ManifestImportDemo <local-manifest.tsv>",
        "exit": 2,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      }
    ]
  },
  "D016-A15": {
    "time": "15:10",
    "app": "IntelliJ IDEA",
    "domain": "Manifest verification",
    "path": "career/project/packaged/src/test/java/com/atsj/survey/service/ManifestImportTest.java",
    "title": "Define parser boundary assertions and a controlled failing-reader test fixture",
    "body": "package com.atsj.survey.service;\n\nimport java.io.BufferedReader;\nimport java.io.IOException;\nimport java.io.StringReader;\nimport java.nio.file.Files;\nimport java.nio.file.NoSuchFileException;\nimport java.nio.file.Path;\nimport java.util.List;\nimport com.atsj.survey.domain.AcceptedSurvey;\nimport com.atsj.survey.error.SurveyInputException;\n\npublic final class ManifestImportTest {\n    private static int passed;\n    private static final Path FIXTURES = Path.of(\"packaged/fixtures/manifest\");\n\n    private static void check(boolean condition, String label) {\n        if (!condition) throw new AssertionError(label);\n        System.out.println(\"PASS \" + label);\n        passed++;\n    }\n\n    private static void reject(String row, String code, boolean numericCause) throws SurveyInputException {\n        try {\n            ManifestRowParser.parse(row);\n            throw new AssertionError(\"Expected \" + code);\n        } catch (SurveyInputException e) {\n            check(code.equals(e.getCode()) && (!numericCause || e.getCause() instanceof NumberFormatException),\n                    \"parser rejects \" + code);\n        }\n    }\n\n    // Test-only reader: supplies two lines, then fails; owner can observe close().\n    private static final class FailingReader extends BufferedReader {\n        private int reads;\n        private boolean closed;\n        FailingReader() { super(new StringReader(\"\")); }\n        @Override public String readLine() throws IOException {\n            reads++;\n            if (reads == 1) return ManifestImporter.HEADER;\n            if (reads == 2) return \"SUR-LATE\\t1\\t0\\t0\\t0\";\n            throw new IOException(\"simulated read failure\");\n        }\n        @Override public void close() throws IOException {\n            super.close();\n            closed = true;\n        }\n    }\n\n    public static void main(String[] args) throws IOException, SurveyInputException {\n        AcceptedSurvey parsed = ManifestRowParser.parse(\"SUR-EXACT \\t 2 \\t100\\t0\\t0\");\n        check(\"SUR-EXACT \".equals(parsed.getId()) && parsed.getCount() == 2, \"ID preserved; numeric whitespace stripped\");\n        reject(\"SUR-TRAIL\\t1\\t10\\t0\\t\", \"INVALID_NUMERIC_FIELD\", true);\n        reject(\"SUR-X\\t1\\t10\", \"INVALID_COLUMN_COUNT\", false);\n        reject(\"SUR-X\\t1\\t10\\t0\\t0\\textra\", \"INVALID_COLUMN_COUNT\", false);\n        reject(\"SUR-X\\t2147483648\\t0\\t0\\t0\", \"INVALID_NUMERIC_FIELD\", true);\n        reject(\"SUR-X\\t1\\t9223372036854775808\\t0\\t0\", \"INVALID_NUMERIC_FIELD\", true);\n        reject(\"\\t1\\t0\\t0\\t0\", \"INVALID_ID\", false);\n        reject(\"SUR-X\\t0\\t0\\t0\\t0\", \"INVALID_COUNT\", false);\n        reject(\"SUR-X\\t1\\t-1\\t0\\t0\", \"INVALID_BYTES\", false);\n        reject(\"SUR-X\\t1\\t0\\tNaN\\t0\", \"INVALID_LATITUDE\", false);\n        reject(\"SUR-X\\t1\\t0\\t0\\t181\", \"INVALID_LONGITUDE\", false);",
    "te": "Test class helper check same explicit AssertionError pattern. FIXTURES Path.of relative directory; .resolve later builds child path, not string concatenation of OS separators. reject(row,code,numericCause) invokes parser, expected error should be thrown. Catch SurveyInputException checks stable code and, for numeric cases, cause instanceof NumberFormatException. If parse returns success, throws AssertionError; cannot be caught by SurveyInputException catch. Test-only nested FailingReader extends BufferedReader; super(new StringReader(\"\")) supplies a reader over in-memory string to parent, no file descriptor. Override readLine counts calls, returns valid header, then one valid row, then throws IOException. Override close calls super.close(), records closed boolean. This lets test verify ownership/error path deterministically; not claim actual disk failure occurred.\n\nMain parser cases: exact trailing-space ID preserved, numeric strip count 2. Empty last field numeric error vs too few/many columns shape error. Int count overflow >2147483647 and long bytes overflow >9223372036854775807 NumberFormatException preserved. Blank ID, zero count, negative bytes, NaN latitude, longitude 181 rejected by existing domain. Independent boundary tests protect parse-vs-validation separation. Next actual file mixed outcome tests, no duplicate skill inflation.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 241,
    "day": 16,
    "screen": "IntelliJ IDEA / ManifestImportTest.java",
    "questions": []
  },
  "D016-A16": {
    "time": "15:30",
    "app": "IntelliJ IDEA",
    "domain": "Manifest verification",
    "path": "career/project/packaged/src/test/java/com/atsj/survey/service/ManifestImportTest.java",
    "title": "Verify actual file outcomes, Unicode ID, order, immutability and repeat import",
    "body": "        SurveyStore store = new SurveyRegistry();\n        ManifestImporter importer = new ManifestImporter(store);\n        ManifestImportResult mixed = importer.importFile(FIXTURES.resolve(\"mixed.tsv\"));\n        check(mixed.getAttempted() == 11 && mixed.getAccepted() == 4 && mixed.getRejected() == 7, \"mixed summary counts\");\n        List<ManifestRowOutcome> outcomes = mixed.getOutcomes();\n        check(outcomes.get(0).getLineNumber() == 2 && outcomes.get(10).getLineNumber() == 12, \"physical line numbers include header\");\n        check(\"DUPLICATE_ID\".equals(outcomes.get(2).getCode()), \"duplicate row rejected\");\n        check(\"INVALID_NUMERIC_FIELD\".equals(outcomes.get(4).getCode()), \"trailing field correctly classified\");\n        check(\"INVALID_COLUMN_COUNT\".equals(outcomes.get(8).getCode()), \"blank physical row rejected\");\n        check(store.size() == 4 && store.find(\"SUR-1602\").getCount() == 10, \"duplicate never overwrites accepted value\");\n        check(\"SUR-1602\".equals(store.snapshot().get(0).getId()) &&\n                \"SUR-1601\".equals(store.snapshot().get(1).getId()) &&\n                \"SUR-1603\".equals(store.snapshot().get(2).getId()), \"accepted records retain input order\");\n        check(store.find(\"SUR-తెలుగు\").getCount() == 4, \"UTF-8 ID decoded\");\n        check(new SurveyInventoryReport(store).totalImages() == 37L, \"inventory includes accepted records only\");\n        try {\n            outcomes.clear();\n            throw new AssertionError(\"Expected immutable diagnostic list\");\n        } catch (UnsupportedOperationException expected) {\n            check(mixed.getAttempted() == 11, \"immutable outcome list\");\n        }\n        ManifestImportResult again = importer.importFile(FIXTURES.resolve(\"mixed.tsv\"));\n        check(again.getAccepted() == 0 && again.getRejected() == 11 && store.size() == 4, \"repeat import is insert-only\");\n        ManifestImportResult empty = importer.importFile(FIXTURES.resolve(\"header-only.tsv\"));\n        check(empty.getAttempted() == 0 && empty.getAccepted() == 0 && empty.getRejected() == 0, \"header-only manifest\");",
    "te": "Create real SurveyStore and importer. importFile(FIXTURES.resolve(\"mixed.tsv\")) reads committed fixture. Assert attempted11 accepted4 rejected7; list outcome indexes zero-based, physical line numbers start2 and end12. Duplicate result at index2 line4; trailing numeric at index4 line6; blank index8 line10. Registry size4, first ID original count10 not replaced by99; ordering first 1602,1601,1603. Unicode ID exact Telugu store lookup count4 verifies UTF-8 decoding (not just ASCII). Report total37 accepted counts only.\n\n```java\ntry {\n    outcomes.clear();\n    throw new AssertionError(\"Expected immutable diagnostic list\");\n} catch (UnsupportedOperationException expected) {\n    ...\n}\n```\n\nList.copyOf unmodifiable, clear must throw; getAttempted remains11. Execute same importer same path again, not new CLI process: all previously valid rows now duplicate; accepted0 rejected11, size4. Shows inserts protected against repeat import. Existing invalid rows remain invalid. Header-only correct header returns zero counts and no writes; not same as empty file without header. No global learner mastery claim. Next failure test actual missing file, invalid encoding, and partial read with borrowed reader to clarify cleanup boundaries.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 242,
    "day": 16,
    "screen": "IntelliJ IDEA / ManifestImportTest.java",
    "questions": []
  },
  "D016-A17": {
    "time": "15:50",
    "app": "IntelliJ IDEA",
    "domain": "Manifest verification",
    "path": "career/project/packaged/src/test/java/com/atsj/survey/service/ManifestImportTest.java",
    "title": "Test file-level failures, temporary malformed bytes, and borrowed-reader ownership",
    "body": "        try {\n            importer.importFile(FIXTURES.resolve(\"wrong-header.tsv\"));\n            throw new AssertionError(\"Expected invalid header\");\n        } catch (SurveyInputException e) {\n            check(\"INVALID_MANIFEST_HEADER\".equals(e.getCode()) && store.size() == 4, \"bad header fails before writes\");\n        }\n        try (BufferedReader reader = new BufferedReader(new StringReader(\"\"))) {\n            try {\n                importer.importRows(reader);\n                throw new AssertionError(\"Expected missing header\");\n            } catch (SurveyInputException e) {\n                check(\"INVALID_MANIFEST_HEADER\".equals(e.getCode()), \"empty file must have header\");\n            }\n        }\n        try {\n            importer.importFile(FIXTURES.resolve(\"missing.tsv\"));\n            throw new AssertionError(\"Expected missing file\");\n        } catch (NoSuchFileException e) {\n            check(store.size() == 4, \"missing file propagates IOException without writes\");\n        }\n        Path malformed = Files.createTempFile(\"atsj-manifest-\", \".tsv\");\n        try {\n            Files.write(malformed, new byte[]{(byte) 0xC3, (byte) 0x28});\n            try {\n                importer.importFile(malformed);\n                throw new AssertionError(\"Expected decoding failure\");\n            } catch (IOException e) {\n                check(store.size() == 4, \"invalid UTF-8 propagates file-level IOException\");\n            }\n        } finally {\n            Files.deleteIfExists(malformed);\n        }\n        try {\n            importer.importFile(null);\n            throw new AssertionError(\"Expected null path rejection\");\n        } catch (IllegalArgumentException e) {\n            check(\"MISSING_MANIFEST_PATH\".equals(e.getMessage()), \"null path rejected\");\n        }\n        try {\n            new ManifestImporter(null);\n            throw new AssertionError(\"Expected null store rejection\");\n        } catch (IllegalArgumentException e) {\n            check(\"MISSING_SURVEY_STORE\".equals(e.getMessage()), \"null dependency rejected\");\n        }\n        FailingReader failing = new FailingReader();\n        try (FailingReader owner = failing) {\n            try {\n                importer.importRows(owner);\n                throw new AssertionError(\"Expected read failure\");\n            } catch (IOException e) {\n                check(\"simulated read failure\".equals(e.getMessage()), \"late read failure propagates\");\n                check(store.find(\"SUR-LATE\") != null && store.size() == 5, \"successful earlier write remains after I/O failure\");\n                check(!owner.closed, \"borrowed reader not closed by importer\");\n            }\n        }\n        check(failing.closed, \"try-with-resources owner closes reader after failure\");\n        System.out.println(passed + \" checks passed\");\n    }\n}",
    "te": "Wrong-header import throws checked SurveyInputException before any writes; store remains size4. Empty content via BufferedReader(new StringReader(\"\")) returns null first read, same missing header. Owner try-with-resources closes it. Missing path catches NoSuchFileException (IOException subtype), not row code. File I/O checked because callers may recover/report missing or unreadable file; programmer null dependency/path IllegalArgumentException.\n\nActual malformed UTF-8 test: Files.createTempFile creates temporary path; Files.write(malformed, new byte[]{(byte) 0xC3, (byte) 0x28}) writes invalid two-byte sequence, hex literals with cast to signed byte. importFile decoding raises IOException, registry unchanged. finally Files.deleteIfExists cleans temp artifact on success/failure. We do not modify project user file. Null path/store exact error messages asserted.\n\nFailingReader from earlier returns header and one valid SUR-LATE row, next read throws simulated IOException (\"simulated read failure\"). Catch checks propagated message; earlier write present size5 proves non-atomic import, not hidden rollback. `try (FailingReader owner = failing)` owner declares same reader; importRows borrows, does not close even on read failure. inside catch !owner.closed; after try failing.closed true. This tests resource ownership via simulated I/O; actual Files.newBufferedReader owned by importFile uses identical language cleanup guarantee. Next execute 33 assertions.",
    "qs": [
      [
        277,
        "Use checked exceptions for file conditions callers can reasonably handle, such as missing files, failed reads and malformed headers (IOException or SurveyInputException here). Catch row-local checked parse/domain failures separately so valid later rows can continue. Use unchecked IllegalArgumentException for programmer misuse such as null path or store, and do not hide unexpected runtime defects. State whether previously successful writes survive a late file failure."
      ]
    ],
    "result": null,
    "verified": false,
    "step": 243,
    "day": 16,
    "screen": "IntelliJ IDEA / ManifestImportTest.java",
    "questions": [
      {
        "id": 277,
        "code": "Q0277",
        "question": "While designing a File Handling module, how would you decide which Exceptions should be Checked and which should be Unchecked?",
        "answer": "Use checked exceptions for file conditions callers can reasonably handle, such as missing files, failed reads and malformed headers (IOException or SurveyInputException here). Catch row-local checked parse/domain failures separately so valid later rows can continue. Use unchecked IllegalArgumentException for programmer misuse such as null path or store, and do not hide unexpected runtime defects. State whether previously successful writes survive a late file failure.",
        "day": 16,
        "step": 243,
        "action": "D016-A17",
        "status": "introduced",
        "evidence": "career/project/packaged/src/test/java/com/atsj/survey/service/ManifestImportTest.java"
      }
    ]
  },
  "D016-A18": {
    "time": "16:10",
    "app": "PowerShell",
    "domain": "Manifest verification",
    "path": "career/day-016/setup/03-manifest-tests.ps1",
    "title": "Compile and execute the 33 manifest parsing and resource assertions",
    "body": "# Windows PowerShell guided replay (not executed); from career/project.\njavac -cp packaged/out -d packaged/out (Get-ChildItem packaged/src/test/java -Recurse -Filter *.java).FullName\n$LASTEXITCODE\njava -cp packaged/out com.atsj.survey.service.ManifestImportTest\n$LASTEXITCODE",
    "te": "Test build uses -cp packaged/out compiled production classes plus -d packaged/out package directory. JDK compiler module run against service tests; actual silent compile exit0. java -cp ... ManifestImportTest invokes main with no CLI file args; fixture paths predefined relative working dir. Explicit assertion helper prints PASS labels. Actual 33 checks passed, exit0. Read first 11 parser assertions: structural and numeric errors separated; range and nonfinite domain errors preserved. Next real file mixed summary, physical line numbers, duplicate protection, UTF-8, accepted image total, immutable diagnostic list and reimport. Then header/empty/missing/malformed paths and null guards. Final four check late simulated failure, prior write, borrowed reader not closed, owner closed.\n\nImportant acceptance: missing file and wrong header no writes; late read failure prior valid inserts retained. This is explicit local contract; future production transactional workflow would need different mechanism. File input complete for scoped TSV, not general CSV, authentication, resource limits or transaction support. All previous Java source untouched. Next regression checks earlier interfaces, equality, registry, routing and error handling still valid. Actual outputs below, not generic expected list.\n\n```text\njava -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/*.java\n(No stdout/stderr)\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.service.ManifestImportTest\nPASS ID preserved; numeric whitespace stripped\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_ID\nPASS parser rejects INVALID_COUNT\nPASS parser rejects INVALID_BYTES\nPASS parser rejects INVALID_LATITUDE\nPASS parser rejects INVALID_LONGITUDE\nPASS mixed summary counts\nPASS physical line numbers include header\nPASS duplicate row rejected\nPASS trailing field correctly classified\nPASS blank physical row rejected\nPASS duplicate never overwrites accepted value\nPASS accepted records retain input order\nPASS UTF-8 ID decoded\nPASS inventory includes accepted records only\nPASS immutable outcome list\nPASS repeat import is insert-only\nPASS header-only manifest\nPASS bad header fails before writes\nPASS empty file must have header\nPASS missing file propagates IOException without writes\nPASS invalid UTF-8 propagates file-level IOException\nPASS null path rejected\nPASS null dependency rejected\nPASS late read failure propagates\nPASS successful earlier write remains after I/O failure\nPASS borrowed reader not closed by importer\nPASS try-with-resources owner closes reader after failure\n33 checks passed\nExit code: 0\n```",
    "qs": [],
    "result": "[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/*.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.service.ManifestImportTest\nPASS ID preserved; numeric whitespace stripped\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_ID\nPASS parser rejects INVALID_COUNT\nPASS parser rejects INVALID_BYTES\nPASS parser rejects INVALID_LATITUDE\nPASS parser rejects INVALID_LONGITUDE\nPASS mixed summary counts\nPASS physical line numbers include header\nPASS duplicate row rejected\nPASS trailing field correctly classified\nPASS blank physical row rejected\nPASS duplicate never overwrites accepted value\nPASS accepted records retain input order\nPASS UTF-8 ID decoded\nPASS inventory includes accepted records only\nPASS immutable outcome list\nPASS repeat import is insert-only\nPASS header-only manifest\nPASS bad header fails before writes\nPASS empty file must have header\nPASS missing file propagates IOException without writes\nPASS invalid UTF-8 propagates file-level IOException\nPASS null path rejected\nPASS null dependency rejected\nPASS late read failure propagates\nPASS successful earlier write remains after I/O failure\nPASS borrowed reader not closed by importer\nPASS try-with-resources owner closes reader after failure\n33 checks passed\nExit code: 0",
    "verified": true,
    "step": 244,
    "day": 16,
    "screen": "PowerShell / 03-manifest-tests.ps1",
    "questions": [],
    "responses": [
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/*.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.service.ManifestImportTest",
        "output": "PASS ID preserved; numeric whitespace stripped\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_ID\nPASS parser rejects INVALID_COUNT\nPASS parser rejects INVALID_BYTES\nPASS parser rejects INVALID_LATITUDE\nPASS parser rejects INVALID_LONGITUDE\nPASS mixed summary counts\nPASS physical line numbers include header\nPASS duplicate row rejected\nPASS trailing field correctly classified\nPASS blank physical row rejected\nPASS duplicate never overwrites accepted value\nPASS accepted records retain input order\nPASS UTF-8 ID decoded\nPASS inventory includes accepted records only\nPASS immutable outcome list\nPASS repeat import is insert-only\nPASS header-only manifest\nPASS bad header fails before writes\nPASS empty file must have header\nPASS missing file propagates IOException without writes\nPASS invalid UTF-8 propagates file-level IOException\nPASS null path rejected\nPASS null dependency rejected\nPASS late read failure propagates\nPASS successful earlier write remains after I/O failure\nPASS borrowed reader not closed by importer\nPASS try-with-resources owner closes reader after failure\n33 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      }
    ]
  },
  "D016-A19": {
    "time": "16:30",
    "app": "PowerShell",
    "domain": "Manifest verification",
    "path": "career/day-016/setup/04-regression.ps1",
    "title": "Re-run the complete previous packaged and historical Java regression suite",
    "body": "# Windows PowerShell guided replay (not executed); from career/project.\nforeach ($test in @(\"SurveyInterfaceTest\", \"SurveyUpdateEqualityTest\", \"SurveyRegistryTest\", \"RoutingServiceTest\", \"ExternalIntakeServiceTest\")) {\n    java -cp packaged/out \"com.atsj.survey.service.$test\"\n    $LASTEXITCODE\n}\njavac -d out (Get-ChildItem src -Filter *.java).FullName\n$LASTEXITCODE\nforeach ($test in @(\"AcceptedSurveyTest\", \"BatchSubmissionTest\", \"FullSurveyBatchTest\", \"RoutePolicyTest\", \"SubmissionTest\", \"SurveyBatchTest\", \"SurveyValidationTest\", \"TypedSubmissionTest\")) {\n    java -cp out $test\n    $LASTEXITCODE\n}",
    "te": "Today's feature adds new classes only; still relies on prior domain, registry and report behavior so regressions matter. Run SurveyInterfaceTest 20, SurveyUpdateEqualityTest 32, SurveyRegistryTest 21, RoutingServiceTest 11, ExternalIntakeServiceTest 19. All execute against current packaged class output; total 103. Compile historical un-packaged src separately -d out, run eight test mains with -cp out; 94 assertions. Prior total 197, today's 33 = 230 passing assertions. Actual stdout/exit status below per command. PowerShell foreach guide uses class name array and iteration, not actual Windows execution. \n\nEarlier interface typed report reads fresh snapshot, long total, exact equality/hash contract, duplicate protection and per-item exception handling all preserved. New parser not changing prior raw factory. Distinguish regression counts from learner completion; reference evidence only. Historical source/lesson IDs not rewritten. Now M07 defined acceptance includes tested collections, exceptions, interfaces, equality, file input and representative boundaries; all now evidenced, so milestone can be verified for defined scope. M06 tooling still open, M08/M09 advanced prerequisites not auto-completed. Next independent exercise.\n\n```text\njava -cp packaged/out com.atsj.survey.service.SurveyInterfaceTest\nPASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.service.SurveyUpdateEqualityTest\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.service.SurveyRegistryTest\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.service.RoutingServiceTest\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\nExit code: 0\n```\n\n```text\njava -cp packaged/out com.atsj.survey.service.ExternalIntakeServiceTest\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\nExit code: 0\n```\n\n```text\njava -m jdk.compiler/com.sun.tools.javac.Main -d out src/*.java\n(No stdout/stderr)\nExit code: 0\n```\n\n```text\njava -cp out AcceptedSurveyTest\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\nExit code: 0\n```\n\n```text\njava -cp out BatchSubmissionTest\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\nExit code: 0\n```\n\n```text\njava -cp out FullSurveyBatchTest\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\nExit code: 0\n```\n\n```text\njava -cp out RoutePolicyTest\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\nExit code: 0\n```\n\n```text\njava -cp out SubmissionTest\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\nExit code: 0\n```\n\n```text\njava -cp out SurveyBatchTest\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\nExit code: 0\n```\n\n```text\njava -cp out SurveyValidationTest\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\nExit code: 0\n```\n\n```text\njava -cp out TypedSubmissionTest\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nExit code: 0\n```",
    "qs": [],
    "result": "[Verified reference]\njava -cp packaged/out com.atsj.survey.service.SurveyInterfaceTest\nPASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.service.SurveyUpdateEqualityTest\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.service.SurveyRegistryTest\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.service.RoutingServiceTest\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp packaged/out com.atsj.survey.service.ExternalIntakeServiceTest\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\nExit code: 0\n\n[Verified reference]\njava -m jdk.compiler/com.sun.tools.javac.Main -d out src/*.java\n(No stdout/stderr)\nExit code: 0\n\n[Verified reference]\njava -cp out AcceptedSurveyTest\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out BatchSubmissionTest\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out FullSurveyBatchTest\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out RoutePolicyTest\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out SubmissionTest\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out SurveyBatchTest\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out SurveyValidationTest\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\nExit code: 0\n\n[Verified reference]\njava -cp out TypedSubmissionTest\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nExit code: 0",
    "verified": true,
    "step": 245,
    "day": 16,
    "screen": "PowerShell / 04-regression.ps1",
    "questions": [],
    "responses": [
      {
        "command": "java -cp packaged/out com.atsj.survey.service.SurveyInterfaceTest",
        "output": "PASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.service.SurveyUpdateEqualityTest",
        "output": "PASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.service.SurveyRegistryTest",
        "output": "PASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.service.RoutingServiceTest",
        "output": "PASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp packaged/out com.atsj.survey.service.ExternalIntakeServiceTest",
        "output": "PASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -m jdk.compiler/com.sun.tools.javac.Main -d out src/*.java",
        "output": "",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out AcceptedSurveyTest",
        "output": "PASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out BatchSubmissionTest",
        "output": "PASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out FullSurveyBatchTest",
        "output": "PASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out RoutePolicyTest",
        "output": "PASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out SubmissionTest",
        "output": "PASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out SurveyBatchTest",
        "output": "PASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out SurveyValidationTest",
        "output": "PASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      },
      {
        "command": "java -cp out TypedSubmissionTest",
        "output": "PASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed",
        "exit": 0,
        "platform": "Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)",
        "verified": true
      }
    ]
  },
  "D016-A20": {
    "time": "16:45",
    "app": "Workspace",
    "domain": "Manifest design",
    "path": "career/day-016/02-practice.md",
    "title": "Practice manifest import, diagnostics and recovery independently",
    "body": "# Independent practice — import a local manifest\nMake a UTF-8 TSV with the exact five-column header, two valid rows, a duplicate, a missing last field, a count overflow, and an out-of-bounds latitude.\nPredict physical line numbers, per-row error codes, accepted/rejected counts and the inventory total before running the CLI.\nRun the same file twice through one importer instance in a small Java test; confirm no overwrites. Compare a header-only file with an absent file.\nUse a test-only reader that throws after one valid row. Predict exception propagation, previous successful writes and whether the borrower or owner closes the reader.\nRecord actual commands, output and exit statuses. Do not assess mastery solely from replay completion.",
    "te": "Create your own UTF-8 TSV with exact header and real tab delimiters, different IDs and values. Two valid rows, duplicate ID, trailing empty longitude, oversized count, out-of-range latitude. Before executing, calculate each physical line number/code, accepted/rejected counts, image total. If predictions wrong, examine whether split structural, parse typed numeric or domain validation stages failed. Try same manifest with same importer twice inside test; new CLI invocation resets memory so cannot prove repeat semantics across process. \n\nCreate header-only file and absent file path. First completed pass zero, second checked I/O failure. Try wrong header and verify registry untouched. For borrowed reader design your own test-only implementation that emits header, valid row, then IOException; confirm accepted earlier write and non-atomic behavior, owner responsible close. Don't simulate disk failure as real operational event; controlled test evidence. Use Unicode ID to prove charset, and numeric whitespace around count to confirm strip not applied to ID.\n\nRecord actual commands, output, exit codes. Explain try-with-resources declaration, checked vs unchecked, readLine EOF vs blank, split limit -1, duplicate register without update. Checklist self-assess only after independent execution. Next day build/test tooling; no actual external file uploads.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 246,
    "day": 16,
    "screen": "Workspace / 02-practice.md",
    "questions": []
  },
  "D016-A21": {
    "time": "17:00",
    "app": "Workspace",
    "domain": "Manifest design",
    "path": "career/day-016/03-handover.md",
    "title": "Record file-intake acceptance evidence and prepare the next build workflow",
    "body": "# Day 016 handover\nTrusted UTF-8 TSV manifest input, exact header and physical line diagnostics implemented.\nParser preserves trailing empty columns, converts numeric tokens, preserves exact ID and reuses the validated AcceptedSurvey factory.\nImporter owns its file reader, borrows caller readers, registers only accepted unique IDs and returns immutable row outcomes.\nMixed fixture: 11 attempted, 4 accepted, 7 rejected, store size 4, total images 37. Missing/wrong header exits 2; header-only exits 0.\nTrailing field bug reproduced and corrected; 33 new checks and 197 prior assertions passed (230 total).\nM07 acceptance criteria now verified: collections, exceptions, interfaces, equality and file input with edge-case tests. M06 tooling remains open; advanced phase milestones stay planned.\nLimitations: restricted TSV, trusted local files, per-row writes not atomic on late I/O failure, diagnostic outcomes retained in memory.\nNext: repeatable project build and test workflow, source/test organization and tooling. Learner assessment pending.",
    "te": "Today path from text to accepted inventory is now complete: UTF-8 BufferedReader reads physical lines; exact header first; split with -1 retains trailing empties; numeric conversion wrapped checked code preserving cause; existing FullSurveyBatch.status and AcceptedSurvey.from maintain domain invariants. SurveyStore.register insert-only, immutable per-row outcome result, report total. Mixed observed 11 attempted 4 accepted 7 rejected, size4 images37. Header-only zero, missing file and wrong header exit2. Actual pre-change probe wrong code exit1 corrected to numeric cause true; BUG-016-A closed step240. 33 new checks plus 197 prior =230 passing. \n\nM07 conditions satisfied under defined scope; evidence includes Days 12-16. Not percentage of whole platform or learner mastery. M06 formal build tooling remains; next repeatable build and test workflow, separate source/test structure and reproducible commands. No change to advanced phase statuses. Known design limitations: strict header no BOM, restricted TSV no quoting/multiline, trusted local input, per-row writes remain after late read failure and outcomes in memory. Real Windows/IDE replay is guided; reference Linux verification actual. Learner assessment pending, use practice and checklist independently. Review written VERIFICATION.md for actual captured commands.",
    "qs": [],
    "result": null,
    "verified": false,
    "step": 247,
    "day": 16,
    "screen": "Workspace / 03-handover.md",
    "questions": []
  }
};
// Derive the navigation registry from the actual published replay, not a second manual list.
window.ATSJ_DAYS=window.ATSJ_DAY_JUMP.fromReplay(window.CODE_IDE.replayPhases,window.ATSJ_DEMO,window.CODE_IDE.replay);

(()=>{
"use strict";
const ide=window.CODE_IDE,ds=window.ATSJ_DEMO,days=window.ATSJ_DAYS,$=id=>document.getElementById(id),host=$("toolPreview"),editor=$("editor"),right=document.querySelector(".ide"),toggle=$("toolView"),daySelect=$("dayIndex"),toolSelect=$("toolIndex"),qhost=$("interviewNow");
let enabled=true,key="";
const paths=new Map(Object.values(ds).map(d=>[d.path,d]));
daySelect.add(new Option("Working day",""));for(const d of days)daySelect.add(new Option("Day "+String(d.day).padStart(3,"0")+" · "+d.title,d.start));
const jump=window.ATSJ_DAY_JUMP.bind($("dayJumpMain"),days,d=>{ide.setStep(d.start);daySelect.value=""});
daySelect.onchange=()=>{if(daySelect.value)ide.setStep(Number(daySelect.value));daySelect.value=""};
toolSelect.add(new Option("Software · jump",""));for(const app of [...new Set(Object.values(ds).map(d=>d.app))]){const g=document.createElement("optgroup");g.label=app;for(const d of Object.values(ds).filter(x=>x.app===app))g.append(new Option("Day "+String(d.day).padStart(3,"0")+" · "+d.time+" · "+d.title,d.step));toolSelect.append(g)}
toolSelect.onchange=()=>{if(toolSelect.value)ide.setStep(Number(toolSelect.value));toolSelect.value=""};
toggle.onclick=()=>{enabled=!enabled;toggle.setAttribute("aria-pressed",String(enabled));key="";render()};
function el(tag,text,cls){const x=document.createElement(tag);if(text!==undefined)x.textContent=text;if(cls)x.className=cls;return x}
function render(){
 const s=ide.state,e=ide.replay[s.step-1],b=s.selected||e?.block,d=ds[b?.lessonId]||paths.get(s.activePath)||paths.get(e?.path),now=ds[e?.block?.lessonId]||paths.get(e?.path);
 if(now)jump.setDay(now.day);const k=s.step+"|"+(b?.lessonId||"")+"|"+s.activePath+"|"+enabled;if(k===key)return;key=k;
 right.dataset.theme=enabled?(d?.app==="PowerShell"?"powershell":d?.app==="Workspace"?"workspace":"intellij"):"intellij";right.dataset.software=d?.app||"IntelliJ IDEA";$("dayClock").textContent=now?"Day "+String(now.day).padStart(3,"0")+" · "+now.time:"Day 001 · 09:00";
 const show=!!(enabled&&d&&b&&b.number<=s.step&&d.app!=="IntelliJ IDEA");host.hidden=!show;editor.style.visibility=show?"hidden":"";
 if(show){host.replaceChildren();const header=el("div",undefined,"toolHead");header.append(el("strong",d.app==="PowerShell"?"Windows PowerShell":"ATSJ · Engineering workspace"),el("span","REPLAY","toolTag"));host.append(header);
 const nav=el("div",undefined,"toolNav");for(const x of d.app==="PowerShell"?["Terminal","Commands","Output"]:["Day "+String(d.day).padStart(3,"0"),"Assignment","Engineering notes"])nav.append(el("span",x));host.append(nav);
 const body=el("div",undefined,"toolBody");body.append(el("div",d.time+" · "+d.screen,"toolSectionTitle"),el("h3",d.title),el("pre",d.body,"toolCode"));
 if(d.responses?.length){const output=el("section",undefined,"commandResponses");output.append(el("h3","Command responses"));let lastPlatform="";for(const r of d.responses){if(r.platform!==lastPlatform){output.append(el("div",r.verified?"Verified reference · "+r.platform:r.platform,"responseSource"));lastPlatform=r.platform}const group=el("div",undefined,"responseBlock");group.append(el("pre",r.command,"responseCommand"));if(r.output)group.append(el("pre",r.output,r.exit!==null&&r.exit!==0?"responseError":"responseOutput"));else group.append(el("div","No stdout/stderr","responseSilent"));if(r.exit!==null)group.append(el("div","Exit code: "+r.exit,r.exit===0?"responseExit":"responseExit responseFailure"));output.append(group)}body.append(output)}else if(d.result)body.append(el("pre",d.result,"toolResult"));host.append(body)}
 qhost.replaceChildren();const selectedDemo=s.selected?ds[s.selected.lessonId]||paths.get(s.selected.path):e?.block?ds[e.block.lessonId]||paths.get(e.path):paths.get(s.activePath||e?.path);const qs=selectedDemo?.questions||[];qhost.hidden=!qs.length;
 if(qs.length){qhost.append(el("div","Interview questions · "+qs.length,"interviewTitle"));if(selectedDemo.step>s.step)qhost.append(el("div","Preview of a later checkpoint","interviewNotice"));const groups=new Map();for(const q of qs){const key=q.answerGroup||q.id;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(q)}for(const [i,group] of [...groups.values()].entries()){const q=group[0],item=el("details",undefined,"interviewQuestion"),summary=el("summary");summary.append(el("span",q.code+" · ","qid"),document.createTextNode(q.question));item.append(summary);for(const alt of group.slice(1)){const text=el("p");text.append(el("span",alt.code+" · ","qid"),document.createTextNode(alt.question));item.append(text)}item.append(el("p",q.answer));item.open=i===0;qhost.append(item)}qhost.scrollTop=0}
}
new MutationObserver(render).observe($("selection"),{childList:true,subtree:true,characterData:true});render();
})();
