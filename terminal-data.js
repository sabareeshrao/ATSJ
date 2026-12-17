window.TRANSCRIPT_TERMINAL={
  "D001-A04": [
    [
      "note",
      "Windows PowerShell example (not executed)"
    ],
    [
      "command",
      "Get-Command java,javac -ErrorAction SilentlyContinue"
    ],
    [
      "output",
      "CommandType  Name       Source\n-----------  ----       ------\nApplication  java.exe   C:\\Program Files\\Java\\jdk-17\\bin\\java.exe\nApplication  javac.exe  C:\\Program Files\\Java\\jdk-17\\bin\\javac.exe"
    ],
    [
      "note",
      "Windows PowerShell example (not executed)"
    ],
    [
      "command",
      "java -version"
    ],
    [
      "output",
      "openjdk version \"17.0.16\""
    ],
    [
      "note",
      "Windows PowerShell example (not executed)"
    ],
    [
      "command",
      "javac -version"
    ],
    [
      "output",
      "javac 17.0.16"
    ],
    [
      "note",
      "Windows PowerShell example (not executed)"
    ],
    [
      "command",
      "where.exe java"
    ],
    [
      "output",
      "C:\\Program Files\\Java\\jdk-17\\bin\\java.exe"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Windows PowerShell example (not executed)"
    ],
    [
      "command",
      "where.exe javac"
    ],
    [
      "output",
      "C:\\Program Files\\Java\\jdk-17\\bin\\javac.exe"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux reference / OpenJDK 21"
    ],
    [
      "command",
      "command -v java; command -v javac"
    ],
    [
      "output",
      "/usr/bin/java\n/usr/bin/javac"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux reference / OpenJDK 21"
    ],
    [
      "command",
      "java -version"
    ],
    [
      "output",
      "openjdk version \"21.0.12.1\" 2026-08-18\nOpenJDK Runtime Environment (build 21.0.12.1+1-1-deb13u1-Debian)\nOpenJDK 64-Bit Server VM (build 21.0.12.1+1-1-deb13u1-Debian, mixed mode, sharing)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux reference / OpenJDK 21"
    ],
    [
      "command",
      "javac -version"
    ],
    [
      "output",
      "javac 21.0.12.1"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D001-A06": [
    [
      "note",
      "Windows PowerShell example (not executed)"
    ],
    [
      "command",
      "$env:JAVA_HOME = 'C:\\Program Files\\Java\\jdk-21'"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Windows PowerShell example (not executed)"
    ],
    [
      "command",
      "$env:Path = \"$env:JAVA_HOME\\bin;$env:Path\""
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Windows PowerShell example (not executed)"
    ],
    [
      "command",
      "Test-Path \"$env:JAVA_HOME\\bin\\javac.exe\""
    ],
    [
      "output",
      "True"
    ],
    [
      "note",
      "Windows PowerShell example (not executed)"
    ],
    [
      "command",
      "java -version"
    ],
    [
      "output",
      "openjdk version \"21.0.8\""
    ],
    [
      "note",
      "Windows PowerShell example (not executed)"
    ],
    [
      "command",
      "javac -version"
    ],
    [
      "output",
      "javac 21.0.8"
    ],
    [
      "note",
      "Windows PowerShell example (not executed)"
    ],
    [
      "command",
      "where.exe java"
    ],
    [
      "output",
      "C:\\Program Files\\Java\\jdk-21\\bin\\java.exe\nC:\\Program Files\\Java\\jdk-17\\bin\\java.exe"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux reference / OpenJDK 21"
    ],
    [
      "command",
      "java -version"
    ],
    [
      "output",
      "openjdk version \"21.0.12.1\" 2026-08-18\nOpenJDK Runtime Environment (build 21.0.12.1+1-1-deb13u1-Debian)\nOpenJDK 64-Bit Server VM (build 21.0.12.1+1-1-deb13u1-Debian, mixed mode, sharing)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux reference / OpenJDK 21"
    ],
    [
      "command",
      "javac -version"
    ],
    [
      "output",
      "javac 21.0.12.1"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D001-A09": [
    [
      "note",
      "Windows PowerShell example (not executed)"
    ],
    [
      "command",
      "New-Item -ItemType Directory -Force -Path career/project/src"
    ],
    [
      "output",
      "    Directory: C:\\ATSJ\\career\\project\nMode     Name\n----     ----\nd-----   src"
    ],
    [
      "note",
      "Windows PowerShell example (not executed)"
    ],
    [
      "command",
      "Set-Location career/project"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Windows PowerShell example (not executed)"
    ],
    [
      "command",
      "New-Item -ItemType Directory -Force -Path out"
    ],
    [
      "output",
      "    Directory: C:\\ATSJ\\career\\project\nMode     Name\n----     ----\nd-----   out"
    ],
    [
      "note",
      "Windows PowerShell example (not executed)"
    ],
    [
      "command",
      "Get-ChildItem"
    ],
    [
      "output",
      "    Directory: C:\\ATSJ\\career\\project\nMode     Name\n----     ----\nd-----   out\nd-----   src"
    ]
  ],
  "D001-A11": [
    [
      "note",
      "Verified Linux reference / OpenJDK 21"
    ],
    [
      "command",
      "javac -d out src/SurveyDiagnostic.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Windows PowerShell example (not executed)"
    ],
    [
      "command",
      "Get-ChildItem out"
    ],
    [
      "output",
      "    Directory: C:\\ATSJ\\career\\project\\out\nMode     Name\n----     ----\n-a----   SurveyDiagnostic.class"
    ],
    [
      "note",
      "Verified Linux reference / OpenJDK 21"
    ],
    [
      "command",
      "ls -1 out"
    ],
    [
      "output",
      "SurveyDiagnostic.class"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux reference / OpenJDK 21"
    ],
    [
      "command",
      "javap -classpath out -c SurveyDiagnostic"
    ],
    [
      "output",
      "Compiled from \"SurveyDiagnostic.java\"\npublic class SurveyDiagnostic {\n  public SurveyDiagnostic();\n    Code:\n       0: aload_0\n       1: invokespecial #1                  // Method java/lang/Object.\"<init>\":()V\n       4: return\n\n  public static void main(java.lang.String[]);\n    Code:\n       0: getstatic     #7                  // Field java/lang/System.out:Ljava/io/PrintStream;\n       3: ldc           #13                 // String ATSJ local diagnostic\n       5: invokevirtual #15                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V\n       8: getstatic     #7                  // Field java/lang/System.out:Ljava/io/PrintStream;\n      11: ldc           #21                 // String Survey ID: SUR-101\n      13: invokevirtual #15                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V\n      16: getstatic     #7                  // Field java/lang/System.out:Ljava/io/PrintStream;\n      19: ldc           #23                 // String Environment: READY\n      21: invokevirtual #15                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V\n      24: return\n}"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D001-A12": [
    [
      "note",
      "Verified Linux reference / OpenJDK 21"
    ],
    [
      "command",
      "java -cp out SurveyDiagnostic"
    ],
    [
      "output",
      "ATSJ local diagnostic\nSurvey ID: SUR-101\nEnvironment: READY"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D001-A13": [
    [
      "note",
      "Verified Linux reference / OpenJDK 21"
    ],
    [
      "command",
      "java -cp out SurveyDiagnostics"
    ],
    [
      "error",
      "Error: Could not find or load main class SurveyDiagnostics\nCaused by: java.lang.ClassNotFoundException: SurveyDiagnostics"
    ],
    [
      "note",
      "Exit code: 1"
    ],
    [
      "note",
      "Verified Linux reference / OpenJDK 21"
    ],
    [
      "command",
      "java -cp out SurveyDiagnostic"
    ],
    [
      "output",
      "ATSJ local diagnostic\nSurvey ID: SUR-101\nEnvironment: READY"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D001-A14": [
    [
      "note",
      "Verified Linux reference / OpenJDK 21"
    ],
    [
      "command",
      "java -cp out SurveyDiagnostic"
    ],
    [
      "output",
      "ATSJ local diagnostic\nSurvey ID: SUR-101\nEnvironment: READY"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "IntelliJ Run tool-window example (IDE not executed)"
    ],
    [
      "command",
      "IntelliJ IDEA → Run SurveyDiagnostic"
    ],
    [
      "output",
      "ATSJ local diagnostic\nSurvey ID: SUR-101\nEnvironment: READY"
    ]
  ],
  "D002-A05": [
    [
      "note",
      "Verified Linux reference / OpenJDK 21"
    ],
    [
      "command",
      "javac -d out src/SurveyDetails.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux reference / OpenJDK 21"
    ],
    [
      "command",
      "java -cp out SurveyDetails"
    ],
    [
      "output",
      "SUR-101 | A | false\nImages: 120, bytes: 3500000000\nLocation: 17.385, 78.4867\nAverage: 29166666.67 bytes"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D002-A08": [
    [
      "note",
      "Verified Linux reference / OpenJDK 21"
    ],
    [
      "command",
      "javac InvalidPrimitive.java"
    ],
    [
      "error",
      "InvalidPrimitive.java:1: error: incompatible types: <null> cannot be converted to int\nclass InvalidPrimitive { int count = null; }\n                                     ^\n1 error"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D002-A11": [
    [
      "note",
      "Verified Linux reference / OpenJDK 21"
    ],
    [
      "command",
      "javac -d out src/SurveyDetails.java src/SurveyTypeChecks.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux reference / OpenJDK 21"
    ],
    [
      "command",
      "java -cp out SurveyTypeChecks"
    ],
    [
      "output",
      "Widened: 120, narrowed: 12\nPromoted: 90, optional: null\nBases: 120, 120, 120, 120\nOverflow: -2147483648\nParsed: 120\nInvalid integer: NumberFormatException"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D003-A06": [
    [
      "note",
      "Verified Linux reference / OpenJDK 21"
    ],
    [
      "command",
      "javac -d out src/SurveyValidationDraft.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux reference / OpenJDK 21"
    ],
    [
      "command",
      "java -cp out SurveyValidationDraft"
    ],
    [
      "output",
      "Normal: true\nNaN: true"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D003-A11": [
    [
      "note",
      "Verified Linux reference / OpenJDK 21"
    ],
    [
      "command",
      "javac -d out src/SurveyValidator.java src/SurveyValidationTest.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux reference / OpenJDK 21"
    ],
    [
      "command",
      "java -cp out SurveyValidationTest"
    ],
    [
      "output",
      "PASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D004-A08": [
    [
      "note",
      "Verified Linux reference / OpenJDK 21"
    ],
    [
      "command",
      "javac -d out src/SurveyValidator.java src/SurveyBatch.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux reference / OpenJDK 21"
    ],
    [
      "command",
      "java -cp out SurveyBatch"
    ],
    [
      "output",
      "Accepted: 3, rejected: 2\nFirst invalid index: 1"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D004-A12": [
    [
      "note",
      "Verified Linux reference / OpenJDK 21"
    ],
    [
      "command",
      "javac -d out src/SurveyValidator.java src/SurveyBatch.java src/SurveyBatchTest.java src/LoopChecks.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux reference / OpenJDK 21"
    ],
    [
      "command",
      "java -cp out SurveyBatchTest"
    ],
    [
      "output",
      "PASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux reference / OpenJDK 21"
    ],
    [
      "command",
      "java -cp out LoopChecks"
    ],
    [
      "output",
      "While count: 3\nDo-while attempts: 1\nPostfix: 2, now: 3\nPrefix: 4, now: 4\nPost-decrement: 4, now: 3\nPre-decrement: 2, now: 2\nVisited before break: 1"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D005-A05": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -d out src/SurveyRecord.java src/RecordArrayDemo.java src/ReferenceDemo.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out RecordArrayDemo"
    ],
    [
      "output",
      "Initial slot: null\nLength: 3\nFirst ID: SUR-201\nSecond latitude: 91.0\nThird slot: null"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out ReferenceDemo"
    ],
    [
      "output",
      "Same reference: true\nInside method: SUR-999\nCaller ID: SUR-201"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D005-A07": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -d out src/SurveyRecord.java src/SurveyValidator.java src/RecordBatchDraft.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out RecordBatchDraft"
    ],
    [
      "error",
      "SUR-201: VALID\nException in thread \"main\" java.lang.NullPointerException: Cannot read field \"id\" because \"<local5>\" is null\n\tat RecordBatchDraft.main(RecordBatchDraft.java:5)"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D005-A12": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/FullSurveyDemo.java src/FullSurveyBatchTest.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out FullSurveyDemo"
    ],
    [
      "output",
      "0: VALID\n1: INVALID_LATITUDE\n2: MISSING_RECORD\n3: INVALID_ID\n4: VALID\nAccepted: 2, rejected: 3\nFirst invalid index: 1"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out FullSurveyBatchTest"
    ],
    [
      "output",
      "PASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D006-A04": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "ls out/AcceptedSurvey.class"
    ],
    [
      "output",
      "out/AcceptedSurvey.class"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -cp out -d out fixtures/PrivateAccessDraft.java"
    ],
    [
      "error",
      "fixtures/PrivateAccessDraft.java:4: error: id has private access in AcceptedSurvey\n        System.out.println(survey.id);\n                                 ^\n1 error"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D006-A06": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -cp out -d out src/AcceptedSurveyDemo.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out AcceptedSurveyDemo"
    ],
    [
      "output",
      "ID: SUR-301\nCount: 2\nBytes: 5\nCoordinates: 0.0, 0.0\nAverage: 2.5"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D006-A10": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -cp out -d out src/AcceptedSurveyImport.java src/AcceptedImportDemo.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out AcceptedImportDemo"
    ],
    [
      "output",
      "Accepted array length: 2\nSUR-301 | average bytes: 2.5\nSUR-303 | average bytes: 2.5\nDirect construction rejected: INVALID_LATITUDE"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out AcceptedSurveyTest"
    ],
    [
      "output",
      "PASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out FullSurveyBatchTest"
    ],
    [
      "output",
      "PASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D007-A05": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java src/SurveySubmission.java src/SubmissionService.java src/SubmissionDemo.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "ls out/SubmissionService.class out/SurveySubmission.class"
    ],
    [
      "output",
      "out/SubmissionService.class\nout/SurveySubmission.class"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out SubmissionDemo"
    ],
    [
      "output",
      "SUR-401 | MANUAL\nSUR-401 | IMPORT\nAverage: 2.25\nLatitude: 17.385"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D007-A07": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -cp out -d out src/OverloadResolution.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out OverloadResolution"
    ],
    [
      "output",
      "int literal: int\nlong literal: long\nshort: int\nwrapper: Integer\nwiden or box: long\nnull: String\nObject variable: Object"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D007-A10": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -cp out -d out fixtures/ReturnOnlyDraft.java"
    ],
    [
      "error",
      "fixtures/ReturnOnlyDraft.java:3: error: method count() is already defined in class ReturnOnlyDraft\n    static long count() { return 1L; }\n                ^\n1 error"
    ],
    [
      "note",
      "Exit code: 1"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -cp out -d out fixtures/AmbiguousNullDraft.java"
    ],
    [
      "error",
      "fixtures/AmbiguousNullDraft.java:5: error: reference to label is ambiguous\n        System.out.println(label(null));\n                           ^\n  both method label(String) in AmbiguousNullDraft and method label(Integer) in AmbiguousNullDraft match\n1 error"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D007-A13": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -cp out -d out src/ReturnTypeDemo.java src/ExplicitNullDemo.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out ReturnTypeDemo"
    ],
    [
      "output",
      "int result: 1\nlong result: 1"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out ExplicitNullDemo"
    ],
    [
      "output",
      "String\nInteger"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D007-A15": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -cp out -d out src/AcceptedSurveyImport.java src/SubmissionTest.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out SubmissionTest"
    ],
    [
      "output",
      "PASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out AcceptedSurveyTest"
    ],
    [
      "output",
      "PASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out FullSurveyBatchTest"
    ],
    [
      "output",
      "PASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D008-A03": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -d out src/VarargsDemo.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out VarargsDemo"
    ],
    [
      "output",
      "Zero: 0\nOne: 4\nMany: 18\nArray: 18\nChoose one: fixed\nChoose many: varargs\nChoose array: varargs"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D008-A05": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -d out fixtures/VarargsOrderDraft.java"
    ],
    [
      "error",
      "fixtures/VarargsOrderDraft.java:2: error: varargs parameter must be the last parameter\n    static void report(int... counts, String source) { }\n                              ^\n1 error"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D008-A07": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -d out src/VarargsOrderDemo.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out VarargsOrderDemo"
    ],
    [
      "output",
      "IMPORT: 2\nMANUAL: 0"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D008-A10": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java src/SurveySubmission.java src/SubmissionService.java src/BatchSubmissionService.java src/BatchSubmissionDemo.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "ls out/BatchSubmissionService.class out/BatchSubmissionDemo.class"
    ],
    [
      "output",
      "out/BatchSubmissionDemo.class\nout/BatchSubmissionService.class"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out BatchSubmissionDemo"
    ],
    [
      "output",
      "SUR-501 | IMPORT\nSUR-502 | IMPORT\nDefault: MANUAL\nEmpty: 0\nNull array: MISSING_ARRAY\nNull element: MISSING_RECORD"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D008-A12": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -cp out -d out src/BatchSubmissionTest.java src/AcceptedSurveyImport.java src/SubmissionTest.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out BatchSubmissionTest"
    ],
    [
      "output",
      "PASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out SubmissionTest"
    ],
    [
      "output",
      "PASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out AcceptedSurveyTest"
    ],
    [
      "output",
      "PASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out FullSurveyBatchTest"
    ],
    [
      "output",
      "PASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D009-A04": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -d out src/SourceCategory.java src/SourceCategoryDemo.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out SourceCategoryDemo"
    ],
    [
      "output",
      "MANUAL | Manual entry\nIMPORT | File import\nPARTNER | Partner feed\nSame constant: true\nLowercase: UNKNOWN_SOURCE"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D009-A08": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -d out src/SurveyRecord.java src/SurveyValidator.java src/BatchResult.java src/FullSurveyBatch.java src/AcceptedSurvey.java src/SurveySubmission.java src/SubmissionService.java src/BatchSubmissionService.java src/SourceCategory.java src/TypedSubmission.java src/TypedSubmissionService.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -cp out -d out fixtures/EnumStringDraft.java"
    ],
    [
      "error",
      "fixtures/EnumStringDraft.java:3: error: incompatible types: String cannot be converted to SourceCategory\n        TypedSubmissionService.prepareAllFrom(\"IMPORT\");\n                                              ^\nNote: Some messages have been simplified; recompile with -Xdiags:verbose to get full output\n1 error"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D009-A10": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -cp out -d out src/TypedSubmissionDemo.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out TypedSubmissionDemo"
    ],
    [
      "output",
      "SUR-601 | IMPORT\nSUR-602 | IMPORT\nDefault: MANUAL\nExternal: PARTNER\nUnknown: UNKNOWN_SOURCE"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D009-A12": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -cp out -d out src/TypedSubmissionTest.java src/BatchSubmissionTest.java src/SubmissionTest.java src/AcceptedSurveyImport.java src/AcceptedSurveyTest.java src/FullSurveyBatchTest.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out TypedSubmissionTest"
    ],
    [
      "output",
      "PASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out BatchSubmissionTest"
    ],
    [
      "output",
      "PASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out SubmissionTest"
    ],
    [
      "output",
      "PASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out AcceptedSurveyTest"
    ],
    [
      "output",
      "PASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out FullSurveyBatchTest"
    ],
    [
      "output",
      "PASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D010-A03": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -d out src/SourceCategory.java fixtures/RouteFallthroughDraft.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out RouteFallthroughDraft"
    ],
    [
      "output",
      "MANUAL -> BULK\nIMPORT -> BULK\nPARTNER -> PARTNER_CHECK"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D010-A05": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -cp out -d out src/RouteStatement.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out RouteStatement"
    ],
    [
      "output",
      "MANUAL -> REVIEW\nIMPORT -> BULK\nPARTNER -> PARTNER_CHECK"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D010-A07": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -cp out -d out fixtures/IncompleteRouteDraft.java"
    ],
    [
      "error",
      "fixtures/IncompleteRouteDraft.java:3: error: the switch expression does not cover all possible input values\n        return switch (source) {\n               ^\n1 error"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D010-A10": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -cp out -d out src/RoutePolicy.java src/RouteDemo.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out RouteDemo"
    ],
    [
      "output",
      "MANUAL -> REVIEW\nIMPORT -> BULK\nPARTNER -> PARTNER_CHECK\nIMPORT 99: NORMAL\nIMPORT 100: HIGH\nPARTNER 100: NORMAL\nNull: INVALID_SOURCE"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D010-A12": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "javac -cp out -d out src/RoutePolicyTest.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.12.1"
    ],
    [
      "command",
      "java -cp out RoutePolicyTest"
    ],
    [
      "output",
      "PASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D011-A11": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/fixtures/MissingImportDraft.java"
    ],
    [
      "error",
      "packaged/fixtures/MissingImportDraft.java:5: error: cannot find symbol\n        System.out.println(SourceCategory.IMPORT);\n                           ^\n  symbol:   variable SourceCategory\n  location: class MissingImportDraft\n1 error"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D011-A12": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/fixtures/InternalPolicyDraft.java"
    ],
    [
      "error",
      "packaged/fixtures/InternalPolicyDraft.java:4: error: RoutePolicy is not public in com.atsj.survey.service; cannot be accessed from outside package\nimport com.atsj.survey.service.RoutePolicy;\n                              ^\npackaged/fixtures/InternalPolicyDraft.java:8: error: RoutePolicy is not public in com.atsj.survey.service; cannot be accessed from outside package\n        System.out.println(RoutePolicy.queue(SourceCategory.IMPORT));\n                           ^\n2 errors"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D011-A14": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/main/java/com/atsj/survey/cli/PackageDemo.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.cli.PackageDemo"
    ],
    [
      "output",
      "SUR-701 | BULK | HIGH\nMANUAL"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D011-A16": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/RoutingServiceTest.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.service.RoutingServiceTest"
    ],
    [
      "output",
      "PASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D011-A17": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d out src/*.java"
    ],
    [
      "note",
      "No stdout/stderr"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)"
    ],
    [
      "command",
      "java -cp out AcceptedSurveyTest"
    ],
    [
      "output",
      "PASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)"
    ],
    [
      "command",
      "java -cp out BatchSubmissionTest"
    ],
    [
      "output",
      "PASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)"
    ],
    [
      "command",
      "java -cp out FullSurveyBatchTest"
    ],
    [
      "output",
      "PASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)"
    ],
    [
      "command",
      "java -cp out RoutePolicyTest"
    ],
    [
      "output",
      "PASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)"
    ],
    [
      "command",
      "java -cp out SubmissionTest"
    ],
    [
      "output",
      "PASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)"
    ],
    [
      "command",
      "java -cp out SurveyBatchTest"
    ],
    [
      "output",
      "PASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)"
    ],
    [
      "command",
      "java -cp out SurveyValidationTest"
    ],
    [
      "output",
      "PASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; javac executable unavailable)"
    ],
    [
      "command",
      "java -cp out TypedSubmissionTest"
    ],
    [
      "output",
      "PASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D012-A03": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -sourcepath packaged/src/main/java -d packaged/out packaged/fixtures/UncaughtIntakeDraft.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.cli.UncaughtIntakeDraft"
    ],
    [
      "output",
      "Attempt SUR-801\nException in thread \"main\" java.lang.IllegalArgumentException: INVALID_COUNT\n\tat com.atsj.survey.domain.AcceptedSurvey.<init>(AcceptedSurvey.java:12)\n\tat com.atsj.survey.domain.AcceptedSurvey.from(AcceptedSurvey.java:20)\n\tat com.atsj.survey.service.SubmissionService.prepare(SubmissionService.java:12)\n\tat com.atsj.survey.service.BatchSubmissionService.prepareAllFrom(BatchSubmissionService.java:15)\n\tat com.atsj.survey.service.TypedSubmissionService.prepareAllFrom(TypedSubmissionService.java:14)\n\tat com.atsj.survey.service.TypedSubmissionService.prepareExternal(TypedSubmissionService.java:22)\n\tat com.atsj.survey.cli.UncaughtIntakeDraft.main(UncaughtIntakeDraft.java:15)"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D012-A08": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -sourcepath packaged/src/main/java -d packaged/out packaged/src/main/java/com/atsj/survey/service/ExternalIntakeService.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/fixtures/UncheckedCallerDraft.java"
    ],
    [
      "output",
      "packaged/fixtures/UncheckedCallerDraft.java:8: error: unreported exception SurveyInputException; must be caught or declared to be thrown\n        ExternalIntakeService.plan(\"IMPORT\", new SurveyRecord(\"SUR-803\", 100, 400L, 0, 0));\n                                  ^\n1 error"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D012-A11": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java packaged/src/main/java/com/atsj/survey/error/*.java packaged/src/main/java/com/atsj/survey/cli/*.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.cli.IntakeDemo"
    ],
    [
      "output",
      "REJECT row 0 | INVALID_COUNT\nACCEPT SUR-802 | BULK | HIGH\nREJECT row 2 | UNKNOWN_SOURCE\nAttempted=3 Accepted=1 Rejected=2"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D012-A14": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/*.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.service.ExternalIntakeServiceTest"
    ],
    [
      "output",
      "PASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.service.RoutingServiceTest"
    ],
    [
      "output",
      "PASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D012-A15": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d out src/*.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out AcceptedSurveyTest"
    ],
    [
      "output",
      "PASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out BatchSubmissionTest"
    ],
    [
      "output",
      "PASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out FullSurveyBatchTest"
    ],
    [
      "output",
      "PASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out RoutePolicyTest"
    ],
    [
      "output",
      "PASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out SubmissionTest"
    ],
    [
      "output",
      "PASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out SurveyBatchTest"
    ],
    [
      "output",
      "PASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out SurveyValidationTest"
    ],
    [
      "output",
      "PASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out TypedSubmissionTest"
    ],
    [
      "output",
      "PASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D013-A03": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -sourcepath packaged/src/main/java -d packaged/out packaged/fixtures/OverwriteRegistryDraft.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.cli.OverwriteRegistryDraft"
    ],
    [
      "output",
      "Previous count=10\nStored count=99\nRegistry size=1\nException in thread \"main\" java.lang.AssertionError: Duplicate replaced original survey\n\tat com.atsj.survey.cli.OverwriteRegistryDraft.main(OverwriteRegistryDraft.java:19)"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D013-A10": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java packaged/src/main/java/com/atsj/survey/error/*.java packaged/src/main/java/com/atsj/survey/cli/*.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.cli.RegistryDemo"
    ],
    [
      "output",
      "Register SUR-902=true\nRegister SUR-901=true\nDuplicate SUR-902=false\nStored count=10\nMissing SUR-999=true\nSnapshot size=2 Registry size=3\nSUR-902 count=10\nSUR-901 count=20\nSUR-903 count=30"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D013-A14": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/*.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.service.SurveyRegistryTest"
    ],
    [
      "output",
      "PASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D013-A15": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.service.RoutingServiceTest"
    ],
    [
      "output",
      "PASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.service.ExternalIntakeServiceTest"
    ],
    [
      "output",
      "PASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d out src/*.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out AcceptedSurveyTest"
    ],
    [
      "output",
      "PASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out BatchSubmissionTest"
    ],
    [
      "output",
      "PASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out FullSurveyBatchTest"
    ],
    [
      "output",
      "PASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out RoutePolicyTest"
    ],
    [
      "output",
      "PASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out SubmissionTest"
    ],
    [
      "output",
      "PASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out SurveyBatchTest"
    ],
    [
      "output",
      "PASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out SurveyValidationTest"
    ],
    [
      "output",
      "PASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out TypedSubmissionTest"
    ],
    [
      "output",
      "PASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D014-A03": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/main/java/com/atsj/survey/cli/EqualityDemo.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.cli.EqualityDemo"
    ],
    [
      "output",
      "Same reference=false\nSame metadata=false\nChanged metadata equal=false\nDistinct values=2\nException in thread \"main\" java.lang.AssertionError: Equal survey metadata must behave as one value\n\tat com.atsj.survey.cli.EqualityDemo.main(EqualityDemo.java:21)"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D014-A08": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java packaged/src/main/java/com/atsj/survey/error/*.java packaged/src/main/java/com/atsj/survey/cli/*.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.cli.EqualityDemo"
    ],
    [
      "output",
      "Same reference=false\nSame metadata=true\nChanged metadata equal=false\nDistinct values=1\nChanged value added=true\nDistinct values after change=2"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.cli.UpdateDemo"
    ],
    [
      "output",
      "Duplicate registration=false\nExplicit update=true\nOld snapshot count=10\nCurrent count=12\nMissing update=false\nRegistry size=2\nSUR-1402 count=12\nSUR-1401 count=20"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D014-A13": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/*.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.service.SurveyUpdateEqualityTest"
    ],
    [
      "output",
      "PASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D014-A14": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.service.SurveyRegistryTest"
    ],
    [
      "output",
      "PASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.service.RoutingServiceTest"
    ],
    [
      "output",
      "PASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.service.ExternalIntakeServiceTest"
    ],
    [
      "output",
      "PASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d out src/*.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out AcceptedSurveyTest"
    ],
    [
      "output",
      "PASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out BatchSubmissionTest"
    ],
    [
      "output",
      "PASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out FullSurveyBatchTest"
    ],
    [
      "output",
      "PASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out RoutePolicyTest"
    ],
    [
      "output",
      "PASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out SubmissionTest"
    ],
    [
      "output",
      "PASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out SurveyBatchTest"
    ],
    [
      "output",
      "PASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out SurveyValidationTest"
    ],
    [
      "output",
      "PASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out TypedSubmissionTest"
    ],
    [
      "output",
      "PASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D015-A07": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java packaged/src/main/java/com/atsj/survey/error/*.java packaged/src/main/java/com/atsj/survey/cli/*.java"
    ],
    [
      "output",
      "packaged/src/main/java/com/atsj/survey/cli/RegistryInterfaceDemo.java:11: error: incompatible types: SurveyRegistry cannot be converted to SurveyStore\n        SurveyStore store = new SurveyRegistry();\n                            ^\n1 error"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D015-A09": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java packaged/src/main/java/com/atsj/survey/error/*.java packaged/src/main/java/com/atsj/survey/cli/*.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.cli.RegistryInterfaceDemo"
    ],
    [
      "output",
      "Empty inventory=0\nRegistered first=true\nRegistered second=true\nBefore correction total=30\nDuplicate refused=true\nCorrection accepted=true\nAfter correction total=32\nStored count=12\nRegistry size=2"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D015-A13": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/*.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.service.SurveyInterfaceTest"
    ],
    [
      "output",
      "PASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D015-A14": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.service.SurveyUpdateEqualityTest"
    ],
    [
      "output",
      "PASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.service.SurveyRegistryTest"
    ],
    [
      "output",
      "PASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.service.RoutingServiceTest"
    ],
    [
      "output",
      "PASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.service.ExternalIntakeServiceTest"
    ],
    [
      "output",
      "PASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d out src/*.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out AcceptedSurveyTest"
    ],
    [
      "output",
      "PASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out BatchSubmissionTest"
    ],
    [
      "output",
      "PASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out FullSurveyBatchTest"
    ],
    [
      "output",
      "PASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out RoutePolicyTest"
    ],
    [
      "output",
      "PASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out SubmissionTest"
    ],
    [
      "output",
      "PASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out SurveyBatchTest"
    ],
    [
      "output",
      "PASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out SurveyValidationTest"
    ],
    [
      "output",
      "PASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out TypedSubmissionTest"
    ],
    [
      "output",
      "PASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D016-A06": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/main/java/com/atsj/survey/service/ManifestRowParser.java packaged/src/test/java/com/atsj/survey/service/ManifestParserProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.service.ManifestParserProbe"
    ],
    [
      "output",
      "Trailing empty longitude code: INVALID_COLUMN_COUNT\nException in thread \"main\" java.lang.AssertionError: Expected preserved fifth field; got INVALID_COLUMN_COUNT\n\tat com.atsj.survey.service.ManifestParserProbe.main(ManifestParserProbe.java:14)\nCaused by: com.atsj.survey.error.SurveyInputException: INVALID_COLUMN_COUNT\n\tat com.atsj.survey.service.ManifestRowParser.parse(ManifestRowParser.java:11)\n\tat com.atsj.survey.service.ManifestParserProbe.main(ManifestParserProbe.java:9)"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D016-A14": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d packaged/out packaged/src/main/java/com/atsj/survey/domain/*.java packaged/src/main/java/com/atsj/survey/service/*.java packaged/src/main/java/com/atsj/survey/error/*.java packaged/src/main/java/com/atsj/survey/cli/*.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/ManifestParserProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.service.ManifestParserProbe"
    ],
    [
      "output",
      "Trailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.cli.ManifestImportDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Line 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.cli.ManifestImportDemo packaged/fixtures/manifest/header-only.tsv"
    ],
    [
      "output",
      "Attempted=0 Accepted=0 Rejected=0\nRegistry size=0 Total images=0"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.cli.ManifestImportDemo packaged/fixtures/manifest/wrong-header.tsv"
    ],
    [
      "output",
      "FILE_HEADER_ERROR: INVALID_MANIFEST_HEADER Registry size=0"
    ],
    [
      "note",
      "Exit code: 2"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.cli.ManifestImportDemo packaged/fixtures/manifest/missing.tsv"
    ],
    [
      "output",
      "FILE_IO_ERROR: NoSuchFileException Registry size=0"
    ],
    [
      "note",
      "Exit code: 2"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.cli.ManifestImportDemo"
    ],
    [
      "output",
      "Usage: ManifestImportDemo <local-manifest.tsv>"
    ],
    [
      "note",
      "Exit code: 2"
    ]
  ],
  "D016-A18": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp packaged/out -d packaged/out packaged/src/test/java/com/atsj/survey/service/*.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.service.ManifestImportTest"
    ],
    [
      "output",
      "PASS ID preserved; numeric whitespace stripped\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_ID\nPASS parser rejects INVALID_COUNT\nPASS parser rejects INVALID_BYTES\nPASS parser rejects INVALID_LATITUDE\nPASS parser rejects INVALID_LONGITUDE\nPASS mixed summary counts\nPASS physical line numbers include header\nPASS duplicate row rejected\nPASS trailing field correctly classified\nPASS blank physical row rejected\nPASS duplicate never overwrites accepted value\nPASS accepted records retain input order\nPASS UTF-8 ID decoded\nPASS inventory includes accepted records only\nPASS immutable outcome list\nPASS repeat import is insert-only\nPASS header-only manifest\nPASS bad header fails before writes\nPASS empty file must have header\nPASS missing file propagates IOException without writes\nPASS invalid UTF-8 propagates file-level IOException\nPASS null path rejected\nPASS null dependency rejected\nPASS late read failure propagates\nPASS successful earlier write remains after I/O failure\nPASS borrowed reader not closed by importer\nPASS try-with-resources owner closes reader after failure\n33 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D016-A19": [
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.service.SurveyInterfaceTest"
    ],
    [
      "output",
      "PASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.service.SurveyUpdateEqualityTest"
    ],
    [
      "output",
      "PASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.service.SurveyRegistryTest"
    ],
    [
      "output",
      "PASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.service.RoutingServiceTest"
    ],
    [
      "output",
      "PASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp packaged/out com.atsj.survey.service.ExternalIntakeServiceTest"
    ],
    [
      "output",
      "PASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d out src/*.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out AcceptedSurveyTest"
    ],
    [
      "output",
      "PASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out BatchSubmissionTest"
    ],
    [
      "output",
      "PASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out FullSurveyBatchTest"
    ],
    [
      "output",
      "PASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out RoutePolicyTest"
    ],
    [
      "output",
      "PASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out SubmissionTest"
    ],
    [
      "output",
      "PASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out SurveyBatchTest"
    ],
    [
      "output",
      "PASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out SurveyValidationTest"
    ],
    [
      "output",
      "PASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / OpenJDK 21.0.13.1 (JDK compiler module; standalone javac unavailable)"
    ],
    [
      "command",
      "java -cp out TypedSubmissionTest"
    ],
    [
      "output",
      "PASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D017-A02": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler module"
    ],
    [
      "command",
      "java -version"
    ],
    [
      "output",
      "openjdk version \"21.0.13.1\" 2026-11-17\nOpenJDK Runtime Environment (build 21.0.13.1+2-1-deb13u1-Debian)\nOpenJDK 64-Bit Server VM (build 21.0.13.1+2-1-deb13u1-Debian, mixed mode, sharing)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler module"
    ],
    [
      "command",
      "make --version"
    ],
    [
      "output",
      "GNU Make 4.4.1\nBuilt for x86_64-pc-linux-gnu\nCopyright (C) 1988-2023 Free Software Foundation, Inc.\nLicense GPLv3+: GNU GPL version 3 or later <https://gnu.org/licenses/gpl.html>\nThis is free software: you are free to change and redistribute it.\nThere is NO WARRANTY, to the extent permitted by law."
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler module"
    ],
    [
      "command",
      "command -v javac"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 127"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler module"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -version"
    ],
    [
      "output",
      "javac 21.0.13.1"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D017-A05": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler module"
    ],
    [
      "command",
      "make compile JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAVAC_FLAGS='--release 21 -encoding UTF-8'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 31 packaged production sources\nerror: release version 21 not supported\nUsage: javac <options> <source files>\nuse --help for a list of possible options\nmake: *** [Makefile:27: compile] Error 2"
    ],
    [
      "note",
      "Exit code: 2"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler module"
    ],
    [
      "command",
      "test -f /usr/lib/jvm/java-21-openjdk-amd64/lib/ct.sym"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D017-A06": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler module"
    ],
    [
      "command",
      "make compile JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 31 packaged production sources\nCompiling 7 packaged test sources\nCompiling 45 historical sources"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D017-A09": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler module"
    ],
    [
      "command",
      "make test-packaged JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' PACKAGED_TESTS='com.atsj.survey.service.MissingTest com.atsj.survey.service.ManifestParserProbe'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 31 packaged production sources\nCompiling 7 packaged test sources\nCompiling 45 historical sources\n=== com.atsj.survey.service.MissingTest ===\nError: Could not find or load main class com.atsj.survey.service.MissingTest\nCaused by: java.lang.ClassNotFoundException: com.atsj.survey.service.MissingTest\n=== com.atsj.survey.service.ManifestParserProbe ===\nTrailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D017-A11": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler module"
    ],
    [
      "command",
      "make test-packaged JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' PACKAGED_TESTS='com.atsj.survey.service.MissingTest com.atsj.survey.service.ManifestParserProbe'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 31 packaged production sources\nCompiling 7 packaged test sources\nCompiling 45 historical sources\n=== com.atsj.survey.service.MissingTest ===\nError: Could not find or load main class com.atsj.survey.service.MissingTest\nCaused by: java.lang.ClassNotFoundException: com.atsj.survey.service.MissingTest\nmake: *** [Makefile:34: test-packaged] Error 1"
    ],
    [
      "note",
      "Exit code: 2"
    ]
  ],
  "D017-A13": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler module"
    ],
    [
      "command",
      "make test-packaged JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 31 packaged production sources\nCompiling 7 packaged test sources\nCompiling 45 historical sources\n=== com.atsj.survey.service.ManifestImportTest ===\nPASS ID preserved; numeric whitespace stripped\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_ID\nPASS parser rejects INVALID_COUNT\nPASS parser rejects INVALID_BYTES\nPASS parser rejects INVALID_LATITUDE\nPASS parser rejects INVALID_LONGITUDE\nPASS mixed summary counts\nPASS physical line numbers include header\nPASS duplicate row rejected\nPASS trailing field correctly classified\nPASS blank physical row rejected\nPASS duplicate never overwrites accepted value\nPASS accepted records retain input order\nPASS UTF-8 ID decoded\nPASS inventory includes accepted records only\nPASS immutable outcome list\nPASS repeat import is insert-only\nPASS header-only manifest\nPASS bad header fails before writes\nPASS empty file must have header\nPASS missing file propagates IOException without writes\nPASS invalid UTF-8 propagates file-level IOException\nPASS null path rejected\nPASS null dependency rejected\nPASS late read failure propagates\nPASS successful earlier write remains after I/O failure\nPASS borrowed reader not closed by importer\nPASS try-with-resources owner closes reader after failure\n33 checks passed\n=== com.atsj.survey.service.ManifestParserProbe ===\nTrailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true\n=== com.atsj.survey.service.SurveyInterfaceTest ===\nPASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed\n=== com.atsj.survey.service.SurveyUpdateEqualityTest ===\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\n=== com.atsj.survey.service.SurveyRegistryTest ===\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\n=== com.atsj.survey.service.RoutingServiceTest ===\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\n=== com.atsj.survey.service.ExternalIntakeServiceTest ===\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D017-A14": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler module"
    ],
    [
      "command",
      "make test-historical JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 31 packaged production sources\nCompiling 7 packaged test sources\nCompiling 45 historical sources\n=== AcceptedSurveyTest ===\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\n=== BatchSubmissionTest ===\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\n=== FullSurveyBatchTest ===\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\n=== RoutePolicyTest ===\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\n=== SubmissionTest ===\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\n=== SurveyBatchTest ===\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\n=== SurveyValidationTest ===\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\n=== TypedSubmissionTest ===\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D017-A15": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler module"
    ],
    [
      "command",
      "make demo JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 31 packaged production sources\nCompiling 7 packaged test sources\nCompiling 45 historical sources\njava -cp build/packaged/main com.atsj.survey.cli.ManifestImportDemo packaged/fixtures/manifest/mixed.tsv\nLine 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D017-A16": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler module"
    ],
    [
      "command",
      "sh ../day-017/setup/06-clean-rebuild.sh"
    ],
    [
      "output",
      "Stale marker present before rebuild\nrm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 31 packaged production sources\nCompiling 7 packaged test sources\nCompiling 45 historical sources\nStale marker removed by compile\nProduction class rebuilt\nTest class rebuilt separately\nTest class absent from production root\nHistorical class rebuilt separately\nrm -rf build\nGenerated build tree removed\nProduction source retained\nManifest fixture retained"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D017-A17": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler module"
    ],
    [
      "command",
      "make JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 31 packaged production sources\nCompiling 7 packaged test sources\nCompiling 45 historical sources\n=== com.atsj.survey.service.ManifestImportTest ===\nPASS ID preserved; numeric whitespace stripped\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_ID\nPASS parser rejects INVALID_COUNT\nPASS parser rejects INVALID_BYTES\nPASS parser rejects INVALID_LATITUDE\nPASS parser rejects INVALID_LONGITUDE\nPASS mixed summary counts\nPASS physical line numbers include header\nPASS duplicate row rejected\nPASS trailing field correctly classified\nPASS blank physical row rejected\nPASS duplicate never overwrites accepted value\nPASS accepted records retain input order\nPASS UTF-8 ID decoded\nPASS inventory includes accepted records only\nPASS immutable outcome list\nPASS repeat import is insert-only\nPASS header-only manifest\nPASS bad header fails before writes\nPASS empty file must have header\nPASS missing file propagates IOException without writes\nPASS invalid UTF-8 propagates file-level IOException\nPASS null path rejected\nPASS null dependency rejected\nPASS late read failure propagates\nPASS successful earlier write remains after I/O failure\nPASS borrowed reader not closed by importer\nPASS try-with-resources owner closes reader after failure\n33 checks passed\n=== com.atsj.survey.service.ManifestParserProbe ===\nTrailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true\n=== com.atsj.survey.service.SurveyInterfaceTest ===\nPASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed\n=== com.atsj.survey.service.SurveyUpdateEqualityTest ===\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\n=== com.atsj.survey.service.SurveyRegistryTest ===\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\n=== com.atsj.survey.service.RoutingServiceTest ===\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\n=== com.atsj.survey.service.ExternalIntakeServiceTest ===\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\n=== AcceptedSurveyTest ===\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\n=== BatchSubmissionTest ===\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\n=== FullSurveyBatchTest ===\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\n=== RoutePolicyTest ===\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\n=== SubmissionTest ===\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\n=== SurveyBatchTest ===\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\n=== SurveyValidationTest ===\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\n=== TypedSubmissionTest ===\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nAll configured test entry points completed successfully."
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D018-A02": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "command -v jar"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 127"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.jartool/sun.tools.jar.Main --version"
    ],
    [
      "output",
      "jar 21.0.13.1"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "command -v unzip"
    ],
    [
      "output",
      "/usr/bin/unzip"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D018-A03": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "mkdir -p build/dist"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.jartool/sun.tools.jar.Main --create --file build/dist/atsj-manifest.jar -C build/packaged/main ."
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "test -s build/dist/atsj-manifest.jar"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D018-A04": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.jartool/sun.tools.jar.Main --list --file build/dist/atsj-manifest.jar"
    ],
    [
      "output",
      "META-INF/\nMETA-INF/MANIFEST.MF\ncom/\ncom/atsj/\ncom/atsj/survey/\ncom/atsj/survey/cli/\ncom/atsj/survey/cli/EqualityDemo.class\ncom/atsj/survey/cli/IntakeDemo.class\ncom/atsj/survey/cli/ManifestImportDemo.class\ncom/atsj/survey/cli/PackageDemo.class\ncom/atsj/survey/cli/RegistryDemo.class\ncom/atsj/survey/cli/RegistryInterfaceDemo.class\ncom/atsj/survey/cli/UpdateDemo.class\ncom/atsj/survey/domain/\ncom/atsj/survey/domain/AcceptedSurvey.class\ncom/atsj/survey/domain/BatchResult.class\ncom/atsj/survey/domain/FullSurveyBatch.class\ncom/atsj/survey/domain/RouteDecision.class\ncom/atsj/survey/domain/SourceCategory.class\ncom/atsj/survey/domain/SurveyRecord.class\ncom/atsj/survey/domain/SurveySubmission.class\ncom/atsj/survey/domain/SurveyValidator.class\ncom/atsj/survey/domain/TypedSubmission.class\ncom/atsj/survey/error/\ncom/atsj/survey/error/SurveyInputException.class\ncom/atsj/survey/service/\ncom/atsj/survey/service/BatchSubmissionService.class\ncom/atsj/survey/service/ExternalIntakeService.class\ncom/atsj/survey/service/ManifestImportResult.class\ncom/atsj/survey/service/ManifestImporter.class\ncom/atsj/survey/service/ManifestRowOutcome.class\ncom/atsj/survey/service/ManifestRowParser.class\ncom/atsj/survey/service/RoutePolicy$1.class\ncom/atsj/survey/service/RoutePolicy.class\ncom/atsj/survey/service/RoutingService.class\ncom/atsj/survey/service/SubmissionService.class\ncom/atsj/survey/service/SurveyInventoryReport.class\ncom/atsj/survey/service/SurveyRegistry.class\ncom/atsj/survey/service/SurveySnapshotSource.class\ncom/atsj/survey/service/SurveyStore.class\ncom/atsj/survey/service/TypedSubmissionService.class"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D018-A05": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ManifestImportDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Line 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D018-A06": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "no main manifest attribute, in build/dist/atsj-manifest.jar"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D018-A07": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "unzip -p build/dist/atsj-manifest.jar META-INF/MANIFEST.MF"
    ],
    [
      "output",
      "Manifest-Version: 1.0\nCreated-By: 21.0.13.1 (Debian)"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D018-A09": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "make package JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAR='java -m jdk.jartool/sun.tools.jar.Main' PACKAGED_TESTS='com.atsj.survey.service.MissingTest com.atsj.survey.service.ManifestParserProbe'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 31 packaged production sources\nCompiling 7 packaged test sources\nCompiling 45 historical sources\n=== com.atsj.survey.service.MissingTest ===\nError: Could not find or load main class com.atsj.survey.service.MissingTest\nCaused by: java.lang.ClassNotFoundException: com.atsj.survey.service.MissingTest\nmake: *** [Makefile:34: test-packaged] Error 1"
    ],
    [
      "note",
      "Exit code: 2"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "test ! -e build/dist/atsj-manifest.jar"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D018-A10": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "make package JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAR='java -m jdk.jartool/sun.tools.jar.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 31 packaged production sources\nCompiling 7 packaged test sources\nCompiling 45 historical sources\n=== com.atsj.survey.service.ManifestImportTest ===\nPASS ID preserved; numeric whitespace stripped\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_ID\nPASS parser rejects INVALID_COUNT\nPASS parser rejects INVALID_BYTES\nPASS parser rejects INVALID_LATITUDE\nPASS parser rejects INVALID_LONGITUDE\nPASS mixed summary counts\nPASS physical line numbers include header\nPASS duplicate row rejected\nPASS trailing field correctly classified\nPASS blank physical row rejected\nPASS duplicate never overwrites accepted value\nPASS accepted records retain input order\nPASS UTF-8 ID decoded\nPASS inventory includes accepted records only\nPASS immutable outcome list\nPASS repeat import is insert-only\nPASS header-only manifest\nPASS bad header fails before writes\nPASS empty file must have header\nPASS missing file propagates IOException without writes\nPASS invalid UTF-8 propagates file-level IOException\nPASS null path rejected\nPASS null dependency rejected\nPASS late read failure propagates\nPASS successful earlier write remains after I/O failure\nPASS borrowed reader not closed by importer\nPASS try-with-resources owner closes reader after failure\n33 checks passed\n=== com.atsj.survey.service.ManifestParserProbe ===\nTrailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true\n=== com.atsj.survey.service.SurveyInterfaceTest ===\nPASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed\n=== com.atsj.survey.service.SurveyUpdateEqualityTest ===\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\n=== com.atsj.survey.service.SurveyRegistryTest ===\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\n=== com.atsj.survey.service.RoutingServiceTest ===\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\n=== com.atsj.survey.service.ExternalIntakeServiceTest ===\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\n=== AcceptedSurveyTest ===\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\n=== BatchSubmissionTest ===\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\n=== FullSurveyBatchTest ===\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\n=== RoutePolicyTest ===\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\n=== SubmissionTest ===\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\n=== SurveyBatchTest ===\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\n=== SurveyValidationTest ===\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\n=== TypedSubmissionTest ===\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nAll configured test entry points completed successfully.\nmkdir -p build/dist\njava -m jdk.jartool/sun.tools.jar.Main --create --file \"build/dist/atsj-manifest.jar\" --main-class \"com.atsj.survey.cli.ManifestImportDemo\" -C build/packaged/main .\nPackaged build/dist/atsj-manifest.jar"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D018-A11": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Line 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D018-A12": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "unzip -p build/dist/atsj-manifest.jar META-INF/MANIFEST.MF"
    ],
    [
      "output",
      "Manifest-Version: 1.0\nCreated-By: 21.0.13.1 (Debian)\nMain-Class: com.atsj.survey.cli.ManifestImportDemo"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D018-A13": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "sh ../day-018/setup/11-verify-archive.sh"
    ],
    [
      "output",
      "Artifact exists and is nonempty\ncom/atsj/survey/cli/ManifestImportDemo.class\nMain-Class: com.atsj.survey.cli.ManifestImportDemo\nExact production class set: 32\nNo extra non-class payload (no Java source or TSV fixture)"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D018-A14": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "sh ../day-018/setup/12-relative-from-elsewhere.sh"
    ],
    [
      "output",
      "FILE_IO_ERROR: NoSuchFileException Registry size=0"
    ],
    [
      "note",
      "Exit code: 2"
    ]
  ],
  "D018-A15": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "sh ../day-018/setup/13-absolute-from-elsewhere.sh"
    ],
    [
      "output",
      "Line 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D018-A16": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -jar build/dist/atsj-manifest.jar"
    ],
    [
      "output",
      "Usage: ManifestImportDemo <local-manifest.tsv>"
    ],
    [
      "note",
      "Exit code: 2"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/wrong-header.tsv"
    ],
    [
      "output",
      "FILE_HEADER_ERROR: INVALID_MANIFEST_HEADER Registry size=0"
    ],
    [
      "note",
      "Exit code: 2"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/header-only.tsv"
    ],
    [
      "output",
      "Attempted=0 Accepted=0 Rejected=0\nRegistry size=0 Total images=0"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D019-A05": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "make compile JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 32 packaged production sources\nCompiling 7 packaged test sources\nCompiling 45 historical sources"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "mkdir -p build/variance"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/variance packaged/fixtures/generics/PageVarianceProbe.java"
    ],
    [
      "output",
      "packaged/fixtures/generics/PageVarianceProbe.java:7: error: incompatible types: List<String> cannot be converted to List<CharSequence>\n        Page<CharSequence> page = Page.<CharSequence>from(ids, 0, 1);\n                                                          ^\nNote: Some messages have been simplified; recompile with -Xdiags:verbose to get full output\n1 error"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D019-A07": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "make compile JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 32 packaged production sources\nCompiling 7 packaged test sources\nCompiling 45 historical sources"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "mkdir -p build/variance"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/variance packaged/fixtures/generics/PageVarianceProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/variance PageVarianceProbe"
    ],
    [
      "output",
      "First=SUR-1602 Length=8\nSame runtime class=true"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D019-A10": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "make compile JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 33 packaged production sources\nCompiling 8 packaged test sources\nCompiling 45 historical sources"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.SurveyReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Accepted total=4 Offset=0\nSUR-1602\nSUR-1601\nNext offset=2 Has next=false\nSUR-1603\nSUR-తెలుగు\nDiagnostic total=11 Offset=0\nLine 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nDiagnostic next=3 Has next=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D019-A14": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/packaged/test com.atsj.survey.service.PageTest"
    ],
    [
      "output",
      "PASS first page order\nPASS first page metadata\nPASS first page next offset\nPASS partial final page\nPASS final page boundary\nPASS offset at total\nPASS empty source\nPASS overflow-safe large limit\nPASS INVALID_PAGE_OFFSET offset=-1 limit=2\nPASS INVALID_PAGE_OFFSET offset=5 limit=2\nPASS INVALID_PAGE_LIMIT offset=0 limit=0\nPASS INVALID_PAGE_LIMIT offset=0 limit=-1\nPASS MISSING_PAGE_SOURCE offset=0 limit=1\nPASS source mutation does not alter page\nPASS immutable page items\nPASS selected null element rejected\nPASS null outside selected slice not scanned\nPASS producer wildcard and typed reads\nPASS accepted survey page\nPASS row outcome page\nPASS review does not mutate registry\n21 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D019-A15": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "make package JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAR='java -m jdk.jartool/sun.tools.jar.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 33 packaged production sources\nCompiling 8 packaged test sources\nCompiling 45 historical sources\n=== com.atsj.survey.service.ManifestImportTest ===\nPASS ID preserved; numeric whitespace stripped\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_ID\nPASS parser rejects INVALID_COUNT\nPASS parser rejects INVALID_BYTES\nPASS parser rejects INVALID_LATITUDE\nPASS parser rejects INVALID_LONGITUDE\nPASS mixed summary counts\nPASS physical line numbers include header\nPASS duplicate row rejected\nPASS trailing field correctly classified\nPASS blank physical row rejected\nPASS duplicate never overwrites accepted value\nPASS accepted records retain input order\nPASS UTF-8 ID decoded\nPASS inventory includes accepted records only\nPASS immutable outcome list\nPASS repeat import is insert-only\nPASS header-only manifest\nPASS bad header fails before writes\nPASS empty file must have header\nPASS missing file propagates IOException without writes\nPASS invalid UTF-8 propagates file-level IOException\nPASS null path rejected\nPASS null dependency rejected\nPASS late read failure propagates\nPASS successful earlier write remains after I/O failure\nPASS borrowed reader not closed by importer\nPASS try-with-resources owner closes reader after failure\n33 checks passed\n=== com.atsj.survey.service.ManifestParserProbe ===\nTrailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true\n=== com.atsj.survey.service.SurveyInterfaceTest ===\nPASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed\n=== com.atsj.survey.service.SurveyUpdateEqualityTest ===\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\n=== com.atsj.survey.service.SurveyRegistryTest ===\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\n=== com.atsj.survey.service.RoutingServiceTest ===\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\n=== com.atsj.survey.service.ExternalIntakeServiceTest ===\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\n=== com.atsj.survey.service.PageTest ===\nPASS first page order\nPASS first page metadata\nPASS first page next offset\nPASS partial final page\nPASS final page boundary\nPASS offset at total\nPASS empty source\nPASS overflow-safe large limit\nPASS INVALID_PAGE_OFFSET offset=-1 limit=2\nPASS INVALID_PAGE_OFFSET offset=5 limit=2\nPASS INVALID_PAGE_LIMIT offset=0 limit=0\nPASS INVALID_PAGE_LIMIT offset=0 limit=-1\nPASS MISSING_PAGE_SOURCE offset=0 limit=1\nPASS source mutation does not alter page\nPASS immutable page items\nPASS selected null element rejected\nPASS null outside selected slice not scanned\nPASS producer wildcard and typed reads\nPASS accepted survey page\nPASS row outcome page\nPASS review does not mutate registry\n21 checks passed\n=== AcceptedSurveyTest ===\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\n=== BatchSubmissionTest ===\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\n=== FullSurveyBatchTest ===\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\n=== RoutePolicyTest ===\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\n=== SubmissionTest ===\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\n=== SurveyBatchTest ===\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\n=== SurveyValidationTest ===\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\n=== TypedSubmissionTest ===\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nAll configured test entry points completed successfully.\nmkdir -p build/dist\njava -m jdk.jartool/sun.tools.jar.Main --create --file \"build/dist/atsj-manifest.jar\" --main-class \"com.atsj.survey.cli.ManifestImportDemo\" -C build/packaged/main .\nPackaged build/dist/atsj-manifest.jar"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D019-A16": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Line 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.SurveyReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Accepted total=4 Offset=0\nSUR-1602\nSUR-1601\nNext offset=2 Has next=false\nSUR-1603\nSUR-తెలుగు\nDiagnostic total=11 Offset=0\nLine 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nDiagnostic next=3 Has next=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "sh ../day-018/setup/11-verify-archive.sh"
    ],
    [
      "output",
      "Artifact exists and is nonempty\ncom/atsj/survey/cli/ManifestImportDemo.class\nMain-Class: com.atsj.survey.cli.ManifestImportDemo\nExact production class set: 34\nNo extra non-class payload (no Java source or TSV fixture)"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D020-A07": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "make compile JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 35 packaged production sources\nCompiling 8 packaged test sources\nCompiling 45 historical sources"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "mkdir -p build/order-probe"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/order-probe packaged/fixtures/ordering/ByteOrderProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/order-probe ByteOrderProbe"
    ],
    [
      "output",
      "Byte difference=4294967296\nComparison large vs small=25\nFirst=A-SMALL\nException in thread \"main\" java.lang.AssertionError: Largest byte count must sort first\n\tat ByteOrderProbe.main(ByteOrderProbe.java:16)"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D020-A09": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "make compile JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 35 packaged production sources\nCompiling 8 packaged test sources\nCompiling 45 historical sources"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "mkdir -p build/order-probe"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/order-probe packaged/fixtures/ordering/ByteOrderProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/order-probe ByteOrderProbe"
    ],
    [
      "output",
      "Byte difference=4294967296\nComparison large vs small=-1\nFirst=Z-LARGE"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D020-A12": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "make compile JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 36 packaged production sources\nCompiling 9 packaged test sources\nCompiling 45 historical sources"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.OrderedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Natural IDs=[SUR-1601, SUR-1602, SUR-1603, SUR-తెలుగు]\nImage-ranked top=[SUR-1601, SUR-1602] Next=2\nImage-ranked rest=[SUR-తెలుగు, SUR-1603]\nByte-ranked IDs=[SUR-1601, SUR-1602, SUR-తెలుగు, SUR-1603]\nOriginal order=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D020-A16": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/packaged/test com.atsj.survey.service.OrderedViewsTest"
    ],
    [
      "output",
      "PASS natural comparable order and duplicates\nPASS original source not sorted\nPASS explicit comparator overrides natural order\nPASS equal comparison preserves stable source order\nPASS inherited supertype comparable bound\nPASS supertype comparator consumes subtype values\nPASS empty source\nPASS single element\nPASS MISSING_REVIEW_SOURCE\nPASS MISSING_REVIEW_COMPARATOR\nPASS null element rejected before sort\nPASS sorted result immutable\nPASS source mutation does not change sorted snapshot\nPASS image descending and ID tie-break\nPASS ascending ID on equal image count\nPASS large byte counts descending\nPASS large-byte sign symmetry\nPASS ascending ID on equal bytes\nPASS comparison equality not object equality\nPASS zero comparison retains distinct entries\nPASS representative transitivity\nPASS actual manifest image order\nPASS sort before paginate\nPASS registry insertion order unchanged\nPASS registry values unchanged\nPASS actual fixture byte ranking\n26 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D020-A17": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "make package JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAR='java -m jdk.jartool/sun.tools.jar.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 36 packaged production sources\nCompiling 9 packaged test sources\nCompiling 45 historical sources\n=== com.atsj.survey.service.ManifestImportTest ===\nPASS ID preserved; numeric whitespace stripped\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_ID\nPASS parser rejects INVALID_COUNT\nPASS parser rejects INVALID_BYTES\nPASS parser rejects INVALID_LATITUDE\nPASS parser rejects INVALID_LONGITUDE\nPASS mixed summary counts\nPASS physical line numbers include header\nPASS duplicate row rejected\nPASS trailing field correctly classified\nPASS blank physical row rejected\nPASS duplicate never overwrites accepted value\nPASS accepted records retain input order\nPASS UTF-8 ID decoded\nPASS inventory includes accepted records only\nPASS immutable outcome list\nPASS repeat import is insert-only\nPASS header-only manifest\nPASS bad header fails before writes\nPASS empty file must have header\nPASS missing file propagates IOException without writes\nPASS invalid UTF-8 propagates file-level IOException\nPASS null path rejected\nPASS null dependency rejected\nPASS late read failure propagates\nPASS successful earlier write remains after I/O failure\nPASS borrowed reader not closed by importer\nPASS try-with-resources owner closes reader after failure\n33 checks passed\n=== com.atsj.survey.service.ManifestParserProbe ===\nTrailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true\n=== com.atsj.survey.service.SurveyInterfaceTest ===\nPASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed\n=== com.atsj.survey.service.SurveyUpdateEqualityTest ===\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\n=== com.atsj.survey.service.SurveyRegistryTest ===\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\n=== com.atsj.survey.service.RoutingServiceTest ===\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\n=== com.atsj.survey.service.ExternalIntakeServiceTest ===\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\n=== com.atsj.survey.service.PageTest ===\nPASS first page order\nPASS first page metadata\nPASS first page next offset\nPASS partial final page\nPASS final page boundary\nPASS offset at total\nPASS empty source\nPASS overflow-safe large limit\nPASS INVALID_PAGE_OFFSET offset=-1 limit=2\nPASS INVALID_PAGE_OFFSET offset=5 limit=2\nPASS INVALID_PAGE_LIMIT offset=0 limit=0\nPASS INVALID_PAGE_LIMIT offset=0 limit=-1\nPASS MISSING_PAGE_SOURCE offset=0 limit=1\nPASS source mutation does not alter page\nPASS immutable page items\nPASS selected null element rejected\nPASS null outside selected slice not scanned\nPASS producer wildcard and typed reads\nPASS accepted survey page\nPASS row outcome page\nPASS review does not mutate registry\n21 checks passed\n=== com.atsj.survey.service.OrderedViewsTest ===\nPASS natural comparable order and duplicates\nPASS original source not sorted\nPASS explicit comparator overrides natural order\nPASS equal comparison preserves stable source order\nPASS inherited supertype comparable bound\nPASS supertype comparator consumes subtype values\nPASS empty source\nPASS single element\nPASS MISSING_REVIEW_SOURCE\nPASS MISSING_REVIEW_COMPARATOR\nPASS null element rejected before sort\nPASS sorted result immutable\nPASS source mutation does not change sorted snapshot\nPASS image descending and ID tie-break\nPASS ascending ID on equal image count\nPASS large byte counts descending\nPASS large-byte sign symmetry\nPASS ascending ID on equal bytes\nPASS comparison equality not object equality\nPASS zero comparison retains distinct entries\nPASS representative transitivity\nPASS actual manifest image order\nPASS sort before paginate\nPASS registry insertion order unchanged\nPASS registry values unchanged\nPASS actual fixture byte ranking\n26 checks passed\n=== AcceptedSurveyTest ===\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\n=== BatchSubmissionTest ===\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\n=== FullSurveyBatchTest ===\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\n=== RoutePolicyTest ===\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\n=== SubmissionTest ===\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\n=== SurveyBatchTest ===\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\n=== SurveyValidationTest ===\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\n=== TypedSubmissionTest ===\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nAll configured test entry points completed successfully.\nmkdir -p build/dist\njava -m jdk.jartool/sun.tools.jar.Main --create --file \"build/dist/atsj-manifest.jar\" --main-class \"com.atsj.survey.cli.ManifestImportDemo\" -C build/packaged/main .\nPackaged build/dist/atsj-manifest.jar"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D020-A18": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Line 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OrderedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Natural IDs=[SUR-1601, SUR-1602, SUR-1603, SUR-తెలుగు]\nImage-ranked top=[SUR-1601, SUR-1602] Next=2\nImage-ranked rest=[SUR-తెలుగు, SUR-1603]\nByte-ranked IDs=[SUR-1601, SUR-1602, SUR-తెలుగు, SUR-1603]\nOriginal order=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "sh ../day-018/setup/11-verify-archive.sh"
    ],
    [
      "output",
      "Artifact exists and is nonempty\ncom/atsj/survey/cli/ManifestImportDemo.class\nMain-Class: com.atsj.survey.cli.ManifestImportDemo\nExact production class set: 37\nNo extra non-class payload (no Java source or TSV fixture)"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D021-A07": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "mkdir -p build/filter-probe"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d build/filter-probe packaged/fixtures/functional/CaptureProbe.java"
    ],
    [
      "output",
      "packaged/fixtures/functional/CaptureProbe.java:6: error: local variables referenced from a lambda expression must be final or effectively final\n        Predicate<Integer> matches = count -> count >= threshold;\n                                                       ^\n1 error"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D021-A09": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d build/filter-probe packaged/fixtures/functional/CaptureProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/filter-probe CaptureProbe"
    ],
    [
      "output",
      "Current selection=10\nCaptured match for 4=true\nCaptured match for 3=false"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D021-A12": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "make compile JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 39 packaged production sources\nCompiling 10 packaged test sources\nCompiling 45 historical sources"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.FilteredReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "AND IDs=[SUR-1602, SUR-1601]\nOR IDs=[SUR-1602, SUR-1601, SUR-తెలుగు]\nNOT IDs=[SUR-1603, SUR-తెలుగు]\nPrefix IDs=[SUR-తెలుగు]\nFiltered ranked first=[SUR-1601] Total=2 Next=1\nFiltered ranked second=[SUR-1602] Has next=false\nEmpty total=0\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D021-A17": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/packaged/test com.atsj.survey.service.FilteredViewsTest"
    ],
    [
      "output",
      "PASS consumer predicate, encounter order and duplicates\nPASS source unchanged\nPASS shallow snapshot independent of source edit\nPASS immutable result\nPASS empty source\nPASS none match\nPASS all match\nPASS MISSING_FILTER_SOURCE\nPASS MISSING_FILTER_RULE\nPASS null element rejected before callbacks\nPASS rule evaluated once per item in encounter order\nPASS callback failure propagates\nPASS lambda and anonymous class same result\nPASS Comparable is also a functional interface\nPASS inclusive image minimum\nPASS inclusive byte minimum\nPASS zero minima valid\nPASS long boundary\nPASS NEGATIVE_IMAGE_MINIMUM\nPASS NEGATIVE_BYTE_MINIMUM\nPASS EMPTY_ID_PREFIX\nPASS EMPTY_ID_PREFIX\nPASS exact UTF-8 case-sensitive prefix\nPASS AND requires both rules\nPASS OR admits either rule\nPASS NOT complements composite\nPASS AND skips right on false\nPASS OR skips right on true\nPASS AND evaluates right on true\nPASS OR evaluates right on false\nPASS factory captures original parameter value\nPASS actual manifest preserves matching encounter order\nPASS filter then sort then paginate\nPASS second page exhausts matching total\nPASS empty filtered page\nPASS registry unchanged\n36 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D021-A18": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "make package JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAR='java -m jdk.jartool/sun.tools.jar.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 39 packaged production sources\nCompiling 10 packaged test sources\nCompiling 45 historical sources\n=== com.atsj.survey.service.ManifestImportTest ===\nPASS ID preserved; numeric whitespace stripped\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_ID\nPASS parser rejects INVALID_COUNT\nPASS parser rejects INVALID_BYTES\nPASS parser rejects INVALID_LATITUDE\nPASS parser rejects INVALID_LONGITUDE\nPASS mixed summary counts\nPASS physical line numbers include header\nPASS duplicate row rejected\nPASS trailing field correctly classified\nPASS blank physical row rejected\nPASS duplicate never overwrites accepted value\nPASS accepted records retain input order\nPASS UTF-8 ID decoded\nPASS inventory includes accepted records only\nPASS immutable outcome list\nPASS repeat import is insert-only\nPASS header-only manifest\nPASS bad header fails before writes\nPASS empty file must have header\nPASS missing file propagates IOException without writes\nPASS invalid UTF-8 propagates file-level IOException\nPASS null path rejected\nPASS null dependency rejected\nPASS late read failure propagates\nPASS successful earlier write remains after I/O failure\nPASS borrowed reader not closed by importer\nPASS try-with-resources owner closes reader after failure\n33 checks passed\n=== com.atsj.survey.service.ManifestParserProbe ===\nTrailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true\n=== com.atsj.survey.service.SurveyInterfaceTest ===\nPASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed\n=== com.atsj.survey.service.SurveyUpdateEqualityTest ===\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\n=== com.atsj.survey.service.SurveyRegistryTest ===\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\n=== com.atsj.survey.service.RoutingServiceTest ===\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\n=== com.atsj.survey.service.ExternalIntakeServiceTest ===\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\n=== com.atsj.survey.service.PageTest ===\nPASS first page order\nPASS first page metadata\nPASS first page next offset\nPASS partial final page\nPASS final page boundary\nPASS offset at total\nPASS empty source\nPASS overflow-safe large limit\nPASS INVALID_PAGE_OFFSET offset=-1 limit=2\nPASS INVALID_PAGE_OFFSET offset=5 limit=2\nPASS INVALID_PAGE_LIMIT offset=0 limit=0\nPASS INVALID_PAGE_LIMIT offset=0 limit=-1\nPASS MISSING_PAGE_SOURCE offset=0 limit=1\nPASS source mutation does not alter page\nPASS immutable page items\nPASS selected null element rejected\nPASS null outside selected slice not scanned\nPASS producer wildcard and typed reads\nPASS accepted survey page\nPASS row outcome page\nPASS review does not mutate registry\n21 checks passed\n=== com.atsj.survey.service.OrderedViewsTest ===\nPASS natural comparable order and duplicates\nPASS original source not sorted\nPASS explicit comparator overrides natural order\nPASS equal comparison preserves stable source order\nPASS inherited supertype comparable bound\nPASS supertype comparator consumes subtype values\nPASS empty source\nPASS single element\nPASS MISSING_REVIEW_SOURCE\nPASS MISSING_REVIEW_COMPARATOR\nPASS null element rejected before sort\nPASS sorted result immutable\nPASS source mutation does not change sorted snapshot\nPASS image descending and ID tie-break\nPASS ascending ID on equal image count\nPASS large byte counts descending\nPASS large-byte sign symmetry\nPASS ascending ID on equal bytes\nPASS comparison equality not object equality\nPASS zero comparison retains distinct entries\nPASS representative transitivity\nPASS actual manifest image order\nPASS sort before paginate\nPASS registry insertion order unchanged\nPASS registry values unchanged\nPASS actual fixture byte ranking\n26 checks passed\n=== com.atsj.survey.service.FilteredViewsTest ===\nPASS consumer predicate, encounter order and duplicates\nPASS source unchanged\nPASS shallow snapshot independent of source edit\nPASS immutable result\nPASS empty source\nPASS none match\nPASS all match\nPASS MISSING_FILTER_SOURCE\nPASS MISSING_FILTER_RULE\nPASS null element rejected before callbacks\nPASS rule evaluated once per item in encounter order\nPASS callback failure propagates\nPASS lambda and anonymous class same result\nPASS Comparable is also a functional interface\nPASS inclusive image minimum\nPASS inclusive byte minimum\nPASS zero minima valid\nPASS long boundary\nPASS NEGATIVE_IMAGE_MINIMUM\nPASS NEGATIVE_BYTE_MINIMUM\nPASS EMPTY_ID_PREFIX\nPASS EMPTY_ID_PREFIX\nPASS exact UTF-8 case-sensitive prefix\nPASS AND requires both rules\nPASS OR admits either rule\nPASS NOT complements composite\nPASS AND skips right on false\nPASS OR skips right on true\nPASS AND evaluates right on true\nPASS OR evaluates right on false\nPASS factory captures original parameter value\nPASS actual manifest preserves matching encounter order\nPASS filter then sort then paginate\nPASS second page exhausts matching total\nPASS empty filtered page\nPASS registry unchanged\n36 checks passed\n=== AcceptedSurveyTest ===\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\n=== BatchSubmissionTest ===\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\n=== FullSurveyBatchTest ===\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\n=== RoutePolicyTest ===\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\n=== SubmissionTest ===\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\n=== SurveyBatchTest ===\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\n=== SurveyValidationTest ===\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\n=== TypedSubmissionTest ===\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nAll configured test entry points completed successfully.\nmkdir -p build/dist\njava -m jdk.jartool/sun.tools.jar.Main --create --file \"build/dist/atsj-manifest.jar\" --main-class \"com.atsj.survey.cli.ManifestImportDemo\" -C build/packaged/main .\nPackaged build/dist/atsj-manifest.jar"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D021-A19": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Line 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OrderedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Natural IDs=[SUR-1601, SUR-1602, SUR-1603, SUR-తెలుగు]\nImage-ranked top=[SUR-1601, SUR-1602] Next=2\nImage-ranked rest=[SUR-తెలుగు, SUR-1603]\nByte-ranked IDs=[SUR-1601, SUR-1602, SUR-తెలుగు, SUR-1603]\nOriginal order=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.FilteredReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "AND IDs=[SUR-1602, SUR-1601]\nOR IDs=[SUR-1602, SUR-1601, SUR-తెలుగు]\nNOT IDs=[SUR-1603, SUR-తెలుగు]\nPrefix IDs=[SUR-తెలుగు]\nFiltered ranked first=[SUR-1601] Total=2 Next=1\nFiltered ranked second=[SUR-1602] Has next=false\nEmpty total=0\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "sh ../day-018/setup/11-verify-archive.sh"
    ],
    [
      "output",
      "Artifact exists and is nonempty\ncom/atsj/survey/cli/ManifestImportDemo.class\nMain-Class: com.atsj.survey.cli.ManifestImportDemo\nExact production class set: 40\nNo extra non-class payload (no Java source or TSV fixture)"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D022-A04": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "mkdir -p build/stream-probe"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d build/stream-probe packaged/fixtures/streams/StreamReuseProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/stream-probe StreamReuseProbe"
    ],
    [
      "output",
      "Pipeline assembled\nFilter=3\nFilter=4\nMap=4\nFirst=IMG-4\nException in thread \"main\" java.lang.IllegalStateException: stream has already been operated upon or closed\n\tat java.base/java.util.stream.AbstractPipeline.evaluateToArrayNode(AbstractPipeline.java:246)\n\tat java.base/java.util.stream.ReferencePipeline.toArray(ReferencePipeline.java:616)\n\tat java.base/java.util.stream.ReferencePipeline.toArray(ReferencePipeline.java:622)\n\tat java.base/java.util.stream.ReferencePipeline.toList(ReferencePipeline.java:627)\n\tat StreamReuseProbe.main(StreamReuseProbe.java:23)"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D022-A06": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d build/stream-probe packaged/fixtures/streams/StreamReuseProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/stream-probe StreamReuseProbe"
    ],
    [
      "output",
      "Pipeline assembled\nFilter=3\nFilter=4\nMap=4\nFirst=IMG-4\nFilter=3\nFilter=4\nMap=4\nFilter=20\nMap=20\nFilter=10\nMap=10\nAll=[IMG-4, IMG-20, IMG-10]"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D022-A13": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "make compile JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 41 packaged production sources\nCompiling 11 packaged test sources\nCompiling 45 historical sources"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.StreamReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Stream ranked IDs=[SUR-1601, SUR-1602]\nPage one=[SUR-1601] Total=2 Next=1\nPage two=[SUR-1602] Has next=false\nTop ID=[SUR-1601]\nFirst encountered=SUR-1602\nMissing match=<none>\nLoop parity=true\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D022-A17": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/packaged/test com.atsj.survey.service.SurveyStreamReviewTest"
    ],
    [
      "output",
      "PASS global filter-sort and duplicate preservation\nPASS stream and loop parity\nPASS source unchanged\nPASS unmodifiable stream list\nPASS result unaffected by later source replacement\nPASS sort before limit and map ID\nPASS zero preview limit\nPASS oversized preview retains all matches\nPASS alternate byte ranking\nPASS consumer variance and stable equal keys\nPASS empty ranked source\nPASS empty preview\nPASS first encounter not highest ranked\nPASS no match Optional empty\nPASS empty source fallback\nPASS findFirst short-circuits before later element\nPASS independent fresh pipelines\nPASS MISSING_STREAM_SOURCE\nPASS MISSING_STREAM_RULE\nPASS MISSING_STREAM_ORDER\nPASS NEGATIVE_STREAM_LIMIT\nPASS snapshot rejects null before short circuit\nPASS callback failure propagates\nPASS filter even then double\nPASS natural ascending stream sort\nPASS descending top three\nPASS actual manifest loop parity\nPASS actual ranked page total\nPASS actual second page\nPASS actual top ID projection\nPASS actual first matching ID\nPASS actual Unicode ID projection\nPASS actual empty ranked page\nPASS registry unchanged\n34 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D022-A18": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "make package JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAR='java -m jdk.jartool/sun.tools.jar.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 41 packaged production sources\nCompiling 11 packaged test sources\nCompiling 45 historical sources\n=== com.atsj.survey.service.ManifestImportTest ===\nPASS ID preserved; numeric whitespace stripped\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_ID\nPASS parser rejects INVALID_COUNT\nPASS parser rejects INVALID_BYTES\nPASS parser rejects INVALID_LATITUDE\nPASS parser rejects INVALID_LONGITUDE\nPASS mixed summary counts\nPASS physical line numbers include header\nPASS duplicate row rejected\nPASS trailing field correctly classified\nPASS blank physical row rejected\nPASS duplicate never overwrites accepted value\nPASS accepted records retain input order\nPASS UTF-8 ID decoded\nPASS inventory includes accepted records only\nPASS immutable outcome list\nPASS repeat import is insert-only\nPASS header-only manifest\nPASS bad header fails before writes\nPASS empty file must have header\nPASS missing file propagates IOException without writes\nPASS invalid UTF-8 propagates file-level IOException\nPASS null path rejected\nPASS null dependency rejected\nPASS late read failure propagates\nPASS successful earlier write remains after I/O failure\nPASS borrowed reader not closed by importer\nPASS try-with-resources owner closes reader after failure\n33 checks passed\n=== com.atsj.survey.service.ManifestParserProbe ===\nTrailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true\n=== com.atsj.survey.service.SurveyInterfaceTest ===\nPASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed\n=== com.atsj.survey.service.SurveyUpdateEqualityTest ===\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\n=== com.atsj.survey.service.SurveyRegistryTest ===\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\n=== com.atsj.survey.service.RoutingServiceTest ===\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\n=== com.atsj.survey.service.ExternalIntakeServiceTest ===\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\n=== com.atsj.survey.service.PageTest ===\nPASS first page order\nPASS first page metadata\nPASS first page next offset\nPASS partial final page\nPASS final page boundary\nPASS offset at total\nPASS empty source\nPASS overflow-safe large limit\nPASS INVALID_PAGE_OFFSET offset=-1 limit=2\nPASS INVALID_PAGE_OFFSET offset=5 limit=2\nPASS INVALID_PAGE_LIMIT offset=0 limit=0\nPASS INVALID_PAGE_LIMIT offset=0 limit=-1\nPASS MISSING_PAGE_SOURCE offset=0 limit=1\nPASS source mutation does not alter page\nPASS immutable page items\nPASS selected null element rejected\nPASS null outside selected slice not scanned\nPASS producer wildcard and typed reads\nPASS accepted survey page\nPASS row outcome page\nPASS review does not mutate registry\n21 checks passed\n=== com.atsj.survey.service.OrderedViewsTest ===\nPASS natural comparable order and duplicates\nPASS original source not sorted\nPASS explicit comparator overrides natural order\nPASS equal comparison preserves stable source order\nPASS inherited supertype comparable bound\nPASS supertype comparator consumes subtype values\nPASS empty source\nPASS single element\nPASS MISSING_REVIEW_SOURCE\nPASS MISSING_REVIEW_COMPARATOR\nPASS null element rejected before sort\nPASS sorted result immutable\nPASS source mutation does not change sorted snapshot\nPASS image descending and ID tie-break\nPASS ascending ID on equal image count\nPASS large byte counts descending\nPASS large-byte sign symmetry\nPASS ascending ID on equal bytes\nPASS comparison equality not object equality\nPASS zero comparison retains distinct entries\nPASS representative transitivity\nPASS actual manifest image order\nPASS sort before paginate\nPASS registry insertion order unchanged\nPASS registry values unchanged\nPASS actual fixture byte ranking\n26 checks passed\n=== com.atsj.survey.service.FilteredViewsTest ===\nPASS consumer predicate, encounter order and duplicates\nPASS source unchanged\nPASS shallow snapshot independent of source edit\nPASS immutable result\nPASS empty source\nPASS none match\nPASS all match\nPASS MISSING_FILTER_SOURCE\nPASS MISSING_FILTER_RULE\nPASS null element rejected before callbacks\nPASS rule evaluated once per item in encounter order\nPASS callback failure propagates\nPASS lambda and anonymous class same result\nPASS Comparable is also a functional interface\nPASS inclusive image minimum\nPASS inclusive byte minimum\nPASS zero minima valid\nPASS long boundary\nPASS NEGATIVE_IMAGE_MINIMUM\nPASS NEGATIVE_BYTE_MINIMUM\nPASS EMPTY_ID_PREFIX\nPASS EMPTY_ID_PREFIX\nPASS exact UTF-8 case-sensitive prefix\nPASS AND requires both rules\nPASS OR admits either rule\nPASS NOT complements composite\nPASS AND skips right on false\nPASS OR skips right on true\nPASS AND evaluates right on true\nPASS OR evaluates right on false\nPASS factory captures original parameter value\nPASS actual manifest preserves matching encounter order\nPASS filter then sort then paginate\nPASS second page exhausts matching total\nPASS empty filtered page\nPASS registry unchanged\n36 checks passed\n=== com.atsj.survey.service.SurveyStreamReviewTest ===\nPASS global filter-sort and duplicate preservation\nPASS stream and loop parity\nPASS source unchanged\nPASS unmodifiable stream list\nPASS result unaffected by later source replacement\nPASS sort before limit and map ID\nPASS zero preview limit\nPASS oversized preview retains all matches\nPASS alternate byte ranking\nPASS consumer variance and stable equal keys\nPASS empty ranked source\nPASS empty preview\nPASS first encounter not highest ranked\nPASS no match Optional empty\nPASS empty source fallback\nPASS findFirst short-circuits before later element\nPASS independent fresh pipelines\nPASS MISSING_STREAM_SOURCE\nPASS MISSING_STREAM_RULE\nPASS MISSING_STREAM_ORDER\nPASS NEGATIVE_STREAM_LIMIT\nPASS snapshot rejects null before short circuit\nPASS callback failure propagates\nPASS filter even then double\nPASS natural ascending stream sort\nPASS descending top three\nPASS actual manifest loop parity\nPASS actual ranked page total\nPASS actual second page\nPASS actual top ID projection\nPASS actual first matching ID\nPASS actual Unicode ID projection\nPASS actual empty ranked page\nPASS registry unchanged\n34 checks passed\n=== AcceptedSurveyTest ===\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\n=== BatchSubmissionTest ===\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\n=== FullSurveyBatchTest ===\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\n=== RoutePolicyTest ===\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\n=== SubmissionTest ===\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\n=== SurveyBatchTest ===\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\n=== SurveyValidationTest ===\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\n=== TypedSubmissionTest ===\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nAll configured test entry points completed successfully.\nmkdir -p build/dist\njava -m jdk.jartool/sun.tools.jar.Main --create --file \"build/dist/atsj-manifest.jar\" --main-class \"com.atsj.survey.cli.ManifestImportDemo\" -C build/packaged/main .\nPackaged build/dist/atsj-manifest.jar"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D022-A19": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Line 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OrderedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Natural IDs=[SUR-1601, SUR-1602, SUR-1603, SUR-తెలుగు]\nImage-ranked top=[SUR-1601, SUR-1602] Next=2\nImage-ranked rest=[SUR-తెలుగు, SUR-1603]\nByte-ranked IDs=[SUR-1601, SUR-1602, SUR-తెలుగు, SUR-1603]\nOriginal order=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.FilteredReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "AND IDs=[SUR-1602, SUR-1601]\nOR IDs=[SUR-1602, SUR-1601, SUR-తెలుగు]\nNOT IDs=[SUR-1603, SUR-తెలుగు]\nPrefix IDs=[SUR-తెలుగు]\nFiltered ranked first=[SUR-1601] Total=2 Next=1\nFiltered ranked second=[SUR-1602] Has next=false\nEmpty total=0\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.StreamReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Stream ranked IDs=[SUR-1601, SUR-1602]\nPage one=[SUR-1601] Total=2 Next=1\nPage two=[SUR-1602] Has next=false\nTop ID=[SUR-1601]\nFirst encountered=SUR-1602\nMissing match=<none>\nLoop parity=true\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "sh ../day-018/setup/11-verify-archive.sh"
    ],
    [
      "output",
      "Artifact exists and is nonempty\ncom/atsj/survey/cli/ManifestImportDemo.class\nMain-Class: com.atsj.survey.cli.ManifestImportDemo\nExact production class set: 42\nNo extra non-class payload (no Java source or TSV fixture)"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D023-A03": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "mkdir -p build/numeric-probe"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d build/numeric-probe packaged/fixtures/numeric/PrimitiveTotalsBrokenProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/numeric-probe PrimitiveTotalsBrokenProbe"
    ],
    [
      "output",
      "IntStream sum=-2147483648\nLongStream sum=-9223372036854775808\nException in thread \"main\" java.lang.AssertionError: Non-negative inputs produced negative totals\n\tat PrimitiveTotalsBrokenProbe.main(PrimitiveTotalsBrokenProbe.java:12)"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D023-A06": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d build/numeric-probe packaged/fixtures/numeric/PrimitiveTotalsProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/numeric-probe PrimitiveTotalsProbe"
    ],
    [
      "output",
      "Widened image total=2147483648\nExact normal byte total=42\nExact byte overflow rejected: ArithmeticException"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D023-A14": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "make compile JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 44 packaged production sources\nCompiling 12 packaged test sources\nCompiling 45 historical sources"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.NumericReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "All Surveys=4 Images=37 Bytes=370\nAll Min=3 Max=20 AvgImages=9.25\nAll MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nFiltered Surveys=2 Images=30 Bytes=300\nFiltered Min=10 Max=20 AvgImages=15.00\nFiltered MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nEmpty Surveys=0 Images=0 Bytes=0\nEmpty Min=<none> Max=<none> AvgImages=<none>\nEmpty MeanSurveyBytesPerImage=<none> WeightedBytesPerImage=<none>\nLoop parity=true\nRegistry unchanged=true Surveys=4"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D023-A18": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/packaged/test com.atsj.survey.service.SurveyNumericReviewTest"
    ],
    [
      "output",
      "PASS record count not image count\nPASS exact image total\nPASS exact byte total\nPASS minimum image count\nPASS maximum image count\nPASS average images per survey\nPASS unweighted mean per-survey ratio\nPASS weighted mean bytes per image\nPASS predicate applied once per record in encounter order\nPASS source unchanged\nPASS summary survives source changes\nPASS filter before reductions\nPASS one match extrema\nPASS single record average\nPASS duplicate occurrences counted\nPASS consumer variance\nPASS zero identities for no matches\nPASS empty extrema not zero\nPASS empty averages not fabricated\nPASS empty input\nPASS valid zero bytes differs from absence\nPASS widen image counts before addition\nPASS exact long upper boundary\nPASS int maximum remains representable\nPASS primitive average over widened sum\nPASS long byte overflow rejected\nPASS MISSING_NUMERIC_SOURCE\nPASS MISSING_NUMERIC_RULE\nPASS null entry rejected before predicate\nPASS callback exception propagated\nPASS int sum wrap demonstration\nPASS long sum wrap demonstration\nPASS practice exact whole sum\nPASS practice odd sum\nPASS practice even sum\nPASS practice odd square sum\nPASS actual full manifest totals\nPASS actual selected totals\nPASS actual selected extrema and average\nPASS actual byte averages\nPASS actual registry and old report unchanged\n41 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D023-A19": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "make package JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAR='java -m jdk.jartool/sun.tools.jar.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 44 packaged production sources\nCompiling 12 packaged test sources\nCompiling 45 historical sources\n=== com.atsj.survey.service.ManifestImportTest ===\nPASS ID preserved; numeric whitespace stripped\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_ID\nPASS parser rejects INVALID_COUNT\nPASS parser rejects INVALID_BYTES\nPASS parser rejects INVALID_LATITUDE\nPASS parser rejects INVALID_LONGITUDE\nPASS mixed summary counts\nPASS physical line numbers include header\nPASS duplicate row rejected\nPASS trailing field correctly classified\nPASS blank physical row rejected\nPASS duplicate never overwrites accepted value\nPASS accepted records retain input order\nPASS UTF-8 ID decoded\nPASS inventory includes accepted records only\nPASS immutable outcome list\nPASS repeat import is insert-only\nPASS header-only manifest\nPASS bad header fails before writes\nPASS empty file must have header\nPASS missing file propagates IOException without writes\nPASS invalid UTF-8 propagates file-level IOException\nPASS null path rejected\nPASS null dependency rejected\nPASS late read failure propagates\nPASS successful earlier write remains after I/O failure\nPASS borrowed reader not closed by importer\nPASS try-with-resources owner closes reader after failure\n33 checks passed\n=== com.atsj.survey.service.ManifestParserProbe ===\nTrailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true\n=== com.atsj.survey.service.SurveyInterfaceTest ===\nPASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed\n=== com.atsj.survey.service.SurveyUpdateEqualityTest ===\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\n=== com.atsj.survey.service.SurveyRegistryTest ===\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\n=== com.atsj.survey.service.RoutingServiceTest ===\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\n=== com.atsj.survey.service.ExternalIntakeServiceTest ===\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\n=== com.atsj.survey.service.PageTest ===\nPASS first page order\nPASS first page metadata\nPASS first page next offset\nPASS partial final page\nPASS final page boundary\nPASS offset at total\nPASS empty source\nPASS overflow-safe large limit\nPASS INVALID_PAGE_OFFSET offset=-1 limit=2\nPASS INVALID_PAGE_OFFSET offset=5 limit=2\nPASS INVALID_PAGE_LIMIT offset=0 limit=0\nPASS INVALID_PAGE_LIMIT offset=0 limit=-1\nPASS MISSING_PAGE_SOURCE offset=0 limit=1\nPASS source mutation does not alter page\nPASS immutable page items\nPASS selected null element rejected\nPASS null outside selected slice not scanned\nPASS producer wildcard and typed reads\nPASS accepted survey page\nPASS row outcome page\nPASS review does not mutate registry\n21 checks passed\n=== com.atsj.survey.service.OrderedViewsTest ===\nPASS natural comparable order and duplicates\nPASS original source not sorted\nPASS explicit comparator overrides natural order\nPASS equal comparison preserves stable source order\nPASS inherited supertype comparable bound\nPASS supertype comparator consumes subtype values\nPASS empty source\nPASS single element\nPASS MISSING_REVIEW_SOURCE\nPASS MISSING_REVIEW_COMPARATOR\nPASS null element rejected before sort\nPASS sorted result immutable\nPASS source mutation does not change sorted snapshot\nPASS image descending and ID tie-break\nPASS ascending ID on equal image count\nPASS large byte counts descending\nPASS large-byte sign symmetry\nPASS ascending ID on equal bytes\nPASS comparison equality not object equality\nPASS zero comparison retains distinct entries\nPASS representative transitivity\nPASS actual manifest image order\nPASS sort before paginate\nPASS registry insertion order unchanged\nPASS registry values unchanged\nPASS actual fixture byte ranking\n26 checks passed\n=== com.atsj.survey.service.FilteredViewsTest ===\nPASS consumer predicate, encounter order and duplicates\nPASS source unchanged\nPASS shallow snapshot independent of source edit\nPASS immutable result\nPASS empty source\nPASS none match\nPASS all match\nPASS MISSING_FILTER_SOURCE\nPASS MISSING_FILTER_RULE\nPASS null element rejected before callbacks\nPASS rule evaluated once per item in encounter order\nPASS callback failure propagates\nPASS lambda and anonymous class same result\nPASS Comparable is also a functional interface\nPASS inclusive image minimum\nPASS inclusive byte minimum\nPASS zero minima valid\nPASS long boundary\nPASS NEGATIVE_IMAGE_MINIMUM\nPASS NEGATIVE_BYTE_MINIMUM\nPASS EMPTY_ID_PREFIX\nPASS EMPTY_ID_PREFIX\nPASS exact UTF-8 case-sensitive prefix\nPASS AND requires both rules\nPASS OR admits either rule\nPASS NOT complements composite\nPASS AND skips right on false\nPASS OR skips right on true\nPASS AND evaluates right on true\nPASS OR evaluates right on false\nPASS factory captures original parameter value\nPASS actual manifest preserves matching encounter order\nPASS filter then sort then paginate\nPASS second page exhausts matching total\nPASS empty filtered page\nPASS registry unchanged\n36 checks passed\n=== com.atsj.survey.service.SurveyStreamReviewTest ===\nPASS global filter-sort and duplicate preservation\nPASS stream and loop parity\nPASS source unchanged\nPASS unmodifiable stream list\nPASS result unaffected by later source replacement\nPASS sort before limit and map ID\nPASS zero preview limit\nPASS oversized preview retains all matches\nPASS alternate byte ranking\nPASS consumer variance and stable equal keys\nPASS empty ranked source\nPASS empty preview\nPASS first encounter not highest ranked\nPASS no match Optional empty\nPASS empty source fallback\nPASS findFirst short-circuits before later element\nPASS independent fresh pipelines\nPASS MISSING_STREAM_SOURCE\nPASS MISSING_STREAM_RULE\nPASS MISSING_STREAM_ORDER\nPASS NEGATIVE_STREAM_LIMIT\nPASS snapshot rejects null before short circuit\nPASS callback failure propagates\nPASS filter even then double\nPASS natural ascending stream sort\nPASS descending top three\nPASS actual manifest loop parity\nPASS actual ranked page total\nPASS actual second page\nPASS actual top ID projection\nPASS actual first matching ID\nPASS actual Unicode ID projection\nPASS actual empty ranked page\nPASS registry unchanged\n34 checks passed\n=== com.atsj.survey.service.SurveyNumericReviewTest ===\nPASS record count not image count\nPASS exact image total\nPASS exact byte total\nPASS minimum image count\nPASS maximum image count\nPASS average images per survey\nPASS unweighted mean per-survey ratio\nPASS weighted mean bytes per image\nPASS predicate applied once per record in encounter order\nPASS source unchanged\nPASS summary survives source changes\nPASS filter before reductions\nPASS one match extrema\nPASS single record average\nPASS duplicate occurrences counted\nPASS consumer variance\nPASS zero identities for no matches\nPASS empty extrema not zero\nPASS empty averages not fabricated\nPASS empty input\nPASS valid zero bytes differs from absence\nPASS widen image counts before addition\nPASS exact long upper boundary\nPASS int maximum remains representable\nPASS primitive average over widened sum\nPASS long byte overflow rejected\nPASS MISSING_NUMERIC_SOURCE\nPASS MISSING_NUMERIC_RULE\nPASS null entry rejected before predicate\nPASS callback exception propagated\nPASS int sum wrap demonstration\nPASS long sum wrap demonstration\nPASS practice exact whole sum\nPASS practice odd sum\nPASS practice even sum\nPASS practice odd square sum\nPASS actual full manifest totals\nPASS actual selected totals\nPASS actual selected extrema and average\nPASS actual byte averages\nPASS actual registry and old report unchanged\n41 checks passed\n=== AcceptedSurveyTest ===\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\n=== BatchSubmissionTest ===\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\n=== FullSurveyBatchTest ===\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\n=== RoutePolicyTest ===\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\n=== SubmissionTest ===\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\n=== SurveyBatchTest ===\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\n=== SurveyValidationTest ===\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\n=== TypedSubmissionTest ===\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nAll configured test entry points completed successfully.\nmkdir -p build/dist\njava -m jdk.jartool/sun.tools.jar.Main --create --file \"build/dist/atsj-manifest.jar\" --main-class \"com.atsj.survey.cli.ManifestImportDemo\" -C build/packaged/main .\nPackaged build/dist/atsj-manifest.jar"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D023-A20": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Line 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OrderedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Natural IDs=[SUR-1601, SUR-1602, SUR-1603, SUR-తెలుగు]\nImage-ranked top=[SUR-1601, SUR-1602] Next=2\nImage-ranked rest=[SUR-తెలుగు, SUR-1603]\nByte-ranked IDs=[SUR-1601, SUR-1602, SUR-తెలుగు, SUR-1603]\nOriginal order=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.FilteredReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "AND IDs=[SUR-1602, SUR-1601]\nOR IDs=[SUR-1602, SUR-1601, SUR-తెలుగు]\nNOT IDs=[SUR-1603, SUR-తెలుగు]\nPrefix IDs=[SUR-తెలుగు]\nFiltered ranked first=[SUR-1601] Total=2 Next=1\nFiltered ranked second=[SUR-1602] Has next=false\nEmpty total=0\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.StreamReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Stream ranked IDs=[SUR-1601, SUR-1602]\nPage one=[SUR-1601] Total=2 Next=1\nPage two=[SUR-1602] Has next=false\nTop ID=[SUR-1601]\nFirst encountered=SUR-1602\nMissing match=<none>\nLoop parity=true\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.NumericReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "All Surveys=4 Images=37 Bytes=370\nAll Min=3 Max=20 AvgImages=9.25\nAll MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nFiltered Surveys=2 Images=30 Bytes=300\nFiltered Min=10 Max=20 AvgImages=15.00\nFiltered MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nEmpty Surveys=0 Images=0 Bytes=0\nEmpty Min=<none> Max=<none> AvgImages=<none>\nEmpty MeanSurveyBytesPerImage=<none> WeightedBytesPerImage=<none>\nLoop parity=true\nRegistry unchanged=true Surveys=4"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "sh ../day-018/setup/11-verify-archive.sh"
    ],
    [
      "output",
      "Artifact exists and is nonempty\ncom/atsj/survey/cli/ManifestImportDemo.class\nMain-Class: com.atsj.survey.cli.ManifestImportDemo\nExact production class set: 45\nNo extra non-class payload (no Java source or TSV fixture)"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D024-A03": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "mkdir -p build/collector-probe"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d build/collector-probe packaged/fixtures/collectors/CollectorCollisionBrokenProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/collector-probe CollectorCollisionBrokenProbe"
    ],
    [
      "output",
      "Input=[A, BB, CC, DDD]\nException in thread \"main\" java.lang.IllegalStateException: Duplicate key 2 (attempted merging values BB and CC)\n\tat java.base/java.util.stream.Collectors.duplicateKeyException(Collectors.java:135)\n\tat java.base/java.util.stream.Collectors.lambda$uniqKeysMapAccumulator$1(Collectors.java:182)\n\tat java.base/java.util.stream.ReduceOps$3ReducingSink.accept(ReduceOps.java:169)\n\tat java.base/java.util.AbstractList$RandomAccessSpliterator.forEachRemaining(AbstractList.java:722)\n\tat java.base/java.util.stream.AbstractPipeline.copyInto(AbstractPipeline.java:509)\n\tat java.base/java.util.stream.AbstractPipeline.wrapAndCopyInto(AbstractPipeline.java:499)\n\tat java.base/java.util.stream.ReduceOps$ReduceOp.evaluateSequential(ReduceOps.java:921)\n\tat java.base/java.util.stream.AbstractPipeline.evaluate(AbstractPipeline.java:234)\n\tat java.base/java.util.stream.ReferencePipeline.collect(ReferencePipeline.java:682)\n\tat CollectorCollisionBrokenProbe.main(CollectorCollisionBrokenProbe.java:9)"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D024-A05": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d build/collector-probe packaged/fixtures/collectors/CollectorCollisionProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/collector-probe CollectorCollisionProbe"
    ],
    [
      "output",
      "Grouped={1=[A], 2=[BB, CC], 3=[DDD]}\nAll words retained=true"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D024-A13": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "make compile JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 47 packaged production sources\nCompiling 13 packaged test sources\nCompiling 45 historical sources"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.GroupedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "SMALL Surveys=2 Images=7 Bytes=70\nMEDIUM Surveys=1 Images=10 Bytes=100\nLARGE Surveys=1 Images=20 Bytes=200\nAtLeast10=false Surveys=2 Images=7 Bytes=70\nAtLeast10=true Surveys=2 Images=30 Bytes=300\nFiltered bands=[MEDIUM, LARGE]\nEmpty=false Surveys=0 Images=0 Bytes=0\nEmpty=true Surveys=0 Images=0 Bytes=0\nGroup parity=true\nPartition parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D024-A19": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/packaged/test com.atsj.survey.service.SurveyGroupedReviewTest"
    ],
    [
      "output",
      "PASS 9 is small\nPASS 10 is medium\nPASS 19 is medium\nPASS 20 is large\nPASS enum declaration order not encounter order\nPASS small totals\nPASS medium totals\nPASS large totals\nPASS group unweighted ratio\nPASS group weighted ratio\nPASS one filter visit per occurrence\nPASS source unchanged\nPASS summary independent of later source change\nPASS group result immutable\nPASS no matching groups\nPASS empty source has no bands\nPASS missing small key after filtering\nPASS duplicate occurrences retained\nPASS both keys in explicit order\nPASS false retains rejected records\nPASS true retains matching records\nPASS partition predicate once per occurrence\nPASS partition immutable\nPASS empty partition has both zero summaries\nPASS empty partition optional metrics absent\nPASS all match still has false key\nPASS none match still has true key\nPASS predicate supertype accepted\nPASS overflow within band rejected\nPASS overflow within partition rejected\nPASS separate representable groups even when global byte total overflows\nPASS null grouping source rejected\nPASS null partition predicate rejected\nPASS null entry rejected\nPASS no callback before snapshot validation\nPASS partition callback exception propagated\nPASS toMap rejects colliding keys\nPASS group words by length without dropping values\nPASS downstream counting counts elements in each key\nPASS manifest small\nPASS manifest medium\nPASS manifest large\nPASS manifest below threshold\nPASS manifest at or above threshold\nPASS registry and old inventory unchanged\n45 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D024-A20": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "make package JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAR='java -m jdk.jartool/sun.tools.jar.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 47 packaged production sources\nCompiling 13 packaged test sources\nCompiling 45 historical sources\n=== com.atsj.survey.service.ManifestImportTest ===\nPASS ID preserved; numeric whitespace stripped\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_ID\nPASS parser rejects INVALID_COUNT\nPASS parser rejects INVALID_BYTES\nPASS parser rejects INVALID_LATITUDE\nPASS parser rejects INVALID_LONGITUDE\nPASS mixed summary counts\nPASS physical line numbers include header\nPASS duplicate row rejected\nPASS trailing field correctly classified\nPASS blank physical row rejected\nPASS duplicate never overwrites accepted value\nPASS accepted records retain input order\nPASS UTF-8 ID decoded\nPASS inventory includes accepted records only\nPASS immutable outcome list\nPASS repeat import is insert-only\nPASS header-only manifest\nPASS bad header fails before writes\nPASS empty file must have header\nPASS missing file propagates IOException without writes\nPASS invalid UTF-8 propagates file-level IOException\nPASS null path rejected\nPASS null dependency rejected\nPASS late read failure propagates\nPASS successful earlier write remains after I/O failure\nPASS borrowed reader not closed by importer\nPASS try-with-resources owner closes reader after failure\n33 checks passed\n=== com.atsj.survey.service.ManifestParserProbe ===\nTrailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true\n=== com.atsj.survey.service.SurveyInterfaceTest ===\nPASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed\n=== com.atsj.survey.service.SurveyUpdateEqualityTest ===\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\n=== com.atsj.survey.service.SurveyRegistryTest ===\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\n=== com.atsj.survey.service.RoutingServiceTest ===\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\n=== com.atsj.survey.service.ExternalIntakeServiceTest ===\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\n=== com.atsj.survey.service.PageTest ===\nPASS first page order\nPASS first page metadata\nPASS first page next offset\nPASS partial final page\nPASS final page boundary\nPASS offset at total\nPASS empty source\nPASS overflow-safe large limit\nPASS INVALID_PAGE_OFFSET offset=-1 limit=2\nPASS INVALID_PAGE_OFFSET offset=5 limit=2\nPASS INVALID_PAGE_LIMIT offset=0 limit=0\nPASS INVALID_PAGE_LIMIT offset=0 limit=-1\nPASS MISSING_PAGE_SOURCE offset=0 limit=1\nPASS source mutation does not alter page\nPASS immutable page items\nPASS selected null element rejected\nPASS null outside selected slice not scanned\nPASS producer wildcard and typed reads\nPASS accepted survey page\nPASS row outcome page\nPASS review does not mutate registry\n21 checks passed\n=== com.atsj.survey.service.OrderedViewsTest ===\nPASS natural comparable order and duplicates\nPASS original source not sorted\nPASS explicit comparator overrides natural order\nPASS equal comparison preserves stable source order\nPASS inherited supertype comparable bound\nPASS supertype comparator consumes subtype values\nPASS empty source\nPASS single element\nPASS MISSING_REVIEW_SOURCE\nPASS MISSING_REVIEW_COMPARATOR\nPASS null element rejected before sort\nPASS sorted result immutable\nPASS source mutation does not change sorted snapshot\nPASS image descending and ID tie-break\nPASS ascending ID on equal image count\nPASS large byte counts descending\nPASS large-byte sign symmetry\nPASS ascending ID on equal bytes\nPASS comparison equality not object equality\nPASS zero comparison retains distinct entries\nPASS representative transitivity\nPASS actual manifest image order\nPASS sort before paginate\nPASS registry insertion order unchanged\nPASS registry values unchanged\nPASS actual fixture byte ranking\n26 checks passed\n=== com.atsj.survey.service.FilteredViewsTest ===\nPASS consumer predicate, encounter order and duplicates\nPASS source unchanged\nPASS shallow snapshot independent of source edit\nPASS immutable result\nPASS empty source\nPASS none match\nPASS all match\nPASS MISSING_FILTER_SOURCE\nPASS MISSING_FILTER_RULE\nPASS null element rejected before callbacks\nPASS rule evaluated once per item in encounter order\nPASS callback failure propagates\nPASS lambda and anonymous class same result\nPASS Comparable is also a functional interface\nPASS inclusive image minimum\nPASS inclusive byte minimum\nPASS zero minima valid\nPASS long boundary\nPASS NEGATIVE_IMAGE_MINIMUM\nPASS NEGATIVE_BYTE_MINIMUM\nPASS EMPTY_ID_PREFIX\nPASS EMPTY_ID_PREFIX\nPASS exact UTF-8 case-sensitive prefix\nPASS AND requires both rules\nPASS OR admits either rule\nPASS NOT complements composite\nPASS AND skips right on false\nPASS OR skips right on true\nPASS AND evaluates right on true\nPASS OR evaluates right on false\nPASS factory captures original parameter value\nPASS actual manifest preserves matching encounter order\nPASS filter then sort then paginate\nPASS second page exhausts matching total\nPASS empty filtered page\nPASS registry unchanged\n36 checks passed\n=== com.atsj.survey.service.SurveyStreamReviewTest ===\nPASS global filter-sort and duplicate preservation\nPASS stream and loop parity\nPASS source unchanged\nPASS unmodifiable stream list\nPASS result unaffected by later source replacement\nPASS sort before limit and map ID\nPASS zero preview limit\nPASS oversized preview retains all matches\nPASS alternate byte ranking\nPASS consumer variance and stable equal keys\nPASS empty ranked source\nPASS empty preview\nPASS first encounter not highest ranked\nPASS no match Optional empty\nPASS empty source fallback\nPASS findFirst short-circuits before later element\nPASS independent fresh pipelines\nPASS MISSING_STREAM_SOURCE\nPASS MISSING_STREAM_RULE\nPASS MISSING_STREAM_ORDER\nPASS NEGATIVE_STREAM_LIMIT\nPASS snapshot rejects null before short circuit\nPASS callback failure propagates\nPASS filter even then double\nPASS natural ascending stream sort\nPASS descending top three\nPASS actual manifest loop parity\nPASS actual ranked page total\nPASS actual second page\nPASS actual top ID projection\nPASS actual first matching ID\nPASS actual Unicode ID projection\nPASS actual empty ranked page\nPASS registry unchanged\n34 checks passed\n=== com.atsj.survey.service.SurveyNumericReviewTest ===\nPASS record count not image count\nPASS exact image total\nPASS exact byte total\nPASS minimum image count\nPASS maximum image count\nPASS average images per survey\nPASS unweighted mean per-survey ratio\nPASS weighted mean bytes per image\nPASS predicate applied once per record in encounter order\nPASS source unchanged\nPASS summary survives source changes\nPASS filter before reductions\nPASS one match extrema\nPASS single record average\nPASS duplicate occurrences counted\nPASS consumer variance\nPASS zero identities for no matches\nPASS empty extrema not zero\nPASS empty averages not fabricated\nPASS empty input\nPASS valid zero bytes differs from absence\nPASS widen image counts before addition\nPASS exact long upper boundary\nPASS int maximum remains representable\nPASS primitive average over widened sum\nPASS long byte overflow rejected\nPASS MISSING_NUMERIC_SOURCE\nPASS MISSING_NUMERIC_RULE\nPASS null entry rejected before predicate\nPASS callback exception propagated\nPASS int sum wrap demonstration\nPASS long sum wrap demonstration\nPASS practice exact whole sum\nPASS practice odd sum\nPASS practice even sum\nPASS practice odd square sum\nPASS actual full manifest totals\nPASS actual selected totals\nPASS actual selected extrema and average\nPASS actual byte averages\nPASS actual registry and old report unchanged\n41 checks passed\n=== com.atsj.survey.service.SurveyGroupedReviewTest ===\nPASS 9 is small\nPASS 10 is medium\nPASS 19 is medium\nPASS 20 is large\nPASS enum declaration order not encounter order\nPASS small totals\nPASS medium totals\nPASS large totals\nPASS group unweighted ratio\nPASS group weighted ratio\nPASS one filter visit per occurrence\nPASS source unchanged\nPASS summary independent of later source change\nPASS group result immutable\nPASS no matching groups\nPASS empty source has no bands\nPASS missing small key after filtering\nPASS duplicate occurrences retained\nPASS both keys in explicit order\nPASS false retains rejected records\nPASS true retains matching records\nPASS partition predicate once per occurrence\nPASS partition immutable\nPASS empty partition has both zero summaries\nPASS empty partition optional metrics absent\nPASS all match still has false key\nPASS none match still has true key\nPASS predicate supertype accepted\nPASS overflow within band rejected\nPASS overflow within partition rejected\nPASS separate representable groups even when global byte total overflows\nPASS null grouping source rejected\nPASS null partition predicate rejected\nPASS null entry rejected\nPASS no callback before snapshot validation\nPASS partition callback exception propagated\nPASS toMap rejects colliding keys\nPASS group words by length without dropping values\nPASS downstream counting counts elements in each key\nPASS manifest small\nPASS manifest medium\nPASS manifest large\nPASS manifest below threshold\nPASS manifest at or above threshold\nPASS registry and old inventory unchanged\n45 checks passed\n=== AcceptedSurveyTest ===\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\n=== BatchSubmissionTest ===\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\n=== FullSurveyBatchTest ===\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\n=== RoutePolicyTest ===\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\n=== SubmissionTest ===\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\n=== SurveyBatchTest ===\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\n=== SurveyValidationTest ===\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\n=== TypedSubmissionTest ===\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nAll configured test entry points completed successfully.\nmkdir -p build/dist\njava -m jdk.jartool/sun.tools.jar.Main --create --file \"build/dist/atsj-manifest.jar\" --main-class \"com.atsj.survey.cli.ManifestImportDemo\" -C build/packaged/main .\nPackaged build/dist/atsj-manifest.jar"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D024-A21": [
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Line 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OrderedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Natural IDs=[SUR-1601, SUR-1602, SUR-1603, SUR-తెలుగు]\nImage-ranked top=[SUR-1601, SUR-1602] Next=2\nImage-ranked rest=[SUR-తెలుగు, SUR-1603]\nByte-ranked IDs=[SUR-1601, SUR-1602, SUR-తెలుగు, SUR-1603]\nOriginal order=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.FilteredReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "AND IDs=[SUR-1602, SUR-1601]\nOR IDs=[SUR-1602, SUR-1601, SUR-తెలుగు]\nNOT IDs=[SUR-1603, SUR-తెలుగు]\nPrefix IDs=[SUR-తెలుగు]\nFiltered ranked first=[SUR-1601] Total=2 Next=1\nFiltered ranked second=[SUR-1602] Has next=false\nEmpty total=0\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.StreamReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Stream ranked IDs=[SUR-1601, SUR-1602]\nPage one=[SUR-1601] Total=2 Next=1\nPage two=[SUR-1602] Has next=false\nTop ID=[SUR-1601]\nFirst encountered=SUR-1602\nMissing match=<none>\nLoop parity=true\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.NumericReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "All Surveys=4 Images=37 Bytes=370\nAll Min=3 Max=20 AvgImages=9.25\nAll MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nFiltered Surveys=2 Images=30 Bytes=300\nFiltered Min=10 Max=20 AvgImages=15.00\nFiltered MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nEmpty Surveys=0 Images=0 Bytes=0\nEmpty Min=<none> Max=<none> AvgImages=<none>\nEmpty MeanSurveyBytesPerImage=<none> WeightedBytesPerImage=<none>\nLoop parity=true\nRegistry unchanged=true Surveys=4"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.GroupedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "SMALL Surveys=2 Images=7 Bytes=70\nMEDIUM Surveys=1 Images=10 Bytes=100\nLARGE Surveys=1 Images=20 Bytes=200\nAtLeast10=false Surveys=2 Images=7 Bytes=70\nAtLeast10=true Surveys=2 Images=30 Bytes=300\nFiltered bands=[MEDIUM, LARGE]\nEmpty=false Surveys=0 Images=0 Bytes=0\nEmpty=true Surveys=0 Images=0 Bytes=0\nGroup parity=true\nPartition parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make 4.4.1 / OpenJDK 21.0.13.1 compiler and jar modules"
    ],
    [
      "command",
      "sh ../day-018/setup/11-verify-archive.sh"
    ],
    [
      "output",
      "Artifact exists and is nonempty\ncom/atsj/survey/cli/ManifestImportDemo.class\nMain-Class: com.atsj.survey.cli.ManifestImportDemo\nExact production class set: 48\nNo extra non-class payload (no Java source or TSV fixture)"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D025-A03": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "mkdir -p build/map-probe"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/map-probe packaged/fixtures/map-projections/FirstCandidateBrokenProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/map-probe FirstCandidateBrokenProbe"
    ],
    [
      "output",
      "SMALL representative=LOW\nException in thread \"main\" java.lang.AssertionError: Expected HIGH: highest image count must win\n\tat FirstCandidateBrokenProbe.main(FirstCandidateBrokenProbe.java:19)"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D025-A07": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "make compile JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 49 packaged production sources\nCompiling 14 packaged test sources\nCompiling 45 historical sources"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "mkdir -p build/map-probe"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/map-probe packaged/fixtures/map-projections/RepresentativeProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/map-probe RepresentativeProbe"
    ],
    [
      "output",
      "SMALL representative=HIGH\nHighest count and first tie verified=true"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D025-A10": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.MapReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Index keys=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nSUR-1602 images=10\nMissing ID=null\nSMALL representative=SUR-తెలుగు\nMEDIUM representative=SUR-1602\nLARGE representative=SUR-1601\nSMALL IDs=[SUR-1603, SUR-తెలుగు]\nMEDIUM IDs=[SUR-1602]\nLARGE IDs=[SUR-1601]\nIndex parity=true\nGrouped ID count=4\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D025-A17": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/packaged/test com.atsj.survey.service.SurveyMapReviewTest"
    ],
    [
      "output",
      "PASS index preserves encountered keys\nPASS index retains original immutable value\nPASS identifier lookup is exact\nPASS absent ID\nPASS empty index\nPASS index immutable\nPASS index leaves source unchanged\nPASS index owns its mapping snapshot\nPASS identical duplicate rejected\nPASS conflicting duplicate diagnostic\nPASS representatives use enum order\nPASS larger count wins, first tie retained\nPASS reverse tie retains new first\nPASS smaller later candidate cannot replace winner\nPASS other bands unaffected\nPASS absent bands not manufactured\nPASS empty representatives\nPASS representative map immutable\nPASS representatives leave source unchanged\nPASS representatives own snapshot\nPASS group keys in enum order\nPASS nested IDs preserve order and repetitions\nPASS other band projected\nPASS absent band omitted\nPASS empty grouped map\nPASS outer group map immutable\nPASS nested list immutable\nPASS grouping leaves source unchanged\nPASS grouped IDs own snapshot\nPASS null index source rejected\nPASS null representative source rejected\nPASS null grouped source rejected\nPASS null index element rejected\nPASS null representative element rejected\nPASS null group element rejected\nPASS manifest index parity\nPASS accepted first duplicate remains\nPASS manifest small representative\nPASS manifest medium representative\nPASS manifest large representative\nPASS manifest small IDs retain both records\nPASS grouped ID count equals accepted count\nPASS registry unchanged\n43 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D025-A18": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "make package JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAR='java -m jdk.jartool/sun.tools.jar.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 49 packaged production sources\nCompiling 14 packaged test sources\nCompiling 45 historical sources\n=== com.atsj.survey.service.ManifestImportTest ===\nPASS ID preserved; numeric whitespace stripped\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_ID\nPASS parser rejects INVALID_COUNT\nPASS parser rejects INVALID_BYTES\nPASS parser rejects INVALID_LATITUDE\nPASS parser rejects INVALID_LONGITUDE\nPASS mixed summary counts\nPASS physical line numbers include header\nPASS duplicate row rejected\nPASS trailing field correctly classified\nPASS blank physical row rejected\nPASS duplicate never overwrites accepted value\nPASS accepted records retain input order\nPASS UTF-8 ID decoded\nPASS inventory includes accepted records only\nPASS immutable outcome list\nPASS repeat import is insert-only\nPASS header-only manifest\nPASS bad header fails before writes\nPASS empty file must have header\nPASS missing file propagates IOException without writes\nPASS invalid UTF-8 propagates file-level IOException\nPASS null path rejected\nPASS null dependency rejected\nPASS late read failure propagates\nPASS successful earlier write remains after I/O failure\nPASS borrowed reader not closed by importer\nPASS try-with-resources owner closes reader after failure\n33 checks passed\n=== com.atsj.survey.service.ManifestParserProbe ===\nTrailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true\n=== com.atsj.survey.service.SurveyInterfaceTest ===\nPASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed\n=== com.atsj.survey.service.SurveyUpdateEqualityTest ===\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\n=== com.atsj.survey.service.SurveyRegistryTest ===\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\n=== com.atsj.survey.service.RoutingServiceTest ===\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\n=== com.atsj.survey.service.ExternalIntakeServiceTest ===\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\n=== com.atsj.survey.service.PageTest ===\nPASS first page order\nPASS first page metadata\nPASS first page next offset\nPASS partial final page\nPASS final page boundary\nPASS offset at total\nPASS empty source\nPASS overflow-safe large limit\nPASS INVALID_PAGE_OFFSET offset=-1 limit=2\nPASS INVALID_PAGE_OFFSET offset=5 limit=2\nPASS INVALID_PAGE_LIMIT offset=0 limit=0\nPASS INVALID_PAGE_LIMIT offset=0 limit=-1\nPASS MISSING_PAGE_SOURCE offset=0 limit=1\nPASS source mutation does not alter page\nPASS immutable page items\nPASS selected null element rejected\nPASS null outside selected slice not scanned\nPASS producer wildcard and typed reads\nPASS accepted survey page\nPASS row outcome page\nPASS review does not mutate registry\n21 checks passed\n=== com.atsj.survey.service.OrderedViewsTest ===\nPASS natural comparable order and duplicates\nPASS original source not sorted\nPASS explicit comparator overrides natural order\nPASS equal comparison preserves stable source order\nPASS inherited supertype comparable bound\nPASS supertype comparator consumes subtype values\nPASS empty source\nPASS single element\nPASS MISSING_REVIEW_SOURCE\nPASS MISSING_REVIEW_COMPARATOR\nPASS null element rejected before sort\nPASS sorted result immutable\nPASS source mutation does not change sorted snapshot\nPASS image descending and ID tie-break\nPASS ascending ID on equal image count\nPASS large byte counts descending\nPASS large-byte sign symmetry\nPASS ascending ID on equal bytes\nPASS comparison equality not object equality\nPASS zero comparison retains distinct entries\nPASS representative transitivity\nPASS actual manifest image order\nPASS sort before paginate\nPASS registry insertion order unchanged\nPASS registry values unchanged\nPASS actual fixture byte ranking\n26 checks passed\n=== com.atsj.survey.service.FilteredViewsTest ===\nPASS consumer predicate, encounter order and duplicates\nPASS source unchanged\nPASS shallow snapshot independent of source edit\nPASS immutable result\nPASS empty source\nPASS none match\nPASS all match\nPASS MISSING_FILTER_SOURCE\nPASS MISSING_FILTER_RULE\nPASS null element rejected before callbacks\nPASS rule evaluated once per item in encounter order\nPASS callback failure propagates\nPASS lambda and anonymous class same result\nPASS Comparable is also a functional interface\nPASS inclusive image minimum\nPASS inclusive byte minimum\nPASS zero minima valid\nPASS long boundary\nPASS NEGATIVE_IMAGE_MINIMUM\nPASS NEGATIVE_BYTE_MINIMUM\nPASS EMPTY_ID_PREFIX\nPASS EMPTY_ID_PREFIX\nPASS exact UTF-8 case-sensitive prefix\nPASS AND requires both rules\nPASS OR admits either rule\nPASS NOT complements composite\nPASS AND skips right on false\nPASS OR skips right on true\nPASS AND evaluates right on true\nPASS OR evaluates right on false\nPASS factory captures original parameter value\nPASS actual manifest preserves matching encounter order\nPASS filter then sort then paginate\nPASS second page exhausts matching total\nPASS empty filtered page\nPASS registry unchanged\n36 checks passed\n=== com.atsj.survey.service.SurveyStreamReviewTest ===\nPASS global filter-sort and duplicate preservation\nPASS stream and loop parity\nPASS source unchanged\nPASS unmodifiable stream list\nPASS result unaffected by later source replacement\nPASS sort before limit and map ID\nPASS zero preview limit\nPASS oversized preview retains all matches\nPASS alternate byte ranking\nPASS consumer variance and stable equal keys\nPASS empty ranked source\nPASS empty preview\nPASS first encounter not highest ranked\nPASS no match Optional empty\nPASS empty source fallback\nPASS findFirst short-circuits before later element\nPASS independent fresh pipelines\nPASS MISSING_STREAM_SOURCE\nPASS MISSING_STREAM_RULE\nPASS MISSING_STREAM_ORDER\nPASS NEGATIVE_STREAM_LIMIT\nPASS snapshot rejects null before short circuit\nPASS callback failure propagates\nPASS filter even then double\nPASS natural ascending stream sort\nPASS descending top three\nPASS actual manifest loop parity\nPASS actual ranked page total\nPASS actual second page\nPASS actual top ID projection\nPASS actual first matching ID\nPASS actual Unicode ID projection\nPASS actual empty ranked page\nPASS registry unchanged\n34 checks passed\n=== com.atsj.survey.service.SurveyNumericReviewTest ===\nPASS record count not image count\nPASS exact image total\nPASS exact byte total\nPASS minimum image count\nPASS maximum image count\nPASS average images per survey\nPASS unweighted mean per-survey ratio\nPASS weighted mean bytes per image\nPASS predicate applied once per record in encounter order\nPASS source unchanged\nPASS summary survives source changes\nPASS filter before reductions\nPASS one match extrema\nPASS single record average\nPASS duplicate occurrences counted\nPASS consumer variance\nPASS zero identities for no matches\nPASS empty extrema not zero\nPASS empty averages not fabricated\nPASS empty input\nPASS valid zero bytes differs from absence\nPASS widen image counts before addition\nPASS exact long upper boundary\nPASS int maximum remains representable\nPASS primitive average over widened sum\nPASS long byte overflow rejected\nPASS MISSING_NUMERIC_SOURCE\nPASS MISSING_NUMERIC_RULE\nPASS null entry rejected before predicate\nPASS callback exception propagated\nPASS int sum wrap demonstration\nPASS long sum wrap demonstration\nPASS practice exact whole sum\nPASS practice odd sum\nPASS practice even sum\nPASS practice odd square sum\nPASS actual full manifest totals\nPASS actual selected totals\nPASS actual selected extrema and average\nPASS actual byte averages\nPASS actual registry and old report unchanged\n41 checks passed\n=== com.atsj.survey.service.SurveyGroupedReviewTest ===\nPASS 9 is small\nPASS 10 is medium\nPASS 19 is medium\nPASS 20 is large\nPASS enum declaration order not encounter order\nPASS small totals\nPASS medium totals\nPASS large totals\nPASS group unweighted ratio\nPASS group weighted ratio\nPASS one filter visit per occurrence\nPASS source unchanged\nPASS summary independent of later source change\nPASS group result immutable\nPASS no matching groups\nPASS empty source has no bands\nPASS missing small key after filtering\nPASS duplicate occurrences retained\nPASS both keys in explicit order\nPASS false retains rejected records\nPASS true retains matching records\nPASS partition predicate once per occurrence\nPASS partition immutable\nPASS empty partition has both zero summaries\nPASS empty partition optional metrics absent\nPASS all match still has false key\nPASS none match still has true key\nPASS predicate supertype accepted\nPASS overflow within band rejected\nPASS overflow within partition rejected\nPASS separate representable groups even when global byte total overflows\nPASS null grouping source rejected\nPASS null partition predicate rejected\nPASS null entry rejected\nPASS no callback before snapshot validation\nPASS partition callback exception propagated\nPASS toMap rejects colliding keys\nPASS group words by length without dropping values\nPASS downstream counting counts elements in each key\nPASS manifest small\nPASS manifest medium\nPASS manifest large\nPASS manifest below threshold\nPASS manifest at or above threshold\nPASS registry and old inventory unchanged\n45 checks passed\n=== com.atsj.survey.service.SurveyMapReviewTest ===\nPASS index preserves encountered keys\nPASS index retains original immutable value\nPASS identifier lookup is exact\nPASS absent ID\nPASS empty index\nPASS index immutable\nPASS index leaves source unchanged\nPASS index owns its mapping snapshot\nPASS identical duplicate rejected\nPASS conflicting duplicate diagnostic\nPASS representatives use enum order\nPASS larger count wins, first tie retained\nPASS reverse tie retains new first\nPASS smaller later candidate cannot replace winner\nPASS other bands unaffected\nPASS absent bands not manufactured\nPASS empty representatives\nPASS representative map immutable\nPASS representatives leave source unchanged\nPASS representatives own snapshot\nPASS group keys in enum order\nPASS nested IDs preserve order and repetitions\nPASS other band projected\nPASS absent band omitted\nPASS empty grouped map\nPASS outer group map immutable\nPASS nested list immutable\nPASS grouping leaves source unchanged\nPASS grouped IDs own snapshot\nPASS null index source rejected\nPASS null representative source rejected\nPASS null grouped source rejected\nPASS null index element rejected\nPASS null representative element rejected\nPASS null group element rejected\nPASS manifest index parity\nPASS accepted first duplicate remains\nPASS manifest small representative\nPASS manifest medium representative\nPASS manifest large representative\nPASS manifest small IDs retain both records\nPASS grouped ID count equals accepted count\nPASS registry unchanged\n43 checks passed\n=== AcceptedSurveyTest ===\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\n=== BatchSubmissionTest ===\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\n=== FullSurveyBatchTest ===\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\n=== RoutePolicyTest ===\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\n=== SubmissionTest ===\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\n=== SurveyBatchTest ===\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\n=== SurveyValidationTest ===\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\n=== TypedSubmissionTest ===\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nAll configured test entry points completed successfully.\nmkdir -p build/dist\njava -m jdk.jartool/sun.tools.jar.Main --create --file \"build/dist/atsj-manifest.jar\" --main-class \"com.atsj.survey.cli.ManifestImportDemo\" -C build/packaged/main .\nPackaged build/dist/atsj-manifest.jar"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D025-A19": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Line 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OrderedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Natural IDs=[SUR-1601, SUR-1602, SUR-1603, SUR-తెలుగు]\nImage-ranked top=[SUR-1601, SUR-1602] Next=2\nImage-ranked rest=[SUR-తెలుగు, SUR-1603]\nByte-ranked IDs=[SUR-1601, SUR-1602, SUR-తెలుగు, SUR-1603]\nOriginal order=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.FilteredReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "AND IDs=[SUR-1602, SUR-1601]\nOR IDs=[SUR-1602, SUR-1601, SUR-తెలుగు]\nNOT IDs=[SUR-1603, SUR-తెలుగు]\nPrefix IDs=[SUR-తెలుగు]\nFiltered ranked first=[SUR-1601] Total=2 Next=1\nFiltered ranked second=[SUR-1602] Has next=false\nEmpty total=0\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.StreamReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Stream ranked IDs=[SUR-1601, SUR-1602]\nPage one=[SUR-1601] Total=2 Next=1\nPage two=[SUR-1602] Has next=false\nTop ID=[SUR-1601]\nFirst encountered=SUR-1602\nMissing match=<none>\nLoop parity=true\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.NumericReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "All Surveys=4 Images=37 Bytes=370\nAll Min=3 Max=20 AvgImages=9.25\nAll MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nFiltered Surveys=2 Images=30 Bytes=300\nFiltered Min=10 Max=20 AvgImages=15.00\nFiltered MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nEmpty Surveys=0 Images=0 Bytes=0\nEmpty Min=<none> Max=<none> AvgImages=<none>\nEmpty MeanSurveyBytesPerImage=<none> WeightedBytesPerImage=<none>\nLoop parity=true\nRegistry unchanged=true Surveys=4"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.GroupedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "SMALL Surveys=2 Images=7 Bytes=70\nMEDIUM Surveys=1 Images=10 Bytes=100\nLARGE Surveys=1 Images=20 Bytes=200\nAtLeast10=false Surveys=2 Images=7 Bytes=70\nAtLeast10=true Surveys=2 Images=30 Bytes=300\nFiltered bands=[MEDIUM, LARGE]\nEmpty=false Surveys=0 Images=0 Bytes=0\nEmpty=true Surveys=0 Images=0 Bytes=0\nGroup parity=true\nPartition parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.MapReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Index keys=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nSUR-1602 images=10\nMissing ID=null\nSMALL representative=SUR-తెలుగు\nMEDIUM representative=SUR-1602\nLARGE representative=SUR-1601\nSMALL IDs=[SUR-1603, SUR-తెలుగు]\nMEDIUM IDs=[SUR-1602]\nLARGE IDs=[SUR-1601]\nIndex parity=true\nGrouped ID count=4\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "sh ../day-018/setup/11-verify-archive.sh"
    ],
    [
      "output",
      "Artifact exists and is nonempty\ncom/atsj/survey/cli/ManifestImportDemo.class\nMain-Class: com.atsj.survey.cli.ManifestImportDemo\nExact production class set: 50\nNo extra non-class payload (no Java source or TSV fixture)"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D026-A03": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "mkdir -p build/optional-probe"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/optional-probe packaged/fixtures/optional/UnsafeOptionalProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/optional-probe UnsafeOptionalProbe"
    ],
    [
      "output",
      "Legacy lookup=null\nException in thread \"main\" java.lang.NullPointerException\n\tat java.base/java.util.Objects.requireNonNull(Objects.java:233)\n\tat java.base/java.util.Optional.of(Optional.java:113)\n\tat UnsafeOptionalProbe.main(UnsafeOptionalProbe.java:10)"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D026-A06": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "make compile JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 51 packaged production sources\nCompiling 15 packaged test sources\nCompiling 45 historical sources"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "mkdir -p build/optional-probe"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/optional-probe packaged/fixtures/optional/SafeOptionalProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/optional-probe SafeOptionalProbe"
    ],
    [
      "output",
      "Legacy lookup=null\nPresent=false\nDisplay=<none>"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D026-A10": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d build/optional-probe packaged/fixtures/optional/FallbackEvaluationProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/optional-probe FallbackEvaluationProbe"
    ],
    [
      "output",
      "orElse=SUR-1602 calls=1\norElseGet=SUR-1602 calls=0\nempty orElseGet=Unavailable calls=1"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D026-A12": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.OptionalReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 10"
    ],
    [
      "output",
      "Preferred present=true\nSelected ID=SUR-1602\nSelected images=10\nFirst eligible ID=SUR-1602\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.OptionalReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Preferred present=true\nSelected ID=SUR-1601\nSelected images=20\nFirst eligible ID=SUR-1601\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.OptionalReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 21"
    ],
    [
      "output",
      "Preferred present=true\nSelected ID=<none>\nSelected images=<none>\nFirst eligible ID=<none>\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.OptionalReviewDemo packaged/fixtures/manifest/header-only.tsv SUR-1602 SUR-1601 1"
    ],
    [
      "output",
      "Preferred present=false\nSelected ID=<none>\nSelected images=<none>\nFirst eligible ID=<none>\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D026-A19": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/packaged/test com.atsj.survey.service.SurveyOptionalReviewTest"
    ],
    [
      "output",
      "PASS present survey wraps original value\nPASS exact case-sensitive absent lookup\nPASS missing survey returns empty\nPASS legacy null API unchanged\nPASS required existing survey\nPASS required lookup reports named missing error\nPASS of rejects null\nPASS ofNullable turns null into empty\nPASS unchecked empty get fails\nPASS eligible preferred wins\nPASS fallback lookup and predicate remain lazy\nPASS missing preferred uses fallback\nPASS empty preferred skips predicate\nPASS ineligible preferred uses eligible fallback\nPASS fallback read after preferred rejection\nPASS both ineligible gives empty\nPASS both missing gives empty\nPASS same ineligible ID gives empty\nPASS same ID evaluated once\nPASS selection does not mutate registry\nPASS missing store rejected\nPASS blank ID rejected\nPASS null ID rejected\nPASS invalid fallback rejected even when primary present\nPASS null filter rejected\nPASS null choice filter rejected\nPASS invalid requests do not read store\nPASS store failure propagates without fallback\nPASS predicate failure propagates without fallback\nPASS orElse evaluates argument eagerly\nPASS orElseGet skips present fallback\nPASS orElseGet evaluates empty fallback once\nPASS map transforms present value\nPASS map skips empty value\nPASS filter skips empty value\nPASS map null result becomes empty\nPASS flatMap composes optional result\nPASS flatMap callback must return Optional\nPASS manifest preferred choice\nPASS manifest fallback choice\nPASS manifest no eligible selection\nPASS stream ID flatMaps to survey\nPASS empty stream selection remains empty\nPASS manifest registry unchanged\n44 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D026-A20": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "make package JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAR='java -m jdk.jartool/sun.tools.jar.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 51 packaged production sources\nCompiling 15 packaged test sources\nCompiling 45 historical sources\n=== com.atsj.survey.service.ManifestImportTest ===\nPASS ID preserved; numeric whitespace stripped\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_ID\nPASS parser rejects INVALID_COUNT\nPASS parser rejects INVALID_BYTES\nPASS parser rejects INVALID_LATITUDE\nPASS parser rejects INVALID_LONGITUDE\nPASS mixed summary counts\nPASS physical line numbers include header\nPASS duplicate row rejected\nPASS trailing field correctly classified\nPASS blank physical row rejected\nPASS duplicate never overwrites accepted value\nPASS accepted records retain input order\nPASS UTF-8 ID decoded\nPASS inventory includes accepted records only\nPASS immutable outcome list\nPASS repeat import is insert-only\nPASS header-only manifest\nPASS bad header fails before writes\nPASS empty file must have header\nPASS missing file propagates IOException without writes\nPASS invalid UTF-8 propagates file-level IOException\nPASS null path rejected\nPASS null dependency rejected\nPASS late read failure propagates\nPASS successful earlier write remains after I/O failure\nPASS borrowed reader not closed by importer\nPASS try-with-resources owner closes reader after failure\n33 checks passed\n=== com.atsj.survey.service.ManifestParserProbe ===\nTrailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true\n=== com.atsj.survey.service.SurveyInterfaceTest ===\nPASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed\n=== com.atsj.survey.service.SurveyUpdateEqualityTest ===\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\n=== com.atsj.survey.service.SurveyRegistryTest ===\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\n=== com.atsj.survey.service.RoutingServiceTest ===\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\n=== com.atsj.survey.service.ExternalIntakeServiceTest ===\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\n=== com.atsj.survey.service.PageTest ===\nPASS first page order\nPASS first page metadata\nPASS first page next offset\nPASS partial final page\nPASS final page boundary\nPASS offset at total\nPASS empty source\nPASS overflow-safe large limit\nPASS INVALID_PAGE_OFFSET offset=-1 limit=2\nPASS INVALID_PAGE_OFFSET offset=5 limit=2\nPASS INVALID_PAGE_LIMIT offset=0 limit=0\nPASS INVALID_PAGE_LIMIT offset=0 limit=-1\nPASS MISSING_PAGE_SOURCE offset=0 limit=1\nPASS source mutation does not alter page\nPASS immutable page items\nPASS selected null element rejected\nPASS null outside selected slice not scanned\nPASS producer wildcard and typed reads\nPASS accepted survey page\nPASS row outcome page\nPASS review does not mutate registry\n21 checks passed\n=== com.atsj.survey.service.OrderedViewsTest ===\nPASS natural comparable order and duplicates\nPASS original source not sorted\nPASS explicit comparator overrides natural order\nPASS equal comparison preserves stable source order\nPASS inherited supertype comparable bound\nPASS supertype comparator consumes subtype values\nPASS empty source\nPASS single element\nPASS MISSING_REVIEW_SOURCE\nPASS MISSING_REVIEW_COMPARATOR\nPASS null element rejected before sort\nPASS sorted result immutable\nPASS source mutation does not change sorted snapshot\nPASS image descending and ID tie-break\nPASS ascending ID on equal image count\nPASS large byte counts descending\nPASS large-byte sign symmetry\nPASS ascending ID on equal bytes\nPASS comparison equality not object equality\nPASS zero comparison retains distinct entries\nPASS representative transitivity\nPASS actual manifest image order\nPASS sort before paginate\nPASS registry insertion order unchanged\nPASS registry values unchanged\nPASS actual fixture byte ranking\n26 checks passed\n=== com.atsj.survey.service.FilteredViewsTest ===\nPASS consumer predicate, encounter order and duplicates\nPASS source unchanged\nPASS shallow snapshot independent of source edit\nPASS immutable result\nPASS empty source\nPASS none match\nPASS all match\nPASS MISSING_FILTER_SOURCE\nPASS MISSING_FILTER_RULE\nPASS null element rejected before callbacks\nPASS rule evaluated once per item in encounter order\nPASS callback failure propagates\nPASS lambda and anonymous class same result\nPASS Comparable is also a functional interface\nPASS inclusive image minimum\nPASS inclusive byte minimum\nPASS zero minima valid\nPASS long boundary\nPASS NEGATIVE_IMAGE_MINIMUM\nPASS NEGATIVE_BYTE_MINIMUM\nPASS EMPTY_ID_PREFIX\nPASS EMPTY_ID_PREFIX\nPASS exact UTF-8 case-sensitive prefix\nPASS AND requires both rules\nPASS OR admits either rule\nPASS NOT complements composite\nPASS AND skips right on false\nPASS OR skips right on true\nPASS AND evaluates right on true\nPASS OR evaluates right on false\nPASS factory captures original parameter value\nPASS actual manifest preserves matching encounter order\nPASS filter then sort then paginate\nPASS second page exhausts matching total\nPASS empty filtered page\nPASS registry unchanged\n36 checks passed\n=== com.atsj.survey.service.SurveyStreamReviewTest ===\nPASS global filter-sort and duplicate preservation\nPASS stream and loop parity\nPASS source unchanged\nPASS unmodifiable stream list\nPASS result unaffected by later source replacement\nPASS sort before limit and map ID\nPASS zero preview limit\nPASS oversized preview retains all matches\nPASS alternate byte ranking\nPASS consumer variance and stable equal keys\nPASS empty ranked source\nPASS empty preview\nPASS first encounter not highest ranked\nPASS no match Optional empty\nPASS empty source fallback\nPASS findFirst short-circuits before later element\nPASS independent fresh pipelines\nPASS MISSING_STREAM_SOURCE\nPASS MISSING_STREAM_RULE\nPASS MISSING_STREAM_ORDER\nPASS NEGATIVE_STREAM_LIMIT\nPASS snapshot rejects null before short circuit\nPASS callback failure propagates\nPASS filter even then double\nPASS natural ascending stream sort\nPASS descending top three\nPASS actual manifest loop parity\nPASS actual ranked page total\nPASS actual second page\nPASS actual top ID projection\nPASS actual first matching ID\nPASS actual Unicode ID projection\nPASS actual empty ranked page\nPASS registry unchanged\n34 checks passed\n=== com.atsj.survey.service.SurveyNumericReviewTest ===\nPASS record count not image count\nPASS exact image total\nPASS exact byte total\nPASS minimum image count\nPASS maximum image count\nPASS average images per survey\nPASS unweighted mean per-survey ratio\nPASS weighted mean bytes per image\nPASS predicate applied once per record in encounter order\nPASS source unchanged\nPASS summary survives source changes\nPASS filter before reductions\nPASS one match extrema\nPASS single record average\nPASS duplicate occurrences counted\nPASS consumer variance\nPASS zero identities for no matches\nPASS empty extrema not zero\nPASS empty averages not fabricated\nPASS empty input\nPASS valid zero bytes differs from absence\nPASS widen image counts before addition\nPASS exact long upper boundary\nPASS int maximum remains representable\nPASS primitive average over widened sum\nPASS long byte overflow rejected\nPASS MISSING_NUMERIC_SOURCE\nPASS MISSING_NUMERIC_RULE\nPASS null entry rejected before predicate\nPASS callback exception propagated\nPASS int sum wrap demonstration\nPASS long sum wrap demonstration\nPASS practice exact whole sum\nPASS practice odd sum\nPASS practice even sum\nPASS practice odd square sum\nPASS actual full manifest totals\nPASS actual selected totals\nPASS actual selected extrema and average\nPASS actual byte averages\nPASS actual registry and old report unchanged\n41 checks passed\n=== com.atsj.survey.service.SurveyGroupedReviewTest ===\nPASS 9 is small\nPASS 10 is medium\nPASS 19 is medium\nPASS 20 is large\nPASS enum declaration order not encounter order\nPASS small totals\nPASS medium totals\nPASS large totals\nPASS group unweighted ratio\nPASS group weighted ratio\nPASS one filter visit per occurrence\nPASS source unchanged\nPASS summary independent of later source change\nPASS group result immutable\nPASS no matching groups\nPASS empty source has no bands\nPASS missing small key after filtering\nPASS duplicate occurrences retained\nPASS both keys in explicit order\nPASS false retains rejected records\nPASS true retains matching records\nPASS partition predicate once per occurrence\nPASS partition immutable\nPASS empty partition has both zero summaries\nPASS empty partition optional metrics absent\nPASS all match still has false key\nPASS none match still has true key\nPASS predicate supertype accepted\nPASS overflow within band rejected\nPASS overflow within partition rejected\nPASS separate representable groups even when global byte total overflows\nPASS null grouping source rejected\nPASS null partition predicate rejected\nPASS null entry rejected\nPASS no callback before snapshot validation\nPASS partition callback exception propagated\nPASS toMap rejects colliding keys\nPASS group words by length without dropping values\nPASS downstream counting counts elements in each key\nPASS manifest small\nPASS manifest medium\nPASS manifest large\nPASS manifest below threshold\nPASS manifest at or above threshold\nPASS registry and old inventory unchanged\n45 checks passed\n=== com.atsj.survey.service.SurveyMapReviewTest ===\nPASS index preserves encountered keys\nPASS index retains original immutable value\nPASS identifier lookup is exact\nPASS absent ID\nPASS empty index\nPASS index immutable\nPASS index leaves source unchanged\nPASS index owns its mapping snapshot\nPASS identical duplicate rejected\nPASS conflicting duplicate diagnostic\nPASS representatives use enum order\nPASS larger count wins, first tie retained\nPASS reverse tie retains new first\nPASS smaller later candidate cannot replace winner\nPASS other bands unaffected\nPASS absent bands not manufactured\nPASS empty representatives\nPASS representative map immutable\nPASS representatives leave source unchanged\nPASS representatives own snapshot\nPASS group keys in enum order\nPASS nested IDs preserve order and repetitions\nPASS other band projected\nPASS absent band omitted\nPASS empty grouped map\nPASS outer group map immutable\nPASS nested list immutable\nPASS grouping leaves source unchanged\nPASS grouped IDs own snapshot\nPASS null index source rejected\nPASS null representative source rejected\nPASS null grouped source rejected\nPASS null index element rejected\nPASS null representative element rejected\nPASS null group element rejected\nPASS manifest index parity\nPASS accepted first duplicate remains\nPASS manifest small representative\nPASS manifest medium representative\nPASS manifest large representative\nPASS manifest small IDs retain both records\nPASS grouped ID count equals accepted count\nPASS registry unchanged\n43 checks passed\n=== com.atsj.survey.service.SurveyOptionalReviewTest ===\nPASS present survey wraps original value\nPASS exact case-sensitive absent lookup\nPASS missing survey returns empty\nPASS legacy null API unchanged\nPASS required existing survey\nPASS required lookup reports named missing error\nPASS of rejects null\nPASS ofNullable turns null into empty\nPASS unchecked empty get fails\nPASS eligible preferred wins\nPASS fallback lookup and predicate remain lazy\nPASS missing preferred uses fallback\nPASS empty preferred skips predicate\nPASS ineligible preferred uses eligible fallback\nPASS fallback read after preferred rejection\nPASS both ineligible gives empty\nPASS both missing gives empty\nPASS same ineligible ID gives empty\nPASS same ID evaluated once\nPASS selection does not mutate registry\nPASS missing store rejected\nPASS blank ID rejected\nPASS null ID rejected\nPASS invalid fallback rejected even when primary present\nPASS null filter rejected\nPASS null choice filter rejected\nPASS invalid requests do not read store\nPASS store failure propagates without fallback\nPASS predicate failure propagates without fallback\nPASS orElse evaluates argument eagerly\nPASS orElseGet skips present fallback\nPASS orElseGet evaluates empty fallback once\nPASS map transforms present value\nPASS map skips empty value\nPASS filter skips empty value\nPASS map null result becomes empty\nPASS flatMap composes optional result\nPASS flatMap callback must return Optional\nPASS manifest preferred choice\nPASS manifest fallback choice\nPASS manifest no eligible selection\nPASS stream ID flatMaps to survey\nPASS empty stream selection remains empty\nPASS manifest registry unchanged\n44 checks passed\n=== AcceptedSurveyTest ===\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\n=== BatchSubmissionTest ===\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\n=== FullSurveyBatchTest ===\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\n=== RoutePolicyTest ===\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\n=== SubmissionTest ===\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\n=== SurveyBatchTest ===\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\n=== SurveyValidationTest ===\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\n=== TypedSubmissionTest ===\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nAll configured test entry points completed successfully.\nmkdir -p build/dist\njava -m jdk.jartool/sun.tools.jar.Main --create --file \"build/dist/atsj-manifest.jar\" --main-class \"com.atsj.survey.cli.ManifestImportDemo\" -C build/packaged/main .\nPackaged build/dist/atsj-manifest.jar"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D026-A21": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Line 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OrderedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Natural IDs=[SUR-1601, SUR-1602, SUR-1603, SUR-తెలుగు]\nImage-ranked top=[SUR-1601, SUR-1602] Next=2\nImage-ranked rest=[SUR-తెలుగు, SUR-1603]\nByte-ranked IDs=[SUR-1601, SUR-1602, SUR-తెలుగు, SUR-1603]\nOriginal order=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.FilteredReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "AND IDs=[SUR-1602, SUR-1601]\nOR IDs=[SUR-1602, SUR-1601, SUR-తెలుగు]\nNOT IDs=[SUR-1603, SUR-తెలుగు]\nPrefix IDs=[SUR-తెలుగు]\nFiltered ranked first=[SUR-1601] Total=2 Next=1\nFiltered ranked second=[SUR-1602] Has next=false\nEmpty total=0\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.StreamReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Stream ranked IDs=[SUR-1601, SUR-1602]\nPage one=[SUR-1601] Total=2 Next=1\nPage two=[SUR-1602] Has next=false\nTop ID=[SUR-1601]\nFirst encountered=SUR-1602\nMissing match=<none>\nLoop parity=true\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.NumericReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "All Surveys=4 Images=37 Bytes=370\nAll Min=3 Max=20 AvgImages=9.25\nAll MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nFiltered Surveys=2 Images=30 Bytes=300\nFiltered Min=10 Max=20 AvgImages=15.00\nFiltered MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nEmpty Surveys=0 Images=0 Bytes=0\nEmpty Min=<none> Max=<none> AvgImages=<none>\nEmpty MeanSurveyBytesPerImage=<none> WeightedBytesPerImage=<none>\nLoop parity=true\nRegistry unchanged=true Surveys=4"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.GroupedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "SMALL Surveys=2 Images=7 Bytes=70\nMEDIUM Surveys=1 Images=10 Bytes=100\nLARGE Surveys=1 Images=20 Bytes=200\nAtLeast10=false Surveys=2 Images=7 Bytes=70\nAtLeast10=true Surveys=2 Images=30 Bytes=300\nFiltered bands=[MEDIUM, LARGE]\nEmpty=false Surveys=0 Images=0 Bytes=0\nEmpty=true Surveys=0 Images=0 Bytes=0\nGroup parity=true\nPartition parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.MapReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Index keys=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nSUR-1602 images=10\nMissing ID=null\nSMALL representative=SUR-తెలుగు\nMEDIUM representative=SUR-1602\nLARGE representative=SUR-1601\nSMALL IDs=[SUR-1603, SUR-తెలుగు]\nMEDIUM IDs=[SUR-1602]\nLARGE IDs=[SUR-1601]\nIndex parity=true\nGrouped ID count=4\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OptionalReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Preferred present=true\nSelected ID=SUR-1601\nSelected images=20\nFirst eligible ID=SUR-1601\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "sh ../day-018/setup/11-verify-archive.sh"
    ],
    [
      "output",
      "Artifact exists and is nonempty\ncom/atsj/survey/cli/ManifestImportDemo.class\nMain-Class: com.atsj.survey.cli.ManifestImportDemo\nExact production class set: 52\nNo extra non-class payload (no Java source or TSV fixture)"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D027-A04": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/SurveyReviewValue.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "mkdir -p build/record-probe"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/record-probe packaged/fixtures/records/RecordValueProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/record-probe RecordValueProbe"
    ],
    [
      "output",
      "Accessors=SUR-1602,10,100\nSame reference=false\nSame value=true\nEqual hash=true\nChanged value equal=false\nDistinct values=2\nDisplay=SurveyReviewValue[id=SUR-1602, images=10, bytes=100]"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D027-A06": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d build/record-probe packaged/fixtures/records/UnsafeRecordProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/record-probe UnsafeRecordProbe"
    ],
    [
      "output",
      "Before=[SUR-1602]\nAfter=[SUR-1602, SUR-MUTATED]\nException in thread \"main\" java.lang.AssertionError: Record retained mutable list alias\n\tat UnsafeRecordProbe.main(UnsafeRecordProbe.java:14)"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D027-A09": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/SurveyReviewReport.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/record-probe packaged/fixtures/records/SafeRecordProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/record-probe SafeRecordProbe"
    ],
    [
      "output",
      "Before=[SUR-1602]\nAfter=[SUR-1602]\nAccessor mutation rejected=UnsupportedOperationException"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D027-A13": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/SurveyRecordReview.java packaged/src/main/java/com/atsj/survey/cli/RecordReviewDemo.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.RecordReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 10"
    ],
    [
      "output",
      "Selected=SurveyReviewValue[id=SUR-1602, images=10, bytes=100]\nRanked IDs=[SUR-1601, SUR-1602]\nFirst ranked=SUR-1601\nReport size=2\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.RecordReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Selected=SurveyReviewValue[id=SUR-1601, images=20, bytes=200]\nRanked IDs=[SUR-1601]\nFirst ranked=SUR-1601\nReport size=1\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.RecordReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 21"
    ],
    [
      "output",
      "Selected=<none>\nRanked IDs=[]\nFirst ranked=<none>\nReport size=0\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.RecordReviewDemo packaged/fixtures/manifest/header-only.tsv SUR-1602 SUR-1601 0"
    ],
    [
      "output",
      "Selected=<none>\nRanked IDs=[]\nFirst ranked=<none>\nReport size=0\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D027-A19": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/test packaged/src/test/java/com/atsj/survey/service/SurveyRecordReviewTest.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/packaged/test com.atsj.survey.service.SurveyRecordReviewTest"
    ],
    [
      "output",
      "PASS record component accessors\nPASS distinct references with equal record values\nPASS equal records have equal hash\nPASS ID participates in value equality\nPASS images participate in value equality\nPASS bytes participate in value equality\nPASS equal values deduplicate in hash set\nPASS generated display names and values\nPASS domain projection matches direct value\nPASS projection equality deliberately excludes coordinates\nPASS zero bytes are permitted\nPASS null ID rejected\nPASS blank ID rejected\nPASS zero images rejected\nPASS negative images rejected\nPASS negative bytes rejected\nPASS null domain projection rejected\nPASS constructor copies mutable input\nPASS ID projection retains order\nPASS size and first value\nPASS record hash remains stable after source mutation\nPASS report equality follows ordered component list\nPASS reversed order is a different report\nPASS record list accessor immutable\nPASS derived ID list immutable\nPASS null component list rejected\nPASS null element rejected\nPASS empty report is valid\nPASS empty report has no first value\nPASS eligible preferred mapped\nPASS fallback mapped\nPASS empty selection preserved\nPASS invalid fallback still fails\nPASS rule failure does not become absence\nPASS ranking preserves existing deterministic ties\nPASS projection parity with existing ranking\nPASS review reads do not write registry\nPASS old report remains stable after actual registry update\nPASS fresh selection sees explicit registry update\nPASS no matches returns empty report\nPASS null source rejected by existing stream contract\nPASS null rule rejected by existing stream contract\nPASS null order rejected by existing stream contract\nPASS mixed manifest preferred typed value\nPASS mixed manifest fallback typed value\nPASS mixed manifest ranked IDs\nPASS mixed manifest empty report\nPASS real manifest registry unchanged\n48 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D027-A20": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "make package JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAR='java -m jdk.jartool/sun.tools.jar.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 55 packaged production sources\nCompiling 16 packaged test sources\nCompiling 45 historical sources\n=== com.atsj.survey.service.ManifestImportTest ===\nPASS ID preserved; numeric whitespace stripped\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_ID\nPASS parser rejects INVALID_COUNT\nPASS parser rejects INVALID_BYTES\nPASS parser rejects INVALID_LATITUDE\nPASS parser rejects INVALID_LONGITUDE\nPASS mixed summary counts\nPASS physical line numbers include header\nPASS duplicate row rejected\nPASS trailing field correctly classified\nPASS blank physical row rejected\nPASS duplicate never overwrites accepted value\nPASS accepted records retain input order\nPASS UTF-8 ID decoded\nPASS inventory includes accepted records only\nPASS immutable outcome list\nPASS repeat import is insert-only\nPASS header-only manifest\nPASS bad header fails before writes\nPASS empty file must have header\nPASS missing file propagates IOException without writes\nPASS invalid UTF-8 propagates file-level IOException\nPASS null path rejected\nPASS null dependency rejected\nPASS late read failure propagates\nPASS successful earlier write remains after I/O failure\nPASS borrowed reader not closed by importer\nPASS try-with-resources owner closes reader after failure\n33 checks passed\n=== com.atsj.survey.service.ManifestParserProbe ===\nTrailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true\n=== com.atsj.survey.service.SurveyInterfaceTest ===\nPASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed\n=== com.atsj.survey.service.SurveyUpdateEqualityTest ===\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\n=== com.atsj.survey.service.SurveyRegistryTest ===\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\n=== com.atsj.survey.service.RoutingServiceTest ===\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\n=== com.atsj.survey.service.ExternalIntakeServiceTest ===\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\n=== com.atsj.survey.service.PageTest ===\nPASS first page order\nPASS first page metadata\nPASS first page next offset\nPASS partial final page\nPASS final page boundary\nPASS offset at total\nPASS empty source\nPASS overflow-safe large limit\nPASS INVALID_PAGE_OFFSET offset=-1 limit=2\nPASS INVALID_PAGE_OFFSET offset=5 limit=2\nPASS INVALID_PAGE_LIMIT offset=0 limit=0\nPASS INVALID_PAGE_LIMIT offset=0 limit=-1\nPASS MISSING_PAGE_SOURCE offset=0 limit=1\nPASS source mutation does not alter page\nPASS immutable page items\nPASS selected null element rejected\nPASS null outside selected slice not scanned\nPASS producer wildcard and typed reads\nPASS accepted survey page\nPASS row outcome page\nPASS review does not mutate registry\n21 checks passed\n=== com.atsj.survey.service.OrderedViewsTest ===\nPASS natural comparable order and duplicates\nPASS original source not sorted\nPASS explicit comparator overrides natural order\nPASS equal comparison preserves stable source order\nPASS inherited supertype comparable bound\nPASS supertype comparator consumes subtype values\nPASS empty source\nPASS single element\nPASS MISSING_REVIEW_SOURCE\nPASS MISSING_REVIEW_COMPARATOR\nPASS null element rejected before sort\nPASS sorted result immutable\nPASS source mutation does not change sorted snapshot\nPASS image descending and ID tie-break\nPASS ascending ID on equal image count\nPASS large byte counts descending\nPASS large-byte sign symmetry\nPASS ascending ID on equal bytes\nPASS comparison equality not object equality\nPASS zero comparison retains distinct entries\nPASS representative transitivity\nPASS actual manifest image order\nPASS sort before paginate\nPASS registry insertion order unchanged\nPASS registry values unchanged\nPASS actual fixture byte ranking\n26 checks passed\n=== com.atsj.survey.service.FilteredViewsTest ===\nPASS consumer predicate, encounter order and duplicates\nPASS source unchanged\nPASS shallow snapshot independent of source edit\nPASS immutable result\nPASS empty source\nPASS none match\nPASS all match\nPASS MISSING_FILTER_SOURCE\nPASS MISSING_FILTER_RULE\nPASS null element rejected before callbacks\nPASS rule evaluated once per item in encounter order\nPASS callback failure propagates\nPASS lambda and anonymous class same result\nPASS Comparable is also a functional interface\nPASS inclusive image minimum\nPASS inclusive byte minimum\nPASS zero minima valid\nPASS long boundary\nPASS NEGATIVE_IMAGE_MINIMUM\nPASS NEGATIVE_BYTE_MINIMUM\nPASS EMPTY_ID_PREFIX\nPASS EMPTY_ID_PREFIX\nPASS exact UTF-8 case-sensitive prefix\nPASS AND requires both rules\nPASS OR admits either rule\nPASS NOT complements composite\nPASS AND skips right on false\nPASS OR skips right on true\nPASS AND evaluates right on true\nPASS OR evaluates right on false\nPASS factory captures original parameter value\nPASS actual manifest preserves matching encounter order\nPASS filter then sort then paginate\nPASS second page exhausts matching total\nPASS empty filtered page\nPASS registry unchanged\n36 checks passed\n=== com.atsj.survey.service.SurveyStreamReviewTest ===\nPASS global filter-sort and duplicate preservation\nPASS stream and loop parity\nPASS source unchanged\nPASS unmodifiable stream list\nPASS result unaffected by later source replacement\nPASS sort before limit and map ID\nPASS zero preview limit\nPASS oversized preview retains all matches\nPASS alternate byte ranking\nPASS consumer variance and stable equal keys\nPASS empty ranked source\nPASS empty preview\nPASS first encounter not highest ranked\nPASS no match Optional empty\nPASS empty source fallback\nPASS findFirst short-circuits before later element\nPASS independent fresh pipelines\nPASS MISSING_STREAM_SOURCE\nPASS MISSING_STREAM_RULE\nPASS MISSING_STREAM_ORDER\nPASS NEGATIVE_STREAM_LIMIT\nPASS snapshot rejects null before short circuit\nPASS callback failure propagates\nPASS filter even then double\nPASS natural ascending stream sort\nPASS descending top three\nPASS actual manifest loop parity\nPASS actual ranked page total\nPASS actual second page\nPASS actual top ID projection\nPASS actual first matching ID\nPASS actual Unicode ID projection\nPASS actual empty ranked page\nPASS registry unchanged\n34 checks passed\n=== com.atsj.survey.service.SurveyNumericReviewTest ===\nPASS record count not image count\nPASS exact image total\nPASS exact byte total\nPASS minimum image count\nPASS maximum image count\nPASS average images per survey\nPASS unweighted mean per-survey ratio\nPASS weighted mean bytes per image\nPASS predicate applied once per record in encounter order\nPASS source unchanged\nPASS summary survives source changes\nPASS filter before reductions\nPASS one match extrema\nPASS single record average\nPASS duplicate occurrences counted\nPASS consumer variance\nPASS zero identities for no matches\nPASS empty extrema not zero\nPASS empty averages not fabricated\nPASS empty input\nPASS valid zero bytes differs from absence\nPASS widen image counts before addition\nPASS exact long upper boundary\nPASS int maximum remains representable\nPASS primitive average over widened sum\nPASS long byte overflow rejected\nPASS MISSING_NUMERIC_SOURCE\nPASS MISSING_NUMERIC_RULE\nPASS null entry rejected before predicate\nPASS callback exception propagated\nPASS int sum wrap demonstration\nPASS long sum wrap demonstration\nPASS practice exact whole sum\nPASS practice odd sum\nPASS practice even sum\nPASS practice odd square sum\nPASS actual full manifest totals\nPASS actual selected totals\nPASS actual selected extrema and average\nPASS actual byte averages\nPASS actual registry and old report unchanged\n41 checks passed\n=== com.atsj.survey.service.SurveyGroupedReviewTest ===\nPASS 9 is small\nPASS 10 is medium\nPASS 19 is medium\nPASS 20 is large\nPASS enum declaration order not encounter order\nPASS small totals\nPASS medium totals\nPASS large totals\nPASS group unweighted ratio\nPASS group weighted ratio\nPASS one filter visit per occurrence\nPASS source unchanged\nPASS summary independent of later source change\nPASS group result immutable\nPASS no matching groups\nPASS empty source has no bands\nPASS missing small key after filtering\nPASS duplicate occurrences retained\nPASS both keys in explicit order\nPASS false retains rejected records\nPASS true retains matching records\nPASS partition predicate once per occurrence\nPASS partition immutable\nPASS empty partition has both zero summaries\nPASS empty partition optional metrics absent\nPASS all match still has false key\nPASS none match still has true key\nPASS predicate supertype accepted\nPASS overflow within band rejected\nPASS overflow within partition rejected\nPASS separate representable groups even when global byte total overflows\nPASS null grouping source rejected\nPASS null partition predicate rejected\nPASS null entry rejected\nPASS no callback before snapshot validation\nPASS partition callback exception propagated\nPASS toMap rejects colliding keys\nPASS group words by length without dropping values\nPASS downstream counting counts elements in each key\nPASS manifest small\nPASS manifest medium\nPASS manifest large\nPASS manifest below threshold\nPASS manifest at or above threshold\nPASS registry and old inventory unchanged\n45 checks passed\n=== com.atsj.survey.service.SurveyMapReviewTest ===\nPASS index preserves encountered keys\nPASS index retains original immutable value\nPASS identifier lookup is exact\nPASS absent ID\nPASS empty index\nPASS index immutable\nPASS index leaves source unchanged\nPASS index owns its mapping snapshot\nPASS identical duplicate rejected\nPASS conflicting duplicate diagnostic\nPASS representatives use enum order\nPASS larger count wins, first tie retained\nPASS reverse tie retains new first\nPASS smaller later candidate cannot replace winner\nPASS other bands unaffected\nPASS absent bands not manufactured\nPASS empty representatives\nPASS representative map immutable\nPASS representatives leave source unchanged\nPASS representatives own snapshot\nPASS group keys in enum order\nPASS nested IDs preserve order and repetitions\nPASS other band projected\nPASS absent band omitted\nPASS empty grouped map\nPASS outer group map immutable\nPASS nested list immutable\nPASS grouping leaves source unchanged\nPASS grouped IDs own snapshot\nPASS null index source rejected\nPASS null representative source rejected\nPASS null grouped source rejected\nPASS null index element rejected\nPASS null representative element rejected\nPASS null group element rejected\nPASS manifest index parity\nPASS accepted first duplicate remains\nPASS manifest small representative\nPASS manifest medium representative\nPASS manifest large representative\nPASS manifest small IDs retain both records\nPASS grouped ID count equals accepted count\nPASS registry unchanged\n43 checks passed\n=== com.atsj.survey.service.SurveyOptionalReviewTest ===\nPASS present survey wraps original value\nPASS exact case-sensitive absent lookup\nPASS missing survey returns empty\nPASS legacy null API unchanged\nPASS required existing survey\nPASS required lookup reports named missing error\nPASS of rejects null\nPASS ofNullable turns null into empty\nPASS unchecked empty get fails\nPASS eligible preferred wins\nPASS fallback lookup and predicate remain lazy\nPASS missing preferred uses fallback\nPASS empty preferred skips predicate\nPASS ineligible preferred uses eligible fallback\nPASS fallback read after preferred rejection\nPASS both ineligible gives empty\nPASS both missing gives empty\nPASS same ineligible ID gives empty\nPASS same ID evaluated once\nPASS selection does not mutate registry\nPASS missing store rejected\nPASS blank ID rejected\nPASS null ID rejected\nPASS invalid fallback rejected even when primary present\nPASS null filter rejected\nPASS null choice filter rejected\nPASS invalid requests do not read store\nPASS store failure propagates without fallback\nPASS predicate failure propagates without fallback\nPASS orElse evaluates argument eagerly\nPASS orElseGet skips present fallback\nPASS orElseGet evaluates empty fallback once\nPASS map transforms present value\nPASS map skips empty value\nPASS filter skips empty value\nPASS map null result becomes empty\nPASS flatMap composes optional result\nPASS flatMap callback must return Optional\nPASS manifest preferred choice\nPASS manifest fallback choice\nPASS manifest no eligible selection\nPASS stream ID flatMaps to survey\nPASS empty stream selection remains empty\nPASS manifest registry unchanged\n44 checks passed\n=== com.atsj.survey.service.SurveyRecordReviewTest ===\nPASS record component accessors\nPASS distinct references with equal record values\nPASS equal records have equal hash\nPASS ID participates in value equality\nPASS images participate in value equality\nPASS bytes participate in value equality\nPASS equal values deduplicate in hash set\nPASS generated display names and values\nPASS domain projection matches direct value\nPASS projection equality deliberately excludes coordinates\nPASS zero bytes are permitted\nPASS null ID rejected\nPASS blank ID rejected\nPASS zero images rejected\nPASS negative images rejected\nPASS negative bytes rejected\nPASS null domain projection rejected\nPASS constructor copies mutable input\nPASS ID projection retains order\nPASS size and first value\nPASS record hash remains stable after source mutation\nPASS report equality follows ordered component list\nPASS reversed order is a different report\nPASS record list accessor immutable\nPASS derived ID list immutable\nPASS null component list rejected\nPASS null element rejected\nPASS empty report is valid\nPASS empty report has no first value\nPASS eligible preferred mapped\nPASS fallback mapped\nPASS empty selection preserved\nPASS invalid fallback still fails\nPASS rule failure does not become absence\nPASS ranking preserves existing deterministic ties\nPASS projection parity with existing ranking\nPASS review reads do not write registry\nPASS old report remains stable after actual registry update\nPASS fresh selection sees explicit registry update\nPASS no matches returns empty report\nPASS null source rejected by existing stream contract\nPASS null rule rejected by existing stream contract\nPASS null order rejected by existing stream contract\nPASS mixed manifest preferred typed value\nPASS mixed manifest fallback typed value\nPASS mixed manifest ranked IDs\nPASS mixed manifest empty report\nPASS real manifest registry unchanged\n48 checks passed\n=== AcceptedSurveyTest ===\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\n=== BatchSubmissionTest ===\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\n=== FullSurveyBatchTest ===\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\n=== RoutePolicyTest ===\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\n=== SubmissionTest ===\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\n=== SurveyBatchTest ===\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\n=== SurveyValidationTest ===\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\n=== TypedSubmissionTest ===\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nAll configured test entry points completed successfully.\nmkdir -p build/dist\njava -m jdk.jartool/sun.tools.jar.Main --create --file \"build/dist/atsj-manifest.jar\" --main-class \"com.atsj.survey.cli.ManifestImportDemo\" -C build/packaged/main .\nPackaged build/dist/atsj-manifest.jar"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D027-A21": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Line 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OrderedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Natural IDs=[SUR-1601, SUR-1602, SUR-1603, SUR-తెలుగు]\nImage-ranked top=[SUR-1601, SUR-1602] Next=2\nImage-ranked rest=[SUR-తెలుగు, SUR-1603]\nByte-ranked IDs=[SUR-1601, SUR-1602, SUR-తెలుగు, SUR-1603]\nOriginal order=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.FilteredReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "AND IDs=[SUR-1602, SUR-1601]\nOR IDs=[SUR-1602, SUR-1601, SUR-తెలుగు]\nNOT IDs=[SUR-1603, SUR-తెలుగు]\nPrefix IDs=[SUR-తెలుగు]\nFiltered ranked first=[SUR-1601] Total=2 Next=1\nFiltered ranked second=[SUR-1602] Has next=false\nEmpty total=0\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.StreamReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Stream ranked IDs=[SUR-1601, SUR-1602]\nPage one=[SUR-1601] Total=2 Next=1\nPage two=[SUR-1602] Has next=false\nTop ID=[SUR-1601]\nFirst encountered=SUR-1602\nMissing match=<none>\nLoop parity=true\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.NumericReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "All Surveys=4 Images=37 Bytes=370\nAll Min=3 Max=20 AvgImages=9.25\nAll MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nFiltered Surveys=2 Images=30 Bytes=300\nFiltered Min=10 Max=20 AvgImages=15.00\nFiltered MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nEmpty Surveys=0 Images=0 Bytes=0\nEmpty Min=<none> Max=<none> AvgImages=<none>\nEmpty MeanSurveyBytesPerImage=<none> WeightedBytesPerImage=<none>\nLoop parity=true\nRegistry unchanged=true Surveys=4"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.GroupedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "SMALL Surveys=2 Images=7 Bytes=70\nMEDIUM Surveys=1 Images=10 Bytes=100\nLARGE Surveys=1 Images=20 Bytes=200\nAtLeast10=false Surveys=2 Images=7 Bytes=70\nAtLeast10=true Surveys=2 Images=30 Bytes=300\nFiltered bands=[MEDIUM, LARGE]\nEmpty=false Surveys=0 Images=0 Bytes=0\nEmpty=true Surveys=0 Images=0 Bytes=0\nGroup parity=true\nPartition parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.MapReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Index keys=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nSUR-1602 images=10\nMissing ID=null\nSMALL representative=SUR-తెలుగు\nMEDIUM representative=SUR-1602\nLARGE representative=SUR-1601\nSMALL IDs=[SUR-1603, SUR-తెలుగు]\nMEDIUM IDs=[SUR-1602]\nLARGE IDs=[SUR-1601]\nIndex parity=true\nGrouped ID count=4\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OptionalReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Preferred present=true\nSelected ID=SUR-1601\nSelected images=20\nFirst eligible ID=SUR-1601\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RecordReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Selected=SurveyReviewValue[id=SUR-1601, images=20, bytes=200]\nRanked IDs=[SUR-1601]\nFirst ranked=SUR-1601\nReport size=1\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "sh ../day-018/setup/11-verify-archive.sh"
    ],
    [
      "output",
      "Artifact exists and is nonempty\ncom/atsj/survey/cli/ManifestImportDemo.class\nMain-Class: com.atsj.survey.cli.ManifestImportDemo\nExact production class set: 56\nNo extra non-class payload (no Java source or TSV fixture)"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D028-A04": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/SurveyReviewOutcome.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "mkdir -p build/sealed-probe"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/sealed-probe packaged/fixtures/sealed/UnauthorizedReviewOutcome.java"
    ],
    [
      "output",
      "packaged/fixtures/sealed/UnauthorizedReviewOutcome.java:4: error: class is not allowed to extend sealed class: SurveyReviewOutcome (as it is not listed in its 'permits' clause)\npublic final class UnauthorizedReviewOutcome implements SurveyReviewOutcome {\n             ^\n1 error"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D028-A06": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/sealed-probe packaged/fixtures/sealed/SealedExtensionProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/sealed-probe SealedExtensionProbe"
    ],
    [
      "output",
      "Permitted outcome=Preferred\nFinal branch=ClosedRoute\nOpen branch descendant=LocalRoute"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D028-A09": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/sealed-probe packaged/fixtures/sealed/IncompleteOutcomeSwitch.java"
    ],
    [
      "output",
      "packaged/fixtures/sealed/IncompleteOutcomeSwitch.java:7: error: the switch expression does not cover all possible input values\n        return switch (outcome) {\n               ^\n1 error"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D028-A12": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/SurveyOutcomeReview.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/sealed-probe packaged/fixtures/sealed/OutcomeDispatchProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/sealed-probe OutcomeDispatchProbe"
    ],
    [
      "output",
      "PREFERRED id=SUR-1602 images=10 bytes=100\nBound preferred ID=SUR-1602\nOptional present=true\nFALLBACK id=SUR-1601 images=20 bytes=200\nOptional present=true\nNO_ELIGIBLE preferred=SUR-1602 fallback=SUR-1601\nOptional present=false"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D028-A14": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/cli/OutcomeReviewDemo.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.OutcomeReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 10"
    ],
    [
      "output",
      "Outcome=PREFERRED id=SUR-1602 images=10 bytes=100\nOptional parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.OutcomeReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Outcome=FALLBACK id=SUR-1601 images=20 bytes=200\nOptional parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.OutcomeReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 21"
    ],
    [
      "output",
      "Outcome=NO_ELIGIBLE preferred=SUR-1602 fallback=SUR-1601\nOptional parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.OutcomeReviewDemo packaged/fixtures/manifest/header-only.tsv SUR-1602 SUR-1601 0"
    ],
    [
      "output",
      "Outcome=NO_ELIGIBLE preferred=SUR-1602 fallback=SUR-1601\nOptional parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D028-A19": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/test packaged/src/test/java/com/atsj/survey/service/SurveyOutcomeReviewTest.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/packaged/test com.atsj.survey.service.SurveyOutcomeReviewTest"
    ],
    [
      "output",
      "PASS instanceof binding obtains typed preferred payload\nPASS fallback carries same value type\nPASS empty outcome preserves both input IDs\nPASS variant equality uses record values\nPASS equal payloads with different variants are distinct\nPASS preferred dispatch extracts nested components\nPASS fallback dispatch extracts nested components\nPASS empty dispatch extracts both IDs\nPASS preferred optional bridge\nPASS fallback optional bridge\nPASS empty optional bridge\nPASS preferred rejects null value\nPASS fallback rejects null value\nPASS empty result rejects null preferred\nPASS empty result rejects blank fallback\nPASS formatter rejects null outcome explicitly\nPASS bridge rejects null outcome\nPASS preferred selected when eligible\nPASS preferred selection does not read or evaluate fallback\nPASS missing preferred uses typed fallback\nPASS missing preferred skips rule and reads fallback once\nPASS ineligible preferred classified as fallback\nPASS ineligible preferred and fallback read once each\nPASS both ineligible produce explicit empty variant\nPASS empty result preserves fallback lookup order\nPASS same eligible ID uses preferred variant\nPASS same selected ID read once\nPASS same absent ID produces empty variant\nPASS same missing ID read once\nPASS ID matching remains case sensitive\nPASS typed selection never writes registry\nPASS missing store rejected\nPASS invalid preferred rejected\nPASS invalid fallback rejected before preferred read\nPASS null rule rejected\nPASS all invalid requests rejected before any store read\nPASS store failure propagates unchanged without fallback\nPASS rule failure propagates unchanged without fallback\nPASS real manifest optional parity at 10\nPASS real manifest typed variant at 10\nPASS real manifest optional parity at 15\nPASS real manifest typed variant at 15\nPASS real manifest optional parity at 21\nPASS real manifest typed variant at 21\nPASS real manifest registry unchanged\nPASS header-only manifest produces explicit empty variant\n46 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D028-A20": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "make package JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAR='java -m jdk.jartool/sun.tools.jar.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 58 packaged production sources\nCompiling 17 packaged test sources\nCompiling 45 historical sources\n=== com.atsj.survey.service.ManifestImportTest ===\nPASS ID preserved; numeric whitespace stripped\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_ID\nPASS parser rejects INVALID_COUNT\nPASS parser rejects INVALID_BYTES\nPASS parser rejects INVALID_LATITUDE\nPASS parser rejects INVALID_LONGITUDE\nPASS mixed summary counts\nPASS physical line numbers include header\nPASS duplicate row rejected\nPASS trailing field correctly classified\nPASS blank physical row rejected\nPASS duplicate never overwrites accepted value\nPASS accepted records retain input order\nPASS UTF-8 ID decoded\nPASS inventory includes accepted records only\nPASS immutable outcome list\nPASS repeat import is insert-only\nPASS header-only manifest\nPASS bad header fails before writes\nPASS empty file must have header\nPASS missing file propagates IOException without writes\nPASS invalid UTF-8 propagates file-level IOException\nPASS null path rejected\nPASS null dependency rejected\nPASS late read failure propagates\nPASS successful earlier write remains after I/O failure\nPASS borrowed reader not closed by importer\nPASS try-with-resources owner closes reader after failure\n33 checks passed\n=== com.atsj.survey.service.ManifestParserProbe ===\nTrailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true\n=== com.atsj.survey.service.SurveyInterfaceTest ===\nPASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed\n=== com.atsj.survey.service.SurveyUpdateEqualityTest ===\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\n=== com.atsj.survey.service.SurveyRegistryTest ===\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\n=== com.atsj.survey.service.RoutingServiceTest ===\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\n=== com.atsj.survey.service.ExternalIntakeServiceTest ===\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\n=== com.atsj.survey.service.PageTest ===\nPASS first page order\nPASS first page metadata\nPASS first page next offset\nPASS partial final page\nPASS final page boundary\nPASS offset at total\nPASS empty source\nPASS overflow-safe large limit\nPASS INVALID_PAGE_OFFSET offset=-1 limit=2\nPASS INVALID_PAGE_OFFSET offset=5 limit=2\nPASS INVALID_PAGE_LIMIT offset=0 limit=0\nPASS INVALID_PAGE_LIMIT offset=0 limit=-1\nPASS MISSING_PAGE_SOURCE offset=0 limit=1\nPASS source mutation does not alter page\nPASS immutable page items\nPASS selected null element rejected\nPASS null outside selected slice not scanned\nPASS producer wildcard and typed reads\nPASS accepted survey page\nPASS row outcome page\nPASS review does not mutate registry\n21 checks passed\n=== com.atsj.survey.service.OrderedViewsTest ===\nPASS natural comparable order and duplicates\nPASS original source not sorted\nPASS explicit comparator overrides natural order\nPASS equal comparison preserves stable source order\nPASS inherited supertype comparable bound\nPASS supertype comparator consumes subtype values\nPASS empty source\nPASS single element\nPASS MISSING_REVIEW_SOURCE\nPASS MISSING_REVIEW_COMPARATOR\nPASS null element rejected before sort\nPASS sorted result immutable\nPASS source mutation does not change sorted snapshot\nPASS image descending and ID tie-break\nPASS ascending ID on equal image count\nPASS large byte counts descending\nPASS large-byte sign symmetry\nPASS ascending ID on equal bytes\nPASS comparison equality not object equality\nPASS zero comparison retains distinct entries\nPASS representative transitivity\nPASS actual manifest image order\nPASS sort before paginate\nPASS registry insertion order unchanged\nPASS registry values unchanged\nPASS actual fixture byte ranking\n26 checks passed\n=== com.atsj.survey.service.FilteredViewsTest ===\nPASS consumer predicate, encounter order and duplicates\nPASS source unchanged\nPASS shallow snapshot independent of source edit\nPASS immutable result\nPASS empty source\nPASS none match\nPASS all match\nPASS MISSING_FILTER_SOURCE\nPASS MISSING_FILTER_RULE\nPASS null element rejected before callbacks\nPASS rule evaluated once per item in encounter order\nPASS callback failure propagates\nPASS lambda and anonymous class same result\nPASS Comparable is also a functional interface\nPASS inclusive image minimum\nPASS inclusive byte minimum\nPASS zero minima valid\nPASS long boundary\nPASS NEGATIVE_IMAGE_MINIMUM\nPASS NEGATIVE_BYTE_MINIMUM\nPASS EMPTY_ID_PREFIX\nPASS EMPTY_ID_PREFIX\nPASS exact UTF-8 case-sensitive prefix\nPASS AND requires both rules\nPASS OR admits either rule\nPASS NOT complements composite\nPASS AND skips right on false\nPASS OR skips right on true\nPASS AND evaluates right on true\nPASS OR evaluates right on false\nPASS factory captures original parameter value\nPASS actual manifest preserves matching encounter order\nPASS filter then sort then paginate\nPASS second page exhausts matching total\nPASS empty filtered page\nPASS registry unchanged\n36 checks passed\n=== com.atsj.survey.service.SurveyStreamReviewTest ===\nPASS global filter-sort and duplicate preservation\nPASS stream and loop parity\nPASS source unchanged\nPASS unmodifiable stream list\nPASS result unaffected by later source replacement\nPASS sort before limit and map ID\nPASS zero preview limit\nPASS oversized preview retains all matches\nPASS alternate byte ranking\nPASS consumer variance and stable equal keys\nPASS empty ranked source\nPASS empty preview\nPASS first encounter not highest ranked\nPASS no match Optional empty\nPASS empty source fallback\nPASS findFirst short-circuits before later element\nPASS independent fresh pipelines\nPASS MISSING_STREAM_SOURCE\nPASS MISSING_STREAM_RULE\nPASS MISSING_STREAM_ORDER\nPASS NEGATIVE_STREAM_LIMIT\nPASS snapshot rejects null before short circuit\nPASS callback failure propagates\nPASS filter even then double\nPASS natural ascending stream sort\nPASS descending top three\nPASS actual manifest loop parity\nPASS actual ranked page total\nPASS actual second page\nPASS actual top ID projection\nPASS actual first matching ID\nPASS actual Unicode ID projection\nPASS actual empty ranked page\nPASS registry unchanged\n34 checks passed\n=== com.atsj.survey.service.SurveyNumericReviewTest ===\nPASS record count not image count\nPASS exact image total\nPASS exact byte total\nPASS minimum image count\nPASS maximum image count\nPASS average images per survey\nPASS unweighted mean per-survey ratio\nPASS weighted mean bytes per image\nPASS predicate applied once per record in encounter order\nPASS source unchanged\nPASS summary survives source changes\nPASS filter before reductions\nPASS one match extrema\nPASS single record average\nPASS duplicate occurrences counted\nPASS consumer variance\nPASS zero identities for no matches\nPASS empty extrema not zero\nPASS empty averages not fabricated\nPASS empty input\nPASS valid zero bytes differs from absence\nPASS widen image counts before addition\nPASS exact long upper boundary\nPASS int maximum remains representable\nPASS primitive average over widened sum\nPASS long byte overflow rejected\nPASS MISSING_NUMERIC_SOURCE\nPASS MISSING_NUMERIC_RULE\nPASS null entry rejected before predicate\nPASS callback exception propagated\nPASS int sum wrap demonstration\nPASS long sum wrap demonstration\nPASS practice exact whole sum\nPASS practice odd sum\nPASS practice even sum\nPASS practice odd square sum\nPASS actual full manifest totals\nPASS actual selected totals\nPASS actual selected extrema and average\nPASS actual byte averages\nPASS actual registry and old report unchanged\n41 checks passed\n=== com.atsj.survey.service.SurveyGroupedReviewTest ===\nPASS 9 is small\nPASS 10 is medium\nPASS 19 is medium\nPASS 20 is large\nPASS enum declaration order not encounter order\nPASS small totals\nPASS medium totals\nPASS large totals\nPASS group unweighted ratio\nPASS group weighted ratio\nPASS one filter visit per occurrence\nPASS source unchanged\nPASS summary independent of later source change\nPASS group result immutable\nPASS no matching groups\nPASS empty source has no bands\nPASS missing small key after filtering\nPASS duplicate occurrences retained\nPASS both keys in explicit order\nPASS false retains rejected records\nPASS true retains matching records\nPASS partition predicate once per occurrence\nPASS partition immutable\nPASS empty partition has both zero summaries\nPASS empty partition optional metrics absent\nPASS all match still has false key\nPASS none match still has true key\nPASS predicate supertype accepted\nPASS overflow within band rejected\nPASS overflow within partition rejected\nPASS separate representable groups even when global byte total overflows\nPASS null grouping source rejected\nPASS null partition predicate rejected\nPASS null entry rejected\nPASS no callback before snapshot validation\nPASS partition callback exception propagated\nPASS toMap rejects colliding keys\nPASS group words by length without dropping values\nPASS downstream counting counts elements in each key\nPASS manifest small\nPASS manifest medium\nPASS manifest large\nPASS manifest below threshold\nPASS manifest at or above threshold\nPASS registry and old inventory unchanged\n45 checks passed\n=== com.atsj.survey.service.SurveyMapReviewTest ===\nPASS index preserves encountered keys\nPASS index retains original immutable value\nPASS identifier lookup is exact\nPASS absent ID\nPASS empty index\nPASS index immutable\nPASS index leaves source unchanged\nPASS index owns its mapping snapshot\nPASS identical duplicate rejected\nPASS conflicting duplicate diagnostic\nPASS representatives use enum order\nPASS larger count wins, first tie retained\nPASS reverse tie retains new first\nPASS smaller later candidate cannot replace winner\nPASS other bands unaffected\nPASS absent bands not manufactured\nPASS empty representatives\nPASS representative map immutable\nPASS representatives leave source unchanged\nPASS representatives own snapshot\nPASS group keys in enum order\nPASS nested IDs preserve order and repetitions\nPASS other band projected\nPASS absent band omitted\nPASS empty grouped map\nPASS outer group map immutable\nPASS nested list immutable\nPASS grouping leaves source unchanged\nPASS grouped IDs own snapshot\nPASS null index source rejected\nPASS null representative source rejected\nPASS null grouped source rejected\nPASS null index element rejected\nPASS null representative element rejected\nPASS null group element rejected\nPASS manifest index parity\nPASS accepted first duplicate remains\nPASS manifest small representative\nPASS manifest medium representative\nPASS manifest large representative\nPASS manifest small IDs retain both records\nPASS grouped ID count equals accepted count\nPASS registry unchanged\n43 checks passed\n=== com.atsj.survey.service.SurveyOptionalReviewTest ===\nPASS present survey wraps original value\nPASS exact case-sensitive absent lookup\nPASS missing survey returns empty\nPASS legacy null API unchanged\nPASS required existing survey\nPASS required lookup reports named missing error\nPASS of rejects null\nPASS ofNullable turns null into empty\nPASS unchecked empty get fails\nPASS eligible preferred wins\nPASS fallback lookup and predicate remain lazy\nPASS missing preferred uses fallback\nPASS empty preferred skips predicate\nPASS ineligible preferred uses eligible fallback\nPASS fallback read after preferred rejection\nPASS both ineligible gives empty\nPASS both missing gives empty\nPASS same ineligible ID gives empty\nPASS same ID evaluated once\nPASS selection does not mutate registry\nPASS missing store rejected\nPASS blank ID rejected\nPASS null ID rejected\nPASS invalid fallback rejected even when primary present\nPASS null filter rejected\nPASS null choice filter rejected\nPASS invalid requests do not read store\nPASS store failure propagates without fallback\nPASS predicate failure propagates without fallback\nPASS orElse evaluates argument eagerly\nPASS orElseGet skips present fallback\nPASS orElseGet evaluates empty fallback once\nPASS map transforms present value\nPASS map skips empty value\nPASS filter skips empty value\nPASS map null result becomes empty\nPASS flatMap composes optional result\nPASS flatMap callback must return Optional\nPASS manifest preferred choice\nPASS manifest fallback choice\nPASS manifest no eligible selection\nPASS stream ID flatMaps to survey\nPASS empty stream selection remains empty\nPASS manifest registry unchanged\n44 checks passed\n=== com.atsj.survey.service.SurveyRecordReviewTest ===\nPASS record component accessors\nPASS distinct references with equal record values\nPASS equal records have equal hash\nPASS ID participates in value equality\nPASS images participate in value equality\nPASS bytes participate in value equality\nPASS equal values deduplicate in hash set\nPASS generated display names and values\nPASS domain projection matches direct value\nPASS projection equality deliberately excludes coordinates\nPASS zero bytes are permitted\nPASS null ID rejected\nPASS blank ID rejected\nPASS zero images rejected\nPASS negative images rejected\nPASS negative bytes rejected\nPASS null domain projection rejected\nPASS constructor copies mutable input\nPASS ID projection retains order\nPASS size and first value\nPASS record hash remains stable after source mutation\nPASS report equality follows ordered component list\nPASS reversed order is a different report\nPASS record list accessor immutable\nPASS derived ID list immutable\nPASS null component list rejected\nPASS null element rejected\nPASS empty report is valid\nPASS empty report has no first value\nPASS eligible preferred mapped\nPASS fallback mapped\nPASS empty selection preserved\nPASS invalid fallback still fails\nPASS rule failure does not become absence\nPASS ranking preserves existing deterministic ties\nPASS projection parity with existing ranking\nPASS review reads do not write registry\nPASS old report remains stable after actual registry update\nPASS fresh selection sees explicit registry update\nPASS no matches returns empty report\nPASS null source rejected by existing stream contract\nPASS null rule rejected by existing stream contract\nPASS null order rejected by existing stream contract\nPASS mixed manifest preferred typed value\nPASS mixed manifest fallback typed value\nPASS mixed manifest ranked IDs\nPASS mixed manifest empty report\nPASS real manifest registry unchanged\n48 checks passed\n=== com.atsj.survey.service.SurveyOutcomeReviewTest ===\nPASS instanceof binding obtains typed preferred payload\nPASS fallback carries same value type\nPASS empty outcome preserves both input IDs\nPASS variant equality uses record values\nPASS equal payloads with different variants are distinct\nPASS preferred dispatch extracts nested components\nPASS fallback dispatch extracts nested components\nPASS empty dispatch extracts both IDs\nPASS preferred optional bridge\nPASS fallback optional bridge\nPASS empty optional bridge\nPASS preferred rejects null value\nPASS fallback rejects null value\nPASS empty result rejects null preferred\nPASS empty result rejects blank fallback\nPASS formatter rejects null outcome explicitly\nPASS bridge rejects null outcome\nPASS preferred selected when eligible\nPASS preferred selection does not read or evaluate fallback\nPASS missing preferred uses typed fallback\nPASS missing preferred skips rule and reads fallback once\nPASS ineligible preferred classified as fallback\nPASS ineligible preferred and fallback read once each\nPASS both ineligible produce explicit empty variant\nPASS empty result preserves fallback lookup order\nPASS same eligible ID uses preferred variant\nPASS same selected ID read once\nPASS same absent ID produces empty variant\nPASS same missing ID read once\nPASS ID matching remains case sensitive\nPASS typed selection never writes registry\nPASS missing store rejected\nPASS invalid preferred rejected\nPASS invalid fallback rejected before preferred read\nPASS null rule rejected\nPASS all invalid requests rejected before any store read\nPASS store failure propagates unchanged without fallback\nPASS rule failure propagates unchanged without fallback\nPASS real manifest optional parity at 10\nPASS real manifest typed variant at 10\nPASS real manifest optional parity at 15\nPASS real manifest typed variant at 15\nPASS real manifest optional parity at 21\nPASS real manifest typed variant at 21\nPASS real manifest registry unchanged\nPASS header-only manifest produces explicit empty variant\n46 checks passed\n=== AcceptedSurveyTest ===\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\n=== BatchSubmissionTest ===\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\n=== FullSurveyBatchTest ===\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\n=== RoutePolicyTest ===\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\n=== SubmissionTest ===\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\n=== SurveyBatchTest ===\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\n=== SurveyValidationTest ===\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\n=== TypedSubmissionTest ===\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nAll configured test entry points completed successfully.\nmkdir -p build/dist\njava -m jdk.jartool/sun.tools.jar.Main --create --file \"build/dist/atsj-manifest.jar\" --main-class \"com.atsj.survey.cli.ManifestImportDemo\" -C build/packaged/main .\nPackaged build/dist/atsj-manifest.jar"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D028-A21": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Line 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OrderedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Natural IDs=[SUR-1601, SUR-1602, SUR-1603, SUR-తెలుగు]\nImage-ranked top=[SUR-1601, SUR-1602] Next=2\nImage-ranked rest=[SUR-తెలుగు, SUR-1603]\nByte-ranked IDs=[SUR-1601, SUR-1602, SUR-తెలుగు, SUR-1603]\nOriginal order=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.FilteredReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "AND IDs=[SUR-1602, SUR-1601]\nOR IDs=[SUR-1602, SUR-1601, SUR-తెలుగు]\nNOT IDs=[SUR-1603, SUR-తెలుగు]\nPrefix IDs=[SUR-తెలుగు]\nFiltered ranked first=[SUR-1601] Total=2 Next=1\nFiltered ranked second=[SUR-1602] Has next=false\nEmpty total=0\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.StreamReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Stream ranked IDs=[SUR-1601, SUR-1602]\nPage one=[SUR-1601] Total=2 Next=1\nPage two=[SUR-1602] Has next=false\nTop ID=[SUR-1601]\nFirst encountered=SUR-1602\nMissing match=<none>\nLoop parity=true\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.NumericReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "All Surveys=4 Images=37 Bytes=370\nAll Min=3 Max=20 AvgImages=9.25\nAll MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nFiltered Surveys=2 Images=30 Bytes=300\nFiltered Min=10 Max=20 AvgImages=15.00\nFiltered MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nEmpty Surveys=0 Images=0 Bytes=0\nEmpty Min=<none> Max=<none> AvgImages=<none>\nEmpty MeanSurveyBytesPerImage=<none> WeightedBytesPerImage=<none>\nLoop parity=true\nRegistry unchanged=true Surveys=4"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.GroupedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "SMALL Surveys=2 Images=7 Bytes=70\nMEDIUM Surveys=1 Images=10 Bytes=100\nLARGE Surveys=1 Images=20 Bytes=200\nAtLeast10=false Surveys=2 Images=7 Bytes=70\nAtLeast10=true Surveys=2 Images=30 Bytes=300\nFiltered bands=[MEDIUM, LARGE]\nEmpty=false Surveys=0 Images=0 Bytes=0\nEmpty=true Surveys=0 Images=0 Bytes=0\nGroup parity=true\nPartition parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.MapReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Index keys=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nSUR-1602 images=10\nMissing ID=null\nSMALL representative=SUR-తెలుగు\nMEDIUM representative=SUR-1602\nLARGE representative=SUR-1601\nSMALL IDs=[SUR-1603, SUR-తెలుగు]\nMEDIUM IDs=[SUR-1602]\nLARGE IDs=[SUR-1601]\nIndex parity=true\nGrouped ID count=4\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OptionalReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Preferred present=true\nSelected ID=SUR-1601\nSelected images=20\nFirst eligible ID=SUR-1601\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RecordReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Selected=SurveyReviewValue[id=SUR-1601, images=20, bytes=200]\nRanked IDs=[SUR-1601]\nFirst ranked=SUR-1601\nReport size=1\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OutcomeReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Outcome=FALLBACK id=SUR-1601 images=20 bytes=200\nOptional parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "sh ../day-018/setup/11-verify-archive.sh"
    ],
    [
      "output",
      "Artifact exists and is nonempty\ncom/atsj/survey/cli/ManifestImportDemo.class\nMain-Class: com.atsj.survey.cli.ManifestImportDemo\nExact production class set: 62\nNo extra non-class payload (no Java source or TSV fixture)"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D029-A03": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "mkdir -p build/time-probe"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d build/time-probe packaged/fixtures/time/DateTimeTypesProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/time-probe DateTimeTypesProbe"
    ],
    [
      "output",
      "Instant=2026-11-01T06:30:00Z\nLocalDate=2026-11-01\nLocalTime=01:30\nLocalDateTime=2026-11-01T01:30\nOffsetDateTime=2026-11-01T01:30-05:00\nZonedDateTime=2026-11-01T01:30-05:00[America/Chicago]\nUTC round trip=true\nOffset round trip=true\nFixed clock=2026-11-01T06:30:00Z"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D029-A05": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d build/time-probe packaged/fixtures/time/AmbiguousLocalTimestamp.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/time-probe AmbiguousLocalTimestamp"
    ],
    [
      "output",
      "First local key=2026-11-01T01:30\nSecond local key=2026-11-01T01:30\nException in thread \"main\" java.lang.AssertionError: Distinct review instants collapsed to the same local timestamp\n\tat AmbiguousLocalTimestamp.main(AmbiguousLocalTimestamp.java:13)"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D029-A08": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/TimestampedReview.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/time-probe packaged/fixtures/time/UnambiguousInstantTimestamp.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/time-probe UnambiguousInstantTimestamp"
    ],
    [
      "output",
      "First UTC=2026-11-01T06:30:00Z local=2026-11-01T01:30-05:00[America/Chicago]\nSecond UTC=2026-11-01T07:30:00Z local=2026-11-01T01:30-06:00[America/Chicago]\nPASS Distinct instants retained across the overlap"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D029-A11": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/SurveyTimestampReview.java packaged/src/main/java/com/atsj/survey/cli/TimestampReviewDemo.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.TimestampReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 10 2026-11-01T06:30:00Z America/Chicago"
    ],
    [
      "output",
      "Outcome=PREFERRED id=SUR-1602 images=10 bytes=100\nReviewedAt=2026-11-01T06:30:00Z\nDisplay=2026-11-01T01:30-05:00[America/Chicago]\nInstant round trip=true\nOutcome parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.TimestampReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15 2026-11-01T06:30:00Z UTC"
    ],
    [
      "output",
      "Outcome=FALLBACK id=SUR-1601 images=20 bytes=200\nReviewedAt=2026-11-01T06:30:00Z\nDisplay=2026-11-01T06:30Z[UTC]\nInstant round trip=true\nOutcome parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.TimestampReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 21 2026-11-01T06:30:00Z America/Chicago"
    ],
    [
      "output",
      "Outcome=NO_ELIGIBLE preferred=SUR-1602 fallback=SUR-1601\nReviewedAt=2026-11-01T06:30:00Z\nDisplay=2026-11-01T01:30-05:00[America/Chicago]\nInstant round trip=true\nOutcome parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.TimestampReviewDemo packaged/fixtures/manifest/header-only.tsv SUR-1602 SUR-1601 0 2026-11-01T06:30:00Z UTC"
    ],
    [
      "output",
      "Outcome=NO_ELIGIBLE preferred=SUR-1602 fallback=SUR-1601\nReviewedAt=2026-11-01T06:30:00Z\nDisplay=2026-11-01T06:30Z[UTC]\nInstant round trip=true\nOutcome parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D029-A17": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/test packaged/src/test/java/com/atsj/survey/service/SurveyTimestampReviewTest.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/packaged/test com.atsj.survey.service.SurveyTimestampReviewTest"
    ],
    [
      "output",
      "PASS record equality includes outcome and instant\nPASS different instants remain distinct\nPASS canonical first UTC timestamp\nPASS canonical second UTC timestamp\nPASS ISO instant text round trip\nPASS overlap has identical local date and time\nPASS first overlap offset\nPASS second overlap offset\nPASS first zoned conversion preserves instant\nPASS second zoned conversion preserves instant\nPASS explicit UTC presentation\nPASS timeline order independent of local time\nPASS null outcome rejected\nPASS null timestamp rejected\nPASS null display zone rejected\nPASS null clock rejected\nPASS preferred wrapped without changing outcome\nPASS clock result retained\nPASS one capture after preferred selection\nPASS fallback wrapped\nPASS one capture after fallback selection\nPASS normal no-selection timestamped\nPASS one capture after no selection\nPASS same ID read once and stamped once\nPASS invalid fallback rejected\nPASS invalid request never reads clock or store\nPASS store failure propagates without clock\nPASS rule failure propagates without clock\nPASS clock failure propagates without fallback\nPASS timestamped reviews never write registry\nPASS real manifest outcome parity 10\nPASS clock zone does not alter timestamp 10\nPASS deterministic capture 10\nPASS real manifest outcome parity 15\nPASS clock zone does not alter timestamp 15\nPASS deterministic capture 15\nPASS real manifest outcome parity 21\nPASS clock zone does not alter timestamp 21\nPASS deterministic capture 21\nPASS manifest registry unchanged\nPASS empty manifest yields stamped absence\n41 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D029-A18": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "make package JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAR='java -m jdk.jartool/sun.tools.jar.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 61 packaged production sources\nCompiling 18 packaged test sources\nCompiling 45 historical sources\n=== com.atsj.survey.service.ManifestImportTest ===\nPASS ID preserved; numeric whitespace stripped\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_ID\nPASS parser rejects INVALID_COUNT\nPASS parser rejects INVALID_BYTES\nPASS parser rejects INVALID_LATITUDE\nPASS parser rejects INVALID_LONGITUDE\nPASS mixed summary counts\nPASS physical line numbers include header\nPASS duplicate row rejected\nPASS trailing field correctly classified\nPASS blank physical row rejected\nPASS duplicate never overwrites accepted value\nPASS accepted records retain input order\nPASS UTF-8 ID decoded\nPASS inventory includes accepted records only\nPASS immutable outcome list\nPASS repeat import is insert-only\nPASS header-only manifest\nPASS bad header fails before writes\nPASS empty file must have header\nPASS missing file propagates IOException without writes\nPASS invalid UTF-8 propagates file-level IOException\nPASS null path rejected\nPASS null dependency rejected\nPASS late read failure propagates\nPASS successful earlier write remains after I/O failure\nPASS borrowed reader not closed by importer\nPASS try-with-resources owner closes reader after failure\n33 checks passed\n=== com.atsj.survey.service.ManifestParserProbe ===\nTrailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true\n=== com.atsj.survey.service.SurveyInterfaceTest ===\nPASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed\n=== com.atsj.survey.service.SurveyUpdateEqualityTest ===\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\n=== com.atsj.survey.service.SurveyRegistryTest ===\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\n=== com.atsj.survey.service.RoutingServiceTest ===\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\n=== com.atsj.survey.service.ExternalIntakeServiceTest ===\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\n=== com.atsj.survey.service.PageTest ===\nPASS first page order\nPASS first page metadata\nPASS first page next offset\nPASS partial final page\nPASS final page boundary\nPASS offset at total\nPASS empty source\nPASS overflow-safe large limit\nPASS INVALID_PAGE_OFFSET offset=-1 limit=2\nPASS INVALID_PAGE_OFFSET offset=5 limit=2\nPASS INVALID_PAGE_LIMIT offset=0 limit=0\nPASS INVALID_PAGE_LIMIT offset=0 limit=-1\nPASS MISSING_PAGE_SOURCE offset=0 limit=1\nPASS source mutation does not alter page\nPASS immutable page items\nPASS selected null element rejected\nPASS null outside selected slice not scanned\nPASS producer wildcard and typed reads\nPASS accepted survey page\nPASS row outcome page\nPASS review does not mutate registry\n21 checks passed\n=== com.atsj.survey.service.OrderedViewsTest ===\nPASS natural comparable order and duplicates\nPASS original source not sorted\nPASS explicit comparator overrides natural order\nPASS equal comparison preserves stable source order\nPASS inherited supertype comparable bound\nPASS supertype comparator consumes subtype values\nPASS empty source\nPASS single element\nPASS MISSING_REVIEW_SOURCE\nPASS MISSING_REVIEW_COMPARATOR\nPASS null element rejected before sort\nPASS sorted result immutable\nPASS source mutation does not change sorted snapshot\nPASS image descending and ID tie-break\nPASS ascending ID on equal image count\nPASS large byte counts descending\nPASS large-byte sign symmetry\nPASS ascending ID on equal bytes\nPASS comparison equality not object equality\nPASS zero comparison retains distinct entries\nPASS representative transitivity\nPASS actual manifest image order\nPASS sort before paginate\nPASS registry insertion order unchanged\nPASS registry values unchanged\nPASS actual fixture byte ranking\n26 checks passed\n=== com.atsj.survey.service.FilteredViewsTest ===\nPASS consumer predicate, encounter order and duplicates\nPASS source unchanged\nPASS shallow snapshot independent of source edit\nPASS immutable result\nPASS empty source\nPASS none match\nPASS all match\nPASS MISSING_FILTER_SOURCE\nPASS MISSING_FILTER_RULE\nPASS null element rejected before callbacks\nPASS rule evaluated once per item in encounter order\nPASS callback failure propagates\nPASS lambda and anonymous class same result\nPASS Comparable is also a functional interface\nPASS inclusive image minimum\nPASS inclusive byte minimum\nPASS zero minima valid\nPASS long boundary\nPASS NEGATIVE_IMAGE_MINIMUM\nPASS NEGATIVE_BYTE_MINIMUM\nPASS EMPTY_ID_PREFIX\nPASS EMPTY_ID_PREFIX\nPASS exact UTF-8 case-sensitive prefix\nPASS AND requires both rules\nPASS OR admits either rule\nPASS NOT complements composite\nPASS AND skips right on false\nPASS OR skips right on true\nPASS AND evaluates right on true\nPASS OR evaluates right on false\nPASS factory captures original parameter value\nPASS actual manifest preserves matching encounter order\nPASS filter then sort then paginate\nPASS second page exhausts matching total\nPASS empty filtered page\nPASS registry unchanged\n36 checks passed\n=== com.atsj.survey.service.SurveyStreamReviewTest ===\nPASS global filter-sort and duplicate preservation\nPASS stream and loop parity\nPASS source unchanged\nPASS unmodifiable stream list\nPASS result unaffected by later source replacement\nPASS sort before limit and map ID\nPASS zero preview limit\nPASS oversized preview retains all matches\nPASS alternate byte ranking\nPASS consumer variance and stable equal keys\nPASS empty ranked source\nPASS empty preview\nPASS first encounter not highest ranked\nPASS no match Optional empty\nPASS empty source fallback\nPASS findFirst short-circuits before later element\nPASS independent fresh pipelines\nPASS MISSING_STREAM_SOURCE\nPASS MISSING_STREAM_RULE\nPASS MISSING_STREAM_ORDER\nPASS NEGATIVE_STREAM_LIMIT\nPASS snapshot rejects null before short circuit\nPASS callback failure propagates\nPASS filter even then double\nPASS natural ascending stream sort\nPASS descending top three\nPASS actual manifest loop parity\nPASS actual ranked page total\nPASS actual second page\nPASS actual top ID projection\nPASS actual first matching ID\nPASS actual Unicode ID projection\nPASS actual empty ranked page\nPASS registry unchanged\n34 checks passed\n=== com.atsj.survey.service.SurveyNumericReviewTest ===\nPASS record count not image count\nPASS exact image total\nPASS exact byte total\nPASS minimum image count\nPASS maximum image count\nPASS average images per survey\nPASS unweighted mean per-survey ratio\nPASS weighted mean bytes per image\nPASS predicate applied once per record in encounter order\nPASS source unchanged\nPASS summary survives source changes\nPASS filter before reductions\nPASS one match extrema\nPASS single record average\nPASS duplicate occurrences counted\nPASS consumer variance\nPASS zero identities for no matches\nPASS empty extrema not zero\nPASS empty averages not fabricated\nPASS empty input\nPASS valid zero bytes differs from absence\nPASS widen image counts before addition\nPASS exact long upper boundary\nPASS int maximum remains representable\nPASS primitive average over widened sum\nPASS long byte overflow rejected\nPASS MISSING_NUMERIC_SOURCE\nPASS MISSING_NUMERIC_RULE\nPASS null entry rejected before predicate\nPASS callback exception propagated\nPASS int sum wrap demonstration\nPASS long sum wrap demonstration\nPASS practice exact whole sum\nPASS practice odd sum\nPASS practice even sum\nPASS practice odd square sum\nPASS actual full manifest totals\nPASS actual selected totals\nPASS actual selected extrema and average\nPASS actual byte averages\nPASS actual registry and old report unchanged\n41 checks passed\n=== com.atsj.survey.service.SurveyGroupedReviewTest ===\nPASS 9 is small\nPASS 10 is medium\nPASS 19 is medium\nPASS 20 is large\nPASS enum declaration order not encounter order\nPASS small totals\nPASS medium totals\nPASS large totals\nPASS group unweighted ratio\nPASS group weighted ratio\nPASS one filter visit per occurrence\nPASS source unchanged\nPASS summary independent of later source change\nPASS group result immutable\nPASS no matching groups\nPASS empty source has no bands\nPASS missing small key after filtering\nPASS duplicate occurrences retained\nPASS both keys in explicit order\nPASS false retains rejected records\nPASS true retains matching records\nPASS partition predicate once per occurrence\nPASS partition immutable\nPASS empty partition has both zero summaries\nPASS empty partition optional metrics absent\nPASS all match still has false key\nPASS none match still has true key\nPASS predicate supertype accepted\nPASS overflow within band rejected\nPASS overflow within partition rejected\nPASS separate representable groups even when global byte total overflows\nPASS null grouping source rejected\nPASS null partition predicate rejected\nPASS null entry rejected\nPASS no callback before snapshot validation\nPASS partition callback exception propagated\nPASS toMap rejects colliding keys\nPASS group words by length without dropping values\nPASS downstream counting counts elements in each key\nPASS manifest small\nPASS manifest medium\nPASS manifest large\nPASS manifest below threshold\nPASS manifest at or above threshold\nPASS registry and old inventory unchanged\n45 checks passed\n=== com.atsj.survey.service.SurveyMapReviewTest ===\nPASS index preserves encountered keys\nPASS index retains original immutable value\nPASS identifier lookup is exact\nPASS absent ID\nPASS empty index\nPASS index immutable\nPASS index leaves source unchanged\nPASS index owns its mapping snapshot\nPASS identical duplicate rejected\nPASS conflicting duplicate diagnostic\nPASS representatives use enum order\nPASS larger count wins, first tie retained\nPASS reverse tie retains new first\nPASS smaller later candidate cannot replace winner\nPASS other bands unaffected\nPASS absent bands not manufactured\nPASS empty representatives\nPASS representative map immutable\nPASS representatives leave source unchanged\nPASS representatives own snapshot\nPASS group keys in enum order\nPASS nested IDs preserve order and repetitions\nPASS other band projected\nPASS absent band omitted\nPASS empty grouped map\nPASS outer group map immutable\nPASS nested list immutable\nPASS grouping leaves source unchanged\nPASS grouped IDs own snapshot\nPASS null index source rejected\nPASS null representative source rejected\nPASS null grouped source rejected\nPASS null index element rejected\nPASS null representative element rejected\nPASS null group element rejected\nPASS manifest index parity\nPASS accepted first duplicate remains\nPASS manifest small representative\nPASS manifest medium representative\nPASS manifest large representative\nPASS manifest small IDs retain both records\nPASS grouped ID count equals accepted count\nPASS registry unchanged\n43 checks passed\n=== com.atsj.survey.service.SurveyOptionalReviewTest ===\nPASS present survey wraps original value\nPASS exact case-sensitive absent lookup\nPASS missing survey returns empty\nPASS legacy null API unchanged\nPASS required existing survey\nPASS required lookup reports named missing error\nPASS of rejects null\nPASS ofNullable turns null into empty\nPASS unchecked empty get fails\nPASS eligible preferred wins\nPASS fallback lookup and predicate remain lazy\nPASS missing preferred uses fallback\nPASS empty preferred skips predicate\nPASS ineligible preferred uses eligible fallback\nPASS fallback read after preferred rejection\nPASS both ineligible gives empty\nPASS both missing gives empty\nPASS same ineligible ID gives empty\nPASS same ID evaluated once\nPASS selection does not mutate registry\nPASS missing store rejected\nPASS blank ID rejected\nPASS null ID rejected\nPASS invalid fallback rejected even when primary present\nPASS null filter rejected\nPASS null choice filter rejected\nPASS invalid requests do not read store\nPASS store failure propagates without fallback\nPASS predicate failure propagates without fallback\nPASS orElse evaluates argument eagerly\nPASS orElseGet skips present fallback\nPASS orElseGet evaluates empty fallback once\nPASS map transforms present value\nPASS map skips empty value\nPASS filter skips empty value\nPASS map null result becomes empty\nPASS flatMap composes optional result\nPASS flatMap callback must return Optional\nPASS manifest preferred choice\nPASS manifest fallback choice\nPASS manifest no eligible selection\nPASS stream ID flatMaps to survey\nPASS empty stream selection remains empty\nPASS manifest registry unchanged\n44 checks passed\n=== com.atsj.survey.service.SurveyRecordReviewTest ===\nPASS record component accessors\nPASS distinct references with equal record values\nPASS equal records have equal hash\nPASS ID participates in value equality\nPASS images participate in value equality\nPASS bytes participate in value equality\nPASS equal values deduplicate in hash set\nPASS generated display names and values\nPASS domain projection matches direct value\nPASS projection equality deliberately excludes coordinates\nPASS zero bytes are permitted\nPASS null ID rejected\nPASS blank ID rejected\nPASS zero images rejected\nPASS negative images rejected\nPASS negative bytes rejected\nPASS null domain projection rejected\nPASS constructor copies mutable input\nPASS ID projection retains order\nPASS size and first value\nPASS record hash remains stable after source mutation\nPASS report equality follows ordered component list\nPASS reversed order is a different report\nPASS record list accessor immutable\nPASS derived ID list immutable\nPASS null component list rejected\nPASS null element rejected\nPASS empty report is valid\nPASS empty report has no first value\nPASS eligible preferred mapped\nPASS fallback mapped\nPASS empty selection preserved\nPASS invalid fallback still fails\nPASS rule failure does not become absence\nPASS ranking preserves existing deterministic ties\nPASS projection parity with existing ranking\nPASS review reads do not write registry\nPASS old report remains stable after actual registry update\nPASS fresh selection sees explicit registry update\nPASS no matches returns empty report\nPASS null source rejected by existing stream contract\nPASS null rule rejected by existing stream contract\nPASS null order rejected by existing stream contract\nPASS mixed manifest preferred typed value\nPASS mixed manifest fallback typed value\nPASS mixed manifest ranked IDs\nPASS mixed manifest empty report\nPASS real manifest registry unchanged\n48 checks passed\n=== com.atsj.survey.service.SurveyOutcomeReviewTest ===\nPASS instanceof binding obtains typed preferred payload\nPASS fallback carries same value type\nPASS empty outcome preserves both input IDs\nPASS variant equality uses record values\nPASS equal payloads with different variants are distinct\nPASS preferred dispatch extracts nested components\nPASS fallback dispatch extracts nested components\nPASS empty dispatch extracts both IDs\nPASS preferred optional bridge\nPASS fallback optional bridge\nPASS empty optional bridge\nPASS preferred rejects null value\nPASS fallback rejects null value\nPASS empty result rejects null preferred\nPASS empty result rejects blank fallback\nPASS formatter rejects null outcome explicitly\nPASS bridge rejects null outcome\nPASS preferred selected when eligible\nPASS preferred selection does not read or evaluate fallback\nPASS missing preferred uses typed fallback\nPASS missing preferred skips rule and reads fallback once\nPASS ineligible preferred classified as fallback\nPASS ineligible preferred and fallback read once each\nPASS both ineligible produce explicit empty variant\nPASS empty result preserves fallback lookup order\nPASS same eligible ID uses preferred variant\nPASS same selected ID read once\nPASS same absent ID produces empty variant\nPASS same missing ID read once\nPASS ID matching remains case sensitive\nPASS typed selection never writes registry\nPASS missing store rejected\nPASS invalid preferred rejected\nPASS invalid fallback rejected before preferred read\nPASS null rule rejected\nPASS all invalid requests rejected before any store read\nPASS store failure propagates unchanged without fallback\nPASS rule failure propagates unchanged without fallback\nPASS real manifest optional parity at 10\nPASS real manifest typed variant at 10\nPASS real manifest optional parity at 15\nPASS real manifest typed variant at 15\nPASS real manifest optional parity at 21\nPASS real manifest typed variant at 21\nPASS real manifest registry unchanged\nPASS header-only manifest produces explicit empty variant\n46 checks passed\n=== com.atsj.survey.service.SurveyTimestampReviewTest ===\nPASS record equality includes outcome and instant\nPASS different instants remain distinct\nPASS canonical first UTC timestamp\nPASS canonical second UTC timestamp\nPASS ISO instant text round trip\nPASS overlap has identical local date and time\nPASS first overlap offset\nPASS second overlap offset\nPASS first zoned conversion preserves instant\nPASS second zoned conversion preserves instant\nPASS explicit UTC presentation\nPASS timeline order independent of local time\nPASS null outcome rejected\nPASS null timestamp rejected\nPASS null display zone rejected\nPASS null clock rejected\nPASS preferred wrapped without changing outcome\nPASS clock result retained\nPASS one capture after preferred selection\nPASS fallback wrapped\nPASS one capture after fallback selection\nPASS normal no-selection timestamped\nPASS one capture after no selection\nPASS same ID read once and stamped once\nPASS invalid fallback rejected\nPASS invalid request never reads clock or store\nPASS store failure propagates without clock\nPASS rule failure propagates without clock\nPASS clock failure propagates without fallback\nPASS timestamped reviews never write registry\nPASS real manifest outcome parity 10\nPASS clock zone does not alter timestamp 10\nPASS deterministic capture 10\nPASS real manifest outcome parity 15\nPASS clock zone does not alter timestamp 15\nPASS deterministic capture 15\nPASS real manifest outcome parity 21\nPASS clock zone does not alter timestamp 21\nPASS deterministic capture 21\nPASS manifest registry unchanged\nPASS empty manifest yields stamped absence\n41 checks passed\n=== AcceptedSurveyTest ===\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\n=== BatchSubmissionTest ===\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\n=== FullSurveyBatchTest ===\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\n=== RoutePolicyTest ===\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\n=== SubmissionTest ===\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\n=== SurveyBatchTest ===\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\n=== SurveyValidationTest ===\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\n=== TypedSubmissionTest ===\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nAll configured test entry points completed successfully.\nmkdir -p build/dist\njava -m jdk.jartool/sun.tools.jar.Main --create --file \"build/dist/atsj-manifest.jar\" --main-class \"com.atsj.survey.cli.ManifestImportDemo\" -C build/packaged/main .\nPackaged build/dist/atsj-manifest.jar"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D029-A19": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Line 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OrderedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Natural IDs=[SUR-1601, SUR-1602, SUR-1603, SUR-తెలుగు]\nImage-ranked top=[SUR-1601, SUR-1602] Next=2\nImage-ranked rest=[SUR-తెలుగు, SUR-1603]\nByte-ranked IDs=[SUR-1601, SUR-1602, SUR-తెలుగు, SUR-1603]\nOriginal order=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.FilteredReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "AND IDs=[SUR-1602, SUR-1601]\nOR IDs=[SUR-1602, SUR-1601, SUR-తెలుగు]\nNOT IDs=[SUR-1603, SUR-తెలుగు]\nPrefix IDs=[SUR-తెలుగు]\nFiltered ranked first=[SUR-1601] Total=2 Next=1\nFiltered ranked second=[SUR-1602] Has next=false\nEmpty total=0\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.StreamReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Stream ranked IDs=[SUR-1601, SUR-1602]\nPage one=[SUR-1601] Total=2 Next=1\nPage two=[SUR-1602] Has next=false\nTop ID=[SUR-1601]\nFirst encountered=SUR-1602\nMissing match=<none>\nLoop parity=true\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.NumericReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "All Surveys=4 Images=37 Bytes=370\nAll Min=3 Max=20 AvgImages=9.25\nAll MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nFiltered Surveys=2 Images=30 Bytes=300\nFiltered Min=10 Max=20 AvgImages=15.00\nFiltered MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nEmpty Surveys=0 Images=0 Bytes=0\nEmpty Min=<none> Max=<none> AvgImages=<none>\nEmpty MeanSurveyBytesPerImage=<none> WeightedBytesPerImage=<none>\nLoop parity=true\nRegistry unchanged=true Surveys=4"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.GroupedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "SMALL Surveys=2 Images=7 Bytes=70\nMEDIUM Surveys=1 Images=10 Bytes=100\nLARGE Surveys=1 Images=20 Bytes=200\nAtLeast10=false Surveys=2 Images=7 Bytes=70\nAtLeast10=true Surveys=2 Images=30 Bytes=300\nFiltered bands=[MEDIUM, LARGE]\nEmpty=false Surveys=0 Images=0 Bytes=0\nEmpty=true Surveys=0 Images=0 Bytes=0\nGroup parity=true\nPartition parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.MapReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Index keys=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nSUR-1602 images=10\nMissing ID=null\nSMALL representative=SUR-తెలుగు\nMEDIUM representative=SUR-1602\nLARGE representative=SUR-1601\nSMALL IDs=[SUR-1603, SUR-తెలుగు]\nMEDIUM IDs=[SUR-1602]\nLARGE IDs=[SUR-1601]\nIndex parity=true\nGrouped ID count=4\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OptionalReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Preferred present=true\nSelected ID=SUR-1601\nSelected images=20\nFirst eligible ID=SUR-1601\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RecordReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Selected=SurveyReviewValue[id=SUR-1601, images=20, bytes=200]\nRanked IDs=[SUR-1601]\nFirst ranked=SUR-1601\nReport size=1\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OutcomeReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Outcome=FALLBACK id=SUR-1601 images=20 bytes=200\nOptional parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.TimestampReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15 2026-11-01T06:30:00Z America/Chicago"
    ],
    [
      "output",
      "Outcome=FALLBACK id=SUR-1601 images=20 bytes=200\nReviewedAt=2026-11-01T06:30:00Z\nDisplay=2026-11-01T01:30-05:00[America/Chicago]\nInstant round trip=true\nOutcome parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "sh ../day-018/setup/11-verify-archive.sh"
    ],
    [
      "output",
      "Artifact exists and is nonempty\ncom/atsj/survey/cli/ManifestImportDemo.class\nMain-Class: com.atsj.survey.cli.ManifestImportDemo\nExact production class set: 65\nNo extra non-class payload (no Java source or TSV fixture)"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D030-A03": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "mkdir -p build/time-probe"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d build/time-probe packaged/fixtures/time/CalendarElapsedProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/time-probe CalendarElapsedProbe"
    ],
    [
      "output",
      "Date=2026-03-08 start=2026-03-08T00:00-06:00[America/Chicago]\nCalendar end=2026-03-09T00:00-05:00[America/Chicago]\nElapsed 24h end=2026-03-09T01:00-05:00[America/Chicago]\nCalendar day hours=23\nDate=2026-11-01 start=2026-11-01T00:00-05:00[America/Chicago]\nCalendar end=2026-11-02T00:00-06:00[America/Chicago]\nElapsed 24h end=2026-11-01T23:00-06:00[America/Chicago]\nCalendar day hours=25\nOne calendar month after Jan 31=2026-02-28\nCalendar period=P2M\nElapsed duration=PT1H30M"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D030-A05": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d build/time-probe packaged/fixtures/time/InclusiveWindowBoundary.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/time-probe InclusiveWindowBoundary"
    ],
    [
      "output",
      "Boundary included in first window=true\nBoundary included in second window=true\nException in thread \"main\" java.lang.AssertionError: Adjacent inclusive windows duplicate the boundary review\n\tat InclusiveWindowBoundary.main(InclusiveWindowBoundary.java:15)"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D030-A09": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/ReviewTimeWindow.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/time-probe packaged/fixtures/time/HalfOpenWindowBoundary.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/time-probe HalfOpenWindowBoundary"
    ],
    [
      "output",
      "Boundary included in first window=false\nBoundary included in second window=true\nLast nanosecond included=true\nPASS Boundary belongs to exactly one adjacent window"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D030-A12": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/SurveyReviewWindow.java packaged/src/main/java/com/atsj/survey/cli/TimeWindowReviewDemo.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.TimeWindowReviewDemo packaged/fixtures/manifest/mixed.tsv 2026-03-08 America/Chicago"
    ],
    [
      "output",
      "Report date=2026-03-08 zone=America/Chicago\nWindow UTC=[2026-03-08T06:00:00Z, 2026-03-09T05:00:00Z)\nElapsed=PT23H\nFixture reviews=4 matched=2\n2026-03-08T06:00:00Z FALLBACK id=SUR-1601 images=20 bytes=200\n2026-03-09T04:59:59.999999999Z NO_ELIGIBLE preferred=SUR-1602 fallback=SUR-1601\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.TimeWindowReviewDemo packaged/fixtures/manifest/mixed.tsv 2026-11-01 America/Chicago"
    ],
    [
      "output",
      "Report date=2026-11-01 zone=America/Chicago\nWindow UTC=[2026-11-01T05:00:00Z, 2026-11-02T06:00:00Z)\nElapsed=PT25H\nFixture reviews=4 matched=2\n2026-11-01T05:00:00Z FALLBACK id=SUR-1601 images=20 bytes=200\n2026-11-02T05:59:59.999999999Z NO_ELIGIBLE preferred=SUR-1602 fallback=SUR-1601\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.TimeWindowReviewDemo packaged/fixtures/manifest/mixed.tsv 2026-11-01 UTC"
    ],
    [
      "output",
      "Report date=2026-11-01 zone=UTC\nWindow UTC=[2026-11-01T00:00:00Z, 2026-11-02T00:00:00Z)\nElapsed=PT24H\nFixture reviews=4 matched=2\n2026-11-01T00:00:00Z FALLBACK id=SUR-1601 images=20 bytes=200\n2026-11-01T23:59:59.999999999Z NO_ELIGIBLE preferred=SUR-1602 fallback=SUR-1601\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.TimeWindowReviewDemo packaged/fixtures/manifest/mixed.tsv 2011-12-30 Pacific/Apia"
    ],
    [
      "output",
      "Report date=2011-12-30 zone=Pacific/Apia\nWindow UTC=[2011-12-30T10:00:00Z, 2011-12-30T10:00:00Z)\nElapsed=PT0S\nFixture reviews=4 matched=0\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D030-A18": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/test packaged/src/test/java/com/atsj/survey/service/SurveyReviewWindowTest.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/packaged/test com.atsj.survey.service.SurveyReviewWindowTest"
    ],
    [
      "output",
      "PASS one nanosecond before start excluded\nPASS start included\nPASS last nanosecond included\nPASS end excluded\nPASS after end excluded\nPASS next window owns boundary\nPASS elapsed duration computed from instant endpoints\nPASS equal bounds yield empty window\nPASS fixed 24h lookback distinct from 25h calendar day\nPASS zero duration yields empty lookback\nPASS reversed endpoints rejected\nPASS negative lookback rejected\nPASS null start rejected\nPASS null end rejected\nPASS null point rejected\nPASS null lookback rejected\nPASS null lookback end rejected\nPASS instant underflow propagates\nPASS spring start UTC\nPASS spring end UTC\nPASS spring calendar day 23 hours\nPASS fall endpoints preserve actual offsets\nPASS fall calendar day 25 hours\nPASS UTC calendar day 24 hours\nPASS adjacent calendar windows touch without gaps\nPASS one calendar day reaches next midnight\nPASS 24 elapsed hours do not reach fall next midnight\nPASS calendar month handles shorter February\nPASS skipped civil date has empty window\nPASS null report date rejected\nPASS null calendar zone rejected\nPASS encounter order and equal duplicate entries retained\nPASS filter leaves input unchanged\nPASS filter owns independent immutable snapshot\nPASS result rejects mutation\nPASS empty input produces empty result\nPASS empty window produces empty result\nPASS null list rejected\nPASS null window rejected\nPASS null entry rejected even when no valid matches\nPASS manifest outcomes filtered by time, including absence\nPASS preferred outcome preserved\nPASS fallback outcome preserved\nPASS no eligible outcome preserved\nPASS manifest registry unchanged\n45 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D030-A19": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "make package JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAR='java -m jdk.jartool/sun.tools.jar.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 64 packaged production sources\nCompiling 19 packaged test sources\nCompiling 45 historical sources\n=== com.atsj.survey.service.ManifestImportTest ===\nPASS ID preserved; numeric whitespace stripped\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_ID\nPASS parser rejects INVALID_COUNT\nPASS parser rejects INVALID_BYTES\nPASS parser rejects INVALID_LATITUDE\nPASS parser rejects INVALID_LONGITUDE\nPASS mixed summary counts\nPASS physical line numbers include header\nPASS duplicate row rejected\nPASS trailing field correctly classified\nPASS blank physical row rejected\nPASS duplicate never overwrites accepted value\nPASS accepted records retain input order\nPASS UTF-8 ID decoded\nPASS inventory includes accepted records only\nPASS immutable outcome list\nPASS repeat import is insert-only\nPASS header-only manifest\nPASS bad header fails before writes\nPASS empty file must have header\nPASS missing file propagates IOException without writes\nPASS invalid UTF-8 propagates file-level IOException\nPASS null path rejected\nPASS null dependency rejected\nPASS late read failure propagates\nPASS successful earlier write remains after I/O failure\nPASS borrowed reader not closed by importer\nPASS try-with-resources owner closes reader after failure\n33 checks passed\n=== com.atsj.survey.service.ManifestParserProbe ===\nTrailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true\n=== com.atsj.survey.service.SurveyInterfaceTest ===\nPASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed\n=== com.atsj.survey.service.SurveyUpdateEqualityTest ===\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\n=== com.atsj.survey.service.SurveyRegistryTest ===\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\n=== com.atsj.survey.service.RoutingServiceTest ===\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\n=== com.atsj.survey.service.ExternalIntakeServiceTest ===\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\n=== com.atsj.survey.service.PageTest ===\nPASS first page order\nPASS first page metadata\nPASS first page next offset\nPASS partial final page\nPASS final page boundary\nPASS offset at total\nPASS empty source\nPASS overflow-safe large limit\nPASS INVALID_PAGE_OFFSET offset=-1 limit=2\nPASS INVALID_PAGE_OFFSET offset=5 limit=2\nPASS INVALID_PAGE_LIMIT offset=0 limit=0\nPASS INVALID_PAGE_LIMIT offset=0 limit=-1\nPASS MISSING_PAGE_SOURCE offset=0 limit=1\nPASS source mutation does not alter page\nPASS immutable page items\nPASS selected null element rejected\nPASS null outside selected slice not scanned\nPASS producer wildcard and typed reads\nPASS accepted survey page\nPASS row outcome page\nPASS review does not mutate registry\n21 checks passed\n=== com.atsj.survey.service.OrderedViewsTest ===\nPASS natural comparable order and duplicates\nPASS original source not sorted\nPASS explicit comparator overrides natural order\nPASS equal comparison preserves stable source order\nPASS inherited supertype comparable bound\nPASS supertype comparator consumes subtype values\nPASS empty source\nPASS single element\nPASS MISSING_REVIEW_SOURCE\nPASS MISSING_REVIEW_COMPARATOR\nPASS null element rejected before sort\nPASS sorted result immutable\nPASS source mutation does not change sorted snapshot\nPASS image descending and ID tie-break\nPASS ascending ID on equal image count\nPASS large byte counts descending\nPASS large-byte sign symmetry\nPASS ascending ID on equal bytes\nPASS comparison equality not object equality\nPASS zero comparison retains distinct entries\nPASS representative transitivity\nPASS actual manifest image order\nPASS sort before paginate\nPASS registry insertion order unchanged\nPASS registry values unchanged\nPASS actual fixture byte ranking\n26 checks passed\n=== com.atsj.survey.service.FilteredViewsTest ===\nPASS consumer predicate, encounter order and duplicates\nPASS source unchanged\nPASS shallow snapshot independent of source edit\nPASS immutable result\nPASS empty source\nPASS none match\nPASS all match\nPASS MISSING_FILTER_SOURCE\nPASS MISSING_FILTER_RULE\nPASS null element rejected before callbacks\nPASS rule evaluated once per item in encounter order\nPASS callback failure propagates\nPASS lambda and anonymous class same result\nPASS Comparable is also a functional interface\nPASS inclusive image minimum\nPASS inclusive byte minimum\nPASS zero minima valid\nPASS long boundary\nPASS NEGATIVE_IMAGE_MINIMUM\nPASS NEGATIVE_BYTE_MINIMUM\nPASS EMPTY_ID_PREFIX\nPASS EMPTY_ID_PREFIX\nPASS exact UTF-8 case-sensitive prefix\nPASS AND requires both rules\nPASS OR admits either rule\nPASS NOT complements composite\nPASS AND skips right on false\nPASS OR skips right on true\nPASS AND evaluates right on true\nPASS OR evaluates right on false\nPASS factory captures original parameter value\nPASS actual manifest preserves matching encounter order\nPASS filter then sort then paginate\nPASS second page exhausts matching total\nPASS empty filtered page\nPASS registry unchanged\n36 checks passed\n=== com.atsj.survey.service.SurveyStreamReviewTest ===\nPASS global filter-sort and duplicate preservation\nPASS stream and loop parity\nPASS source unchanged\nPASS unmodifiable stream list\nPASS result unaffected by later source replacement\nPASS sort before limit and map ID\nPASS zero preview limit\nPASS oversized preview retains all matches\nPASS alternate byte ranking\nPASS consumer variance and stable equal keys\nPASS empty ranked source\nPASS empty preview\nPASS first encounter not highest ranked\nPASS no match Optional empty\nPASS empty source fallback\nPASS findFirst short-circuits before later element\nPASS independent fresh pipelines\nPASS MISSING_STREAM_SOURCE\nPASS MISSING_STREAM_RULE\nPASS MISSING_STREAM_ORDER\nPASS NEGATIVE_STREAM_LIMIT\nPASS snapshot rejects null before short circuit\nPASS callback failure propagates\nPASS filter even then double\nPASS natural ascending stream sort\nPASS descending top three\nPASS actual manifest loop parity\nPASS actual ranked page total\nPASS actual second page\nPASS actual top ID projection\nPASS actual first matching ID\nPASS actual Unicode ID projection\nPASS actual empty ranked page\nPASS registry unchanged\n34 checks passed\n=== com.atsj.survey.service.SurveyNumericReviewTest ===\nPASS record count not image count\nPASS exact image total\nPASS exact byte total\nPASS minimum image count\nPASS maximum image count\nPASS average images per survey\nPASS unweighted mean per-survey ratio\nPASS weighted mean bytes per image\nPASS predicate applied once per record in encounter order\nPASS source unchanged\nPASS summary survives source changes\nPASS filter before reductions\nPASS one match extrema\nPASS single record average\nPASS duplicate occurrences counted\nPASS consumer variance\nPASS zero identities for no matches\nPASS empty extrema not zero\nPASS empty averages not fabricated\nPASS empty input\nPASS valid zero bytes differs from absence\nPASS widen image counts before addition\nPASS exact long upper boundary\nPASS int maximum remains representable\nPASS primitive average over widened sum\nPASS long byte overflow rejected\nPASS MISSING_NUMERIC_SOURCE\nPASS MISSING_NUMERIC_RULE\nPASS null entry rejected before predicate\nPASS callback exception propagated\nPASS int sum wrap demonstration\nPASS long sum wrap demonstration\nPASS practice exact whole sum\nPASS practice odd sum\nPASS practice even sum\nPASS practice odd square sum\nPASS actual full manifest totals\nPASS actual selected totals\nPASS actual selected extrema and average\nPASS actual byte averages\nPASS actual registry and old report unchanged\n41 checks passed\n=== com.atsj.survey.service.SurveyGroupedReviewTest ===\nPASS 9 is small\nPASS 10 is medium\nPASS 19 is medium\nPASS 20 is large\nPASS enum declaration order not encounter order\nPASS small totals\nPASS medium totals\nPASS large totals\nPASS group unweighted ratio\nPASS group weighted ratio\nPASS one filter visit per occurrence\nPASS source unchanged\nPASS summary independent of later source change\nPASS group result immutable\nPASS no matching groups\nPASS empty source has no bands\nPASS missing small key after filtering\nPASS duplicate occurrences retained\nPASS both keys in explicit order\nPASS false retains rejected records\nPASS true retains matching records\nPASS partition predicate once per occurrence\nPASS partition immutable\nPASS empty partition has both zero summaries\nPASS empty partition optional metrics absent\nPASS all match still has false key\nPASS none match still has true key\nPASS predicate supertype accepted\nPASS overflow within band rejected\nPASS overflow within partition rejected\nPASS separate representable groups even when global byte total overflows\nPASS null grouping source rejected\nPASS null partition predicate rejected\nPASS null entry rejected\nPASS no callback before snapshot validation\nPASS partition callback exception propagated\nPASS toMap rejects colliding keys\nPASS group words by length without dropping values\nPASS downstream counting counts elements in each key\nPASS manifest small\nPASS manifest medium\nPASS manifest large\nPASS manifest below threshold\nPASS manifest at or above threshold\nPASS registry and old inventory unchanged\n45 checks passed\n=== com.atsj.survey.service.SurveyMapReviewTest ===\nPASS index preserves encountered keys\nPASS index retains original immutable value\nPASS identifier lookup is exact\nPASS absent ID\nPASS empty index\nPASS index immutable\nPASS index leaves source unchanged\nPASS index owns its mapping snapshot\nPASS identical duplicate rejected\nPASS conflicting duplicate diagnostic\nPASS representatives use enum order\nPASS larger count wins, first tie retained\nPASS reverse tie retains new first\nPASS smaller later candidate cannot replace winner\nPASS other bands unaffected\nPASS absent bands not manufactured\nPASS empty representatives\nPASS representative map immutable\nPASS representatives leave source unchanged\nPASS representatives own snapshot\nPASS group keys in enum order\nPASS nested IDs preserve order and repetitions\nPASS other band projected\nPASS absent band omitted\nPASS empty grouped map\nPASS outer group map immutable\nPASS nested list immutable\nPASS grouping leaves source unchanged\nPASS grouped IDs own snapshot\nPASS null index source rejected\nPASS null representative source rejected\nPASS null grouped source rejected\nPASS null index element rejected\nPASS null representative element rejected\nPASS null group element rejected\nPASS manifest index parity\nPASS accepted first duplicate remains\nPASS manifest small representative\nPASS manifest medium representative\nPASS manifest large representative\nPASS manifest small IDs retain both records\nPASS grouped ID count equals accepted count\nPASS registry unchanged\n43 checks passed\n=== com.atsj.survey.service.SurveyOptionalReviewTest ===\nPASS present survey wraps original value\nPASS exact case-sensitive absent lookup\nPASS missing survey returns empty\nPASS legacy null API unchanged\nPASS required existing survey\nPASS required lookup reports named missing error\nPASS of rejects null\nPASS ofNullable turns null into empty\nPASS unchecked empty get fails\nPASS eligible preferred wins\nPASS fallback lookup and predicate remain lazy\nPASS missing preferred uses fallback\nPASS empty preferred skips predicate\nPASS ineligible preferred uses eligible fallback\nPASS fallback read after preferred rejection\nPASS both ineligible gives empty\nPASS both missing gives empty\nPASS same ineligible ID gives empty\nPASS same ID evaluated once\nPASS selection does not mutate registry\nPASS missing store rejected\nPASS blank ID rejected\nPASS null ID rejected\nPASS invalid fallback rejected even when primary present\nPASS null filter rejected\nPASS null choice filter rejected\nPASS invalid requests do not read store\nPASS store failure propagates without fallback\nPASS predicate failure propagates without fallback\nPASS orElse evaluates argument eagerly\nPASS orElseGet skips present fallback\nPASS orElseGet evaluates empty fallback once\nPASS map transforms present value\nPASS map skips empty value\nPASS filter skips empty value\nPASS map null result becomes empty\nPASS flatMap composes optional result\nPASS flatMap callback must return Optional\nPASS manifest preferred choice\nPASS manifest fallback choice\nPASS manifest no eligible selection\nPASS stream ID flatMaps to survey\nPASS empty stream selection remains empty\nPASS manifest registry unchanged\n44 checks passed\n=== com.atsj.survey.service.SurveyRecordReviewTest ===\nPASS record component accessors\nPASS distinct references with equal record values\nPASS equal records have equal hash\nPASS ID participates in value equality\nPASS images participate in value equality\nPASS bytes participate in value equality\nPASS equal values deduplicate in hash set\nPASS generated display names and values\nPASS domain projection matches direct value\nPASS projection equality deliberately excludes coordinates\nPASS zero bytes are permitted\nPASS null ID rejected\nPASS blank ID rejected\nPASS zero images rejected\nPASS negative images rejected\nPASS negative bytes rejected\nPASS null domain projection rejected\nPASS constructor copies mutable input\nPASS ID projection retains order\nPASS size and first value\nPASS record hash remains stable after source mutation\nPASS report equality follows ordered component list\nPASS reversed order is a different report\nPASS record list accessor immutable\nPASS derived ID list immutable\nPASS null component list rejected\nPASS null element rejected\nPASS empty report is valid\nPASS empty report has no first value\nPASS eligible preferred mapped\nPASS fallback mapped\nPASS empty selection preserved\nPASS invalid fallback still fails\nPASS rule failure does not become absence\nPASS ranking preserves existing deterministic ties\nPASS projection parity with existing ranking\nPASS review reads do not write registry\nPASS old report remains stable after actual registry update\nPASS fresh selection sees explicit registry update\nPASS no matches returns empty report\nPASS null source rejected by existing stream contract\nPASS null rule rejected by existing stream contract\nPASS null order rejected by existing stream contract\nPASS mixed manifest preferred typed value\nPASS mixed manifest fallback typed value\nPASS mixed manifest ranked IDs\nPASS mixed manifest empty report\nPASS real manifest registry unchanged\n48 checks passed\n=== com.atsj.survey.service.SurveyOutcomeReviewTest ===\nPASS instanceof binding obtains typed preferred payload\nPASS fallback carries same value type\nPASS empty outcome preserves both input IDs\nPASS variant equality uses record values\nPASS equal payloads with different variants are distinct\nPASS preferred dispatch extracts nested components\nPASS fallback dispatch extracts nested components\nPASS empty dispatch extracts both IDs\nPASS preferred optional bridge\nPASS fallback optional bridge\nPASS empty optional bridge\nPASS preferred rejects null value\nPASS fallback rejects null value\nPASS empty result rejects null preferred\nPASS empty result rejects blank fallback\nPASS formatter rejects null outcome explicitly\nPASS bridge rejects null outcome\nPASS preferred selected when eligible\nPASS preferred selection does not read or evaluate fallback\nPASS missing preferred uses typed fallback\nPASS missing preferred skips rule and reads fallback once\nPASS ineligible preferred classified as fallback\nPASS ineligible preferred and fallback read once each\nPASS both ineligible produce explicit empty variant\nPASS empty result preserves fallback lookup order\nPASS same eligible ID uses preferred variant\nPASS same selected ID read once\nPASS same absent ID produces empty variant\nPASS same missing ID read once\nPASS ID matching remains case sensitive\nPASS typed selection never writes registry\nPASS missing store rejected\nPASS invalid preferred rejected\nPASS invalid fallback rejected before preferred read\nPASS null rule rejected\nPASS all invalid requests rejected before any store read\nPASS store failure propagates unchanged without fallback\nPASS rule failure propagates unchanged without fallback\nPASS real manifest optional parity at 10\nPASS real manifest typed variant at 10\nPASS real manifest optional parity at 15\nPASS real manifest typed variant at 15\nPASS real manifest optional parity at 21\nPASS real manifest typed variant at 21\nPASS real manifest registry unchanged\nPASS header-only manifest produces explicit empty variant\n46 checks passed\n=== com.atsj.survey.service.SurveyTimestampReviewTest ===\nPASS record equality includes outcome and instant\nPASS different instants remain distinct\nPASS canonical first UTC timestamp\nPASS canonical second UTC timestamp\nPASS ISO instant text round trip\nPASS overlap has identical local date and time\nPASS first overlap offset\nPASS second overlap offset\nPASS first zoned conversion preserves instant\nPASS second zoned conversion preserves instant\nPASS explicit UTC presentation\nPASS timeline order independent of local time\nPASS null outcome rejected\nPASS null timestamp rejected\nPASS null display zone rejected\nPASS null clock rejected\nPASS preferred wrapped without changing outcome\nPASS clock result retained\nPASS one capture after preferred selection\nPASS fallback wrapped\nPASS one capture after fallback selection\nPASS normal no-selection timestamped\nPASS one capture after no selection\nPASS same ID read once and stamped once\nPASS invalid fallback rejected\nPASS invalid request never reads clock or store\nPASS store failure propagates without clock\nPASS rule failure propagates without clock\nPASS clock failure propagates without fallback\nPASS timestamped reviews never write registry\nPASS real manifest outcome parity 10\nPASS clock zone does not alter timestamp 10\nPASS deterministic capture 10\nPASS real manifest outcome parity 15\nPASS clock zone does not alter timestamp 15\nPASS deterministic capture 15\nPASS real manifest outcome parity 21\nPASS clock zone does not alter timestamp 21\nPASS deterministic capture 21\nPASS manifest registry unchanged\nPASS empty manifest yields stamped absence\n41 checks passed\n=== com.atsj.survey.service.SurveyReviewWindowTest ===\nPASS one nanosecond before start excluded\nPASS start included\nPASS last nanosecond included\nPASS end excluded\nPASS after end excluded\nPASS next window owns boundary\nPASS elapsed duration computed from instant endpoints\nPASS equal bounds yield empty window\nPASS fixed 24h lookback distinct from 25h calendar day\nPASS zero duration yields empty lookback\nPASS reversed endpoints rejected\nPASS negative lookback rejected\nPASS null start rejected\nPASS null end rejected\nPASS null point rejected\nPASS null lookback rejected\nPASS null lookback end rejected\nPASS instant underflow propagates\nPASS spring start UTC\nPASS spring end UTC\nPASS spring calendar day 23 hours\nPASS fall endpoints preserve actual offsets\nPASS fall calendar day 25 hours\nPASS UTC calendar day 24 hours\nPASS adjacent calendar windows touch without gaps\nPASS one calendar day reaches next midnight\nPASS 24 elapsed hours do not reach fall next midnight\nPASS calendar month handles shorter February\nPASS skipped civil date has empty window\nPASS null report date rejected\nPASS null calendar zone rejected\nPASS encounter order and equal duplicate entries retained\nPASS filter leaves input unchanged\nPASS filter owns independent immutable snapshot\nPASS result rejects mutation\nPASS empty input produces empty result\nPASS empty window produces empty result\nPASS null list rejected\nPASS null window rejected\nPASS null entry rejected even when no valid matches\nPASS manifest outcomes filtered by time, including absence\nPASS preferred outcome preserved\nPASS fallback outcome preserved\nPASS no eligible outcome preserved\nPASS manifest registry unchanged\n45 checks passed\n=== AcceptedSurveyTest ===\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\n=== BatchSubmissionTest ===\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\n=== FullSurveyBatchTest ===\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\n=== RoutePolicyTest ===\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\n=== SubmissionTest ===\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\n=== SurveyBatchTest ===\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\n=== SurveyValidationTest ===\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\n=== TypedSubmissionTest ===\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nAll configured test entry points completed successfully.\nmkdir -p build/dist\njava -m jdk.jartool/sun.tools.jar.Main --create --file \"build/dist/atsj-manifest.jar\" --main-class \"com.atsj.survey.cli.ManifestImportDemo\" -C build/packaged/main .\nPackaged build/dist/atsj-manifest.jar"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D030-A20": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Line 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OrderedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Natural IDs=[SUR-1601, SUR-1602, SUR-1603, SUR-తెలుగు]\nImage-ranked top=[SUR-1601, SUR-1602] Next=2\nImage-ranked rest=[SUR-తెలుగు, SUR-1603]\nByte-ranked IDs=[SUR-1601, SUR-1602, SUR-తెలుగు, SUR-1603]\nOriginal order=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.FilteredReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "AND IDs=[SUR-1602, SUR-1601]\nOR IDs=[SUR-1602, SUR-1601, SUR-తెలుగు]\nNOT IDs=[SUR-1603, SUR-తెలుగు]\nPrefix IDs=[SUR-తెలుగు]\nFiltered ranked first=[SUR-1601] Total=2 Next=1\nFiltered ranked second=[SUR-1602] Has next=false\nEmpty total=0\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.StreamReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Stream ranked IDs=[SUR-1601, SUR-1602]\nPage one=[SUR-1601] Total=2 Next=1\nPage two=[SUR-1602] Has next=false\nTop ID=[SUR-1601]\nFirst encountered=SUR-1602\nMissing match=<none>\nLoop parity=true\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.NumericReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "All Surveys=4 Images=37 Bytes=370\nAll Min=3 Max=20 AvgImages=9.25\nAll MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nFiltered Surveys=2 Images=30 Bytes=300\nFiltered Min=10 Max=20 AvgImages=15.00\nFiltered MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nEmpty Surveys=0 Images=0 Bytes=0\nEmpty Min=<none> Max=<none> AvgImages=<none>\nEmpty MeanSurveyBytesPerImage=<none> WeightedBytesPerImage=<none>\nLoop parity=true\nRegistry unchanged=true Surveys=4"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.GroupedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "SMALL Surveys=2 Images=7 Bytes=70\nMEDIUM Surveys=1 Images=10 Bytes=100\nLARGE Surveys=1 Images=20 Bytes=200\nAtLeast10=false Surveys=2 Images=7 Bytes=70\nAtLeast10=true Surveys=2 Images=30 Bytes=300\nFiltered bands=[MEDIUM, LARGE]\nEmpty=false Surveys=0 Images=0 Bytes=0\nEmpty=true Surveys=0 Images=0 Bytes=0\nGroup parity=true\nPartition parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.MapReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Index keys=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nSUR-1602 images=10\nMissing ID=null\nSMALL representative=SUR-తెలుగు\nMEDIUM representative=SUR-1602\nLARGE representative=SUR-1601\nSMALL IDs=[SUR-1603, SUR-తెలుగు]\nMEDIUM IDs=[SUR-1602]\nLARGE IDs=[SUR-1601]\nIndex parity=true\nGrouped ID count=4\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OptionalReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Preferred present=true\nSelected ID=SUR-1601\nSelected images=20\nFirst eligible ID=SUR-1601\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RecordReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Selected=SurveyReviewValue[id=SUR-1601, images=20, bytes=200]\nRanked IDs=[SUR-1601]\nFirst ranked=SUR-1601\nReport size=1\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OutcomeReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Outcome=FALLBACK id=SUR-1601 images=20 bytes=200\nOptional parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.TimestampReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15 2026-11-01T06:30:00Z America/Chicago"
    ],
    [
      "output",
      "Outcome=FALLBACK id=SUR-1601 images=20 bytes=200\nReviewedAt=2026-11-01T06:30:00Z\nDisplay=2026-11-01T01:30-05:00[America/Chicago]\nInstant round trip=true\nOutcome parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.TimeWindowReviewDemo packaged/fixtures/manifest/mixed.tsv 2026-11-01 America/Chicago"
    ],
    [
      "output",
      "Report date=2026-11-01 zone=America/Chicago\nWindow UTC=[2026-11-01T05:00:00Z, 2026-11-02T06:00:00Z)\nElapsed=PT25H\nFixture reviews=4 matched=2\n2026-11-01T05:00:00Z FALLBACK id=SUR-1601 images=20 bytes=200\n2026-11-02T05:59:59.999999999Z NO_ELIGIBLE preferred=SUR-1602 fallback=SUR-1601\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "sh ../day-018/setup/11-verify-archive.sh"
    ],
    [
      "output",
      "Artifact exists and is nonempty\ncom/atsj/survey/cli/ManifestImportDemo.class\nMain-Class: com.atsj.survey.cli.ManifestImportDemo\nExact production class set: 68\nNo extra non-class payload (no Java source or TSV fixture)"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D031-A03": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "mkdir -p build/decimal-probes"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d build/decimal-probes packaged/fixtures/decimal/DecimalPrecisionProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/decimal-probes DecimalPrecisionProbe"
    ],
    [
      "output",
      "double 0.1 + 0.2 = 0.30000000000000004\nnew BigDecimal(0.1) = 0.1000000000000000055511151231257827021181583404541015625\nBigDecimal.valueOf(0.1) = 0.1\nDecimal text sum = 0.3\n2.0 scale=1 precision=2\n2.00 scale=2 precision=3\nequals=false compareTo=0\nExact division: ArithmeticException: Non-terminating decimal expansion; no exact representable decimal result.\n1/3 rounded to 4 decimals = 0.3333\n2.345 HALF_UP=2.35\n2.345 HALF_EVEN=2.34"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D031-A05": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d build/decimal-probes packaged/fixtures/decimal/PrematureRoundProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/decimal-probes PrematureRoundProbe"
    ],
    [
      "output",
      "Two exact lines: 0.005 + 0.005\nRounded per line = 0.02\nRounded combined = 0.01\nException in thread \"main\" java.lang.AssertionError: Premature rounding overstates batch estimate\n\tat PrematureRoundProbe.main(PrematureRoundProbe.java:12)"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D031-A10": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/SurveyCostRates.java packaged/src/main/java/com/atsj/survey/service/SurveyCostEstimate.java packaged/src/main/java/com/atsj/survey/service/SurveyCostEstimator.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/decimal-probes packaged/fixtures/decimal/ExactBatchProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/decimal-probes ExactBatchProbe"
    ],
    [
      "output",
      "Exact batch = 0.010000000000000\nRounded batch USD = 0.01\nPASS Round combined estimate once"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D031-A12": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/cli/CostEstimateDemo.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.CostEstimateDemo packaged/fixtures/manifest/mixed.tsv 0.015 0.125"
    ],
    [
      "output",
      "Illustrative rates USD/image=0.015000 USD/decimal GB=0.125000\nAccepted surveys=4\nExact image cost=0.555000\nExact storage cost=0.000000046250000\nExact estimate=0.555000046250000\nRounded estimate USD=0.56\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.CostEstimateDemo packaged/fixtures/manifest/mixed.tsv 0 0"
    ],
    [
      "output",
      "Illustrative rates USD/image=0.000000 USD/decimal GB=0.000000\nAccepted surveys=4\nExact image cost=0.000000\nExact storage cost=0.000000000000000\nExact estimate=0.000000000000000\nRounded estimate USD=0.00\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D031-A18": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/test packaged/src/test/java/com/atsj/survey/service/SurveyCostEstimatorTest.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/packaged/test com.atsj.survey.service.SurveyCostEstimatorTest"
    ],
    [
      "output",
      "PASS Normalized rate equality\nPASS Normalized rate hash parity\nPASS Canonical six-place scale\nPASS Zero rates allowed\nPASS Maximum rate precision\nPASS Exact trailing-zero normalization\nPASS COST_RATE_OUT_OF_RANGE\nPASS COST_RATE_OUT_OF_RANGE\nPASS COST_RATE_PRECISION\nPASS COST_RATE_PRECISION\nPASS MISSING_COST_RATE\nPASS MISSING_COST_RATE\nPASS Image multiplication exact\nPASS Decimal GB conversion preserves one byte\nPASS No intermediate rounding\nPASS Round combined total to cents\nPASS Two half-cent lines exact\nPASS Premature rounding regression\nPASS HALF_UP exact midpoint\nPASS Below midpoint rounds down\nPASS Above midpoint rounds up\nPASS Canonical exact total scale\nPASS Aggregate image counts exceed int safely\nPASS Aggregate bytes exceed long safely\nPASS Large totals remain exact\nPASS Input list unchanged\nPASS Duplicate occurrences retained\nPASS Result independent of later list mutation\nPASS Empty estimate is zero with cents scale\nPASS Empty exact total is zero\nPASS Zero rates produce zero cost\nPASS MISSING_COST_SURVEYS\nPASS MISSING_COST_RATES\nPASS MISSING_COST_SURVEY\nPASS NEGATIVE_COST_COMPONENT\nPASS MISSING_COST_COMPONENT\nPASS Cost value canonical equality\nPASS Only four accepted manifest records priced\nPASS 37 accepted images priced exactly\nPASS 370 accepted bytes priced exactly\nPASS Manifest combined estimate exact\nPASS Manifest estimate rounded once\nPASS Manifest registry unchanged\n43 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D031-A19": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "make package JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAR='java -m jdk.jartool/sun.tools.jar.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 68 packaged production sources\nCompiling 20 packaged test sources\nCompiling 45 historical sources\n=== com.atsj.survey.service.ManifestImportTest ===\nPASS ID preserved; numeric whitespace stripped\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_ID\nPASS parser rejects INVALID_COUNT\nPASS parser rejects INVALID_BYTES\nPASS parser rejects INVALID_LATITUDE\nPASS parser rejects INVALID_LONGITUDE\nPASS mixed summary counts\nPASS physical line numbers include header\nPASS duplicate row rejected\nPASS trailing field correctly classified\nPASS blank physical row rejected\nPASS duplicate never overwrites accepted value\nPASS accepted records retain input order\nPASS UTF-8 ID decoded\nPASS inventory includes accepted records only\nPASS immutable outcome list\nPASS repeat import is insert-only\nPASS header-only manifest\nPASS bad header fails before writes\nPASS empty file must have header\nPASS missing file propagates IOException without writes\nPASS invalid UTF-8 propagates file-level IOException\nPASS null path rejected\nPASS null dependency rejected\nPASS late read failure propagates\nPASS successful earlier write remains after I/O failure\nPASS borrowed reader not closed by importer\nPASS try-with-resources owner closes reader after failure\n33 checks passed\n=== com.atsj.survey.service.ManifestParserProbe ===\nTrailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true\n=== com.atsj.survey.service.SurveyInterfaceTest ===\nPASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed\n=== com.atsj.survey.service.SurveyUpdateEqualityTest ===\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\n=== com.atsj.survey.service.SurveyRegistryTest ===\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\n=== com.atsj.survey.service.RoutingServiceTest ===\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\n=== com.atsj.survey.service.ExternalIntakeServiceTest ===\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\n=== com.atsj.survey.service.PageTest ===\nPASS first page order\nPASS first page metadata\nPASS first page next offset\nPASS partial final page\nPASS final page boundary\nPASS offset at total\nPASS empty source\nPASS overflow-safe large limit\nPASS INVALID_PAGE_OFFSET offset=-1 limit=2\nPASS INVALID_PAGE_OFFSET offset=5 limit=2\nPASS INVALID_PAGE_LIMIT offset=0 limit=0\nPASS INVALID_PAGE_LIMIT offset=0 limit=-1\nPASS MISSING_PAGE_SOURCE offset=0 limit=1\nPASS source mutation does not alter page\nPASS immutable page items\nPASS selected null element rejected\nPASS null outside selected slice not scanned\nPASS producer wildcard and typed reads\nPASS accepted survey page\nPASS row outcome page\nPASS review does not mutate registry\n21 checks passed\n=== com.atsj.survey.service.OrderedViewsTest ===\nPASS natural comparable order and duplicates\nPASS original source not sorted\nPASS explicit comparator overrides natural order\nPASS equal comparison preserves stable source order\nPASS inherited supertype comparable bound\nPASS supertype comparator consumes subtype values\nPASS empty source\nPASS single element\nPASS MISSING_REVIEW_SOURCE\nPASS MISSING_REVIEW_COMPARATOR\nPASS null element rejected before sort\nPASS sorted result immutable\nPASS source mutation does not change sorted snapshot\nPASS image descending and ID tie-break\nPASS ascending ID on equal image count\nPASS large byte counts descending\nPASS large-byte sign symmetry\nPASS ascending ID on equal bytes\nPASS comparison equality not object equality\nPASS zero comparison retains distinct entries\nPASS representative transitivity\nPASS actual manifest image order\nPASS sort before paginate\nPASS registry insertion order unchanged\nPASS registry values unchanged\nPASS actual fixture byte ranking\n26 checks passed\n=== com.atsj.survey.service.FilteredViewsTest ===\nPASS consumer predicate, encounter order and duplicates\nPASS source unchanged\nPASS shallow snapshot independent of source edit\nPASS immutable result\nPASS empty source\nPASS none match\nPASS all match\nPASS MISSING_FILTER_SOURCE\nPASS MISSING_FILTER_RULE\nPASS null element rejected before callbacks\nPASS rule evaluated once per item in encounter order\nPASS callback failure propagates\nPASS lambda and anonymous class same result\nPASS Comparable is also a functional interface\nPASS inclusive image minimum\nPASS inclusive byte minimum\nPASS zero minima valid\nPASS long boundary\nPASS NEGATIVE_IMAGE_MINIMUM\nPASS NEGATIVE_BYTE_MINIMUM\nPASS EMPTY_ID_PREFIX\nPASS EMPTY_ID_PREFIX\nPASS exact UTF-8 case-sensitive prefix\nPASS AND requires both rules\nPASS OR admits either rule\nPASS NOT complements composite\nPASS AND skips right on false\nPASS OR skips right on true\nPASS AND evaluates right on true\nPASS OR evaluates right on false\nPASS factory captures original parameter value\nPASS actual manifest preserves matching encounter order\nPASS filter then sort then paginate\nPASS second page exhausts matching total\nPASS empty filtered page\nPASS registry unchanged\n36 checks passed\n=== com.atsj.survey.service.SurveyStreamReviewTest ===\nPASS global filter-sort and duplicate preservation\nPASS stream and loop parity\nPASS source unchanged\nPASS unmodifiable stream list\nPASS result unaffected by later source replacement\nPASS sort before limit and map ID\nPASS zero preview limit\nPASS oversized preview retains all matches\nPASS alternate byte ranking\nPASS consumer variance and stable equal keys\nPASS empty ranked source\nPASS empty preview\nPASS first encounter not highest ranked\nPASS no match Optional empty\nPASS empty source fallback\nPASS findFirst short-circuits before later element\nPASS independent fresh pipelines\nPASS MISSING_STREAM_SOURCE\nPASS MISSING_STREAM_RULE\nPASS MISSING_STREAM_ORDER\nPASS NEGATIVE_STREAM_LIMIT\nPASS snapshot rejects null before short circuit\nPASS callback failure propagates\nPASS filter even then double\nPASS natural ascending stream sort\nPASS descending top three\nPASS actual manifest loop parity\nPASS actual ranked page total\nPASS actual second page\nPASS actual top ID projection\nPASS actual first matching ID\nPASS actual Unicode ID projection\nPASS actual empty ranked page\nPASS registry unchanged\n34 checks passed\n=== com.atsj.survey.service.SurveyNumericReviewTest ===\nPASS record count not image count\nPASS exact image total\nPASS exact byte total\nPASS minimum image count\nPASS maximum image count\nPASS average images per survey\nPASS unweighted mean per-survey ratio\nPASS weighted mean bytes per image\nPASS predicate applied once per record in encounter order\nPASS source unchanged\nPASS summary survives source changes\nPASS filter before reductions\nPASS one match extrema\nPASS single record average\nPASS duplicate occurrences counted\nPASS consumer variance\nPASS zero identities for no matches\nPASS empty extrema not zero\nPASS empty averages not fabricated\nPASS empty input\nPASS valid zero bytes differs from absence\nPASS widen image counts before addition\nPASS exact long upper boundary\nPASS int maximum remains representable\nPASS primitive average over widened sum\nPASS long byte overflow rejected\nPASS MISSING_NUMERIC_SOURCE\nPASS MISSING_NUMERIC_RULE\nPASS null entry rejected before predicate\nPASS callback exception propagated\nPASS int sum wrap demonstration\nPASS long sum wrap demonstration\nPASS practice exact whole sum\nPASS practice odd sum\nPASS practice even sum\nPASS practice odd square sum\nPASS actual full manifest totals\nPASS actual selected totals\nPASS actual selected extrema and average\nPASS actual byte averages\nPASS actual registry and old report unchanged\n41 checks passed\n=== com.atsj.survey.service.SurveyGroupedReviewTest ===\nPASS 9 is small\nPASS 10 is medium\nPASS 19 is medium\nPASS 20 is large\nPASS enum declaration order not encounter order\nPASS small totals\nPASS medium totals\nPASS large totals\nPASS group unweighted ratio\nPASS group weighted ratio\nPASS one filter visit per occurrence\nPASS source unchanged\nPASS summary independent of later source change\nPASS group result immutable\nPASS no matching groups\nPASS empty source has no bands\nPASS missing small key after filtering\nPASS duplicate occurrences retained\nPASS both keys in explicit order\nPASS false retains rejected records\nPASS true retains matching records\nPASS partition predicate once per occurrence\nPASS partition immutable\nPASS empty partition has both zero summaries\nPASS empty partition optional metrics absent\nPASS all match still has false key\nPASS none match still has true key\nPASS predicate supertype accepted\nPASS overflow within band rejected\nPASS overflow within partition rejected\nPASS separate representable groups even when global byte total overflows\nPASS null grouping source rejected\nPASS null partition predicate rejected\nPASS null entry rejected\nPASS no callback before snapshot validation\nPASS partition callback exception propagated\nPASS toMap rejects colliding keys\nPASS group words by length without dropping values\nPASS downstream counting counts elements in each key\nPASS manifest small\nPASS manifest medium\nPASS manifest large\nPASS manifest below threshold\nPASS manifest at or above threshold\nPASS registry and old inventory unchanged\n45 checks passed\n=== com.atsj.survey.service.SurveyMapReviewTest ===\nPASS index preserves encountered keys\nPASS index retains original immutable value\nPASS identifier lookup is exact\nPASS absent ID\nPASS empty index\nPASS index immutable\nPASS index leaves source unchanged\nPASS index owns its mapping snapshot\nPASS identical duplicate rejected\nPASS conflicting duplicate diagnostic\nPASS representatives use enum order\nPASS larger count wins, first tie retained\nPASS reverse tie retains new first\nPASS smaller later candidate cannot replace winner\nPASS other bands unaffected\nPASS absent bands not manufactured\nPASS empty representatives\nPASS representative map immutable\nPASS representatives leave source unchanged\nPASS representatives own snapshot\nPASS group keys in enum order\nPASS nested IDs preserve order and repetitions\nPASS other band projected\nPASS absent band omitted\nPASS empty grouped map\nPASS outer group map immutable\nPASS nested list immutable\nPASS grouping leaves source unchanged\nPASS grouped IDs own snapshot\nPASS null index source rejected\nPASS null representative source rejected\nPASS null grouped source rejected\nPASS null index element rejected\nPASS null representative element rejected\nPASS null group element rejected\nPASS manifest index parity\nPASS accepted first duplicate remains\nPASS manifest small representative\nPASS manifest medium representative\nPASS manifest large representative\nPASS manifest small IDs retain both records\nPASS grouped ID count equals accepted count\nPASS registry unchanged\n43 checks passed\n=== com.atsj.survey.service.SurveyOptionalReviewTest ===\nPASS present survey wraps original value\nPASS exact case-sensitive absent lookup\nPASS missing survey returns empty\nPASS legacy null API unchanged\nPASS required existing survey\nPASS required lookup reports named missing error\nPASS of rejects null\nPASS ofNullable turns null into empty\nPASS unchecked empty get fails\nPASS eligible preferred wins\nPASS fallback lookup and predicate remain lazy\nPASS missing preferred uses fallback\nPASS empty preferred skips predicate\nPASS ineligible preferred uses eligible fallback\nPASS fallback read after preferred rejection\nPASS both ineligible gives empty\nPASS both missing gives empty\nPASS same ineligible ID gives empty\nPASS same ID evaluated once\nPASS selection does not mutate registry\nPASS missing store rejected\nPASS blank ID rejected\nPASS null ID rejected\nPASS invalid fallback rejected even when primary present\nPASS null filter rejected\nPASS null choice filter rejected\nPASS invalid requests do not read store\nPASS store failure propagates without fallback\nPASS predicate failure propagates without fallback\nPASS orElse evaluates argument eagerly\nPASS orElseGet skips present fallback\nPASS orElseGet evaluates empty fallback once\nPASS map transforms present value\nPASS map skips empty value\nPASS filter skips empty value\nPASS map null result becomes empty\nPASS flatMap composes optional result\nPASS flatMap callback must return Optional\nPASS manifest preferred choice\nPASS manifest fallback choice\nPASS manifest no eligible selection\nPASS stream ID flatMaps to survey\nPASS empty stream selection remains empty\nPASS manifest registry unchanged\n44 checks passed\n=== com.atsj.survey.service.SurveyRecordReviewTest ===\nPASS record component accessors\nPASS distinct references with equal record values\nPASS equal records have equal hash\nPASS ID participates in value equality\nPASS images participate in value equality\nPASS bytes participate in value equality\nPASS equal values deduplicate in hash set\nPASS generated display names and values\nPASS domain projection matches direct value\nPASS projection equality deliberately excludes coordinates\nPASS zero bytes are permitted\nPASS null ID rejected\nPASS blank ID rejected\nPASS zero images rejected\nPASS negative images rejected\nPASS negative bytes rejected\nPASS null domain projection rejected\nPASS constructor copies mutable input\nPASS ID projection retains order\nPASS size and first value\nPASS record hash remains stable after source mutation\nPASS report equality follows ordered component list\nPASS reversed order is a different report\nPASS record list accessor immutable\nPASS derived ID list immutable\nPASS null component list rejected\nPASS null element rejected\nPASS empty report is valid\nPASS empty report has no first value\nPASS eligible preferred mapped\nPASS fallback mapped\nPASS empty selection preserved\nPASS invalid fallback still fails\nPASS rule failure does not become absence\nPASS ranking preserves existing deterministic ties\nPASS projection parity with existing ranking\nPASS review reads do not write registry\nPASS old report remains stable after actual registry update\nPASS fresh selection sees explicit registry update\nPASS no matches returns empty report\nPASS null source rejected by existing stream contract\nPASS null rule rejected by existing stream contract\nPASS null order rejected by existing stream contract\nPASS mixed manifest preferred typed value\nPASS mixed manifest fallback typed value\nPASS mixed manifest ranked IDs\nPASS mixed manifest empty report\nPASS real manifest registry unchanged\n48 checks passed\n=== com.atsj.survey.service.SurveyOutcomeReviewTest ===\nPASS instanceof binding obtains typed preferred payload\nPASS fallback carries same value type\nPASS empty outcome preserves both input IDs\nPASS variant equality uses record values\nPASS equal payloads with different variants are distinct\nPASS preferred dispatch extracts nested components\nPASS fallback dispatch extracts nested components\nPASS empty dispatch extracts both IDs\nPASS preferred optional bridge\nPASS fallback optional bridge\nPASS empty optional bridge\nPASS preferred rejects null value\nPASS fallback rejects null value\nPASS empty result rejects null preferred\nPASS empty result rejects blank fallback\nPASS formatter rejects null outcome explicitly\nPASS bridge rejects null outcome\nPASS preferred selected when eligible\nPASS preferred selection does not read or evaluate fallback\nPASS missing preferred uses typed fallback\nPASS missing preferred skips rule and reads fallback once\nPASS ineligible preferred classified as fallback\nPASS ineligible preferred and fallback read once each\nPASS both ineligible produce explicit empty variant\nPASS empty result preserves fallback lookup order\nPASS same eligible ID uses preferred variant\nPASS same selected ID read once\nPASS same absent ID produces empty variant\nPASS same missing ID read once\nPASS ID matching remains case sensitive\nPASS typed selection never writes registry\nPASS missing store rejected\nPASS invalid preferred rejected\nPASS invalid fallback rejected before preferred read\nPASS null rule rejected\nPASS all invalid requests rejected before any store read\nPASS store failure propagates unchanged without fallback\nPASS rule failure propagates unchanged without fallback\nPASS real manifest optional parity at 10\nPASS real manifest typed variant at 10\nPASS real manifest optional parity at 15\nPASS real manifest typed variant at 15\nPASS real manifest optional parity at 21\nPASS real manifest typed variant at 21\nPASS real manifest registry unchanged\nPASS header-only manifest produces explicit empty variant\n46 checks passed\n=== com.atsj.survey.service.SurveyTimestampReviewTest ===\nPASS record equality includes outcome and instant\nPASS different instants remain distinct\nPASS canonical first UTC timestamp\nPASS canonical second UTC timestamp\nPASS ISO instant text round trip\nPASS overlap has identical local date and time\nPASS first overlap offset\nPASS second overlap offset\nPASS first zoned conversion preserves instant\nPASS second zoned conversion preserves instant\nPASS explicit UTC presentation\nPASS timeline order independent of local time\nPASS null outcome rejected\nPASS null timestamp rejected\nPASS null display zone rejected\nPASS null clock rejected\nPASS preferred wrapped without changing outcome\nPASS clock result retained\nPASS one capture after preferred selection\nPASS fallback wrapped\nPASS one capture after fallback selection\nPASS normal no-selection timestamped\nPASS one capture after no selection\nPASS same ID read once and stamped once\nPASS invalid fallback rejected\nPASS invalid request never reads clock or store\nPASS store failure propagates without clock\nPASS rule failure propagates without clock\nPASS clock failure propagates without fallback\nPASS timestamped reviews never write registry\nPASS real manifest outcome parity 10\nPASS clock zone does not alter timestamp 10\nPASS deterministic capture 10\nPASS real manifest outcome parity 15\nPASS clock zone does not alter timestamp 15\nPASS deterministic capture 15\nPASS real manifest outcome parity 21\nPASS clock zone does not alter timestamp 21\nPASS deterministic capture 21\nPASS manifest registry unchanged\nPASS empty manifest yields stamped absence\n41 checks passed\n=== com.atsj.survey.service.SurveyReviewWindowTest ===\nPASS one nanosecond before start excluded\nPASS start included\nPASS last nanosecond included\nPASS end excluded\nPASS after end excluded\nPASS next window owns boundary\nPASS elapsed duration computed from instant endpoints\nPASS equal bounds yield empty window\nPASS fixed 24h lookback distinct from 25h calendar day\nPASS zero duration yields empty lookback\nPASS reversed endpoints rejected\nPASS negative lookback rejected\nPASS null start rejected\nPASS null end rejected\nPASS null point rejected\nPASS null lookback rejected\nPASS null lookback end rejected\nPASS instant underflow propagates\nPASS spring start UTC\nPASS spring end UTC\nPASS spring calendar day 23 hours\nPASS fall endpoints preserve actual offsets\nPASS fall calendar day 25 hours\nPASS UTC calendar day 24 hours\nPASS adjacent calendar windows touch without gaps\nPASS one calendar day reaches next midnight\nPASS 24 elapsed hours do not reach fall next midnight\nPASS calendar month handles shorter February\nPASS skipped civil date has empty window\nPASS null report date rejected\nPASS null calendar zone rejected\nPASS encounter order and equal duplicate entries retained\nPASS filter leaves input unchanged\nPASS filter owns independent immutable snapshot\nPASS result rejects mutation\nPASS empty input produces empty result\nPASS empty window produces empty result\nPASS null list rejected\nPASS null window rejected\nPASS null entry rejected even when no valid matches\nPASS manifest outcomes filtered by time, including absence\nPASS preferred outcome preserved\nPASS fallback outcome preserved\nPASS no eligible outcome preserved\nPASS manifest registry unchanged\n45 checks passed\n=== com.atsj.survey.service.SurveyCostEstimatorTest ===\nPASS Normalized rate equality\nPASS Normalized rate hash parity\nPASS Canonical six-place scale\nPASS Zero rates allowed\nPASS Maximum rate precision\nPASS Exact trailing-zero normalization\nPASS COST_RATE_OUT_OF_RANGE\nPASS COST_RATE_OUT_OF_RANGE\nPASS COST_RATE_PRECISION\nPASS COST_RATE_PRECISION\nPASS MISSING_COST_RATE\nPASS MISSING_COST_RATE\nPASS Image multiplication exact\nPASS Decimal GB conversion preserves one byte\nPASS No intermediate rounding\nPASS Round combined total to cents\nPASS Two half-cent lines exact\nPASS Premature rounding regression\nPASS HALF_UP exact midpoint\nPASS Below midpoint rounds down\nPASS Above midpoint rounds up\nPASS Canonical exact total scale\nPASS Aggregate image counts exceed int safely\nPASS Aggregate bytes exceed long safely\nPASS Large totals remain exact\nPASS Input list unchanged\nPASS Duplicate occurrences retained\nPASS Result independent of later list mutation\nPASS Empty estimate is zero with cents scale\nPASS Empty exact total is zero\nPASS Zero rates produce zero cost\nPASS MISSING_COST_SURVEYS\nPASS MISSING_COST_RATES\nPASS MISSING_COST_SURVEY\nPASS NEGATIVE_COST_COMPONENT\nPASS MISSING_COST_COMPONENT\nPASS Cost value canonical equality\nPASS Only four accepted manifest records priced\nPASS 37 accepted images priced exactly\nPASS 370 accepted bytes priced exactly\nPASS Manifest combined estimate exact\nPASS Manifest estimate rounded once\nPASS Manifest registry unchanged\n43 checks passed\n=== AcceptedSurveyTest ===\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\n=== BatchSubmissionTest ===\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\n=== FullSurveyBatchTest ===\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\n=== RoutePolicyTest ===\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\n=== SubmissionTest ===\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\n=== SurveyBatchTest ===\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\n=== SurveyValidationTest ===\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\n=== TypedSubmissionTest ===\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nAll configured test entry points completed successfully.\nmkdir -p build/dist\njava -m jdk.jartool/sun.tools.jar.Main --create --file \"build/dist/atsj-manifest.jar\" --main-class \"com.atsj.survey.cli.ManifestImportDemo\" -C build/packaged/main .\nPackaged build/dist/atsj-manifest.jar"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D031-A20": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Line 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OrderedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Natural IDs=[SUR-1601, SUR-1602, SUR-1603, SUR-తెలుగు]\nImage-ranked top=[SUR-1601, SUR-1602] Next=2\nImage-ranked rest=[SUR-తెలుగు, SUR-1603]\nByte-ranked IDs=[SUR-1601, SUR-1602, SUR-తెలుగు, SUR-1603]\nOriginal order=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.FilteredReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "AND IDs=[SUR-1602, SUR-1601]\nOR IDs=[SUR-1602, SUR-1601, SUR-తెలుగు]\nNOT IDs=[SUR-1603, SUR-తెలుగు]\nPrefix IDs=[SUR-తెలుగు]\nFiltered ranked first=[SUR-1601] Total=2 Next=1\nFiltered ranked second=[SUR-1602] Has next=false\nEmpty total=0\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.StreamReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Stream ranked IDs=[SUR-1601, SUR-1602]\nPage one=[SUR-1601] Total=2 Next=1\nPage two=[SUR-1602] Has next=false\nTop ID=[SUR-1601]\nFirst encountered=SUR-1602\nMissing match=<none>\nLoop parity=true\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.NumericReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "All Surveys=4 Images=37 Bytes=370\nAll Min=3 Max=20 AvgImages=9.25\nAll MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nFiltered Surveys=2 Images=30 Bytes=300\nFiltered Min=10 Max=20 AvgImages=15.00\nFiltered MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nEmpty Surveys=0 Images=0 Bytes=0\nEmpty Min=<none> Max=<none> AvgImages=<none>\nEmpty MeanSurveyBytesPerImage=<none> WeightedBytesPerImage=<none>\nLoop parity=true\nRegistry unchanged=true Surveys=4"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.GroupedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "SMALL Surveys=2 Images=7 Bytes=70\nMEDIUM Surveys=1 Images=10 Bytes=100\nLARGE Surveys=1 Images=20 Bytes=200\nAtLeast10=false Surveys=2 Images=7 Bytes=70\nAtLeast10=true Surveys=2 Images=30 Bytes=300\nFiltered bands=[MEDIUM, LARGE]\nEmpty=false Surveys=0 Images=0 Bytes=0\nEmpty=true Surveys=0 Images=0 Bytes=0\nGroup parity=true\nPartition parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.MapReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Index keys=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nSUR-1602 images=10\nMissing ID=null\nSMALL representative=SUR-తెలుగు\nMEDIUM representative=SUR-1602\nLARGE representative=SUR-1601\nSMALL IDs=[SUR-1603, SUR-తెలుగు]\nMEDIUM IDs=[SUR-1602]\nLARGE IDs=[SUR-1601]\nIndex parity=true\nGrouped ID count=4\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OptionalReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Preferred present=true\nSelected ID=SUR-1601\nSelected images=20\nFirst eligible ID=SUR-1601\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RecordReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Selected=SurveyReviewValue[id=SUR-1601, images=20, bytes=200]\nRanked IDs=[SUR-1601]\nFirst ranked=SUR-1601\nReport size=1\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OutcomeReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Outcome=FALLBACK id=SUR-1601 images=20 bytes=200\nOptional parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.TimestampReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15 2026-11-01T06:30:00Z America/Chicago"
    ],
    [
      "output",
      "Outcome=FALLBACK id=SUR-1601 images=20 bytes=200\nReviewedAt=2026-11-01T06:30:00Z\nDisplay=2026-11-01T01:30-05:00[America/Chicago]\nInstant round trip=true\nOutcome parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.TimeWindowReviewDemo packaged/fixtures/manifest/mixed.tsv 2026-11-01 America/Chicago"
    ],
    [
      "output",
      "Report date=2026-11-01 zone=America/Chicago\nWindow UTC=[2026-11-01T05:00:00Z, 2026-11-02T06:00:00Z)\nElapsed=PT25H\nFixture reviews=4 matched=2\n2026-11-01T05:00:00Z FALLBACK id=SUR-1601 images=20 bytes=200\n2026-11-02T05:59:59.999999999Z NO_ELIGIBLE preferred=SUR-1602 fallback=SUR-1601\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.CostEstimateDemo packaged/fixtures/manifest/mixed.tsv 0.015 0.125"
    ],
    [
      "output",
      "Illustrative rates USD/image=0.015000 USD/decimal GB=0.125000\nAccepted surveys=4\nExact image cost=0.555000\nExact storage cost=0.000000046250000\nExact estimate=0.555000046250000\nRounded estimate USD=0.56\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "sh ../day-018/setup/11-verify-archive.sh"
    ],
    [
      "output",
      "Artifact exists and is nonempty\ncom/atsj/survey/cli/ManifestImportDemo.class\nMain-Class: com.atsj.survey.cli.ManifestImportDemo\nExact production class set: 72\nNo extra non-class payload (no Java source or TSV fixture)"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D032-A03": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "mkdir -p build/regex-probes"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d build/regex-probes packaged/fixtures/regex/MatcherBasicsProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/regex-probes MatcherBasicsProbe"
    ],
    [
      "output",
      "Valid matches=true\nPrefix matches=false find=true lookingAt=false\nSuffix matches=false find=true lookingAt=true\nMatch=PR-20261216-000042 start=5\nDate=20261216 sequence=000042\nIMG-.*; -> IMG-A;IMG-B;\nIMG-.*?; -> IMG-A;\nIMG-.*+; -> no match\nDot wildcard=true\nEscaped dot=false\nQuoted literal=true"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D032-A05": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d build/regex-probes packaged/fixtures/regex/SubstringValidationProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/regex-probes SubstringValidationProbe"
    ],
    [
      "output",
      "Raw input=LOG: PR-20261216-000042 trailing\nSubstring validator accepted=true\nException in thread \"main\" java.lang.AssertionError: Substring matching accepted invalid processing reference\n\tat SubstringValidationProbe.main(SubstringValidationProbe.java:10)"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D032-A09": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/ProcessingReference.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/regex-probes packaged/fixtures/regex/FullReferenceValidationProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/regex-probes FullReferenceValidationProbe"
    ],
    [
      "output",
      "Rejected contaminated input: INVALID_REFERENCE_SHAPE\nAccepted=PR-20261216-000042\nDate=2026-12-16 sequence=42\nPASS Whole-field validation"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D032-A12": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/ProcessingRequestDraft.java packaged/src/main/java/com/atsj/survey/cli/ProcessingReferenceDemo.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.ProcessingReferenceDemo packaged/fixtures/manifest/mixed.tsv SUR-తెలుగు PR-20261216-000042"
    ],
    [
      "output",
      "Draft reference=PR-20261216-000042\nReference date=2026-12-16 sequence=42\nSurvey=SUR-తెలుగు images=4 bytes=40\nDraft only; no job scheduled\nRegistry unchanged=true size=4"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.ProcessingReferenceDemo packaged/fixtures/manifest/mixed.tsv SUR-1601 \"LOG: PR-20261216-000042 trailing\""
    ],
    [
      "output",
      "Rejected: INVALID_REFERENCE_SHAPE\nRegistry unchanged=true size=4"
    ],
    [
      "note",
      "Exit code: 2"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.ProcessingReferenceDemo packaged/fixtures/manifest/mixed.tsv SUR-1601 PR-20230229-000042"
    ],
    [
      "output",
      "Rejected: INVALID_REFERENCE_DATE\nRegistry unchanged=true size=4"
    ],
    [
      "note",
      "Exit code: 2"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.ProcessingReferenceDemo packaged/fixtures/manifest/mixed.tsv SUR-BAD PR-20261216-000042"
    ],
    [
      "output",
      "Rejected: UNKNOWN_SURVEY_ID\nRegistry unchanged=true size=4"
    ],
    [
      "note",
      "Exit code: 2"
    ]
  ],
  "D032-A18": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/test packaged/src/test/java/com/atsj/survey/service/ProcessingReferenceTest.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/packaged/test com.atsj.survey.service.ProcessingReferenceTest"
    ],
    [
      "output",
      "PASS Named date group parsed\nPASS Named sequence group parsed as integer\nPASS Leading zeros reproduced\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS MISSING_PROCESSING_REFERENCE\nPASS Leap day accepted\nPASS INVALID_REFERENCE_DATE\nPASS INVALID_REFERENCE_DATE\nPASS INVALID_REFERENCE_DATE\nPASS INVALID_REFERENCE_DATE\nPASS Minimum year accepted\nPASS Maximum supported date and sequence\nPASS REFERENCE_YEAR_OUT_OF_RANGE\nPASS REFERENCE_SEQUENCE_OUT_OF_RANGE\nPASS MISSING_REFERENCE_DATE\nPASS REFERENCE_YEAR_OUT_OF_RANGE\nPASS REFERENCE_SEQUENCE_OUT_OF_RANGE\nPASS REFERENCE_SEQUENCE_OUT_OF_RANGE\nPASS Round trip PR-20261216-000042\nPASS Round trip PR-00010101-000001\nPASS Round trip PR-99991231-999999\nPASS Round trip PR-20240229-000010\nPASS Fixture confirms Arabic locale changes numeric formatting\nPASS Canonical reference uses ASCII regardless of ambient locale\nPASS Existing Unicode survey ID preserved\nPASS Draft uses accepted snapshot metadata\nPASS Separate structured reference\nPASS UNKNOWN_SURVEY_ID\nPASS UNKNOWN_SURVEY_ID\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_ID\nPASS MISSING_SURVEY_STORE\nPASS MISSING_DRAFT_REFERENCE\nPASS MISSING_DRAFT_SURVEY\nPASS All draft attempts leave registry unchanged\nPASS Explicit later update succeeds\nPASS Existing immutable draft unaffected by later registry update\nPASS New draft sees updated metadata\n50 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D032-A19": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "make package JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAR='java -m jdk.jartool/sun.tools.jar.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 71 packaged production sources\nCompiling 21 packaged test sources\nCompiling 45 historical sources\n=== com.atsj.survey.service.ManifestImportTest ===\nPASS ID preserved; numeric whitespace stripped\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_ID\nPASS parser rejects INVALID_COUNT\nPASS parser rejects INVALID_BYTES\nPASS parser rejects INVALID_LATITUDE\nPASS parser rejects INVALID_LONGITUDE\nPASS mixed summary counts\nPASS physical line numbers include header\nPASS duplicate row rejected\nPASS trailing field correctly classified\nPASS blank physical row rejected\nPASS duplicate never overwrites accepted value\nPASS accepted records retain input order\nPASS UTF-8 ID decoded\nPASS inventory includes accepted records only\nPASS immutable outcome list\nPASS repeat import is insert-only\nPASS header-only manifest\nPASS bad header fails before writes\nPASS empty file must have header\nPASS missing file propagates IOException without writes\nPASS invalid UTF-8 propagates file-level IOException\nPASS null path rejected\nPASS null dependency rejected\nPASS late read failure propagates\nPASS successful earlier write remains after I/O failure\nPASS borrowed reader not closed by importer\nPASS try-with-resources owner closes reader after failure\n33 checks passed\n=== com.atsj.survey.service.ManifestParserProbe ===\nTrailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true\n=== com.atsj.survey.service.SurveyInterfaceTest ===\nPASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed\n=== com.atsj.survey.service.SurveyUpdateEqualityTest ===\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\n=== com.atsj.survey.service.SurveyRegistryTest ===\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\n=== com.atsj.survey.service.RoutingServiceTest ===\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\n=== com.atsj.survey.service.ExternalIntakeServiceTest ===\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\n=== com.atsj.survey.service.PageTest ===\nPASS first page order\nPASS first page metadata\nPASS first page next offset\nPASS partial final page\nPASS final page boundary\nPASS offset at total\nPASS empty source\nPASS overflow-safe large limit\nPASS INVALID_PAGE_OFFSET offset=-1 limit=2\nPASS INVALID_PAGE_OFFSET offset=5 limit=2\nPASS INVALID_PAGE_LIMIT offset=0 limit=0\nPASS INVALID_PAGE_LIMIT offset=0 limit=-1\nPASS MISSING_PAGE_SOURCE offset=0 limit=1\nPASS source mutation does not alter page\nPASS immutable page items\nPASS selected null element rejected\nPASS null outside selected slice not scanned\nPASS producer wildcard and typed reads\nPASS accepted survey page\nPASS row outcome page\nPASS review does not mutate registry\n21 checks passed\n=== com.atsj.survey.service.OrderedViewsTest ===\nPASS natural comparable order and duplicates\nPASS original source not sorted\nPASS explicit comparator overrides natural order\nPASS equal comparison preserves stable source order\nPASS inherited supertype comparable bound\nPASS supertype comparator consumes subtype values\nPASS empty source\nPASS single element\nPASS MISSING_REVIEW_SOURCE\nPASS MISSING_REVIEW_COMPARATOR\nPASS null element rejected before sort\nPASS sorted result immutable\nPASS source mutation does not change sorted snapshot\nPASS image descending and ID tie-break\nPASS ascending ID on equal image count\nPASS large byte counts descending\nPASS large-byte sign symmetry\nPASS ascending ID on equal bytes\nPASS comparison equality not object equality\nPASS zero comparison retains distinct entries\nPASS representative transitivity\nPASS actual manifest image order\nPASS sort before paginate\nPASS registry insertion order unchanged\nPASS registry values unchanged\nPASS actual fixture byte ranking\n26 checks passed\n=== com.atsj.survey.service.FilteredViewsTest ===\nPASS consumer predicate, encounter order and duplicates\nPASS source unchanged\nPASS shallow snapshot independent of source edit\nPASS immutable result\nPASS empty source\nPASS none match\nPASS all match\nPASS MISSING_FILTER_SOURCE\nPASS MISSING_FILTER_RULE\nPASS null element rejected before callbacks\nPASS rule evaluated once per item in encounter order\nPASS callback failure propagates\nPASS lambda and anonymous class same result\nPASS Comparable is also a functional interface\nPASS inclusive image minimum\nPASS inclusive byte minimum\nPASS zero minima valid\nPASS long boundary\nPASS NEGATIVE_IMAGE_MINIMUM\nPASS NEGATIVE_BYTE_MINIMUM\nPASS EMPTY_ID_PREFIX\nPASS EMPTY_ID_PREFIX\nPASS exact UTF-8 case-sensitive prefix\nPASS AND requires both rules\nPASS OR admits either rule\nPASS NOT complements composite\nPASS AND skips right on false\nPASS OR skips right on true\nPASS AND evaluates right on true\nPASS OR evaluates right on false\nPASS factory captures original parameter value\nPASS actual manifest preserves matching encounter order\nPASS filter then sort then paginate\nPASS second page exhausts matching total\nPASS empty filtered page\nPASS registry unchanged\n36 checks passed\n=== com.atsj.survey.service.SurveyStreamReviewTest ===\nPASS global filter-sort and duplicate preservation\nPASS stream and loop parity\nPASS source unchanged\nPASS unmodifiable stream list\nPASS result unaffected by later source replacement\nPASS sort before limit and map ID\nPASS zero preview limit\nPASS oversized preview retains all matches\nPASS alternate byte ranking\nPASS consumer variance and stable equal keys\nPASS empty ranked source\nPASS empty preview\nPASS first encounter not highest ranked\nPASS no match Optional empty\nPASS empty source fallback\nPASS findFirst short-circuits before later element\nPASS independent fresh pipelines\nPASS MISSING_STREAM_SOURCE\nPASS MISSING_STREAM_RULE\nPASS MISSING_STREAM_ORDER\nPASS NEGATIVE_STREAM_LIMIT\nPASS snapshot rejects null before short circuit\nPASS callback failure propagates\nPASS filter even then double\nPASS natural ascending stream sort\nPASS descending top three\nPASS actual manifest loop parity\nPASS actual ranked page total\nPASS actual second page\nPASS actual top ID projection\nPASS actual first matching ID\nPASS actual Unicode ID projection\nPASS actual empty ranked page\nPASS registry unchanged\n34 checks passed\n=== com.atsj.survey.service.SurveyNumericReviewTest ===\nPASS record count not image count\nPASS exact image total\nPASS exact byte total\nPASS minimum image count\nPASS maximum image count\nPASS average images per survey\nPASS unweighted mean per-survey ratio\nPASS weighted mean bytes per image\nPASS predicate applied once per record in encounter order\nPASS source unchanged\nPASS summary survives source changes\nPASS filter before reductions\nPASS one match extrema\nPASS single record average\nPASS duplicate occurrences counted\nPASS consumer variance\nPASS zero identities for no matches\nPASS empty extrema not zero\nPASS empty averages not fabricated\nPASS empty input\nPASS valid zero bytes differs from absence\nPASS widen image counts before addition\nPASS exact long upper boundary\nPASS int maximum remains representable\nPASS primitive average over widened sum\nPASS long byte overflow rejected\nPASS MISSING_NUMERIC_SOURCE\nPASS MISSING_NUMERIC_RULE\nPASS null entry rejected before predicate\nPASS callback exception propagated\nPASS int sum wrap demonstration\nPASS long sum wrap demonstration\nPASS practice exact whole sum\nPASS practice odd sum\nPASS practice even sum\nPASS practice odd square sum\nPASS actual full manifest totals\nPASS actual selected totals\nPASS actual selected extrema and average\nPASS actual byte averages\nPASS actual registry and old report unchanged\n41 checks passed\n=== com.atsj.survey.service.SurveyGroupedReviewTest ===\nPASS 9 is small\nPASS 10 is medium\nPASS 19 is medium\nPASS 20 is large\nPASS enum declaration order not encounter order\nPASS small totals\nPASS medium totals\nPASS large totals\nPASS group unweighted ratio\nPASS group weighted ratio\nPASS one filter visit per occurrence\nPASS source unchanged\nPASS summary independent of later source change\nPASS group result immutable\nPASS no matching groups\nPASS empty source has no bands\nPASS missing small key after filtering\nPASS duplicate occurrences retained\nPASS both keys in explicit order\nPASS false retains rejected records\nPASS true retains matching records\nPASS partition predicate once per occurrence\nPASS partition immutable\nPASS empty partition has both zero summaries\nPASS empty partition optional metrics absent\nPASS all match still has false key\nPASS none match still has true key\nPASS predicate supertype accepted\nPASS overflow within band rejected\nPASS overflow within partition rejected\nPASS separate representable groups even when global byte total overflows\nPASS null grouping source rejected\nPASS null partition predicate rejected\nPASS null entry rejected\nPASS no callback before snapshot validation\nPASS partition callback exception propagated\nPASS toMap rejects colliding keys\nPASS group words by length without dropping values\nPASS downstream counting counts elements in each key\nPASS manifest small\nPASS manifest medium\nPASS manifest large\nPASS manifest below threshold\nPASS manifest at or above threshold\nPASS registry and old inventory unchanged\n45 checks passed\n=== com.atsj.survey.service.SurveyMapReviewTest ===\nPASS index preserves encountered keys\nPASS index retains original immutable value\nPASS identifier lookup is exact\nPASS absent ID\nPASS empty index\nPASS index immutable\nPASS index leaves source unchanged\nPASS index owns its mapping snapshot\nPASS identical duplicate rejected\nPASS conflicting duplicate diagnostic\nPASS representatives use enum order\nPASS larger count wins, first tie retained\nPASS reverse tie retains new first\nPASS smaller later candidate cannot replace winner\nPASS other bands unaffected\nPASS absent bands not manufactured\nPASS empty representatives\nPASS representative map immutable\nPASS representatives leave source unchanged\nPASS representatives own snapshot\nPASS group keys in enum order\nPASS nested IDs preserve order and repetitions\nPASS other band projected\nPASS absent band omitted\nPASS empty grouped map\nPASS outer group map immutable\nPASS nested list immutable\nPASS grouping leaves source unchanged\nPASS grouped IDs own snapshot\nPASS null index source rejected\nPASS null representative source rejected\nPASS null grouped source rejected\nPASS null index element rejected\nPASS null representative element rejected\nPASS null group element rejected\nPASS manifest index parity\nPASS accepted first duplicate remains\nPASS manifest small representative\nPASS manifest medium representative\nPASS manifest large representative\nPASS manifest small IDs retain both records\nPASS grouped ID count equals accepted count\nPASS registry unchanged\n43 checks passed\n=== com.atsj.survey.service.SurveyOptionalReviewTest ===\nPASS present survey wraps original value\nPASS exact case-sensitive absent lookup\nPASS missing survey returns empty\nPASS legacy null API unchanged\nPASS required existing survey\nPASS required lookup reports named missing error\nPASS of rejects null\nPASS ofNullable turns null into empty\nPASS unchecked empty get fails\nPASS eligible preferred wins\nPASS fallback lookup and predicate remain lazy\nPASS missing preferred uses fallback\nPASS empty preferred skips predicate\nPASS ineligible preferred uses eligible fallback\nPASS fallback read after preferred rejection\nPASS both ineligible gives empty\nPASS both missing gives empty\nPASS same ineligible ID gives empty\nPASS same ID evaluated once\nPASS selection does not mutate registry\nPASS missing store rejected\nPASS blank ID rejected\nPASS null ID rejected\nPASS invalid fallback rejected even when primary present\nPASS null filter rejected\nPASS null choice filter rejected\nPASS invalid requests do not read store\nPASS store failure propagates without fallback\nPASS predicate failure propagates without fallback\nPASS orElse evaluates argument eagerly\nPASS orElseGet skips present fallback\nPASS orElseGet evaluates empty fallback once\nPASS map transforms present value\nPASS map skips empty value\nPASS filter skips empty value\nPASS map null result becomes empty\nPASS flatMap composes optional result\nPASS flatMap callback must return Optional\nPASS manifest preferred choice\nPASS manifest fallback choice\nPASS manifest no eligible selection\nPASS stream ID flatMaps to survey\nPASS empty stream selection remains empty\nPASS manifest registry unchanged\n44 checks passed\n=== com.atsj.survey.service.SurveyRecordReviewTest ===\nPASS record component accessors\nPASS distinct references with equal record values\nPASS equal records have equal hash\nPASS ID participates in value equality\nPASS images participate in value equality\nPASS bytes participate in value equality\nPASS equal values deduplicate in hash set\nPASS generated display names and values\nPASS domain projection matches direct value\nPASS projection equality deliberately excludes coordinates\nPASS zero bytes are permitted\nPASS null ID rejected\nPASS blank ID rejected\nPASS zero images rejected\nPASS negative images rejected\nPASS negative bytes rejected\nPASS null domain projection rejected\nPASS constructor copies mutable input\nPASS ID projection retains order\nPASS size and first value\nPASS record hash remains stable after source mutation\nPASS report equality follows ordered component list\nPASS reversed order is a different report\nPASS record list accessor immutable\nPASS derived ID list immutable\nPASS null component list rejected\nPASS null element rejected\nPASS empty report is valid\nPASS empty report has no first value\nPASS eligible preferred mapped\nPASS fallback mapped\nPASS empty selection preserved\nPASS invalid fallback still fails\nPASS rule failure does not become absence\nPASS ranking preserves existing deterministic ties\nPASS projection parity with existing ranking\nPASS review reads do not write registry\nPASS old report remains stable after actual registry update\nPASS fresh selection sees explicit registry update\nPASS no matches returns empty report\nPASS null source rejected by existing stream contract\nPASS null rule rejected by existing stream contract\nPASS null order rejected by existing stream contract\nPASS mixed manifest preferred typed value\nPASS mixed manifest fallback typed value\nPASS mixed manifest ranked IDs\nPASS mixed manifest empty report\nPASS real manifest registry unchanged\n48 checks passed\n=== com.atsj.survey.service.SurveyOutcomeReviewTest ===\nPASS instanceof binding obtains typed preferred payload\nPASS fallback carries same value type\nPASS empty outcome preserves both input IDs\nPASS variant equality uses record values\nPASS equal payloads with different variants are distinct\nPASS preferred dispatch extracts nested components\nPASS fallback dispatch extracts nested components\nPASS empty dispatch extracts both IDs\nPASS preferred optional bridge\nPASS fallback optional bridge\nPASS empty optional bridge\nPASS preferred rejects null value\nPASS fallback rejects null value\nPASS empty result rejects null preferred\nPASS empty result rejects blank fallback\nPASS formatter rejects null outcome explicitly\nPASS bridge rejects null outcome\nPASS preferred selected when eligible\nPASS preferred selection does not read or evaluate fallback\nPASS missing preferred uses typed fallback\nPASS missing preferred skips rule and reads fallback once\nPASS ineligible preferred classified as fallback\nPASS ineligible preferred and fallback read once each\nPASS both ineligible produce explicit empty variant\nPASS empty result preserves fallback lookup order\nPASS same eligible ID uses preferred variant\nPASS same selected ID read once\nPASS same absent ID produces empty variant\nPASS same missing ID read once\nPASS ID matching remains case sensitive\nPASS typed selection never writes registry\nPASS missing store rejected\nPASS invalid preferred rejected\nPASS invalid fallback rejected before preferred read\nPASS null rule rejected\nPASS all invalid requests rejected before any store read\nPASS store failure propagates unchanged without fallback\nPASS rule failure propagates unchanged without fallback\nPASS real manifest optional parity at 10\nPASS real manifest typed variant at 10\nPASS real manifest optional parity at 15\nPASS real manifest typed variant at 15\nPASS real manifest optional parity at 21\nPASS real manifest typed variant at 21\nPASS real manifest registry unchanged\nPASS header-only manifest produces explicit empty variant\n46 checks passed\n=== com.atsj.survey.service.SurveyTimestampReviewTest ===\nPASS record equality includes outcome and instant\nPASS different instants remain distinct\nPASS canonical first UTC timestamp\nPASS canonical second UTC timestamp\nPASS ISO instant text round trip\nPASS overlap has identical local date and time\nPASS first overlap offset\nPASS second overlap offset\nPASS first zoned conversion preserves instant\nPASS second zoned conversion preserves instant\nPASS explicit UTC presentation\nPASS timeline order independent of local time\nPASS null outcome rejected\nPASS null timestamp rejected\nPASS null display zone rejected\nPASS null clock rejected\nPASS preferred wrapped without changing outcome\nPASS clock result retained\nPASS one capture after preferred selection\nPASS fallback wrapped\nPASS one capture after fallback selection\nPASS normal no-selection timestamped\nPASS one capture after no selection\nPASS same ID read once and stamped once\nPASS invalid fallback rejected\nPASS invalid request never reads clock or store\nPASS store failure propagates without clock\nPASS rule failure propagates without clock\nPASS clock failure propagates without fallback\nPASS timestamped reviews never write registry\nPASS real manifest outcome parity 10\nPASS clock zone does not alter timestamp 10\nPASS deterministic capture 10\nPASS real manifest outcome parity 15\nPASS clock zone does not alter timestamp 15\nPASS deterministic capture 15\nPASS real manifest outcome parity 21\nPASS clock zone does not alter timestamp 21\nPASS deterministic capture 21\nPASS manifest registry unchanged\nPASS empty manifest yields stamped absence\n41 checks passed\n=== com.atsj.survey.service.SurveyReviewWindowTest ===\nPASS one nanosecond before start excluded\nPASS start included\nPASS last nanosecond included\nPASS end excluded\nPASS after end excluded\nPASS next window owns boundary\nPASS elapsed duration computed from instant endpoints\nPASS equal bounds yield empty window\nPASS fixed 24h lookback distinct from 25h calendar day\nPASS zero duration yields empty lookback\nPASS reversed endpoints rejected\nPASS negative lookback rejected\nPASS null start rejected\nPASS null end rejected\nPASS null point rejected\nPASS null lookback rejected\nPASS null lookback end rejected\nPASS instant underflow propagates\nPASS spring start UTC\nPASS spring end UTC\nPASS spring calendar day 23 hours\nPASS fall endpoints preserve actual offsets\nPASS fall calendar day 25 hours\nPASS UTC calendar day 24 hours\nPASS adjacent calendar windows touch without gaps\nPASS one calendar day reaches next midnight\nPASS 24 elapsed hours do not reach fall next midnight\nPASS calendar month handles shorter February\nPASS skipped civil date has empty window\nPASS null report date rejected\nPASS null calendar zone rejected\nPASS encounter order and equal duplicate entries retained\nPASS filter leaves input unchanged\nPASS filter owns independent immutable snapshot\nPASS result rejects mutation\nPASS empty input produces empty result\nPASS empty window produces empty result\nPASS null list rejected\nPASS null window rejected\nPASS null entry rejected even when no valid matches\nPASS manifest outcomes filtered by time, including absence\nPASS preferred outcome preserved\nPASS fallback outcome preserved\nPASS no eligible outcome preserved\nPASS manifest registry unchanged\n45 checks passed\n=== com.atsj.survey.service.SurveyCostEstimatorTest ===\nPASS Normalized rate equality\nPASS Normalized rate hash parity\nPASS Canonical six-place scale\nPASS Zero rates allowed\nPASS Maximum rate precision\nPASS Exact trailing-zero normalization\nPASS COST_RATE_OUT_OF_RANGE\nPASS COST_RATE_OUT_OF_RANGE\nPASS COST_RATE_PRECISION\nPASS COST_RATE_PRECISION\nPASS MISSING_COST_RATE\nPASS MISSING_COST_RATE\nPASS Image multiplication exact\nPASS Decimal GB conversion preserves one byte\nPASS No intermediate rounding\nPASS Round combined total to cents\nPASS Two half-cent lines exact\nPASS Premature rounding regression\nPASS HALF_UP exact midpoint\nPASS Below midpoint rounds down\nPASS Above midpoint rounds up\nPASS Canonical exact total scale\nPASS Aggregate image counts exceed int safely\nPASS Aggregate bytes exceed long safely\nPASS Large totals remain exact\nPASS Input list unchanged\nPASS Duplicate occurrences retained\nPASS Result independent of later list mutation\nPASS Empty estimate is zero with cents scale\nPASS Empty exact total is zero\nPASS Zero rates produce zero cost\nPASS MISSING_COST_SURVEYS\nPASS MISSING_COST_RATES\nPASS MISSING_COST_SURVEY\nPASS NEGATIVE_COST_COMPONENT\nPASS MISSING_COST_COMPONENT\nPASS Cost value canonical equality\nPASS Only four accepted manifest records priced\nPASS 37 accepted images priced exactly\nPASS 370 accepted bytes priced exactly\nPASS Manifest combined estimate exact\nPASS Manifest estimate rounded once\nPASS Manifest registry unchanged\n43 checks passed\n=== com.atsj.survey.service.ProcessingReferenceTest ===\nPASS Named date group parsed\nPASS Named sequence group parsed as integer\nPASS Leading zeros reproduced\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS MISSING_PROCESSING_REFERENCE\nPASS Leap day accepted\nPASS INVALID_REFERENCE_DATE\nPASS INVALID_REFERENCE_DATE\nPASS INVALID_REFERENCE_DATE\nPASS INVALID_REFERENCE_DATE\nPASS Minimum year accepted\nPASS Maximum supported date and sequence\nPASS REFERENCE_YEAR_OUT_OF_RANGE\nPASS REFERENCE_SEQUENCE_OUT_OF_RANGE\nPASS MISSING_REFERENCE_DATE\nPASS REFERENCE_YEAR_OUT_OF_RANGE\nPASS REFERENCE_SEQUENCE_OUT_OF_RANGE\nPASS REFERENCE_SEQUENCE_OUT_OF_RANGE\nPASS Round trip PR-20261216-000042\nPASS Round trip PR-00010101-000001\nPASS Round trip PR-99991231-999999\nPASS Round trip PR-20240229-000010\nPASS Fixture confirms Arabic locale changes numeric formatting\nPASS Canonical reference uses ASCII regardless of ambient locale\nPASS Existing Unicode survey ID preserved\nPASS Draft uses accepted snapshot metadata\nPASS Separate structured reference\nPASS UNKNOWN_SURVEY_ID\nPASS UNKNOWN_SURVEY_ID\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_ID\nPASS MISSING_SURVEY_STORE\nPASS MISSING_DRAFT_REFERENCE\nPASS MISSING_DRAFT_SURVEY\nPASS All draft attempts leave registry unchanged\nPASS Explicit later update succeeds\nPASS Existing immutable draft unaffected by later registry update\nPASS New draft sees updated metadata\n50 checks passed\n=== AcceptedSurveyTest ===\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\n=== BatchSubmissionTest ===\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\n=== FullSurveyBatchTest ===\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\n=== RoutePolicyTest ===\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\n=== SubmissionTest ===\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\n=== SurveyBatchTest ===\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\n=== SurveyValidationTest ===\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\n=== TypedSubmissionTest ===\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nAll configured test entry points completed successfully.\nmkdir -p build/dist\njava -m jdk.jartool/sun.tools.jar.Main --create --file \"build/dist/atsj-manifest.jar\" --main-class \"com.atsj.survey.cli.ManifestImportDemo\" -C build/packaged/main .\nPackaged build/dist/atsj-manifest.jar"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D032-A20": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Line 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OrderedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Natural IDs=[SUR-1601, SUR-1602, SUR-1603, SUR-తెలుగు]\nImage-ranked top=[SUR-1601, SUR-1602] Next=2\nImage-ranked rest=[SUR-తెలుగు, SUR-1603]\nByte-ranked IDs=[SUR-1601, SUR-1602, SUR-తెలుగు, SUR-1603]\nOriginal order=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.FilteredReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "AND IDs=[SUR-1602, SUR-1601]\nOR IDs=[SUR-1602, SUR-1601, SUR-తెలుగు]\nNOT IDs=[SUR-1603, SUR-తెలుగు]\nPrefix IDs=[SUR-తెలుగు]\nFiltered ranked first=[SUR-1601] Total=2 Next=1\nFiltered ranked second=[SUR-1602] Has next=false\nEmpty total=0\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.StreamReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Stream ranked IDs=[SUR-1601, SUR-1602]\nPage one=[SUR-1601] Total=2 Next=1\nPage two=[SUR-1602] Has next=false\nTop ID=[SUR-1601]\nFirst encountered=SUR-1602\nMissing match=<none>\nLoop parity=true\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.NumericReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "All Surveys=4 Images=37 Bytes=370\nAll Min=3 Max=20 AvgImages=9.25\nAll MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nFiltered Surveys=2 Images=30 Bytes=300\nFiltered Min=10 Max=20 AvgImages=15.00\nFiltered MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nEmpty Surveys=0 Images=0 Bytes=0\nEmpty Min=<none> Max=<none> AvgImages=<none>\nEmpty MeanSurveyBytesPerImage=<none> WeightedBytesPerImage=<none>\nLoop parity=true\nRegistry unchanged=true Surveys=4"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.GroupedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "SMALL Surveys=2 Images=7 Bytes=70\nMEDIUM Surveys=1 Images=10 Bytes=100\nLARGE Surveys=1 Images=20 Bytes=200\nAtLeast10=false Surveys=2 Images=7 Bytes=70\nAtLeast10=true Surveys=2 Images=30 Bytes=300\nFiltered bands=[MEDIUM, LARGE]\nEmpty=false Surveys=0 Images=0 Bytes=0\nEmpty=true Surveys=0 Images=0 Bytes=0\nGroup parity=true\nPartition parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.MapReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Index keys=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nSUR-1602 images=10\nMissing ID=null\nSMALL representative=SUR-తెలుగు\nMEDIUM representative=SUR-1602\nLARGE representative=SUR-1601\nSMALL IDs=[SUR-1603, SUR-తెలుగు]\nMEDIUM IDs=[SUR-1602]\nLARGE IDs=[SUR-1601]\nIndex parity=true\nGrouped ID count=4\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OptionalReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Preferred present=true\nSelected ID=SUR-1601\nSelected images=20\nFirst eligible ID=SUR-1601\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RecordReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Selected=SurveyReviewValue[id=SUR-1601, images=20, bytes=200]\nRanked IDs=[SUR-1601]\nFirst ranked=SUR-1601\nReport size=1\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OutcomeReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Outcome=FALLBACK id=SUR-1601 images=20 bytes=200\nOptional parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.TimestampReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15 2026-11-01T06:30:00Z America/Chicago"
    ],
    [
      "output",
      "Outcome=FALLBACK id=SUR-1601 images=20 bytes=200\nReviewedAt=2026-11-01T06:30:00Z\nDisplay=2026-11-01T01:30-05:00[America/Chicago]\nInstant round trip=true\nOutcome parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.TimeWindowReviewDemo packaged/fixtures/manifest/mixed.tsv 2026-11-01 America/Chicago"
    ],
    [
      "output",
      "Report date=2026-11-01 zone=America/Chicago\nWindow UTC=[2026-11-01T05:00:00Z, 2026-11-02T06:00:00Z)\nElapsed=PT25H\nFixture reviews=4 matched=2\n2026-11-01T05:00:00Z FALLBACK id=SUR-1601 images=20 bytes=200\n2026-11-02T05:59:59.999999999Z NO_ELIGIBLE preferred=SUR-1602 fallback=SUR-1601\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.CostEstimateDemo packaged/fixtures/manifest/mixed.tsv 0.015 0.125"
    ],
    [
      "output",
      "Illustrative rates USD/image=0.015000 USD/decimal GB=0.125000\nAccepted surveys=4\nExact image cost=0.555000\nExact storage cost=0.000000046250000\nExact estimate=0.555000046250000\nRounded estimate USD=0.56\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ProcessingReferenceDemo packaged/fixtures/manifest/mixed.tsv SUR-తెలుగు PR-20261216-000042"
    ],
    [
      "output",
      "Draft reference=PR-20261216-000042\nReference date=2026-12-16 sequence=42\nSurvey=SUR-తెలుగు images=4 bytes=40\nDraft only; no job scheduled\nRegistry unchanged=true size=4"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "sh ../day-018/setup/11-verify-archive.sh"
    ],
    [
      "output",
      "Artifact exists and is nonempty\ncom/atsj/survey/cli/ManifestImportDemo.class\nMain-Class: com.atsj.survey.cli.ManifestImportDemo\nExact production class set: 75\nNo extra non-class payload (no Java source or TSV fixture)"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D033-A03": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "mkdir -p build/integer-probes"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d build/integer-probes packaged/fixtures/integer/BigIntegerProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/integer-probes BigIntegerProbe"
    ],
    [
      "output",
      "Long.MAX_VALUE=9223372036854775807\nAdd one exactly=9223372036854775808\nTwo maximum values=18446744073709551614\nOriginal unchanged=9223372036854775807\nMultiply=27670116110564327424\nCompare to max=1\nBit length=64\nTruncated long=-9223372036854775808\nExact conversion rejected: ArithmeticException: BigInteger out of long range\nDecimal string round trip=true"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D033-A05": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d build/integer-probes packaged/fixtures/integer/NarrowingDefectProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/integer-probes NarrowingDefectProbe"
    ],
    [
      "output",
      "Exact byte total=18446744073709551614\nLegacy exported long=-2\nException in thread \"main\" java.lang.AssertionError: Narrowing silently corrupted exact byte count\n\tat NarrowingDefectProbe.main(NarrowingDefectProbe.java:10)"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D033-A10": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/SurveyExactTotals.java packaged/src/main/java/com/atsj/survey/service/SurveyExactInventory.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/integer-probes packaged/fixtures/integer/ExactNarrowingProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/integer-probes ExactNarrowingProbe"
    ],
    [
      "output",
      "Single legacy bytes=9223372036854775807\nExact combined bytes=18446744073709551614\nLegacy narrowing rejected: ArithmeticException: BigInteger out of long range\nPASS Exact total preserved; unsafe export blocked"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D033-A13": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/cli/ExactInventoryDemo.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.ExactInventoryDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Exact surveys=4\nExact images=37\nExact bytes=370\nLegacy exact byte conversion=370\nPrior checked-long report bytes=370\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.ExactInventoryDemo packaged/fixtures/manifest/large-totals.tsv"
    ],
    [
      "output",
      "Exact surveys=2\nExact images=4294967294\nExact bytes=18446744073709551614\nLegacy exact byte conversion rejected: BigInteger out of long range\nPrior checked-long report rejected: long overflow\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D033-A19": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/test packaged/src/test/java/com/atsj/survey/service/SurveyExactInventoryTest.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/packaged/test com.atsj.survey.service.SurveyExactInventoryTest"
    ],
    [
      "output",
      "PASS Empty exact identity\nPASS Zero bytes allowed\nPASS MISSING_EXACT_SURVEYS\nPASS MISSING_EXACT_IMAGES\nPASS MISSING_EXACT_BYTES\nPASS NEGATIVE_EXACT_TOTAL\nPASS NEGATIVE_EXACT_TOTAL\nPASS NEGATIVE_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS MISSING_EXACT_SURVEY\nPASS MISSING_EXACT_TOTAL\nPASS Largest long converts exactly\nPASS Max plus one exact\nPASS Image aggregation crosses int safely\nPASS ArithmeticException\nPASS Operands stay immutable\nPASS Right identity\nPASS Left identity\nPASS Component-wise commutativity\nPASS Component-wise associativity\nPASS Two maximum byte metadata values exact\nPASS Synthetic disjoint-summary composition exceeds long count\nPASS Synthetic image total remains exact\nPASS Synthetic byte total remains exact\nPASS No primitive aggregate ceiling\nPASS Predicate once per occurrence\nPASS Duplicate accepted occurrences retained\nPASS Filtered totals reflect repetitions\nPASS Input list unchanged\nPASS Result independent of later source mutation\nPASS Empty list identity\nPASS Reject-all identity\nPASS MISSING_EXACT_SOURCE\nPASS MISSING_EXACT_RULE\nPASS NullPointerException\nPASS Null source element rejected before predicate\nPASS RULE_FAILED\nPASS Independent partition totals combine exactly\nPASS Ordinary manifest exact totals\nPASS Legacy in-range totals agree\nPASS Ordinary registry unchanged\nPASS Both maximum metadata records accepted\nPASS Large image total exact\nPASS Large manifest byte total exact\nPASS ArithmeticException\nPASS ArithmeticException\nPASS Large registry unchanged\n51 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D033-A20": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "make package JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAR='java -m jdk.jartool/sun.tools.jar.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 74 packaged production sources\nCompiling 22 packaged test sources\nCompiling 45 historical sources\n=== com.atsj.survey.service.ManifestImportTest ===\nPASS ID preserved; numeric whitespace stripped\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_ID\nPASS parser rejects INVALID_COUNT\nPASS parser rejects INVALID_BYTES\nPASS parser rejects INVALID_LATITUDE\nPASS parser rejects INVALID_LONGITUDE\nPASS mixed summary counts\nPASS physical line numbers include header\nPASS duplicate row rejected\nPASS trailing field correctly classified\nPASS blank physical row rejected\nPASS duplicate never overwrites accepted value\nPASS accepted records retain input order\nPASS UTF-8 ID decoded\nPASS inventory includes accepted records only\nPASS immutable outcome list\nPASS repeat import is insert-only\nPASS header-only manifest\nPASS bad header fails before writes\nPASS empty file must have header\nPASS missing file propagates IOException without writes\nPASS invalid UTF-8 propagates file-level IOException\nPASS null path rejected\nPASS null dependency rejected\nPASS late read failure propagates\nPASS successful earlier write remains after I/O failure\nPASS borrowed reader not closed by importer\nPASS try-with-resources owner closes reader after failure\n33 checks passed\n=== com.atsj.survey.service.ManifestParserProbe ===\nTrailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true\n=== com.atsj.survey.service.SurveyInterfaceTest ===\nPASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed\n=== com.atsj.survey.service.SurveyUpdateEqualityTest ===\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\n=== com.atsj.survey.service.SurveyRegistryTest ===\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\n=== com.atsj.survey.service.RoutingServiceTest ===\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\n=== com.atsj.survey.service.ExternalIntakeServiceTest ===\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\n=== com.atsj.survey.service.PageTest ===\nPASS first page order\nPASS first page metadata\nPASS first page next offset\nPASS partial final page\nPASS final page boundary\nPASS offset at total\nPASS empty source\nPASS overflow-safe large limit\nPASS INVALID_PAGE_OFFSET offset=-1 limit=2\nPASS INVALID_PAGE_OFFSET offset=5 limit=2\nPASS INVALID_PAGE_LIMIT offset=0 limit=0\nPASS INVALID_PAGE_LIMIT offset=0 limit=-1\nPASS MISSING_PAGE_SOURCE offset=0 limit=1\nPASS source mutation does not alter page\nPASS immutable page items\nPASS selected null element rejected\nPASS null outside selected slice not scanned\nPASS producer wildcard and typed reads\nPASS accepted survey page\nPASS row outcome page\nPASS review does not mutate registry\n21 checks passed\n=== com.atsj.survey.service.OrderedViewsTest ===\nPASS natural comparable order and duplicates\nPASS original source not sorted\nPASS explicit comparator overrides natural order\nPASS equal comparison preserves stable source order\nPASS inherited supertype comparable bound\nPASS supertype comparator consumes subtype values\nPASS empty source\nPASS single element\nPASS MISSING_REVIEW_SOURCE\nPASS MISSING_REVIEW_COMPARATOR\nPASS null element rejected before sort\nPASS sorted result immutable\nPASS source mutation does not change sorted snapshot\nPASS image descending and ID tie-break\nPASS ascending ID on equal image count\nPASS large byte counts descending\nPASS large-byte sign symmetry\nPASS ascending ID on equal bytes\nPASS comparison equality not object equality\nPASS zero comparison retains distinct entries\nPASS representative transitivity\nPASS actual manifest image order\nPASS sort before paginate\nPASS registry insertion order unchanged\nPASS registry values unchanged\nPASS actual fixture byte ranking\n26 checks passed\n=== com.atsj.survey.service.FilteredViewsTest ===\nPASS consumer predicate, encounter order and duplicates\nPASS source unchanged\nPASS shallow snapshot independent of source edit\nPASS immutable result\nPASS empty source\nPASS none match\nPASS all match\nPASS MISSING_FILTER_SOURCE\nPASS MISSING_FILTER_RULE\nPASS null element rejected before callbacks\nPASS rule evaluated once per item in encounter order\nPASS callback failure propagates\nPASS lambda and anonymous class same result\nPASS Comparable is also a functional interface\nPASS inclusive image minimum\nPASS inclusive byte minimum\nPASS zero minima valid\nPASS long boundary\nPASS NEGATIVE_IMAGE_MINIMUM\nPASS NEGATIVE_BYTE_MINIMUM\nPASS EMPTY_ID_PREFIX\nPASS EMPTY_ID_PREFIX\nPASS exact UTF-8 case-sensitive prefix\nPASS AND requires both rules\nPASS OR admits either rule\nPASS NOT complements composite\nPASS AND skips right on false\nPASS OR skips right on true\nPASS AND evaluates right on true\nPASS OR evaluates right on false\nPASS factory captures original parameter value\nPASS actual manifest preserves matching encounter order\nPASS filter then sort then paginate\nPASS second page exhausts matching total\nPASS empty filtered page\nPASS registry unchanged\n36 checks passed\n=== com.atsj.survey.service.SurveyStreamReviewTest ===\nPASS global filter-sort and duplicate preservation\nPASS stream and loop parity\nPASS source unchanged\nPASS unmodifiable stream list\nPASS result unaffected by later source replacement\nPASS sort before limit and map ID\nPASS zero preview limit\nPASS oversized preview retains all matches\nPASS alternate byte ranking\nPASS consumer variance and stable equal keys\nPASS empty ranked source\nPASS empty preview\nPASS first encounter not highest ranked\nPASS no match Optional empty\nPASS empty source fallback\nPASS findFirst short-circuits before later element\nPASS independent fresh pipelines\nPASS MISSING_STREAM_SOURCE\nPASS MISSING_STREAM_RULE\nPASS MISSING_STREAM_ORDER\nPASS NEGATIVE_STREAM_LIMIT\nPASS snapshot rejects null before short circuit\nPASS callback failure propagates\nPASS filter even then double\nPASS natural ascending stream sort\nPASS descending top three\nPASS actual manifest loop parity\nPASS actual ranked page total\nPASS actual second page\nPASS actual top ID projection\nPASS actual first matching ID\nPASS actual Unicode ID projection\nPASS actual empty ranked page\nPASS registry unchanged\n34 checks passed\n=== com.atsj.survey.service.SurveyNumericReviewTest ===\nPASS record count not image count\nPASS exact image total\nPASS exact byte total\nPASS minimum image count\nPASS maximum image count\nPASS average images per survey\nPASS unweighted mean per-survey ratio\nPASS weighted mean bytes per image\nPASS predicate applied once per record in encounter order\nPASS source unchanged\nPASS summary survives source changes\nPASS filter before reductions\nPASS one match extrema\nPASS single record average\nPASS duplicate occurrences counted\nPASS consumer variance\nPASS zero identities for no matches\nPASS empty extrema not zero\nPASS empty averages not fabricated\nPASS empty input\nPASS valid zero bytes differs from absence\nPASS widen image counts before addition\nPASS exact long upper boundary\nPASS int maximum remains representable\nPASS primitive average over widened sum\nPASS long byte overflow rejected\nPASS MISSING_NUMERIC_SOURCE\nPASS MISSING_NUMERIC_RULE\nPASS null entry rejected before predicate\nPASS callback exception propagated\nPASS int sum wrap demonstration\nPASS long sum wrap demonstration\nPASS practice exact whole sum\nPASS practice odd sum\nPASS practice even sum\nPASS practice odd square sum\nPASS actual full manifest totals\nPASS actual selected totals\nPASS actual selected extrema and average\nPASS actual byte averages\nPASS actual registry and old report unchanged\n41 checks passed\n=== com.atsj.survey.service.SurveyGroupedReviewTest ===\nPASS 9 is small\nPASS 10 is medium\nPASS 19 is medium\nPASS 20 is large\nPASS enum declaration order not encounter order\nPASS small totals\nPASS medium totals\nPASS large totals\nPASS group unweighted ratio\nPASS group weighted ratio\nPASS one filter visit per occurrence\nPASS source unchanged\nPASS summary independent of later source change\nPASS group result immutable\nPASS no matching groups\nPASS empty source has no bands\nPASS missing small key after filtering\nPASS duplicate occurrences retained\nPASS both keys in explicit order\nPASS false retains rejected records\nPASS true retains matching records\nPASS partition predicate once per occurrence\nPASS partition immutable\nPASS empty partition has both zero summaries\nPASS empty partition optional metrics absent\nPASS all match still has false key\nPASS none match still has true key\nPASS predicate supertype accepted\nPASS overflow within band rejected\nPASS overflow within partition rejected\nPASS separate representable groups even when global byte total overflows\nPASS null grouping source rejected\nPASS null partition predicate rejected\nPASS null entry rejected\nPASS no callback before snapshot validation\nPASS partition callback exception propagated\nPASS toMap rejects colliding keys\nPASS group words by length without dropping values\nPASS downstream counting counts elements in each key\nPASS manifest small\nPASS manifest medium\nPASS manifest large\nPASS manifest below threshold\nPASS manifest at or above threshold\nPASS registry and old inventory unchanged\n45 checks passed\n=== com.atsj.survey.service.SurveyMapReviewTest ===\nPASS index preserves encountered keys\nPASS index retains original immutable value\nPASS identifier lookup is exact\nPASS absent ID\nPASS empty index\nPASS index immutable\nPASS index leaves source unchanged\nPASS index owns its mapping snapshot\nPASS identical duplicate rejected\nPASS conflicting duplicate diagnostic\nPASS representatives use enum order\nPASS larger count wins, first tie retained\nPASS reverse tie retains new first\nPASS smaller later candidate cannot replace winner\nPASS other bands unaffected\nPASS absent bands not manufactured\nPASS empty representatives\nPASS representative map immutable\nPASS representatives leave source unchanged\nPASS representatives own snapshot\nPASS group keys in enum order\nPASS nested IDs preserve order and repetitions\nPASS other band projected\nPASS absent band omitted\nPASS empty grouped map\nPASS outer group map immutable\nPASS nested list immutable\nPASS grouping leaves source unchanged\nPASS grouped IDs own snapshot\nPASS null index source rejected\nPASS null representative source rejected\nPASS null grouped source rejected\nPASS null index element rejected\nPASS null representative element rejected\nPASS null group element rejected\nPASS manifest index parity\nPASS accepted first duplicate remains\nPASS manifest small representative\nPASS manifest medium representative\nPASS manifest large representative\nPASS manifest small IDs retain both records\nPASS grouped ID count equals accepted count\nPASS registry unchanged\n43 checks passed\n=== com.atsj.survey.service.SurveyOptionalReviewTest ===\nPASS present survey wraps original value\nPASS exact case-sensitive absent lookup\nPASS missing survey returns empty\nPASS legacy null API unchanged\nPASS required existing survey\nPASS required lookup reports named missing error\nPASS of rejects null\nPASS ofNullable turns null into empty\nPASS unchecked empty get fails\nPASS eligible preferred wins\nPASS fallback lookup and predicate remain lazy\nPASS missing preferred uses fallback\nPASS empty preferred skips predicate\nPASS ineligible preferred uses eligible fallback\nPASS fallback read after preferred rejection\nPASS both ineligible gives empty\nPASS both missing gives empty\nPASS same ineligible ID gives empty\nPASS same ID evaluated once\nPASS selection does not mutate registry\nPASS missing store rejected\nPASS blank ID rejected\nPASS null ID rejected\nPASS invalid fallback rejected even when primary present\nPASS null filter rejected\nPASS null choice filter rejected\nPASS invalid requests do not read store\nPASS store failure propagates without fallback\nPASS predicate failure propagates without fallback\nPASS orElse evaluates argument eagerly\nPASS orElseGet skips present fallback\nPASS orElseGet evaluates empty fallback once\nPASS map transforms present value\nPASS map skips empty value\nPASS filter skips empty value\nPASS map null result becomes empty\nPASS flatMap composes optional result\nPASS flatMap callback must return Optional\nPASS manifest preferred choice\nPASS manifest fallback choice\nPASS manifest no eligible selection\nPASS stream ID flatMaps to survey\nPASS empty stream selection remains empty\nPASS manifest registry unchanged\n44 checks passed\n=== com.atsj.survey.service.SurveyRecordReviewTest ===\nPASS record component accessors\nPASS distinct references with equal record values\nPASS equal records have equal hash\nPASS ID participates in value equality\nPASS images participate in value equality\nPASS bytes participate in value equality\nPASS equal values deduplicate in hash set\nPASS generated display names and values\nPASS domain projection matches direct value\nPASS projection equality deliberately excludes coordinates\nPASS zero bytes are permitted\nPASS null ID rejected\nPASS blank ID rejected\nPASS zero images rejected\nPASS negative images rejected\nPASS negative bytes rejected\nPASS null domain projection rejected\nPASS constructor copies mutable input\nPASS ID projection retains order\nPASS size and first value\nPASS record hash remains stable after source mutation\nPASS report equality follows ordered component list\nPASS reversed order is a different report\nPASS record list accessor immutable\nPASS derived ID list immutable\nPASS null component list rejected\nPASS null element rejected\nPASS empty report is valid\nPASS empty report has no first value\nPASS eligible preferred mapped\nPASS fallback mapped\nPASS empty selection preserved\nPASS invalid fallback still fails\nPASS rule failure does not become absence\nPASS ranking preserves existing deterministic ties\nPASS projection parity with existing ranking\nPASS review reads do not write registry\nPASS old report remains stable after actual registry update\nPASS fresh selection sees explicit registry update\nPASS no matches returns empty report\nPASS null source rejected by existing stream contract\nPASS null rule rejected by existing stream contract\nPASS null order rejected by existing stream contract\nPASS mixed manifest preferred typed value\nPASS mixed manifest fallback typed value\nPASS mixed manifest ranked IDs\nPASS mixed manifest empty report\nPASS real manifest registry unchanged\n48 checks passed\n=== com.atsj.survey.service.SurveyOutcomeReviewTest ===\nPASS instanceof binding obtains typed preferred payload\nPASS fallback carries same value type\nPASS empty outcome preserves both input IDs\nPASS variant equality uses record values\nPASS equal payloads with different variants are distinct\nPASS preferred dispatch extracts nested components\nPASS fallback dispatch extracts nested components\nPASS empty dispatch extracts both IDs\nPASS preferred optional bridge\nPASS fallback optional bridge\nPASS empty optional bridge\nPASS preferred rejects null value\nPASS fallback rejects null value\nPASS empty result rejects null preferred\nPASS empty result rejects blank fallback\nPASS formatter rejects null outcome explicitly\nPASS bridge rejects null outcome\nPASS preferred selected when eligible\nPASS preferred selection does not read or evaluate fallback\nPASS missing preferred uses typed fallback\nPASS missing preferred skips rule and reads fallback once\nPASS ineligible preferred classified as fallback\nPASS ineligible preferred and fallback read once each\nPASS both ineligible produce explicit empty variant\nPASS empty result preserves fallback lookup order\nPASS same eligible ID uses preferred variant\nPASS same selected ID read once\nPASS same absent ID produces empty variant\nPASS same missing ID read once\nPASS ID matching remains case sensitive\nPASS typed selection never writes registry\nPASS missing store rejected\nPASS invalid preferred rejected\nPASS invalid fallback rejected before preferred read\nPASS null rule rejected\nPASS all invalid requests rejected before any store read\nPASS store failure propagates unchanged without fallback\nPASS rule failure propagates unchanged without fallback\nPASS real manifest optional parity at 10\nPASS real manifest typed variant at 10\nPASS real manifest optional parity at 15\nPASS real manifest typed variant at 15\nPASS real manifest optional parity at 21\nPASS real manifest typed variant at 21\nPASS real manifest registry unchanged\nPASS header-only manifest produces explicit empty variant\n46 checks passed\n=== com.atsj.survey.service.SurveyTimestampReviewTest ===\nPASS record equality includes outcome and instant\nPASS different instants remain distinct\nPASS canonical first UTC timestamp\nPASS canonical second UTC timestamp\nPASS ISO instant text round trip\nPASS overlap has identical local date and time\nPASS first overlap offset\nPASS second overlap offset\nPASS first zoned conversion preserves instant\nPASS second zoned conversion preserves instant\nPASS explicit UTC presentation\nPASS timeline order independent of local time\nPASS null outcome rejected\nPASS null timestamp rejected\nPASS null display zone rejected\nPASS null clock rejected\nPASS preferred wrapped without changing outcome\nPASS clock result retained\nPASS one capture after preferred selection\nPASS fallback wrapped\nPASS one capture after fallback selection\nPASS normal no-selection timestamped\nPASS one capture after no selection\nPASS same ID read once and stamped once\nPASS invalid fallback rejected\nPASS invalid request never reads clock or store\nPASS store failure propagates without clock\nPASS rule failure propagates without clock\nPASS clock failure propagates without fallback\nPASS timestamped reviews never write registry\nPASS real manifest outcome parity 10\nPASS clock zone does not alter timestamp 10\nPASS deterministic capture 10\nPASS real manifest outcome parity 15\nPASS clock zone does not alter timestamp 15\nPASS deterministic capture 15\nPASS real manifest outcome parity 21\nPASS clock zone does not alter timestamp 21\nPASS deterministic capture 21\nPASS manifest registry unchanged\nPASS empty manifest yields stamped absence\n41 checks passed\n=== com.atsj.survey.service.SurveyReviewWindowTest ===\nPASS one nanosecond before start excluded\nPASS start included\nPASS last nanosecond included\nPASS end excluded\nPASS after end excluded\nPASS next window owns boundary\nPASS elapsed duration computed from instant endpoints\nPASS equal bounds yield empty window\nPASS fixed 24h lookback distinct from 25h calendar day\nPASS zero duration yields empty lookback\nPASS reversed endpoints rejected\nPASS negative lookback rejected\nPASS null start rejected\nPASS null end rejected\nPASS null point rejected\nPASS null lookback rejected\nPASS null lookback end rejected\nPASS instant underflow propagates\nPASS spring start UTC\nPASS spring end UTC\nPASS spring calendar day 23 hours\nPASS fall endpoints preserve actual offsets\nPASS fall calendar day 25 hours\nPASS UTC calendar day 24 hours\nPASS adjacent calendar windows touch without gaps\nPASS one calendar day reaches next midnight\nPASS 24 elapsed hours do not reach fall next midnight\nPASS calendar month handles shorter February\nPASS skipped civil date has empty window\nPASS null report date rejected\nPASS null calendar zone rejected\nPASS encounter order and equal duplicate entries retained\nPASS filter leaves input unchanged\nPASS filter owns independent immutable snapshot\nPASS result rejects mutation\nPASS empty input produces empty result\nPASS empty window produces empty result\nPASS null list rejected\nPASS null window rejected\nPASS null entry rejected even when no valid matches\nPASS manifest outcomes filtered by time, including absence\nPASS preferred outcome preserved\nPASS fallback outcome preserved\nPASS no eligible outcome preserved\nPASS manifest registry unchanged\n45 checks passed\n=== com.atsj.survey.service.SurveyCostEstimatorTest ===\nPASS Normalized rate equality\nPASS Normalized rate hash parity\nPASS Canonical six-place scale\nPASS Zero rates allowed\nPASS Maximum rate precision\nPASS Exact trailing-zero normalization\nPASS COST_RATE_OUT_OF_RANGE\nPASS COST_RATE_OUT_OF_RANGE\nPASS COST_RATE_PRECISION\nPASS COST_RATE_PRECISION\nPASS MISSING_COST_RATE\nPASS MISSING_COST_RATE\nPASS Image multiplication exact\nPASS Decimal GB conversion preserves one byte\nPASS No intermediate rounding\nPASS Round combined total to cents\nPASS Two half-cent lines exact\nPASS Premature rounding regression\nPASS HALF_UP exact midpoint\nPASS Below midpoint rounds down\nPASS Above midpoint rounds up\nPASS Canonical exact total scale\nPASS Aggregate image counts exceed int safely\nPASS Aggregate bytes exceed long safely\nPASS Large totals remain exact\nPASS Input list unchanged\nPASS Duplicate occurrences retained\nPASS Result independent of later list mutation\nPASS Empty estimate is zero with cents scale\nPASS Empty exact total is zero\nPASS Zero rates produce zero cost\nPASS MISSING_COST_SURVEYS\nPASS MISSING_COST_RATES\nPASS MISSING_COST_SURVEY\nPASS NEGATIVE_COST_COMPONENT\nPASS MISSING_COST_COMPONENT\nPASS Cost value canonical equality\nPASS Only four accepted manifest records priced\nPASS 37 accepted images priced exactly\nPASS 370 accepted bytes priced exactly\nPASS Manifest combined estimate exact\nPASS Manifest estimate rounded once\nPASS Manifest registry unchanged\n43 checks passed\n=== com.atsj.survey.service.ProcessingReferenceTest ===\nPASS Named date group parsed\nPASS Named sequence group parsed as integer\nPASS Leading zeros reproduced\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS MISSING_PROCESSING_REFERENCE\nPASS Leap day accepted\nPASS INVALID_REFERENCE_DATE\nPASS INVALID_REFERENCE_DATE\nPASS INVALID_REFERENCE_DATE\nPASS INVALID_REFERENCE_DATE\nPASS Minimum year accepted\nPASS Maximum supported date and sequence\nPASS REFERENCE_YEAR_OUT_OF_RANGE\nPASS REFERENCE_SEQUENCE_OUT_OF_RANGE\nPASS MISSING_REFERENCE_DATE\nPASS REFERENCE_YEAR_OUT_OF_RANGE\nPASS REFERENCE_SEQUENCE_OUT_OF_RANGE\nPASS REFERENCE_SEQUENCE_OUT_OF_RANGE\nPASS Round trip PR-20261216-000042\nPASS Round trip PR-00010101-000001\nPASS Round trip PR-99991231-999999\nPASS Round trip PR-20240229-000010\nPASS Fixture confirms Arabic locale changes numeric formatting\nPASS Canonical reference uses ASCII regardless of ambient locale\nPASS Existing Unicode survey ID preserved\nPASS Draft uses accepted snapshot metadata\nPASS Separate structured reference\nPASS UNKNOWN_SURVEY_ID\nPASS UNKNOWN_SURVEY_ID\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_ID\nPASS MISSING_SURVEY_STORE\nPASS MISSING_DRAFT_REFERENCE\nPASS MISSING_DRAFT_SURVEY\nPASS All draft attempts leave registry unchanged\nPASS Explicit later update succeeds\nPASS Existing immutable draft unaffected by later registry update\nPASS New draft sees updated metadata\n50 checks passed\n=== com.atsj.survey.service.SurveyExactInventoryTest ===\nPASS Empty exact identity\nPASS Zero bytes allowed\nPASS MISSING_EXACT_SURVEYS\nPASS MISSING_EXACT_IMAGES\nPASS MISSING_EXACT_BYTES\nPASS NEGATIVE_EXACT_TOTAL\nPASS NEGATIVE_EXACT_TOTAL\nPASS NEGATIVE_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS MISSING_EXACT_SURVEY\nPASS MISSING_EXACT_TOTAL\nPASS Largest long converts exactly\nPASS Max plus one exact\nPASS Image aggregation crosses int safely\nPASS ArithmeticException\nPASS Operands stay immutable\nPASS Right identity\nPASS Left identity\nPASS Component-wise commutativity\nPASS Component-wise associativity\nPASS Two maximum byte metadata values exact\nPASS Synthetic disjoint-summary composition exceeds long count\nPASS Synthetic image total remains exact\nPASS Synthetic byte total remains exact\nPASS No primitive aggregate ceiling\nPASS Predicate once per occurrence\nPASS Duplicate accepted occurrences retained\nPASS Filtered totals reflect repetitions\nPASS Input list unchanged\nPASS Result independent of later source mutation\nPASS Empty list identity\nPASS Reject-all identity\nPASS MISSING_EXACT_SOURCE\nPASS MISSING_EXACT_RULE\nPASS NullPointerException\nPASS Null source element rejected before predicate\nPASS RULE_FAILED\nPASS Independent partition totals combine exactly\nPASS Ordinary manifest exact totals\nPASS Legacy in-range totals agree\nPASS Ordinary registry unchanged\nPASS Both maximum metadata records accepted\nPASS Large image total exact\nPASS Large manifest byte total exact\nPASS ArithmeticException\nPASS ArithmeticException\nPASS Large registry unchanged\n51 checks passed\n=== AcceptedSurveyTest ===\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\n=== BatchSubmissionTest ===\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\n=== FullSurveyBatchTest ===\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\n=== RoutePolicyTest ===\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\n=== SubmissionTest ===\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\n=== SurveyBatchTest ===\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\n=== SurveyValidationTest ===\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\n=== TypedSubmissionTest ===\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nAll configured test entry points completed successfully.\nmkdir -p build/dist\njava -m jdk.jartool/sun.tools.jar.Main --create --file \"build/dist/atsj-manifest.jar\" --main-class \"com.atsj.survey.cli.ManifestImportDemo\" -C build/packaged/main .\nPackaged build/dist/atsj-manifest.jar"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D033-A21": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Line 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OrderedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Natural IDs=[SUR-1601, SUR-1602, SUR-1603, SUR-తెలుగు]\nImage-ranked top=[SUR-1601, SUR-1602] Next=2\nImage-ranked rest=[SUR-తెలుగు, SUR-1603]\nByte-ranked IDs=[SUR-1601, SUR-1602, SUR-తెలుగు, SUR-1603]\nOriginal order=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.FilteredReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "AND IDs=[SUR-1602, SUR-1601]\nOR IDs=[SUR-1602, SUR-1601, SUR-తెలుగు]\nNOT IDs=[SUR-1603, SUR-తెలుగు]\nPrefix IDs=[SUR-తెలుగు]\nFiltered ranked first=[SUR-1601] Total=2 Next=1\nFiltered ranked second=[SUR-1602] Has next=false\nEmpty total=0\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.StreamReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Stream ranked IDs=[SUR-1601, SUR-1602]\nPage one=[SUR-1601] Total=2 Next=1\nPage two=[SUR-1602] Has next=false\nTop ID=[SUR-1601]\nFirst encountered=SUR-1602\nMissing match=<none>\nLoop parity=true\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.NumericReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "All Surveys=4 Images=37 Bytes=370\nAll Min=3 Max=20 AvgImages=9.25\nAll MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nFiltered Surveys=2 Images=30 Bytes=300\nFiltered Min=10 Max=20 AvgImages=15.00\nFiltered MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nEmpty Surveys=0 Images=0 Bytes=0\nEmpty Min=<none> Max=<none> AvgImages=<none>\nEmpty MeanSurveyBytesPerImage=<none> WeightedBytesPerImage=<none>\nLoop parity=true\nRegistry unchanged=true Surveys=4"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.GroupedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "SMALL Surveys=2 Images=7 Bytes=70\nMEDIUM Surveys=1 Images=10 Bytes=100\nLARGE Surveys=1 Images=20 Bytes=200\nAtLeast10=false Surveys=2 Images=7 Bytes=70\nAtLeast10=true Surveys=2 Images=30 Bytes=300\nFiltered bands=[MEDIUM, LARGE]\nEmpty=false Surveys=0 Images=0 Bytes=0\nEmpty=true Surveys=0 Images=0 Bytes=0\nGroup parity=true\nPartition parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.MapReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Index keys=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nSUR-1602 images=10\nMissing ID=null\nSMALL representative=SUR-తెలుగు\nMEDIUM representative=SUR-1602\nLARGE representative=SUR-1601\nSMALL IDs=[SUR-1603, SUR-తెలుగు]\nMEDIUM IDs=[SUR-1602]\nLARGE IDs=[SUR-1601]\nIndex parity=true\nGrouped ID count=4\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OptionalReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Preferred present=true\nSelected ID=SUR-1601\nSelected images=20\nFirst eligible ID=SUR-1601\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RecordReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Selected=SurveyReviewValue[id=SUR-1601, images=20, bytes=200]\nRanked IDs=[SUR-1601]\nFirst ranked=SUR-1601\nReport size=1\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OutcomeReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Outcome=FALLBACK id=SUR-1601 images=20 bytes=200\nOptional parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.TimestampReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15 2026-11-01T06:30:00Z America/Chicago"
    ],
    [
      "output",
      "Outcome=FALLBACK id=SUR-1601 images=20 bytes=200\nReviewedAt=2026-11-01T06:30:00Z\nDisplay=2026-11-01T01:30-05:00[America/Chicago]\nInstant round trip=true\nOutcome parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.TimeWindowReviewDemo packaged/fixtures/manifest/mixed.tsv 2026-11-01 America/Chicago"
    ],
    [
      "output",
      "Report date=2026-11-01 zone=America/Chicago\nWindow UTC=[2026-11-01T05:00:00Z, 2026-11-02T06:00:00Z)\nElapsed=PT25H\nFixture reviews=4 matched=2\n2026-11-01T05:00:00Z FALLBACK id=SUR-1601 images=20 bytes=200\n2026-11-02T05:59:59.999999999Z NO_ELIGIBLE preferred=SUR-1602 fallback=SUR-1601\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.CostEstimateDemo packaged/fixtures/manifest/mixed.tsv 0.015 0.125"
    ],
    [
      "output",
      "Illustrative rates USD/image=0.015000 USD/decimal GB=0.125000\nAccepted surveys=4\nExact image cost=0.555000\nExact storage cost=0.000000046250000\nExact estimate=0.555000046250000\nRounded estimate USD=0.56\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ProcessingReferenceDemo packaged/fixtures/manifest/mixed.tsv SUR-తెలుగు PR-20261216-000042"
    ],
    [
      "output",
      "Draft reference=PR-20261216-000042\nReference date=2026-12-16 sequence=42\nSurvey=SUR-తెలుగు images=4 bytes=40\nDraft only; no job scheduled\nRegistry unchanged=true size=4"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ExactInventoryDemo packaged/fixtures/manifest/large-totals.tsv"
    ],
    [
      "output",
      "Exact surveys=2\nExact images=4294967294\nExact bytes=18446744073709551614\nLegacy exact byte conversion rejected: BigInteger out of long range\nPrior checked-long report rejected: long overflow\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "sh ../day-018/setup/11-verify-archive.sh"
    ],
    [
      "output",
      "Artifact exists and is nonempty\ncom/atsj/survey/cli/ManifestImportDemo.class\nMain-Class: com.atsj.survey.cli.ManifestImportDemo\nExact production class set: 78\nNo extra non-class payload (no Java source or TSV fixture)"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D034-A03": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "mkdir -p build/text-probes"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d build/text-probes packaged/fixtures/text/BuilderSemanticsProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/text-probes BuilderSemanticsProbe"
    ],
    [
      "output",
      "Original string=survey new string=survey-report\nEarlier String snapshot=images=37\nBuilder after append=images=37 bytes=18446744073709551614\nLength=36 capacity sufficient=true\nStringBuffer text parity=true\nBuilder cleared length=0 earlier snapshot=images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D034-A05": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d build/text-probes packaged/fixtures/text/SharedBuilderDefectProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/text-probes SharedBuilderDefectProbe"
    ],
    [
      "output",
      "First report:\nrow id=A\nSecond report:\nrow id=A\nrow id=B\nException in thread \"main\" java.lang.AssertionError: Shared builder leaked earlier report rows\n\tat SharedBuilderDefectProbe.main(SharedBuilderDefectProbe.java:15)"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D034-A07": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d build/text-probes packaged/fixtures/text/RawIdentifierDefectProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/text-probes RawIdentifierDefectProbe"
    ],
    [
      "output",
      "Unsafe plain-text row:\nrow id=\"SUR-A\nTOTAL surveys=999 images=999 bytes=999\" images=1 bytes=10\nPhysical lines=2\nException in thread \"main\" java.lang.AssertionError: Raw identifier split one survey across report lines\n\tat RawIdentifierDefectProbe.main(RawIdentifierDefectProbe.java:11)"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D034-A11": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/SurveyInventoryTextReport.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/text-probes packaged/fixtures/text/SafeReportProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/text-probes SafeReportProbe"
    ],
    [
      "output",
      "First report:\nINVENTORY REPORT\nrow id=\"A\" images=1 bytes=10\nTOTAL surveys=1 images=1 bytes=10\nSecond report:\nINVENTORY REPORT\nrow id=\"B\" images=1 bytes=10\nTOTAL surveys=1 images=1 bytes=10\nEscaped identifier:\nINVENTORY REPORT\nrow id=\"SUR-A\\nTOTAL surveys=999 images=999 bytes=999\" images=1 bytes=10\nTOTAL surveys=1 images=1 bytes=10\nPASS Independent builders and one-line identifiers"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D034-A13": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/cli/InventoryTextReportDemo.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.InventoryTextReportDemo packaged/fixtures/manifest/mixed.tsv 0"
    ],
    [
      "output",
      "INVENTORY REPORT\nrow id=\"SUR-1602\" images=10 bytes=100\nrow id=\"SUR-1601\" images=20 bytes=200\nrow id=\"SUR-1603\" images=3 bytes=30\nrow id=\"SUR-తెలుగు\" images=4 bytes=40\nTOTAL surveys=4 images=37 bytes=370\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.InventoryTextReportDemo packaged/fixtures/manifest/mixed.tsv 5"
    ],
    [
      "output",
      "INVENTORY REPORT\nrow id=\"SUR-1602\" images=10 bytes=100\nrow id=\"SUR-1601\" images=20 bytes=200\nTOTAL surveys=2 images=30 bytes=300\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.InventoryTextReportDemo packaged/fixtures/manifest/large-totals.tsv 0"
    ],
    [
      "output",
      "INVENTORY REPORT\nrow id=\"SUR-LARGE-A\" images=2147483647 bytes=9223372036854775807\nrow id=\"SUR-LARGE-B\" images=2147483647 bytes=9223372036854775807\nTOTAL surveys=2 images=4294967294 bytes=18446744073709551614\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D034-A19": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/test packaged/src/test/java/com/atsj/survey/service/SurveyInventoryTextReportTest.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/packaged/test com.atsj.survey.service.SurveyInventoryTextReportTest"
    ],
    [
      "output",
      "PASS Exact first report layout\nPASS Second report independent\nPASS No previous report rows\nPASS Earlier returned String unchanged\nPASS Empty report exact layout\nPASS Reject-all report exact layout\nPASS Encounter order preserved\nPASS Duplicate occurrences retained\nPASS Duplicate occurrences included in total\nPASS Canonical LF line endings\nPASS Backslash quote and whitespace escapes\nPASS Escaped whitespace does not add physical lines\nPASS No raw CR or tab in report\nPASS ISO and Unicode control escapes\nPASS No embedded ISO controls\nPASS Control-containing ID remains one row\nPASS Unpaired surrogate escaped\nPASS Telugu and supplementary Unicode preserved\nPASS Literal backslash-n distinguished from newline\nPASS Identifier cannot create an extra TOTAL line\nPASS Actual total unaffected by escaped identifier\nPASS Predicate evaluated once per occurrence\nPASS Excluded row absent\nPASS Filtered total exact\nPASS Input list unchanged\nPASS Returned report independent of later source mutation\nPASS MISSING_TEXT_SOURCE\nPASS MISSING_TEXT_RULE\nPASS NullPointerException\nPASS Null entry rejected before predicate runs\nPASS RULE_FAILED\nPASS Later report unaffected by prior failed render\nPASS Four accepted rows plus header and footer\nPASS Imported Unicode ID retained\nPASS Ordinary manifest totals\nPASS Filtered manifest totals\nPASS Filtered report exact physical lines\nPASS Ordinary registry unchanged\nPASS Maximum row byte values rendered exactly\nPASS BigInteger footer unabridged\nPASS Boundary metadata registry unchanged\n41 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D034-A20": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "make package JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAR='java -m jdk.jartool/sun.tools.jar.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 76 packaged production sources\nCompiling 23 packaged test sources\nCompiling 45 historical sources\n=== com.atsj.survey.service.ManifestImportTest ===\nPASS ID preserved; numeric whitespace stripped\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_ID\nPASS parser rejects INVALID_COUNT\nPASS parser rejects INVALID_BYTES\nPASS parser rejects INVALID_LATITUDE\nPASS parser rejects INVALID_LONGITUDE\nPASS mixed summary counts\nPASS physical line numbers include header\nPASS duplicate row rejected\nPASS trailing field correctly classified\nPASS blank physical row rejected\nPASS duplicate never overwrites accepted value\nPASS accepted records retain input order\nPASS UTF-8 ID decoded\nPASS inventory includes accepted records only\nPASS immutable outcome list\nPASS repeat import is insert-only\nPASS header-only manifest\nPASS bad header fails before writes\nPASS empty file must have header\nPASS missing file propagates IOException without writes\nPASS invalid UTF-8 propagates file-level IOException\nPASS null path rejected\nPASS null dependency rejected\nPASS late read failure propagates\nPASS successful earlier write remains after I/O failure\nPASS borrowed reader not closed by importer\nPASS try-with-resources owner closes reader after failure\n33 checks passed\n=== com.atsj.survey.service.ManifestParserProbe ===\nTrailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true\n=== com.atsj.survey.service.SurveyInterfaceTest ===\nPASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed\n=== com.atsj.survey.service.SurveyUpdateEqualityTest ===\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\n=== com.atsj.survey.service.SurveyRegistryTest ===\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\n=== com.atsj.survey.service.RoutingServiceTest ===\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\n=== com.atsj.survey.service.ExternalIntakeServiceTest ===\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\n=== com.atsj.survey.service.PageTest ===\nPASS first page order\nPASS first page metadata\nPASS first page next offset\nPASS partial final page\nPASS final page boundary\nPASS offset at total\nPASS empty source\nPASS overflow-safe large limit\nPASS INVALID_PAGE_OFFSET offset=-1 limit=2\nPASS INVALID_PAGE_OFFSET offset=5 limit=2\nPASS INVALID_PAGE_LIMIT offset=0 limit=0\nPASS INVALID_PAGE_LIMIT offset=0 limit=-1\nPASS MISSING_PAGE_SOURCE offset=0 limit=1\nPASS source mutation does not alter page\nPASS immutable page items\nPASS selected null element rejected\nPASS null outside selected slice not scanned\nPASS producer wildcard and typed reads\nPASS accepted survey page\nPASS row outcome page\nPASS review does not mutate registry\n21 checks passed\n=== com.atsj.survey.service.OrderedViewsTest ===\nPASS natural comparable order and duplicates\nPASS original source not sorted\nPASS explicit comparator overrides natural order\nPASS equal comparison preserves stable source order\nPASS inherited supertype comparable bound\nPASS supertype comparator consumes subtype values\nPASS empty source\nPASS single element\nPASS MISSING_REVIEW_SOURCE\nPASS MISSING_REVIEW_COMPARATOR\nPASS null element rejected before sort\nPASS sorted result immutable\nPASS source mutation does not change sorted snapshot\nPASS image descending and ID tie-break\nPASS ascending ID on equal image count\nPASS large byte counts descending\nPASS large-byte sign symmetry\nPASS ascending ID on equal bytes\nPASS comparison equality not object equality\nPASS zero comparison retains distinct entries\nPASS representative transitivity\nPASS actual manifest image order\nPASS sort before paginate\nPASS registry insertion order unchanged\nPASS registry values unchanged\nPASS actual fixture byte ranking\n26 checks passed\n=== com.atsj.survey.service.FilteredViewsTest ===\nPASS consumer predicate, encounter order and duplicates\nPASS source unchanged\nPASS shallow snapshot independent of source edit\nPASS immutable result\nPASS empty source\nPASS none match\nPASS all match\nPASS MISSING_FILTER_SOURCE\nPASS MISSING_FILTER_RULE\nPASS null element rejected before callbacks\nPASS rule evaluated once per item in encounter order\nPASS callback failure propagates\nPASS lambda and anonymous class same result\nPASS Comparable is also a functional interface\nPASS inclusive image minimum\nPASS inclusive byte minimum\nPASS zero minima valid\nPASS long boundary\nPASS NEGATIVE_IMAGE_MINIMUM\nPASS NEGATIVE_BYTE_MINIMUM\nPASS EMPTY_ID_PREFIX\nPASS EMPTY_ID_PREFIX\nPASS exact UTF-8 case-sensitive prefix\nPASS AND requires both rules\nPASS OR admits either rule\nPASS NOT complements composite\nPASS AND skips right on false\nPASS OR skips right on true\nPASS AND evaluates right on true\nPASS OR evaluates right on false\nPASS factory captures original parameter value\nPASS actual manifest preserves matching encounter order\nPASS filter then sort then paginate\nPASS second page exhausts matching total\nPASS empty filtered page\nPASS registry unchanged\n36 checks passed\n=== com.atsj.survey.service.SurveyStreamReviewTest ===\nPASS global filter-sort and duplicate preservation\nPASS stream and loop parity\nPASS source unchanged\nPASS unmodifiable stream list\nPASS result unaffected by later source replacement\nPASS sort before limit and map ID\nPASS zero preview limit\nPASS oversized preview retains all matches\nPASS alternate byte ranking\nPASS consumer variance and stable equal keys\nPASS empty ranked source\nPASS empty preview\nPASS first encounter not highest ranked\nPASS no match Optional empty\nPASS empty source fallback\nPASS findFirst short-circuits before later element\nPASS independent fresh pipelines\nPASS MISSING_STREAM_SOURCE\nPASS MISSING_STREAM_RULE\nPASS MISSING_STREAM_ORDER\nPASS NEGATIVE_STREAM_LIMIT\nPASS snapshot rejects null before short circuit\nPASS callback failure propagates\nPASS filter even then double\nPASS natural ascending stream sort\nPASS descending top three\nPASS actual manifest loop parity\nPASS actual ranked page total\nPASS actual second page\nPASS actual top ID projection\nPASS actual first matching ID\nPASS actual Unicode ID projection\nPASS actual empty ranked page\nPASS registry unchanged\n34 checks passed\n=== com.atsj.survey.service.SurveyNumericReviewTest ===\nPASS record count not image count\nPASS exact image total\nPASS exact byte total\nPASS minimum image count\nPASS maximum image count\nPASS average images per survey\nPASS unweighted mean per-survey ratio\nPASS weighted mean bytes per image\nPASS predicate applied once per record in encounter order\nPASS source unchanged\nPASS summary survives source changes\nPASS filter before reductions\nPASS one match extrema\nPASS single record average\nPASS duplicate occurrences counted\nPASS consumer variance\nPASS zero identities for no matches\nPASS empty extrema not zero\nPASS empty averages not fabricated\nPASS empty input\nPASS valid zero bytes differs from absence\nPASS widen image counts before addition\nPASS exact long upper boundary\nPASS int maximum remains representable\nPASS primitive average over widened sum\nPASS long byte overflow rejected\nPASS MISSING_NUMERIC_SOURCE\nPASS MISSING_NUMERIC_RULE\nPASS null entry rejected before predicate\nPASS callback exception propagated\nPASS int sum wrap demonstration\nPASS long sum wrap demonstration\nPASS practice exact whole sum\nPASS practice odd sum\nPASS practice even sum\nPASS practice odd square sum\nPASS actual full manifest totals\nPASS actual selected totals\nPASS actual selected extrema and average\nPASS actual byte averages\nPASS actual registry and old report unchanged\n41 checks passed\n=== com.atsj.survey.service.SurveyGroupedReviewTest ===\nPASS 9 is small\nPASS 10 is medium\nPASS 19 is medium\nPASS 20 is large\nPASS enum declaration order not encounter order\nPASS small totals\nPASS medium totals\nPASS large totals\nPASS group unweighted ratio\nPASS group weighted ratio\nPASS one filter visit per occurrence\nPASS source unchanged\nPASS summary independent of later source change\nPASS group result immutable\nPASS no matching groups\nPASS empty source has no bands\nPASS missing small key after filtering\nPASS duplicate occurrences retained\nPASS both keys in explicit order\nPASS false retains rejected records\nPASS true retains matching records\nPASS partition predicate once per occurrence\nPASS partition immutable\nPASS empty partition has both zero summaries\nPASS empty partition optional metrics absent\nPASS all match still has false key\nPASS none match still has true key\nPASS predicate supertype accepted\nPASS overflow within band rejected\nPASS overflow within partition rejected\nPASS separate representable groups even when global byte total overflows\nPASS null grouping source rejected\nPASS null partition predicate rejected\nPASS null entry rejected\nPASS no callback before snapshot validation\nPASS partition callback exception propagated\nPASS toMap rejects colliding keys\nPASS group words by length without dropping values\nPASS downstream counting counts elements in each key\nPASS manifest small\nPASS manifest medium\nPASS manifest large\nPASS manifest below threshold\nPASS manifest at or above threshold\nPASS registry and old inventory unchanged\n45 checks passed\n=== com.atsj.survey.service.SurveyMapReviewTest ===\nPASS index preserves encountered keys\nPASS index retains original immutable value\nPASS identifier lookup is exact\nPASS absent ID\nPASS empty index\nPASS index immutable\nPASS index leaves source unchanged\nPASS index owns its mapping snapshot\nPASS identical duplicate rejected\nPASS conflicting duplicate diagnostic\nPASS representatives use enum order\nPASS larger count wins, first tie retained\nPASS reverse tie retains new first\nPASS smaller later candidate cannot replace winner\nPASS other bands unaffected\nPASS absent bands not manufactured\nPASS empty representatives\nPASS representative map immutable\nPASS representatives leave source unchanged\nPASS representatives own snapshot\nPASS group keys in enum order\nPASS nested IDs preserve order and repetitions\nPASS other band projected\nPASS absent band omitted\nPASS empty grouped map\nPASS outer group map immutable\nPASS nested list immutable\nPASS grouping leaves source unchanged\nPASS grouped IDs own snapshot\nPASS null index source rejected\nPASS null representative source rejected\nPASS null grouped source rejected\nPASS null index element rejected\nPASS null representative element rejected\nPASS null group element rejected\nPASS manifest index parity\nPASS accepted first duplicate remains\nPASS manifest small representative\nPASS manifest medium representative\nPASS manifest large representative\nPASS manifest small IDs retain both records\nPASS grouped ID count equals accepted count\nPASS registry unchanged\n43 checks passed\n=== com.atsj.survey.service.SurveyOptionalReviewTest ===\nPASS present survey wraps original value\nPASS exact case-sensitive absent lookup\nPASS missing survey returns empty\nPASS legacy null API unchanged\nPASS required existing survey\nPASS required lookup reports named missing error\nPASS of rejects null\nPASS ofNullable turns null into empty\nPASS unchecked empty get fails\nPASS eligible preferred wins\nPASS fallback lookup and predicate remain lazy\nPASS missing preferred uses fallback\nPASS empty preferred skips predicate\nPASS ineligible preferred uses eligible fallback\nPASS fallback read after preferred rejection\nPASS both ineligible gives empty\nPASS both missing gives empty\nPASS same ineligible ID gives empty\nPASS same ID evaluated once\nPASS selection does not mutate registry\nPASS missing store rejected\nPASS blank ID rejected\nPASS null ID rejected\nPASS invalid fallback rejected even when primary present\nPASS null filter rejected\nPASS null choice filter rejected\nPASS invalid requests do not read store\nPASS store failure propagates without fallback\nPASS predicate failure propagates without fallback\nPASS orElse evaluates argument eagerly\nPASS orElseGet skips present fallback\nPASS orElseGet evaluates empty fallback once\nPASS map transforms present value\nPASS map skips empty value\nPASS filter skips empty value\nPASS map null result becomes empty\nPASS flatMap composes optional result\nPASS flatMap callback must return Optional\nPASS manifest preferred choice\nPASS manifest fallback choice\nPASS manifest no eligible selection\nPASS stream ID flatMaps to survey\nPASS empty stream selection remains empty\nPASS manifest registry unchanged\n44 checks passed\n=== com.atsj.survey.service.SurveyRecordReviewTest ===\nPASS record component accessors\nPASS distinct references with equal record values\nPASS equal records have equal hash\nPASS ID participates in value equality\nPASS images participate in value equality\nPASS bytes participate in value equality\nPASS equal values deduplicate in hash set\nPASS generated display names and values\nPASS domain projection matches direct value\nPASS projection equality deliberately excludes coordinates\nPASS zero bytes are permitted\nPASS null ID rejected\nPASS blank ID rejected\nPASS zero images rejected\nPASS negative images rejected\nPASS negative bytes rejected\nPASS null domain projection rejected\nPASS constructor copies mutable input\nPASS ID projection retains order\nPASS size and first value\nPASS record hash remains stable after source mutation\nPASS report equality follows ordered component list\nPASS reversed order is a different report\nPASS record list accessor immutable\nPASS derived ID list immutable\nPASS null component list rejected\nPASS null element rejected\nPASS empty report is valid\nPASS empty report has no first value\nPASS eligible preferred mapped\nPASS fallback mapped\nPASS empty selection preserved\nPASS invalid fallback still fails\nPASS rule failure does not become absence\nPASS ranking preserves existing deterministic ties\nPASS projection parity with existing ranking\nPASS review reads do not write registry\nPASS old report remains stable after actual registry update\nPASS fresh selection sees explicit registry update\nPASS no matches returns empty report\nPASS null source rejected by existing stream contract\nPASS null rule rejected by existing stream contract\nPASS null order rejected by existing stream contract\nPASS mixed manifest preferred typed value\nPASS mixed manifest fallback typed value\nPASS mixed manifest ranked IDs\nPASS mixed manifest empty report\nPASS real manifest registry unchanged\n48 checks passed\n=== com.atsj.survey.service.SurveyOutcomeReviewTest ===\nPASS instanceof binding obtains typed preferred payload\nPASS fallback carries same value type\nPASS empty outcome preserves both input IDs\nPASS variant equality uses record values\nPASS equal payloads with different variants are distinct\nPASS preferred dispatch extracts nested components\nPASS fallback dispatch extracts nested components\nPASS empty dispatch extracts both IDs\nPASS preferred optional bridge\nPASS fallback optional bridge\nPASS empty optional bridge\nPASS preferred rejects null value\nPASS fallback rejects null value\nPASS empty result rejects null preferred\nPASS empty result rejects blank fallback\nPASS formatter rejects null outcome explicitly\nPASS bridge rejects null outcome\nPASS preferred selected when eligible\nPASS preferred selection does not read or evaluate fallback\nPASS missing preferred uses typed fallback\nPASS missing preferred skips rule and reads fallback once\nPASS ineligible preferred classified as fallback\nPASS ineligible preferred and fallback read once each\nPASS both ineligible produce explicit empty variant\nPASS empty result preserves fallback lookup order\nPASS same eligible ID uses preferred variant\nPASS same selected ID read once\nPASS same absent ID produces empty variant\nPASS same missing ID read once\nPASS ID matching remains case sensitive\nPASS typed selection never writes registry\nPASS missing store rejected\nPASS invalid preferred rejected\nPASS invalid fallback rejected before preferred read\nPASS null rule rejected\nPASS all invalid requests rejected before any store read\nPASS store failure propagates unchanged without fallback\nPASS rule failure propagates unchanged without fallback\nPASS real manifest optional parity at 10\nPASS real manifest typed variant at 10\nPASS real manifest optional parity at 15\nPASS real manifest typed variant at 15\nPASS real manifest optional parity at 21\nPASS real manifest typed variant at 21\nPASS real manifest registry unchanged\nPASS header-only manifest produces explicit empty variant\n46 checks passed\n=== com.atsj.survey.service.SurveyTimestampReviewTest ===\nPASS record equality includes outcome and instant\nPASS different instants remain distinct\nPASS canonical first UTC timestamp\nPASS canonical second UTC timestamp\nPASS ISO instant text round trip\nPASS overlap has identical local date and time\nPASS first overlap offset\nPASS second overlap offset\nPASS first zoned conversion preserves instant\nPASS second zoned conversion preserves instant\nPASS explicit UTC presentation\nPASS timeline order independent of local time\nPASS null outcome rejected\nPASS null timestamp rejected\nPASS null display zone rejected\nPASS null clock rejected\nPASS preferred wrapped without changing outcome\nPASS clock result retained\nPASS one capture after preferred selection\nPASS fallback wrapped\nPASS one capture after fallback selection\nPASS normal no-selection timestamped\nPASS one capture after no selection\nPASS same ID read once and stamped once\nPASS invalid fallback rejected\nPASS invalid request never reads clock or store\nPASS store failure propagates without clock\nPASS rule failure propagates without clock\nPASS clock failure propagates without fallback\nPASS timestamped reviews never write registry\nPASS real manifest outcome parity 10\nPASS clock zone does not alter timestamp 10\nPASS deterministic capture 10\nPASS real manifest outcome parity 15\nPASS clock zone does not alter timestamp 15\nPASS deterministic capture 15\nPASS real manifest outcome parity 21\nPASS clock zone does not alter timestamp 21\nPASS deterministic capture 21\nPASS manifest registry unchanged\nPASS empty manifest yields stamped absence\n41 checks passed\n=== com.atsj.survey.service.SurveyReviewWindowTest ===\nPASS one nanosecond before start excluded\nPASS start included\nPASS last nanosecond included\nPASS end excluded\nPASS after end excluded\nPASS next window owns boundary\nPASS elapsed duration computed from instant endpoints\nPASS equal bounds yield empty window\nPASS fixed 24h lookback distinct from 25h calendar day\nPASS zero duration yields empty lookback\nPASS reversed endpoints rejected\nPASS negative lookback rejected\nPASS null start rejected\nPASS null end rejected\nPASS null point rejected\nPASS null lookback rejected\nPASS null lookback end rejected\nPASS instant underflow propagates\nPASS spring start UTC\nPASS spring end UTC\nPASS spring calendar day 23 hours\nPASS fall endpoints preserve actual offsets\nPASS fall calendar day 25 hours\nPASS UTC calendar day 24 hours\nPASS adjacent calendar windows touch without gaps\nPASS one calendar day reaches next midnight\nPASS 24 elapsed hours do not reach fall next midnight\nPASS calendar month handles shorter February\nPASS skipped civil date has empty window\nPASS null report date rejected\nPASS null calendar zone rejected\nPASS encounter order and equal duplicate entries retained\nPASS filter leaves input unchanged\nPASS filter owns independent immutable snapshot\nPASS result rejects mutation\nPASS empty input produces empty result\nPASS empty window produces empty result\nPASS null list rejected\nPASS null window rejected\nPASS null entry rejected even when no valid matches\nPASS manifest outcomes filtered by time, including absence\nPASS preferred outcome preserved\nPASS fallback outcome preserved\nPASS no eligible outcome preserved\nPASS manifest registry unchanged\n45 checks passed\n=== com.atsj.survey.service.SurveyCostEstimatorTest ===\nPASS Normalized rate equality\nPASS Normalized rate hash parity\nPASS Canonical six-place scale\nPASS Zero rates allowed\nPASS Maximum rate precision\nPASS Exact trailing-zero normalization\nPASS COST_RATE_OUT_OF_RANGE\nPASS COST_RATE_OUT_OF_RANGE\nPASS COST_RATE_PRECISION\nPASS COST_RATE_PRECISION\nPASS MISSING_COST_RATE\nPASS MISSING_COST_RATE\nPASS Image multiplication exact\nPASS Decimal GB conversion preserves one byte\nPASS No intermediate rounding\nPASS Round combined total to cents\nPASS Two half-cent lines exact\nPASS Premature rounding regression\nPASS HALF_UP exact midpoint\nPASS Below midpoint rounds down\nPASS Above midpoint rounds up\nPASS Canonical exact total scale\nPASS Aggregate image counts exceed int safely\nPASS Aggregate bytes exceed long safely\nPASS Large totals remain exact\nPASS Input list unchanged\nPASS Duplicate occurrences retained\nPASS Result independent of later list mutation\nPASS Empty estimate is zero with cents scale\nPASS Empty exact total is zero\nPASS Zero rates produce zero cost\nPASS MISSING_COST_SURVEYS\nPASS MISSING_COST_RATES\nPASS MISSING_COST_SURVEY\nPASS NEGATIVE_COST_COMPONENT\nPASS MISSING_COST_COMPONENT\nPASS Cost value canonical equality\nPASS Only four accepted manifest records priced\nPASS 37 accepted images priced exactly\nPASS 370 accepted bytes priced exactly\nPASS Manifest combined estimate exact\nPASS Manifest estimate rounded once\nPASS Manifest registry unchanged\n43 checks passed\n=== com.atsj.survey.service.ProcessingReferenceTest ===\nPASS Named date group parsed\nPASS Named sequence group parsed as integer\nPASS Leading zeros reproduced\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS MISSING_PROCESSING_REFERENCE\nPASS Leap day accepted\nPASS INVALID_REFERENCE_DATE\nPASS INVALID_REFERENCE_DATE\nPASS INVALID_REFERENCE_DATE\nPASS INVALID_REFERENCE_DATE\nPASS Minimum year accepted\nPASS Maximum supported date and sequence\nPASS REFERENCE_YEAR_OUT_OF_RANGE\nPASS REFERENCE_SEQUENCE_OUT_OF_RANGE\nPASS MISSING_REFERENCE_DATE\nPASS REFERENCE_YEAR_OUT_OF_RANGE\nPASS REFERENCE_SEQUENCE_OUT_OF_RANGE\nPASS REFERENCE_SEQUENCE_OUT_OF_RANGE\nPASS Round trip PR-20261216-000042\nPASS Round trip PR-00010101-000001\nPASS Round trip PR-99991231-999999\nPASS Round trip PR-20240229-000010\nPASS Fixture confirms Arabic locale changes numeric formatting\nPASS Canonical reference uses ASCII regardless of ambient locale\nPASS Existing Unicode survey ID preserved\nPASS Draft uses accepted snapshot metadata\nPASS Separate structured reference\nPASS UNKNOWN_SURVEY_ID\nPASS UNKNOWN_SURVEY_ID\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_ID\nPASS MISSING_SURVEY_STORE\nPASS MISSING_DRAFT_REFERENCE\nPASS MISSING_DRAFT_SURVEY\nPASS All draft attempts leave registry unchanged\nPASS Explicit later update succeeds\nPASS Existing immutable draft unaffected by later registry update\nPASS New draft sees updated metadata\n50 checks passed\n=== com.atsj.survey.service.SurveyExactInventoryTest ===\nPASS Empty exact identity\nPASS Zero bytes allowed\nPASS MISSING_EXACT_SURVEYS\nPASS MISSING_EXACT_IMAGES\nPASS MISSING_EXACT_BYTES\nPASS NEGATIVE_EXACT_TOTAL\nPASS NEGATIVE_EXACT_TOTAL\nPASS NEGATIVE_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS MISSING_EXACT_SURVEY\nPASS MISSING_EXACT_TOTAL\nPASS Largest long converts exactly\nPASS Max plus one exact\nPASS Image aggregation crosses int safely\nPASS ArithmeticException\nPASS Operands stay immutable\nPASS Right identity\nPASS Left identity\nPASS Component-wise commutativity\nPASS Component-wise associativity\nPASS Two maximum byte metadata values exact\nPASS Synthetic disjoint-summary composition exceeds long count\nPASS Synthetic image total remains exact\nPASS Synthetic byte total remains exact\nPASS No primitive aggregate ceiling\nPASS Predicate once per occurrence\nPASS Duplicate accepted occurrences retained\nPASS Filtered totals reflect repetitions\nPASS Input list unchanged\nPASS Result independent of later source mutation\nPASS Empty list identity\nPASS Reject-all identity\nPASS MISSING_EXACT_SOURCE\nPASS MISSING_EXACT_RULE\nPASS NullPointerException\nPASS Null source element rejected before predicate\nPASS RULE_FAILED\nPASS Independent partition totals combine exactly\nPASS Ordinary manifest exact totals\nPASS Legacy in-range totals agree\nPASS Ordinary registry unchanged\nPASS Both maximum metadata records accepted\nPASS Large image total exact\nPASS Large manifest byte total exact\nPASS ArithmeticException\nPASS ArithmeticException\nPASS Large registry unchanged\n51 checks passed\n=== com.atsj.survey.service.SurveyInventoryTextReportTest ===\nPASS Exact first report layout\nPASS Second report independent\nPASS No previous report rows\nPASS Earlier returned String unchanged\nPASS Empty report exact layout\nPASS Reject-all report exact layout\nPASS Encounter order preserved\nPASS Duplicate occurrences retained\nPASS Duplicate occurrences included in total\nPASS Canonical LF line endings\nPASS Backslash quote and whitespace escapes\nPASS Escaped whitespace does not add physical lines\nPASS No raw CR or tab in report\nPASS ISO and Unicode control escapes\nPASS No embedded ISO controls\nPASS Control-containing ID remains one row\nPASS Unpaired surrogate escaped\nPASS Telugu and supplementary Unicode preserved\nPASS Literal backslash-n distinguished from newline\nPASS Identifier cannot create an extra TOTAL line\nPASS Actual total unaffected by escaped identifier\nPASS Predicate evaluated once per occurrence\nPASS Excluded row absent\nPASS Filtered total exact\nPASS Input list unchanged\nPASS Returned report independent of later source mutation\nPASS MISSING_TEXT_SOURCE\nPASS MISSING_TEXT_RULE\nPASS NullPointerException\nPASS Null entry rejected before predicate runs\nPASS RULE_FAILED\nPASS Later report unaffected by prior failed render\nPASS Four accepted rows plus header and footer\nPASS Imported Unicode ID retained\nPASS Ordinary manifest totals\nPASS Filtered manifest totals\nPASS Filtered report exact physical lines\nPASS Ordinary registry unchanged\nPASS Maximum row byte values rendered exactly\nPASS BigInteger footer unabridged\nPASS Boundary metadata registry unchanged\n41 checks passed\n=== AcceptedSurveyTest ===\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\n=== BatchSubmissionTest ===\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\n=== FullSurveyBatchTest ===\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\n=== RoutePolicyTest ===\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\n=== SubmissionTest ===\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\n=== SurveyBatchTest ===\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\n=== SurveyValidationTest ===\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\n=== TypedSubmissionTest ===\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nAll configured test entry points completed successfully.\nmkdir -p build/dist\njava -m jdk.jartool/sun.tools.jar.Main --create --file \"build/dist/atsj-manifest.jar\" --main-class \"com.atsj.survey.cli.ManifestImportDemo\" -C build/packaged/main .\nPackaged build/dist/atsj-manifest.jar"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D034-A21": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Line 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OrderedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Natural IDs=[SUR-1601, SUR-1602, SUR-1603, SUR-తెలుగు]\nImage-ranked top=[SUR-1601, SUR-1602] Next=2\nImage-ranked rest=[SUR-తెలుగు, SUR-1603]\nByte-ranked IDs=[SUR-1601, SUR-1602, SUR-తెలుగు, SUR-1603]\nOriginal order=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.FilteredReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "AND IDs=[SUR-1602, SUR-1601]\nOR IDs=[SUR-1602, SUR-1601, SUR-తెలుగు]\nNOT IDs=[SUR-1603, SUR-తెలుగు]\nPrefix IDs=[SUR-తెలుగు]\nFiltered ranked first=[SUR-1601] Total=2 Next=1\nFiltered ranked second=[SUR-1602] Has next=false\nEmpty total=0\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.StreamReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Stream ranked IDs=[SUR-1601, SUR-1602]\nPage one=[SUR-1601] Total=2 Next=1\nPage two=[SUR-1602] Has next=false\nTop ID=[SUR-1601]\nFirst encountered=SUR-1602\nMissing match=<none>\nLoop parity=true\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.NumericReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "All Surveys=4 Images=37 Bytes=370\nAll Min=3 Max=20 AvgImages=9.25\nAll MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nFiltered Surveys=2 Images=30 Bytes=300\nFiltered Min=10 Max=20 AvgImages=15.00\nFiltered MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nEmpty Surveys=0 Images=0 Bytes=0\nEmpty Min=<none> Max=<none> AvgImages=<none>\nEmpty MeanSurveyBytesPerImage=<none> WeightedBytesPerImage=<none>\nLoop parity=true\nRegistry unchanged=true Surveys=4"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.GroupedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "SMALL Surveys=2 Images=7 Bytes=70\nMEDIUM Surveys=1 Images=10 Bytes=100\nLARGE Surveys=1 Images=20 Bytes=200\nAtLeast10=false Surveys=2 Images=7 Bytes=70\nAtLeast10=true Surveys=2 Images=30 Bytes=300\nFiltered bands=[MEDIUM, LARGE]\nEmpty=false Surveys=0 Images=0 Bytes=0\nEmpty=true Surveys=0 Images=0 Bytes=0\nGroup parity=true\nPartition parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.MapReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Index keys=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nSUR-1602 images=10\nMissing ID=null\nSMALL representative=SUR-తెలుగు\nMEDIUM representative=SUR-1602\nLARGE representative=SUR-1601\nSMALL IDs=[SUR-1603, SUR-తెలుగు]\nMEDIUM IDs=[SUR-1602]\nLARGE IDs=[SUR-1601]\nIndex parity=true\nGrouped ID count=4\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OptionalReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Preferred present=true\nSelected ID=SUR-1601\nSelected images=20\nFirst eligible ID=SUR-1601\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RecordReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Selected=SurveyReviewValue[id=SUR-1601, images=20, bytes=200]\nRanked IDs=[SUR-1601]\nFirst ranked=SUR-1601\nReport size=1\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OutcomeReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Outcome=FALLBACK id=SUR-1601 images=20 bytes=200\nOptional parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.TimestampReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15 2026-11-01T06:30:00Z America/Chicago"
    ],
    [
      "output",
      "Outcome=FALLBACK id=SUR-1601 images=20 bytes=200\nReviewedAt=2026-11-01T06:30:00Z\nDisplay=2026-11-01T01:30-05:00[America/Chicago]\nInstant round trip=true\nOutcome parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.TimeWindowReviewDemo packaged/fixtures/manifest/mixed.tsv 2026-11-01 America/Chicago"
    ],
    [
      "output",
      "Report date=2026-11-01 zone=America/Chicago\nWindow UTC=[2026-11-01T05:00:00Z, 2026-11-02T06:00:00Z)\nElapsed=PT25H\nFixture reviews=4 matched=2\n2026-11-01T05:00:00Z FALLBACK id=SUR-1601 images=20 bytes=200\n2026-11-02T05:59:59.999999999Z NO_ELIGIBLE preferred=SUR-1602 fallback=SUR-1601\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.CostEstimateDemo packaged/fixtures/manifest/mixed.tsv 0.015 0.125"
    ],
    [
      "output",
      "Illustrative rates USD/image=0.015000 USD/decimal GB=0.125000\nAccepted surveys=4\nExact image cost=0.555000\nExact storage cost=0.000000046250000\nExact estimate=0.555000046250000\nRounded estimate USD=0.56\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ProcessingReferenceDemo packaged/fixtures/manifest/mixed.tsv SUR-తెలుగు PR-20261216-000042"
    ],
    [
      "output",
      "Draft reference=PR-20261216-000042\nReference date=2026-12-16 sequence=42\nSurvey=SUR-తెలుగు images=4 bytes=40\nDraft only; no job scheduled\nRegistry unchanged=true size=4"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ExactInventoryDemo packaged/fixtures/manifest/large-totals.tsv"
    ],
    [
      "output",
      "Exact surveys=2\nExact images=4294967294\nExact bytes=18446744073709551614\nLegacy exact byte conversion rejected: BigInteger out of long range\nPrior checked-long report rejected: long overflow\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.InventoryTextReportDemo packaged/fixtures/manifest/large-totals.tsv 0"
    ],
    [
      "output",
      "INVENTORY REPORT\nrow id=\"SUR-LARGE-A\" images=2147483647 bytes=9223372036854775807\nrow id=\"SUR-LARGE-B\" images=2147483647 bytes=9223372036854775807\nTOTAL surveys=2 images=4294967294 bytes=18446744073709551614\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules"
    ],
    [
      "command",
      "sh ../day-018/setup/11-verify-archive.sh"
    ],
    [
      "output",
      "Artifact exists and is nonempty\ncom/atsj/survey/cli/ManifestImportDemo.class\nMain-Class: com.atsj.survey.cli.ManifestImportDemo\nExact production class set: 80\nNo extra non-class payload (no Java source or TSV fixture)"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D035-A03": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "mkdir -p build/csv-probes"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d build/csv-probes packaged/fixtures/csv/JoinerProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/csv-probes JoinerProbe"
    ],
    [
      "output",
      "Empty with delimiters=[]\nExplicit empty value=(none)\nJoiner after add=[A,B,C]\nString.join=A,B,C\nCollectors.joining=A,B,C\nCRLF records visible=id,images,bytes\\r\\n\"A\",1,10\\r\\n"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D035-A05": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -d build/csv-probes packaged/fixtures/csv/NaiveCsvDefectProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/csv-probes NaiveCsvDefectProbe"
    ],
    [
      "output",
      "Naively joined row=SUR-A,B,1,10\nFields on unquoted comma split=4\nException in thread \"main\" java.lang.AssertionError: Naive delimiter joining changed CSV column count\n\tat NaiveCsvDefectProbe.main(NaiveCsvDefectProbe.java:8)"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D035-A10": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/SurveyCsvExport.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/csv-probes packaged/fixtures/csv/CsvRoundTripFixture.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "mkdir -p build/csv-exports"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/csv-probes CsvRoundTripFixture > build/csv-exports/edge.csv"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-035/setup/verify-csv.py edge build/csv-exports/edge.csv"
    ],
    [
      "output",
      "edge: 248 UTF-8 bytes; 10 data records; all 3 fields per record\n[\"id\", \"images\", \"bytes\"]\n[\"SUR-A,B\", \"1\", \"10\"]\n[\"SUR-\\\"quote\\\"\", \"2\", \"20\"]\n[\"SUR-LF\\nnext\", \"3\", \"30\"]\n[\"SUR-CR\\rnext\", \"4\", \"40\"]\n[\"SUR-CRLF\\r\\nnext\", \"5\", \"50\"]\n[\" SUR-తెలుగు-😀\\\\ \", \"6\", \"60\"]\n[\"SUR-tab\\tend\", \"7\", \"70\"]\n[\"=1+1\", \"8\", \"80\"]\n[\"SUR-A,B\", \"1\", \"10\"]\n[\"SUR-MAX\", \"2147483647\", \"9223372036854775807\"]\nVerified images=2147483684 bytes=9223372036854776177\nPASS independent CSV round trip"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D035-A12": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/cli/InventoryCsvExportDemo.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.InventoryCsvExportDemo packaged/fixtures/manifest/mixed.tsv 0 > build/csv-exports/mixed.csv"
    ],
    [
      "output",
      "Registry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.InventoryCsvExportDemo packaged/fixtures/manifest/mixed.tsv 5 > build/csv-exports/filtered.csv"
    ],
    [
      "output",
      "Registry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.InventoryCsvExportDemo packaged/fixtures/manifest/large-totals.tsv 0 > build/csv-exports/big.csv"
    ],
    [
      "output",
      "Registry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.InventoryCsvExportDemo packaged/fixtures/manifest/mixed.tsv 100 > build/csv-exports/empty.csv"
    ],
    [
      "output",
      "Registry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D035-A13": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-035/setup/verify-csv.py mixed build/csv-exports/mixed.csv"
    ],
    [
      "output",
      "mixed: 103 UTF-8 bytes; 4 data records; all 3 fields per record\n[\"id\", \"images\", \"bytes\"]\n[\"SUR-1602\", \"10\", \"100\"]\n[\"SUR-1601\", \"20\", \"200\"]\n[\"SUR-1603\", \"3\", \"30\"]\n[\"SUR-తెలుగు\", \"4\", \"40\"]\nVerified images=37 bytes=370\nPASS independent CSV round trip"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-035/setup/verify-csv.py filtered build/csv-exports/filtered.csv"
    ],
    [
      "output",
      "filtered: 55 UTF-8 bytes; 2 data records; all 3 fields per record\n[\"id\", \"images\", \"bytes\"]\n[\"SUR-1602\", \"10\", \"100\"]\n[\"SUR-1601\", \"20\", \"200\"]\nVerified images=30 bytes=300\nPASS independent CSV round trip"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-035/setup/verify-csv.py big build/csv-exports/big.csv"
    ],
    [
      "output",
      "big: 109 UTF-8 bytes; 2 data records; all 3 fields per record\n[\"id\", \"images\", \"bytes\"]\n[\"SUR-LARGE-A\", \"2147483647\", \"9223372036854775807\"]\n[\"SUR-LARGE-B\", \"2147483647\", \"9223372036854775807\"]\nVerified images=4294967294 bytes=18446744073709551614\nPASS independent CSV round trip"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-035/setup/verify-csv.py empty build/csv-exports/empty.csv"
    ],
    [
      "output",
      "empty: 17 UTF-8 bytes; 0 data records; all 3 fields per record\n[\"id\", \"images\", \"bytes\"]\nVerified images=0 bytes=0\nPASS independent CSV round trip"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D035-A19": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/test packaged/src/test/java/com/atsj/survey/service/SurveyCsvExportTest.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/packaged/test com.atsj.survey.service.SurveyCsvExportTest"
    ],
    [
      "output",
      "PASS Header-only empty CSV\nPASS Header-only reject-all CSV\nPASS Canonical single record\nPASS Encounter order and duplicate rows\nPASS Final CRLF\nPASS No incompatible summary footer\nPASS Zero bytes rendered\nPASS Maximum values exact decimal text\nPASS Comma preserved inside quotes\nPASS Embedded quote doubled\nPASS Literal LF preserved\nPASS Literal CR preserved\nPASS Literal CRLF preserved\nPASS Tab preserved in quoted field\nPASS Spaces and literal backslash preserved\nPASS Telugu and supplementary character preserved\nPASS Exact UTF-8 round trip\nPASS Machine data preserved; not spreadsheet sanitization\nPASS CSV_UNSUPPORTED_ID_CODE_POINT\nPASS CSV_UNSUPPORTED_ID_CODE_POINT\nPASS CSV_UNSUPPORTED_ID_CODE_POINT\nPASS CSV_UNSUPPORTED_ID_CODE_POINT\nPASS Predicate once per occurrence\nPASS Filtered duplicate rows\nPASS Input list unchanged\nPASS Earlier result independent of list mutation\nPASS MISSING_CSV_SOURCE\nPASS MISSING_CSV_RULE\nPASS NullPointerException\nPASS Null input rejected before predicate\nPASS RULE_FAILED\nPASS CSV_UNSUPPORTED_ID_CODE_POINT\nPASS Excluded unsupported ID not serialized\nPASS Later export independent of failure\nPASS Ordinary accepted manifest exact CSV\nPASS Selected manifest exact CSV\nPASS Ordinary registry unchanged\nPASS Boundary metadata exact rows\nPASS Boundary registry unchanged\n39 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D035-A20": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "make package JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAR='java -m jdk.jartool/sun.tools.jar.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 78 packaged production sources\nCompiling 24 packaged test sources\nCompiling 45 historical sources\n=== com.atsj.survey.service.ManifestImportTest ===\nPASS ID preserved; numeric whitespace stripped\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_ID\nPASS parser rejects INVALID_COUNT\nPASS parser rejects INVALID_BYTES\nPASS parser rejects INVALID_LATITUDE\nPASS parser rejects INVALID_LONGITUDE\nPASS mixed summary counts\nPASS physical line numbers include header\nPASS duplicate row rejected\nPASS trailing field correctly classified\nPASS blank physical row rejected\nPASS duplicate never overwrites accepted value\nPASS accepted records retain input order\nPASS UTF-8 ID decoded\nPASS inventory includes accepted records only\nPASS immutable outcome list\nPASS repeat import is insert-only\nPASS header-only manifest\nPASS bad header fails before writes\nPASS empty file must have header\nPASS missing file propagates IOException without writes\nPASS invalid UTF-8 propagates file-level IOException\nPASS null path rejected\nPASS null dependency rejected\nPASS late read failure propagates\nPASS successful earlier write remains after I/O failure\nPASS borrowed reader not closed by importer\nPASS try-with-resources owner closes reader after failure\n33 checks passed\n=== com.atsj.survey.service.ManifestParserProbe ===\nTrailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true\n=== com.atsj.survey.service.SurveyInterfaceTest ===\nPASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed\n=== com.atsj.survey.service.SurveyUpdateEqualityTest ===\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\n=== com.atsj.survey.service.SurveyRegistryTest ===\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\n=== com.atsj.survey.service.RoutingServiceTest ===\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\n=== com.atsj.survey.service.ExternalIntakeServiceTest ===\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\n=== com.atsj.survey.service.PageTest ===\nPASS first page order\nPASS first page metadata\nPASS first page next offset\nPASS partial final page\nPASS final page boundary\nPASS offset at total\nPASS empty source\nPASS overflow-safe large limit\nPASS INVALID_PAGE_OFFSET offset=-1 limit=2\nPASS INVALID_PAGE_OFFSET offset=5 limit=2\nPASS INVALID_PAGE_LIMIT offset=0 limit=0\nPASS INVALID_PAGE_LIMIT offset=0 limit=-1\nPASS MISSING_PAGE_SOURCE offset=0 limit=1\nPASS source mutation does not alter page\nPASS immutable page items\nPASS selected null element rejected\nPASS null outside selected slice not scanned\nPASS producer wildcard and typed reads\nPASS accepted survey page\nPASS row outcome page\nPASS review does not mutate registry\n21 checks passed\n=== com.atsj.survey.service.OrderedViewsTest ===\nPASS natural comparable order and duplicates\nPASS original source not sorted\nPASS explicit comparator overrides natural order\nPASS equal comparison preserves stable source order\nPASS inherited supertype comparable bound\nPASS supertype comparator consumes subtype values\nPASS empty source\nPASS single element\nPASS MISSING_REVIEW_SOURCE\nPASS MISSING_REVIEW_COMPARATOR\nPASS null element rejected before sort\nPASS sorted result immutable\nPASS source mutation does not change sorted snapshot\nPASS image descending and ID tie-break\nPASS ascending ID on equal image count\nPASS large byte counts descending\nPASS large-byte sign symmetry\nPASS ascending ID on equal bytes\nPASS comparison equality not object equality\nPASS zero comparison retains distinct entries\nPASS representative transitivity\nPASS actual manifest image order\nPASS sort before paginate\nPASS registry insertion order unchanged\nPASS registry values unchanged\nPASS actual fixture byte ranking\n26 checks passed\n=== com.atsj.survey.service.FilteredViewsTest ===\nPASS consumer predicate, encounter order and duplicates\nPASS source unchanged\nPASS shallow snapshot independent of source edit\nPASS immutable result\nPASS empty source\nPASS none match\nPASS all match\nPASS MISSING_FILTER_SOURCE\nPASS MISSING_FILTER_RULE\nPASS null element rejected before callbacks\nPASS rule evaluated once per item in encounter order\nPASS callback failure propagates\nPASS lambda and anonymous class same result\nPASS Comparable is also a functional interface\nPASS inclusive image minimum\nPASS inclusive byte minimum\nPASS zero minima valid\nPASS long boundary\nPASS NEGATIVE_IMAGE_MINIMUM\nPASS NEGATIVE_BYTE_MINIMUM\nPASS EMPTY_ID_PREFIX\nPASS EMPTY_ID_PREFIX\nPASS exact UTF-8 case-sensitive prefix\nPASS AND requires both rules\nPASS OR admits either rule\nPASS NOT complements composite\nPASS AND skips right on false\nPASS OR skips right on true\nPASS AND evaluates right on true\nPASS OR evaluates right on false\nPASS factory captures original parameter value\nPASS actual manifest preserves matching encounter order\nPASS filter then sort then paginate\nPASS second page exhausts matching total\nPASS empty filtered page\nPASS registry unchanged\n36 checks passed\n=== com.atsj.survey.service.SurveyStreamReviewTest ===\nPASS global filter-sort and duplicate preservation\nPASS stream and loop parity\nPASS source unchanged\nPASS unmodifiable stream list\nPASS result unaffected by later source replacement\nPASS sort before limit and map ID\nPASS zero preview limit\nPASS oversized preview retains all matches\nPASS alternate byte ranking\nPASS consumer variance and stable equal keys\nPASS empty ranked source\nPASS empty preview\nPASS first encounter not highest ranked\nPASS no match Optional empty\nPASS empty source fallback\nPASS findFirst short-circuits before later element\nPASS independent fresh pipelines\nPASS MISSING_STREAM_SOURCE\nPASS MISSING_STREAM_RULE\nPASS MISSING_STREAM_ORDER\nPASS NEGATIVE_STREAM_LIMIT\nPASS snapshot rejects null before short circuit\nPASS callback failure propagates\nPASS filter even then double\nPASS natural ascending stream sort\nPASS descending top three\nPASS actual manifest loop parity\nPASS actual ranked page total\nPASS actual second page\nPASS actual top ID projection\nPASS actual first matching ID\nPASS actual Unicode ID projection\nPASS actual empty ranked page\nPASS registry unchanged\n34 checks passed\n=== com.atsj.survey.service.SurveyNumericReviewTest ===\nPASS record count not image count\nPASS exact image total\nPASS exact byte total\nPASS minimum image count\nPASS maximum image count\nPASS average images per survey\nPASS unweighted mean per-survey ratio\nPASS weighted mean bytes per image\nPASS predicate applied once per record in encounter order\nPASS source unchanged\nPASS summary survives source changes\nPASS filter before reductions\nPASS one match extrema\nPASS single record average\nPASS duplicate occurrences counted\nPASS consumer variance\nPASS zero identities for no matches\nPASS empty extrema not zero\nPASS empty averages not fabricated\nPASS empty input\nPASS valid zero bytes differs from absence\nPASS widen image counts before addition\nPASS exact long upper boundary\nPASS int maximum remains representable\nPASS primitive average over widened sum\nPASS long byte overflow rejected\nPASS MISSING_NUMERIC_SOURCE\nPASS MISSING_NUMERIC_RULE\nPASS null entry rejected before predicate\nPASS callback exception propagated\nPASS int sum wrap demonstration\nPASS long sum wrap demonstration\nPASS practice exact whole sum\nPASS practice odd sum\nPASS practice even sum\nPASS practice odd square sum\nPASS actual full manifest totals\nPASS actual selected totals\nPASS actual selected extrema and average\nPASS actual byte averages\nPASS actual registry and old report unchanged\n41 checks passed\n=== com.atsj.survey.service.SurveyGroupedReviewTest ===\nPASS 9 is small\nPASS 10 is medium\nPASS 19 is medium\nPASS 20 is large\nPASS enum declaration order not encounter order\nPASS small totals\nPASS medium totals\nPASS large totals\nPASS group unweighted ratio\nPASS group weighted ratio\nPASS one filter visit per occurrence\nPASS source unchanged\nPASS summary independent of later source change\nPASS group result immutable\nPASS no matching groups\nPASS empty source has no bands\nPASS missing small key after filtering\nPASS duplicate occurrences retained\nPASS both keys in explicit order\nPASS false retains rejected records\nPASS true retains matching records\nPASS partition predicate once per occurrence\nPASS partition immutable\nPASS empty partition has both zero summaries\nPASS empty partition optional metrics absent\nPASS all match still has false key\nPASS none match still has true key\nPASS predicate supertype accepted\nPASS overflow within band rejected\nPASS overflow within partition rejected\nPASS separate representable groups even when global byte total overflows\nPASS null grouping source rejected\nPASS null partition predicate rejected\nPASS null entry rejected\nPASS no callback before snapshot validation\nPASS partition callback exception propagated\nPASS toMap rejects colliding keys\nPASS group words by length without dropping values\nPASS downstream counting counts elements in each key\nPASS manifest small\nPASS manifest medium\nPASS manifest large\nPASS manifest below threshold\nPASS manifest at or above threshold\nPASS registry and old inventory unchanged\n45 checks passed\n=== com.atsj.survey.service.SurveyMapReviewTest ===\nPASS index preserves encountered keys\nPASS index retains original immutable value\nPASS identifier lookup is exact\nPASS absent ID\nPASS empty index\nPASS index immutable\nPASS index leaves source unchanged\nPASS index owns its mapping snapshot\nPASS identical duplicate rejected\nPASS conflicting duplicate diagnostic\nPASS representatives use enum order\nPASS larger count wins, first tie retained\nPASS reverse tie retains new first\nPASS smaller later candidate cannot replace winner\nPASS other bands unaffected\nPASS absent bands not manufactured\nPASS empty representatives\nPASS representative map immutable\nPASS representatives leave source unchanged\nPASS representatives own snapshot\nPASS group keys in enum order\nPASS nested IDs preserve order and repetitions\nPASS other band projected\nPASS absent band omitted\nPASS empty grouped map\nPASS outer group map immutable\nPASS nested list immutable\nPASS grouping leaves source unchanged\nPASS grouped IDs own snapshot\nPASS null index source rejected\nPASS null representative source rejected\nPASS null grouped source rejected\nPASS null index element rejected\nPASS null representative element rejected\nPASS null group element rejected\nPASS manifest index parity\nPASS accepted first duplicate remains\nPASS manifest small representative\nPASS manifest medium representative\nPASS manifest large representative\nPASS manifest small IDs retain both records\nPASS grouped ID count equals accepted count\nPASS registry unchanged\n43 checks passed\n=== com.atsj.survey.service.SurveyOptionalReviewTest ===\nPASS present survey wraps original value\nPASS exact case-sensitive absent lookup\nPASS missing survey returns empty\nPASS legacy null API unchanged\nPASS required existing survey\nPASS required lookup reports named missing error\nPASS of rejects null\nPASS ofNullable turns null into empty\nPASS unchecked empty get fails\nPASS eligible preferred wins\nPASS fallback lookup and predicate remain lazy\nPASS missing preferred uses fallback\nPASS empty preferred skips predicate\nPASS ineligible preferred uses eligible fallback\nPASS fallback read after preferred rejection\nPASS both ineligible gives empty\nPASS both missing gives empty\nPASS same ineligible ID gives empty\nPASS same ID evaluated once\nPASS selection does not mutate registry\nPASS missing store rejected\nPASS blank ID rejected\nPASS null ID rejected\nPASS invalid fallback rejected even when primary present\nPASS null filter rejected\nPASS null choice filter rejected\nPASS invalid requests do not read store\nPASS store failure propagates without fallback\nPASS predicate failure propagates without fallback\nPASS orElse evaluates argument eagerly\nPASS orElseGet skips present fallback\nPASS orElseGet evaluates empty fallback once\nPASS map transforms present value\nPASS map skips empty value\nPASS filter skips empty value\nPASS map null result becomes empty\nPASS flatMap composes optional result\nPASS flatMap callback must return Optional\nPASS manifest preferred choice\nPASS manifest fallback choice\nPASS manifest no eligible selection\nPASS stream ID flatMaps to survey\nPASS empty stream selection remains empty\nPASS manifest registry unchanged\n44 checks passed\n=== com.atsj.survey.service.SurveyRecordReviewTest ===\nPASS record component accessors\nPASS distinct references with equal record values\nPASS equal records have equal hash\nPASS ID participates in value equality\nPASS images participate in value equality\nPASS bytes participate in value equality\nPASS equal values deduplicate in hash set\nPASS generated display names and values\nPASS domain projection matches direct value\nPASS projection equality deliberately excludes coordinates\nPASS zero bytes are permitted\nPASS null ID rejected\nPASS blank ID rejected\nPASS zero images rejected\nPASS negative images rejected\nPASS negative bytes rejected\nPASS null domain projection rejected\nPASS constructor copies mutable input\nPASS ID projection retains order\nPASS size and first value\nPASS record hash remains stable after source mutation\nPASS report equality follows ordered component list\nPASS reversed order is a different report\nPASS record list accessor immutable\nPASS derived ID list immutable\nPASS null component list rejected\nPASS null element rejected\nPASS empty report is valid\nPASS empty report has no first value\nPASS eligible preferred mapped\nPASS fallback mapped\nPASS empty selection preserved\nPASS invalid fallback still fails\nPASS rule failure does not become absence\nPASS ranking preserves existing deterministic ties\nPASS projection parity with existing ranking\nPASS review reads do not write registry\nPASS old report remains stable after actual registry update\nPASS fresh selection sees explicit registry update\nPASS no matches returns empty report\nPASS null source rejected by existing stream contract\nPASS null rule rejected by existing stream contract\nPASS null order rejected by existing stream contract\nPASS mixed manifest preferred typed value\nPASS mixed manifest fallback typed value\nPASS mixed manifest ranked IDs\nPASS mixed manifest empty report\nPASS real manifest registry unchanged\n48 checks passed\n=== com.atsj.survey.service.SurveyOutcomeReviewTest ===\nPASS instanceof binding obtains typed preferred payload\nPASS fallback carries same value type\nPASS empty outcome preserves both input IDs\nPASS variant equality uses record values\nPASS equal payloads with different variants are distinct\nPASS preferred dispatch extracts nested components\nPASS fallback dispatch extracts nested components\nPASS empty dispatch extracts both IDs\nPASS preferred optional bridge\nPASS fallback optional bridge\nPASS empty optional bridge\nPASS preferred rejects null value\nPASS fallback rejects null value\nPASS empty result rejects null preferred\nPASS empty result rejects blank fallback\nPASS formatter rejects null outcome explicitly\nPASS bridge rejects null outcome\nPASS preferred selected when eligible\nPASS preferred selection does not read or evaluate fallback\nPASS missing preferred uses typed fallback\nPASS missing preferred skips rule and reads fallback once\nPASS ineligible preferred classified as fallback\nPASS ineligible preferred and fallback read once each\nPASS both ineligible produce explicit empty variant\nPASS empty result preserves fallback lookup order\nPASS same eligible ID uses preferred variant\nPASS same selected ID read once\nPASS same absent ID produces empty variant\nPASS same missing ID read once\nPASS ID matching remains case sensitive\nPASS typed selection never writes registry\nPASS missing store rejected\nPASS invalid preferred rejected\nPASS invalid fallback rejected before preferred read\nPASS null rule rejected\nPASS all invalid requests rejected before any store read\nPASS store failure propagates unchanged without fallback\nPASS rule failure propagates unchanged without fallback\nPASS real manifest optional parity at 10\nPASS real manifest typed variant at 10\nPASS real manifest optional parity at 15\nPASS real manifest typed variant at 15\nPASS real manifest optional parity at 21\nPASS real manifest typed variant at 21\nPASS real manifest registry unchanged\nPASS header-only manifest produces explicit empty variant\n46 checks passed\n=== com.atsj.survey.service.SurveyTimestampReviewTest ===\nPASS record equality includes outcome and instant\nPASS different instants remain distinct\nPASS canonical first UTC timestamp\nPASS canonical second UTC timestamp\nPASS ISO instant text round trip\nPASS overlap has identical local date and time\nPASS first overlap offset\nPASS second overlap offset\nPASS first zoned conversion preserves instant\nPASS second zoned conversion preserves instant\nPASS explicit UTC presentation\nPASS timeline order independent of local time\nPASS null outcome rejected\nPASS null timestamp rejected\nPASS null display zone rejected\nPASS null clock rejected\nPASS preferred wrapped without changing outcome\nPASS clock result retained\nPASS one capture after preferred selection\nPASS fallback wrapped\nPASS one capture after fallback selection\nPASS normal no-selection timestamped\nPASS one capture after no selection\nPASS same ID read once and stamped once\nPASS invalid fallback rejected\nPASS invalid request never reads clock or store\nPASS store failure propagates without clock\nPASS rule failure propagates without clock\nPASS clock failure propagates without fallback\nPASS timestamped reviews never write registry\nPASS real manifest outcome parity 10\nPASS clock zone does not alter timestamp 10\nPASS deterministic capture 10\nPASS real manifest outcome parity 15\nPASS clock zone does not alter timestamp 15\nPASS deterministic capture 15\nPASS real manifest outcome parity 21\nPASS clock zone does not alter timestamp 21\nPASS deterministic capture 21\nPASS manifest registry unchanged\nPASS empty manifest yields stamped absence\n41 checks passed\n=== com.atsj.survey.service.SurveyReviewWindowTest ===\nPASS one nanosecond before start excluded\nPASS start included\nPASS last nanosecond included\nPASS end excluded\nPASS after end excluded\nPASS next window owns boundary\nPASS elapsed duration computed from instant endpoints\nPASS equal bounds yield empty window\nPASS fixed 24h lookback distinct from 25h calendar day\nPASS zero duration yields empty lookback\nPASS reversed endpoints rejected\nPASS negative lookback rejected\nPASS null start rejected\nPASS null end rejected\nPASS null point rejected\nPASS null lookback rejected\nPASS null lookback end rejected\nPASS instant underflow propagates\nPASS spring start UTC\nPASS spring end UTC\nPASS spring calendar day 23 hours\nPASS fall endpoints preserve actual offsets\nPASS fall calendar day 25 hours\nPASS UTC calendar day 24 hours\nPASS adjacent calendar windows touch without gaps\nPASS one calendar day reaches next midnight\nPASS 24 elapsed hours do not reach fall next midnight\nPASS calendar month handles shorter February\nPASS skipped civil date has empty window\nPASS null report date rejected\nPASS null calendar zone rejected\nPASS encounter order and equal duplicate entries retained\nPASS filter leaves input unchanged\nPASS filter owns independent immutable snapshot\nPASS result rejects mutation\nPASS empty input produces empty result\nPASS empty window produces empty result\nPASS null list rejected\nPASS null window rejected\nPASS null entry rejected even when no valid matches\nPASS manifest outcomes filtered by time, including absence\nPASS preferred outcome preserved\nPASS fallback outcome preserved\nPASS no eligible outcome preserved\nPASS manifest registry unchanged\n45 checks passed\n=== com.atsj.survey.service.SurveyCostEstimatorTest ===\nPASS Normalized rate equality\nPASS Normalized rate hash parity\nPASS Canonical six-place scale\nPASS Zero rates allowed\nPASS Maximum rate precision\nPASS Exact trailing-zero normalization\nPASS COST_RATE_OUT_OF_RANGE\nPASS COST_RATE_OUT_OF_RANGE\nPASS COST_RATE_PRECISION\nPASS COST_RATE_PRECISION\nPASS MISSING_COST_RATE\nPASS MISSING_COST_RATE\nPASS Image multiplication exact\nPASS Decimal GB conversion preserves one byte\nPASS No intermediate rounding\nPASS Round combined total to cents\nPASS Two half-cent lines exact\nPASS Premature rounding regression\nPASS HALF_UP exact midpoint\nPASS Below midpoint rounds down\nPASS Above midpoint rounds up\nPASS Canonical exact total scale\nPASS Aggregate image counts exceed int safely\nPASS Aggregate bytes exceed long safely\nPASS Large totals remain exact\nPASS Input list unchanged\nPASS Duplicate occurrences retained\nPASS Result independent of later list mutation\nPASS Empty estimate is zero with cents scale\nPASS Empty exact total is zero\nPASS Zero rates produce zero cost\nPASS MISSING_COST_SURVEYS\nPASS MISSING_COST_RATES\nPASS MISSING_COST_SURVEY\nPASS NEGATIVE_COST_COMPONENT\nPASS MISSING_COST_COMPONENT\nPASS Cost value canonical equality\nPASS Only four accepted manifest records priced\nPASS 37 accepted images priced exactly\nPASS 370 accepted bytes priced exactly\nPASS Manifest combined estimate exact\nPASS Manifest estimate rounded once\nPASS Manifest registry unchanged\n43 checks passed\n=== com.atsj.survey.service.ProcessingReferenceTest ===\nPASS Named date group parsed\nPASS Named sequence group parsed as integer\nPASS Leading zeros reproduced\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS MISSING_PROCESSING_REFERENCE\nPASS Leap day accepted\nPASS INVALID_REFERENCE_DATE\nPASS INVALID_REFERENCE_DATE\nPASS INVALID_REFERENCE_DATE\nPASS INVALID_REFERENCE_DATE\nPASS Minimum year accepted\nPASS Maximum supported date and sequence\nPASS REFERENCE_YEAR_OUT_OF_RANGE\nPASS REFERENCE_SEQUENCE_OUT_OF_RANGE\nPASS MISSING_REFERENCE_DATE\nPASS REFERENCE_YEAR_OUT_OF_RANGE\nPASS REFERENCE_SEQUENCE_OUT_OF_RANGE\nPASS REFERENCE_SEQUENCE_OUT_OF_RANGE\nPASS Round trip PR-20261216-000042\nPASS Round trip PR-00010101-000001\nPASS Round trip PR-99991231-999999\nPASS Round trip PR-20240229-000010\nPASS Fixture confirms Arabic locale changes numeric formatting\nPASS Canonical reference uses ASCII regardless of ambient locale\nPASS Existing Unicode survey ID preserved\nPASS Draft uses accepted snapshot metadata\nPASS Separate structured reference\nPASS UNKNOWN_SURVEY_ID\nPASS UNKNOWN_SURVEY_ID\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_ID\nPASS MISSING_SURVEY_STORE\nPASS MISSING_DRAFT_REFERENCE\nPASS MISSING_DRAFT_SURVEY\nPASS All draft attempts leave registry unchanged\nPASS Explicit later update succeeds\nPASS Existing immutable draft unaffected by later registry update\nPASS New draft sees updated metadata\n50 checks passed\n=== com.atsj.survey.service.SurveyExactInventoryTest ===\nPASS Empty exact identity\nPASS Zero bytes allowed\nPASS MISSING_EXACT_SURVEYS\nPASS MISSING_EXACT_IMAGES\nPASS MISSING_EXACT_BYTES\nPASS NEGATIVE_EXACT_TOTAL\nPASS NEGATIVE_EXACT_TOTAL\nPASS NEGATIVE_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS MISSING_EXACT_SURVEY\nPASS MISSING_EXACT_TOTAL\nPASS Largest long converts exactly\nPASS Max plus one exact\nPASS Image aggregation crosses int safely\nPASS ArithmeticException\nPASS Operands stay immutable\nPASS Right identity\nPASS Left identity\nPASS Component-wise commutativity\nPASS Component-wise associativity\nPASS Two maximum byte metadata values exact\nPASS Synthetic disjoint-summary composition exceeds long count\nPASS Synthetic image total remains exact\nPASS Synthetic byte total remains exact\nPASS No primitive aggregate ceiling\nPASS Predicate once per occurrence\nPASS Duplicate accepted occurrences retained\nPASS Filtered totals reflect repetitions\nPASS Input list unchanged\nPASS Result independent of later source mutation\nPASS Empty list identity\nPASS Reject-all identity\nPASS MISSING_EXACT_SOURCE\nPASS MISSING_EXACT_RULE\nPASS NullPointerException\nPASS Null source element rejected before predicate\nPASS RULE_FAILED\nPASS Independent partition totals combine exactly\nPASS Ordinary manifest exact totals\nPASS Legacy in-range totals agree\nPASS Ordinary registry unchanged\nPASS Both maximum metadata records accepted\nPASS Large image total exact\nPASS Large manifest byte total exact\nPASS ArithmeticException\nPASS ArithmeticException\nPASS Large registry unchanged\n51 checks passed\n=== com.atsj.survey.service.SurveyInventoryTextReportTest ===\nPASS Exact first report layout\nPASS Second report independent\nPASS No previous report rows\nPASS Earlier returned String unchanged\nPASS Empty report exact layout\nPASS Reject-all report exact layout\nPASS Encounter order preserved\nPASS Duplicate occurrences retained\nPASS Duplicate occurrences included in total\nPASS Canonical LF line endings\nPASS Backslash quote and whitespace escapes\nPASS Escaped whitespace does not add physical lines\nPASS No raw CR or tab in report\nPASS ISO and Unicode control escapes\nPASS No embedded ISO controls\nPASS Control-containing ID remains one row\nPASS Unpaired surrogate escaped\nPASS Telugu and supplementary Unicode preserved\nPASS Literal backslash-n distinguished from newline\nPASS Identifier cannot create an extra TOTAL line\nPASS Actual total unaffected by escaped identifier\nPASS Predicate evaluated once per occurrence\nPASS Excluded row absent\nPASS Filtered total exact\nPASS Input list unchanged\nPASS Returned report independent of later source mutation\nPASS MISSING_TEXT_SOURCE\nPASS MISSING_TEXT_RULE\nPASS NullPointerException\nPASS Null entry rejected before predicate runs\nPASS RULE_FAILED\nPASS Later report unaffected by prior failed render\nPASS Four accepted rows plus header and footer\nPASS Imported Unicode ID retained\nPASS Ordinary manifest totals\nPASS Filtered manifest totals\nPASS Filtered report exact physical lines\nPASS Ordinary registry unchanged\nPASS Maximum row byte values rendered exactly\nPASS BigInteger footer unabridged\nPASS Boundary metadata registry unchanged\n41 checks passed\n=== com.atsj.survey.service.SurveyCsvExportTest ===\nPASS Header-only empty CSV\nPASS Header-only reject-all CSV\nPASS Canonical single record\nPASS Encounter order and duplicate rows\nPASS Final CRLF\nPASS No incompatible summary footer\nPASS Zero bytes rendered\nPASS Maximum values exact decimal text\nPASS Comma preserved inside quotes\nPASS Embedded quote doubled\nPASS Literal LF preserved\nPASS Literal CR preserved\nPASS Literal CRLF preserved\nPASS Tab preserved in quoted field\nPASS Spaces and literal backslash preserved\nPASS Telugu and supplementary character preserved\nPASS Exact UTF-8 round trip\nPASS Machine data preserved; not spreadsheet sanitization\nPASS CSV_UNSUPPORTED_ID_CODE_POINT\nPASS CSV_UNSUPPORTED_ID_CODE_POINT\nPASS CSV_UNSUPPORTED_ID_CODE_POINT\nPASS CSV_UNSUPPORTED_ID_CODE_POINT\nPASS Predicate once per occurrence\nPASS Filtered duplicate rows\nPASS Input list unchanged\nPASS Earlier result independent of list mutation\nPASS MISSING_CSV_SOURCE\nPASS MISSING_CSV_RULE\nPASS NullPointerException\nPASS Null input rejected before predicate\nPASS RULE_FAILED\nPASS CSV_UNSUPPORTED_ID_CODE_POINT\nPASS Excluded unsupported ID not serialized\nPASS Later export independent of failure\nPASS Ordinary accepted manifest exact CSV\nPASS Selected manifest exact CSV\nPASS Ordinary registry unchanged\nPASS Boundary metadata exact rows\nPASS Boundary registry unchanged\n39 checks passed\n=== AcceptedSurveyTest ===\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\n=== BatchSubmissionTest ===\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\n=== FullSurveyBatchTest ===\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\n=== RoutePolicyTest ===\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\n=== SubmissionTest ===\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\n=== SurveyBatchTest ===\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\n=== SurveyValidationTest ===\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\n=== TypedSubmissionTest ===\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nAll configured test entry points completed successfully.\nmkdir -p build/dist\njava -m jdk.jartool/sun.tools.jar.Main --create --file \"build/dist/atsj-manifest.jar\" --main-class \"com.atsj.survey.cli.ManifestImportDemo\" -C build/packaged/main .\nPackaged build/dist/atsj-manifest.jar"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D035-A21": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Line 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OrderedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Natural IDs=[SUR-1601, SUR-1602, SUR-1603, SUR-తెలుగు]\nImage-ranked top=[SUR-1601, SUR-1602] Next=2\nImage-ranked rest=[SUR-తెలుగు, SUR-1603]\nByte-ranked IDs=[SUR-1601, SUR-1602, SUR-తెలుగు, SUR-1603]\nOriginal order=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.FilteredReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "AND IDs=[SUR-1602, SUR-1601]\nOR IDs=[SUR-1602, SUR-1601, SUR-తెలుగు]\nNOT IDs=[SUR-1603, SUR-తెలుగు]\nPrefix IDs=[SUR-తెలుగు]\nFiltered ranked first=[SUR-1601] Total=2 Next=1\nFiltered ranked second=[SUR-1602] Has next=false\nEmpty total=0\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.StreamReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Stream ranked IDs=[SUR-1601, SUR-1602]\nPage one=[SUR-1601] Total=2 Next=1\nPage two=[SUR-1602] Has next=false\nTop ID=[SUR-1601]\nFirst encountered=SUR-1602\nMissing match=<none>\nLoop parity=true\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.NumericReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "All Surveys=4 Images=37 Bytes=370\nAll Min=3 Max=20 AvgImages=9.25\nAll MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nFiltered Surveys=2 Images=30 Bytes=300\nFiltered Min=10 Max=20 AvgImages=15.00\nFiltered MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nEmpty Surveys=0 Images=0 Bytes=0\nEmpty Min=<none> Max=<none> AvgImages=<none>\nEmpty MeanSurveyBytesPerImage=<none> WeightedBytesPerImage=<none>\nLoop parity=true\nRegistry unchanged=true Surveys=4"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.GroupedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "SMALL Surveys=2 Images=7 Bytes=70\nMEDIUM Surveys=1 Images=10 Bytes=100\nLARGE Surveys=1 Images=20 Bytes=200\nAtLeast10=false Surveys=2 Images=7 Bytes=70\nAtLeast10=true Surveys=2 Images=30 Bytes=300\nFiltered bands=[MEDIUM, LARGE]\nEmpty=false Surveys=0 Images=0 Bytes=0\nEmpty=true Surveys=0 Images=0 Bytes=0\nGroup parity=true\nPartition parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.MapReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Index keys=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nSUR-1602 images=10\nMissing ID=null\nSMALL representative=SUR-తెలుగు\nMEDIUM representative=SUR-1602\nLARGE representative=SUR-1601\nSMALL IDs=[SUR-1603, SUR-తెలుగు]\nMEDIUM IDs=[SUR-1602]\nLARGE IDs=[SUR-1601]\nIndex parity=true\nGrouped ID count=4\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OptionalReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Preferred present=true\nSelected ID=SUR-1601\nSelected images=20\nFirst eligible ID=SUR-1601\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RecordReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Selected=SurveyReviewValue[id=SUR-1601, images=20, bytes=200]\nRanked IDs=[SUR-1601]\nFirst ranked=SUR-1601\nReport size=1\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OutcomeReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Outcome=FALLBACK id=SUR-1601 images=20 bytes=200\nOptional parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.TimestampReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15 2026-11-01T06:30:00Z America/Chicago"
    ],
    [
      "output",
      "Outcome=FALLBACK id=SUR-1601 images=20 bytes=200\nReviewedAt=2026-11-01T06:30:00Z\nDisplay=2026-11-01T01:30-05:00[America/Chicago]\nInstant round trip=true\nOutcome parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.TimeWindowReviewDemo packaged/fixtures/manifest/mixed.tsv 2026-11-01 America/Chicago"
    ],
    [
      "output",
      "Report date=2026-11-01 zone=America/Chicago\nWindow UTC=[2026-11-01T05:00:00Z, 2026-11-02T06:00:00Z)\nElapsed=PT25H\nFixture reviews=4 matched=2\n2026-11-01T05:00:00Z FALLBACK id=SUR-1601 images=20 bytes=200\n2026-11-02T05:59:59.999999999Z NO_ELIGIBLE preferred=SUR-1602 fallback=SUR-1601\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.CostEstimateDemo packaged/fixtures/manifest/mixed.tsv 0.015 0.125"
    ],
    [
      "output",
      "Illustrative rates USD/image=0.015000 USD/decimal GB=0.125000\nAccepted surveys=4\nExact image cost=0.555000\nExact storage cost=0.000000046250000\nExact estimate=0.555000046250000\nRounded estimate USD=0.56\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ProcessingReferenceDemo packaged/fixtures/manifest/mixed.tsv SUR-తెలుగు PR-20261216-000042"
    ],
    [
      "output",
      "Draft reference=PR-20261216-000042\nReference date=2026-12-16 sequence=42\nSurvey=SUR-తెలుగు images=4 bytes=40\nDraft only; no job scheduled\nRegistry unchanged=true size=4"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ExactInventoryDemo packaged/fixtures/manifest/large-totals.tsv"
    ],
    [
      "output",
      "Exact surveys=2\nExact images=4294967294\nExact bytes=18446744073709551614\nLegacy exact byte conversion rejected: BigInteger out of long range\nPrior checked-long report rejected: long overflow\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.InventoryTextReportDemo packaged/fixtures/manifest/large-totals.tsv 0"
    ],
    [
      "output",
      "INVENTORY REPORT\nrow id=\"SUR-LARGE-A\" images=2147483647 bytes=9223372036854775807\nrow id=\"SUR-LARGE-B\" images=2147483647 bytes=9223372036854775807\nTOTAL surveys=2 images=4294967294 bytes=18446744073709551614\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "mkdir -p build/csv-exports"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.InventoryCsvExportDemo packaged/fixtures/manifest/large-totals.tsv 0 > build/csv-exports/jar-big.csv"
    ],
    [
      "output",
      "Registry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-035/setup/verify-csv.py big build/csv-exports/jar-big.csv"
    ],
    [
      "output",
      "big: 109 UTF-8 bytes; 2 data records; all 3 fields per record\n[\"id\", \"images\", \"bytes\"]\n[\"SUR-LARGE-A\", \"2147483647\", \"9223372036854775807\"]\n[\"SUR-LARGE-B\", \"2147483647\", \"9223372036854775807\"]\nVerified images=4294967294 bytes=18446744073709551614\nPASS independent CSV round trip"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "sh ../day-018/setup/11-verify-archive.sh"
    ],
    [
      "output",
      "Artifact exists and is nonempty\ncom/atsj/survey/cli/ManifestImportDemo.class\nMain-Class: com.atsj.survey.cli.ManifestImportDemo\nExact production class set: 82\nNo extra non-class payload (no Java source or TSV fixture)"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D036-A03": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "mkdir -p build/publication-probes build/published"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -d build/publication-probes packaged/fixtures/publication/DefaultWriteDefectProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/publication-probes DefaultWriteDefectProbe build/published/defect.csv"
    ],
    [
      "output",
      "Before=ORIGINAL; after default write=NEW\nException in thread \"main\" java.lang.AssertionError: Default write silently replaced prior export\n\tat DefaultWriteDefectProbe.main(DefaultWriteDefectProbe.java:12)"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D036-A07": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/CsvFilePublisher.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/publication-probes packaged/fixtures/publication/PublicationProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/publication-probes PublicationProbe build/published/defect.csv"
    ],
    [
      "output",
      "CREATE rejected existing target: FileAlreadyExistsException\nPrior bytes preserved=NEW\nExplicit REPLACE bytes=48\nTemporary names remaining=0\nPASS controlled publication"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D036-A09": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/cli/InventoryCsvFileDemo.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.InventoryCsvFileDemo packaged/fixtures/manifest/mixed.tsv 0 build/published/mixed.csv CREATE"
    ],
    [
      "output",
      "Mode=CREATE; output=mixed.csv; bytes=103\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-035/setup/verify-csv.py mixed build/published/mixed.csv"
    ],
    [
      "output",
      "mixed: 103 UTF-8 bytes; 4 data records; all 3 fields per record\n[\"id\", \"images\", \"bytes\"]\n[\"SUR-1602\", \"10\", \"100\"]\n[\"SUR-1601\", \"20\", \"200\"]\n[\"SUR-1603\", \"3\", \"30\"]\n[\"SUR-తెలుగు\", \"4\", \"40\"]\nVerified images=37 bytes=370\nPASS independent CSV round trip"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D036-A10": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.InventoryCsvFileDemo packaged/fixtures/manifest/mixed.tsv 5 build/published/mixed.csv CREATE"
    ],
    [
      "output",
      "Exception in thread \"main\" java.nio.file.FileAlreadyExistsException: /workspace/scratch/aeb74b9e6b02/repo/career/project/build/published/mixed.csv -> /workspace/scratch/aeb74b9e6b02/repo/career/project/build/published/.atsj-export-336510141133749188.tmp\n\tat java.base/sun.nio.fs.UnixException.translateToIOException(UnixException.java:94)\n\tat java.base/sun.nio.fs.UnixException.rethrowAsIOException(UnixException.java:106)\n\tat java.base/sun.nio.fs.UnixFileSystemProvider.createLink(UnixFileSystemProvider.java:557)\n\tat java.base/java.nio.file.Files.createLink(Files.java:1113)\n\tat com.atsj.survey.service.CsvFilePublisher.publish(CsvFilePublisher.java:31)\n\tat com.atsj.survey.cli.InventoryCsvFileDemo.main(InventoryCsvFileDemo.java:24)"
    ],
    [
      "note",
      "Exit code: 1"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-035/setup/verify-csv.py mixed build/published/mixed.csv"
    ],
    [
      "output",
      "mixed: 103 UTF-8 bytes; 4 data records; all 3 fields per record\n[\"id\", \"images\", \"bytes\"]\n[\"SUR-1602\", \"10\", \"100\"]\n[\"SUR-1601\", \"20\", \"200\"]\n[\"SUR-1603\", \"3\", \"30\"]\n[\"SUR-తెలుగు\", \"4\", \"40\"]\nVerified images=37 bytes=370\nPASS independent CSV round trip"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D036-A11": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.InventoryCsvFileDemo packaged/fixtures/manifest/mixed.tsv 5 build/published/mixed.csv REPLACE"
    ],
    [
      "output",
      "Mode=REPLACE; output=mixed.csv; bytes=55\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-035/setup/verify-csv.py filtered build/published/mixed.csv"
    ],
    [
      "output",
      "filtered: 55 UTF-8 bytes; 2 data records; all 3 fields per record\n[\"id\", \"images\", \"bytes\"]\n[\"SUR-1602\", \"10\", \"100\"]\n[\"SUR-1601\", \"20\", \"200\"]\nVerified images=30 bytes=300\nPASS independent CSV round trip"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.InventoryCsvFileDemo packaged/fixtures/manifest/large-totals.tsv 0 build/published/big.csv CREATE"
    ],
    [
      "output",
      "Mode=CREATE; output=big.csv; bytes=109\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-035/setup/verify-csv.py big build/published/big.csv"
    ],
    [
      "output",
      "big: 109 UTF-8 bytes; 2 data records; all 3 fields per record\n[\"id\", \"images\", \"bytes\"]\n[\"SUR-LARGE-A\", \"2147483647\", \"9223372036854775807\"]\n[\"SUR-LARGE-B\", \"2147483647\", \"9223372036854775807\"]\nVerified images=4294967294 bytes=18446744073709551614\nPASS independent CSV round trip"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.InventoryCsvFileDemo packaged/fixtures/manifest/mixed.tsv 100 build/published/empty.csv CREATE"
    ],
    [
      "output",
      "Mode=CREATE; output=empty.csv; bytes=17\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-035/setup/verify-csv.py empty build/published/empty.csv"
    ],
    [
      "output",
      "empty: 17 UTF-8 bytes; 0 data records; all 3 fields per record\n[\"id\", \"images\", \"bytes\"]\nVerified images=0 bytes=0\nPASS independent CSV round trip"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "find build/published -maxdepth 1 -name \".atsj-export-*\" -print"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D036-A15": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/test packaged/src/test/java/com/atsj/survey/service/CsvFilePublisherTest.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/packaged/test com.atsj.survey.service.CsvFilePublisherTest"
    ],
    [
      "output",
      "PASS Absolute normalized result\nPASS CREATE publishes regular file\nPASS Exact UTF-8 bytes without BOM\nPASS Unicode and CRLF round trip\nPASS CREATE clears temporary name\nPASS CREATE rejects existing file (FileAlreadyExistsException)\nPASS CREATE collision preserves prior bytes\nPASS CREATE collision clears temporary name\nPASS Explicit REPLACE replaces all bytes\nPASS REPLACE clears temporary name\nPASS REPLACE can publish absent target\nPASS Missing parent rejected (NoSuchFileException)\nPASS No implicit directory creation\nPASS CREATE rejects existing directory (FileAlreadyExistsException)\nPASS Directory retained after rejection\nPASS REPLACE cannot overwrite directory with staged file (FileSystemException)\nPASS Directory retained after failed replacement\nPASS Failed publication clears temporary name\nPASS Malformed UTF-16 fails UTF-8 staging (UnmappableCharacterException)\nPASS Encoding failure preserves existing destination\nPASS Encoding failure prevents new publication (UnmappableCharacterException)\nPASS Failed encoding leaves no destination\nPASS Encoding failure clears staging names\nPASS Null path rejected (NullPointerException)\nPASS Null text rejected (NullPointerException)\nPASS Null mode rejected (NullPointerException)\nPASS Root rejected as output filename (IllegalArgumentException)\nPASS Isolated test directory cleaned\n28 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D036-A17": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "make package JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAR='java -m jdk.jartool/sun.tools.jar.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 80 packaged production sources\nCompiling 25 packaged test sources\nCompiling 45 historical sources\n=== com.atsj.survey.service.ManifestImportTest ===\nPASS ID preserved; numeric whitespace stripped\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_ID\nPASS parser rejects INVALID_COUNT\nPASS parser rejects INVALID_BYTES\nPASS parser rejects INVALID_LATITUDE\nPASS parser rejects INVALID_LONGITUDE\nPASS mixed summary counts\nPASS physical line numbers include header\nPASS duplicate row rejected\nPASS trailing field correctly classified\nPASS blank physical row rejected\nPASS duplicate never overwrites accepted value\nPASS accepted records retain input order\nPASS UTF-8 ID decoded\nPASS inventory includes accepted records only\nPASS immutable outcome list\nPASS repeat import is insert-only\nPASS header-only manifest\nPASS bad header fails before writes\nPASS empty file must have header\nPASS missing file propagates IOException without writes\nPASS invalid UTF-8 propagates file-level IOException\nPASS null path rejected\nPASS null dependency rejected\nPASS late read failure propagates\nPASS successful earlier write remains after I/O failure\nPASS borrowed reader not closed by importer\nPASS try-with-resources owner closes reader after failure\n33 checks passed\n=== com.atsj.survey.service.ManifestParserProbe ===\nTrailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true\n=== com.atsj.survey.service.SurveyInterfaceTest ===\nPASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed\n=== com.atsj.survey.service.SurveyUpdateEqualityTest ===\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\n=== com.atsj.survey.service.SurveyRegistryTest ===\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\n=== com.atsj.survey.service.RoutingServiceTest ===\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\n=== com.atsj.survey.service.ExternalIntakeServiceTest ===\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\n=== com.atsj.survey.service.PageTest ===\nPASS first page order\nPASS first page metadata\nPASS first page next offset\nPASS partial final page\nPASS final page boundary\nPASS offset at total\nPASS empty source\nPASS overflow-safe large limit\nPASS INVALID_PAGE_OFFSET offset=-1 limit=2\nPASS INVALID_PAGE_OFFSET offset=5 limit=2\nPASS INVALID_PAGE_LIMIT offset=0 limit=0\nPASS INVALID_PAGE_LIMIT offset=0 limit=-1\nPASS MISSING_PAGE_SOURCE offset=0 limit=1\nPASS source mutation does not alter page\nPASS immutable page items\nPASS selected null element rejected\nPASS null outside selected slice not scanned\nPASS producer wildcard and typed reads\nPASS accepted survey page\nPASS row outcome page\nPASS review does not mutate registry\n21 checks passed\n=== com.atsj.survey.service.OrderedViewsTest ===\nPASS natural comparable order and duplicates\nPASS original source not sorted\nPASS explicit comparator overrides natural order\nPASS equal comparison preserves stable source order\nPASS inherited supertype comparable bound\nPASS supertype comparator consumes subtype values\nPASS empty source\nPASS single element\nPASS MISSING_REVIEW_SOURCE\nPASS MISSING_REVIEW_COMPARATOR\nPASS null element rejected before sort\nPASS sorted result immutable\nPASS source mutation does not change sorted snapshot\nPASS image descending and ID tie-break\nPASS ascending ID on equal image count\nPASS large byte counts descending\nPASS large-byte sign symmetry\nPASS ascending ID on equal bytes\nPASS comparison equality not object equality\nPASS zero comparison retains distinct entries\nPASS representative transitivity\nPASS actual manifest image order\nPASS sort before paginate\nPASS registry insertion order unchanged\nPASS registry values unchanged\nPASS actual fixture byte ranking\n26 checks passed\n=== com.atsj.survey.service.FilteredViewsTest ===\nPASS consumer predicate, encounter order and duplicates\nPASS source unchanged\nPASS shallow snapshot independent of source edit\nPASS immutable result\nPASS empty source\nPASS none match\nPASS all match\nPASS MISSING_FILTER_SOURCE\nPASS MISSING_FILTER_RULE\nPASS null element rejected before callbacks\nPASS rule evaluated once per item in encounter order\nPASS callback failure propagates\nPASS lambda and anonymous class same result\nPASS Comparable is also a functional interface\nPASS inclusive image minimum\nPASS inclusive byte minimum\nPASS zero minima valid\nPASS long boundary\nPASS NEGATIVE_IMAGE_MINIMUM\nPASS NEGATIVE_BYTE_MINIMUM\nPASS EMPTY_ID_PREFIX\nPASS EMPTY_ID_PREFIX\nPASS exact UTF-8 case-sensitive prefix\nPASS AND requires both rules\nPASS OR admits either rule\nPASS NOT complements composite\nPASS AND skips right on false\nPASS OR skips right on true\nPASS AND evaluates right on true\nPASS OR evaluates right on false\nPASS factory captures original parameter value\nPASS actual manifest preserves matching encounter order\nPASS filter then sort then paginate\nPASS second page exhausts matching total\nPASS empty filtered page\nPASS registry unchanged\n36 checks passed\n=== com.atsj.survey.service.SurveyStreamReviewTest ===\nPASS global filter-sort and duplicate preservation\nPASS stream and loop parity\nPASS source unchanged\nPASS unmodifiable stream list\nPASS result unaffected by later source replacement\nPASS sort before limit and map ID\nPASS zero preview limit\nPASS oversized preview retains all matches\nPASS alternate byte ranking\nPASS consumer variance and stable equal keys\nPASS empty ranked source\nPASS empty preview\nPASS first encounter not highest ranked\nPASS no match Optional empty\nPASS empty source fallback\nPASS findFirst short-circuits before later element\nPASS independent fresh pipelines\nPASS MISSING_STREAM_SOURCE\nPASS MISSING_STREAM_RULE\nPASS MISSING_STREAM_ORDER\nPASS NEGATIVE_STREAM_LIMIT\nPASS snapshot rejects null before short circuit\nPASS callback failure propagates\nPASS filter even then double\nPASS natural ascending stream sort\nPASS descending top three\nPASS actual manifest loop parity\nPASS actual ranked page total\nPASS actual second page\nPASS actual top ID projection\nPASS actual first matching ID\nPASS actual Unicode ID projection\nPASS actual empty ranked page\nPASS registry unchanged\n34 checks passed\n=== com.atsj.survey.service.SurveyNumericReviewTest ===\nPASS record count not image count\nPASS exact image total\nPASS exact byte total\nPASS minimum image count\nPASS maximum image count\nPASS average images per survey\nPASS unweighted mean per-survey ratio\nPASS weighted mean bytes per image\nPASS predicate applied once per record in encounter order\nPASS source unchanged\nPASS summary survives source changes\nPASS filter before reductions\nPASS one match extrema\nPASS single record average\nPASS duplicate occurrences counted\nPASS consumer variance\nPASS zero identities for no matches\nPASS empty extrema not zero\nPASS empty averages not fabricated\nPASS empty input\nPASS valid zero bytes differs from absence\nPASS widen image counts before addition\nPASS exact long upper boundary\nPASS int maximum remains representable\nPASS primitive average over widened sum\nPASS long byte overflow rejected\nPASS MISSING_NUMERIC_SOURCE\nPASS MISSING_NUMERIC_RULE\nPASS null entry rejected before predicate\nPASS callback exception propagated\nPASS int sum wrap demonstration\nPASS long sum wrap demonstration\nPASS practice exact whole sum\nPASS practice odd sum\nPASS practice even sum\nPASS practice odd square sum\nPASS actual full manifest totals\nPASS actual selected totals\nPASS actual selected extrema and average\nPASS actual byte averages\nPASS actual registry and old report unchanged\n41 checks passed\n=== com.atsj.survey.service.SurveyGroupedReviewTest ===\nPASS 9 is small\nPASS 10 is medium\nPASS 19 is medium\nPASS 20 is large\nPASS enum declaration order not encounter order\nPASS small totals\nPASS medium totals\nPASS large totals\nPASS group unweighted ratio\nPASS group weighted ratio\nPASS one filter visit per occurrence\nPASS source unchanged\nPASS summary independent of later source change\nPASS group result immutable\nPASS no matching groups\nPASS empty source has no bands\nPASS missing small key after filtering\nPASS duplicate occurrences retained\nPASS both keys in explicit order\nPASS false retains rejected records\nPASS true retains matching records\nPASS partition predicate once per occurrence\nPASS partition immutable\nPASS empty partition has both zero summaries\nPASS empty partition optional metrics absent\nPASS all match still has false key\nPASS none match still has true key\nPASS predicate supertype accepted\nPASS overflow within band rejected\nPASS overflow within partition rejected\nPASS separate representable groups even when global byte total overflows\nPASS null grouping source rejected\nPASS null partition predicate rejected\nPASS null entry rejected\nPASS no callback before snapshot validation\nPASS partition callback exception propagated\nPASS toMap rejects colliding keys\nPASS group words by length without dropping values\nPASS downstream counting counts elements in each key\nPASS manifest small\nPASS manifest medium\nPASS manifest large\nPASS manifest below threshold\nPASS manifest at or above threshold\nPASS registry and old inventory unchanged\n45 checks passed\n=== com.atsj.survey.service.SurveyMapReviewTest ===\nPASS index preserves encountered keys\nPASS index retains original immutable value\nPASS identifier lookup is exact\nPASS absent ID\nPASS empty index\nPASS index immutable\nPASS index leaves source unchanged\nPASS index owns its mapping snapshot\nPASS identical duplicate rejected\nPASS conflicting duplicate diagnostic\nPASS representatives use enum order\nPASS larger count wins, first tie retained\nPASS reverse tie retains new first\nPASS smaller later candidate cannot replace winner\nPASS other bands unaffected\nPASS absent bands not manufactured\nPASS empty representatives\nPASS representative map immutable\nPASS representatives leave source unchanged\nPASS representatives own snapshot\nPASS group keys in enum order\nPASS nested IDs preserve order and repetitions\nPASS other band projected\nPASS absent band omitted\nPASS empty grouped map\nPASS outer group map immutable\nPASS nested list immutable\nPASS grouping leaves source unchanged\nPASS grouped IDs own snapshot\nPASS null index source rejected\nPASS null representative source rejected\nPASS null grouped source rejected\nPASS null index element rejected\nPASS null representative element rejected\nPASS null group element rejected\nPASS manifest index parity\nPASS accepted first duplicate remains\nPASS manifest small representative\nPASS manifest medium representative\nPASS manifest large representative\nPASS manifest small IDs retain both records\nPASS grouped ID count equals accepted count\nPASS registry unchanged\n43 checks passed\n=== com.atsj.survey.service.SurveyOptionalReviewTest ===\nPASS present survey wraps original value\nPASS exact case-sensitive absent lookup\nPASS missing survey returns empty\nPASS legacy null API unchanged\nPASS required existing survey\nPASS required lookup reports named missing error\nPASS of rejects null\nPASS ofNullable turns null into empty\nPASS unchecked empty get fails\nPASS eligible preferred wins\nPASS fallback lookup and predicate remain lazy\nPASS missing preferred uses fallback\nPASS empty preferred skips predicate\nPASS ineligible preferred uses eligible fallback\nPASS fallback read after preferred rejection\nPASS both ineligible gives empty\nPASS both missing gives empty\nPASS same ineligible ID gives empty\nPASS same ID evaluated once\nPASS selection does not mutate registry\nPASS missing store rejected\nPASS blank ID rejected\nPASS null ID rejected\nPASS invalid fallback rejected even when primary present\nPASS null filter rejected\nPASS null choice filter rejected\nPASS invalid requests do not read store\nPASS store failure propagates without fallback\nPASS predicate failure propagates without fallback\nPASS orElse evaluates argument eagerly\nPASS orElseGet skips present fallback\nPASS orElseGet evaluates empty fallback once\nPASS map transforms present value\nPASS map skips empty value\nPASS filter skips empty value\nPASS map null result becomes empty\nPASS flatMap composes optional result\nPASS flatMap callback must return Optional\nPASS manifest preferred choice\nPASS manifest fallback choice\nPASS manifest no eligible selection\nPASS stream ID flatMaps to survey\nPASS empty stream selection remains empty\nPASS manifest registry unchanged\n44 checks passed\n=== com.atsj.survey.service.SurveyRecordReviewTest ===\nPASS record component accessors\nPASS distinct references with equal record values\nPASS equal records have equal hash\nPASS ID participates in value equality\nPASS images participate in value equality\nPASS bytes participate in value equality\nPASS equal values deduplicate in hash set\nPASS generated display names and values\nPASS domain projection matches direct value\nPASS projection equality deliberately excludes coordinates\nPASS zero bytes are permitted\nPASS null ID rejected\nPASS blank ID rejected\nPASS zero images rejected\nPASS negative images rejected\nPASS negative bytes rejected\nPASS null domain projection rejected\nPASS constructor copies mutable input\nPASS ID projection retains order\nPASS size and first value\nPASS record hash remains stable after source mutation\nPASS report equality follows ordered component list\nPASS reversed order is a different report\nPASS record list accessor immutable\nPASS derived ID list immutable\nPASS null component list rejected\nPASS null element rejected\nPASS empty report is valid\nPASS empty report has no first value\nPASS eligible preferred mapped\nPASS fallback mapped\nPASS empty selection preserved\nPASS invalid fallback still fails\nPASS rule failure does not become absence\nPASS ranking preserves existing deterministic ties\nPASS projection parity with existing ranking\nPASS review reads do not write registry\nPASS old report remains stable after actual registry update\nPASS fresh selection sees explicit registry update\nPASS no matches returns empty report\nPASS null source rejected by existing stream contract\nPASS null rule rejected by existing stream contract\nPASS null order rejected by existing stream contract\nPASS mixed manifest preferred typed value\nPASS mixed manifest fallback typed value\nPASS mixed manifest ranked IDs\nPASS mixed manifest empty report\nPASS real manifest registry unchanged\n48 checks passed\n=== com.atsj.survey.service.SurveyOutcomeReviewTest ===\nPASS instanceof binding obtains typed preferred payload\nPASS fallback carries same value type\nPASS empty outcome preserves both input IDs\nPASS variant equality uses record values\nPASS equal payloads with different variants are distinct\nPASS preferred dispatch extracts nested components\nPASS fallback dispatch extracts nested components\nPASS empty dispatch extracts both IDs\nPASS preferred optional bridge\nPASS fallback optional bridge\nPASS empty optional bridge\nPASS preferred rejects null value\nPASS fallback rejects null value\nPASS empty result rejects null preferred\nPASS empty result rejects blank fallback\nPASS formatter rejects null outcome explicitly\nPASS bridge rejects null outcome\nPASS preferred selected when eligible\nPASS preferred selection does not read or evaluate fallback\nPASS missing preferred uses typed fallback\nPASS missing preferred skips rule and reads fallback once\nPASS ineligible preferred classified as fallback\nPASS ineligible preferred and fallback read once each\nPASS both ineligible produce explicit empty variant\nPASS empty result preserves fallback lookup order\nPASS same eligible ID uses preferred variant\nPASS same selected ID read once\nPASS same absent ID produces empty variant\nPASS same missing ID read once\nPASS ID matching remains case sensitive\nPASS typed selection never writes registry\nPASS missing store rejected\nPASS invalid preferred rejected\nPASS invalid fallback rejected before preferred read\nPASS null rule rejected\nPASS all invalid requests rejected before any store read\nPASS store failure propagates unchanged without fallback\nPASS rule failure propagates unchanged without fallback\nPASS real manifest optional parity at 10\nPASS real manifest typed variant at 10\nPASS real manifest optional parity at 15\nPASS real manifest typed variant at 15\nPASS real manifest optional parity at 21\nPASS real manifest typed variant at 21\nPASS real manifest registry unchanged\nPASS header-only manifest produces explicit empty variant\n46 checks passed\n=== com.atsj.survey.service.SurveyTimestampReviewTest ===\nPASS record equality includes outcome and instant\nPASS different instants remain distinct\nPASS canonical first UTC timestamp\nPASS canonical second UTC timestamp\nPASS ISO instant text round trip\nPASS overlap has identical local date and time\nPASS first overlap offset\nPASS second overlap offset\nPASS first zoned conversion preserves instant\nPASS second zoned conversion preserves instant\nPASS explicit UTC presentation\nPASS timeline order independent of local time\nPASS null outcome rejected\nPASS null timestamp rejected\nPASS null display zone rejected\nPASS null clock rejected\nPASS preferred wrapped without changing outcome\nPASS clock result retained\nPASS one capture after preferred selection\nPASS fallback wrapped\nPASS one capture after fallback selection\nPASS normal no-selection timestamped\nPASS one capture after no selection\nPASS same ID read once and stamped once\nPASS invalid fallback rejected\nPASS invalid request never reads clock or store\nPASS store failure propagates without clock\nPASS rule failure propagates without clock\nPASS clock failure propagates without fallback\nPASS timestamped reviews never write registry\nPASS real manifest outcome parity 10\nPASS clock zone does not alter timestamp 10\nPASS deterministic capture 10\nPASS real manifest outcome parity 15\nPASS clock zone does not alter timestamp 15\nPASS deterministic capture 15\nPASS real manifest outcome parity 21\nPASS clock zone does not alter timestamp 21\nPASS deterministic capture 21\nPASS manifest registry unchanged\nPASS empty manifest yields stamped absence\n41 checks passed\n=== com.atsj.survey.service.SurveyReviewWindowTest ===\nPASS one nanosecond before start excluded\nPASS start included\nPASS last nanosecond included\nPASS end excluded\nPASS after end excluded\nPASS next window owns boundary\nPASS elapsed duration computed from instant endpoints\nPASS equal bounds yield empty window\nPASS fixed 24h lookback distinct from 25h calendar day\nPASS zero duration yields empty lookback\nPASS reversed endpoints rejected\nPASS negative lookback rejected\nPASS null start rejected\nPASS null end rejected\nPASS null point rejected\nPASS null lookback rejected\nPASS null lookback end rejected\nPASS instant underflow propagates\nPASS spring start UTC\nPASS spring end UTC\nPASS spring calendar day 23 hours\nPASS fall endpoints preserve actual offsets\nPASS fall calendar day 25 hours\nPASS UTC calendar day 24 hours\nPASS adjacent calendar windows touch without gaps\nPASS one calendar day reaches next midnight\nPASS 24 elapsed hours do not reach fall next midnight\nPASS calendar month handles shorter February\nPASS skipped civil date has empty window\nPASS null report date rejected\nPASS null calendar zone rejected\nPASS encounter order and equal duplicate entries retained\nPASS filter leaves input unchanged\nPASS filter owns independent immutable snapshot\nPASS result rejects mutation\nPASS empty input produces empty result\nPASS empty window produces empty result\nPASS null list rejected\nPASS null window rejected\nPASS null entry rejected even when no valid matches\nPASS manifest outcomes filtered by time, including absence\nPASS preferred outcome preserved\nPASS fallback outcome preserved\nPASS no eligible outcome preserved\nPASS manifest registry unchanged\n45 checks passed\n=== com.atsj.survey.service.SurveyCostEstimatorTest ===\nPASS Normalized rate equality\nPASS Normalized rate hash parity\nPASS Canonical six-place scale\nPASS Zero rates allowed\nPASS Maximum rate precision\nPASS Exact trailing-zero normalization\nPASS COST_RATE_OUT_OF_RANGE\nPASS COST_RATE_OUT_OF_RANGE\nPASS COST_RATE_PRECISION\nPASS COST_RATE_PRECISION\nPASS MISSING_COST_RATE\nPASS MISSING_COST_RATE\nPASS Image multiplication exact\nPASS Decimal GB conversion preserves one byte\nPASS No intermediate rounding\nPASS Round combined total to cents\nPASS Two half-cent lines exact\nPASS Premature rounding regression\nPASS HALF_UP exact midpoint\nPASS Below midpoint rounds down\nPASS Above midpoint rounds up\nPASS Canonical exact total scale\nPASS Aggregate image counts exceed int safely\nPASS Aggregate bytes exceed long safely\nPASS Large totals remain exact\nPASS Input list unchanged\nPASS Duplicate occurrences retained\nPASS Result independent of later list mutation\nPASS Empty estimate is zero with cents scale\nPASS Empty exact total is zero\nPASS Zero rates produce zero cost\nPASS MISSING_COST_SURVEYS\nPASS MISSING_COST_RATES\nPASS MISSING_COST_SURVEY\nPASS NEGATIVE_COST_COMPONENT\nPASS MISSING_COST_COMPONENT\nPASS Cost value canonical equality\nPASS Only four accepted manifest records priced\nPASS 37 accepted images priced exactly\nPASS 370 accepted bytes priced exactly\nPASS Manifest combined estimate exact\nPASS Manifest estimate rounded once\nPASS Manifest registry unchanged\n43 checks passed\n=== com.atsj.survey.service.ProcessingReferenceTest ===\nPASS Named date group parsed\nPASS Named sequence group parsed as integer\nPASS Leading zeros reproduced\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS MISSING_PROCESSING_REFERENCE\nPASS Leap day accepted\nPASS INVALID_REFERENCE_DATE\nPASS INVALID_REFERENCE_DATE\nPASS INVALID_REFERENCE_DATE\nPASS INVALID_REFERENCE_DATE\nPASS Minimum year accepted\nPASS Maximum supported date and sequence\nPASS REFERENCE_YEAR_OUT_OF_RANGE\nPASS REFERENCE_SEQUENCE_OUT_OF_RANGE\nPASS MISSING_REFERENCE_DATE\nPASS REFERENCE_YEAR_OUT_OF_RANGE\nPASS REFERENCE_SEQUENCE_OUT_OF_RANGE\nPASS REFERENCE_SEQUENCE_OUT_OF_RANGE\nPASS Round trip PR-20261216-000042\nPASS Round trip PR-00010101-000001\nPASS Round trip PR-99991231-999999\nPASS Round trip PR-20240229-000010\nPASS Fixture confirms Arabic locale changes numeric formatting\nPASS Canonical reference uses ASCII regardless of ambient locale\nPASS Existing Unicode survey ID preserved\nPASS Draft uses accepted snapshot metadata\nPASS Separate structured reference\nPASS UNKNOWN_SURVEY_ID\nPASS UNKNOWN_SURVEY_ID\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_ID\nPASS MISSING_SURVEY_STORE\nPASS MISSING_DRAFT_REFERENCE\nPASS MISSING_DRAFT_SURVEY\nPASS All draft attempts leave registry unchanged\nPASS Explicit later update succeeds\nPASS Existing immutable draft unaffected by later registry update\nPASS New draft sees updated metadata\n50 checks passed\n=== com.atsj.survey.service.SurveyExactInventoryTest ===\nPASS Empty exact identity\nPASS Zero bytes allowed\nPASS MISSING_EXACT_SURVEYS\nPASS MISSING_EXACT_IMAGES\nPASS MISSING_EXACT_BYTES\nPASS NEGATIVE_EXACT_TOTAL\nPASS NEGATIVE_EXACT_TOTAL\nPASS NEGATIVE_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS MISSING_EXACT_SURVEY\nPASS MISSING_EXACT_TOTAL\nPASS Largest long converts exactly\nPASS Max plus one exact\nPASS Image aggregation crosses int safely\nPASS ArithmeticException\nPASS Operands stay immutable\nPASS Right identity\nPASS Left identity\nPASS Component-wise commutativity\nPASS Component-wise associativity\nPASS Two maximum byte metadata values exact\nPASS Synthetic disjoint-summary composition exceeds long count\nPASS Synthetic image total remains exact\nPASS Synthetic byte total remains exact\nPASS No primitive aggregate ceiling\nPASS Predicate once per occurrence\nPASS Duplicate accepted occurrences retained\nPASS Filtered totals reflect repetitions\nPASS Input list unchanged\nPASS Result independent of later source mutation\nPASS Empty list identity\nPASS Reject-all identity\nPASS MISSING_EXACT_SOURCE\nPASS MISSING_EXACT_RULE\nPASS NullPointerException\nPASS Null source element rejected before predicate\nPASS RULE_FAILED\nPASS Independent partition totals combine exactly\nPASS Ordinary manifest exact totals\nPASS Legacy in-range totals agree\nPASS Ordinary registry unchanged\nPASS Both maximum metadata records accepted\nPASS Large image total exact\nPASS Large manifest byte total exact\nPASS ArithmeticException\nPASS ArithmeticException\nPASS Large registry unchanged\n51 checks passed\n=== com.atsj.survey.service.SurveyInventoryTextReportTest ===\nPASS Exact first report layout\nPASS Second report independent\nPASS No previous report rows\nPASS Earlier returned String unchanged\nPASS Empty report exact layout\nPASS Reject-all report exact layout\nPASS Encounter order preserved\nPASS Duplicate occurrences retained\nPASS Duplicate occurrences included in total\nPASS Canonical LF line endings\nPASS Backslash quote and whitespace escapes\nPASS Escaped whitespace does not add physical lines\nPASS No raw CR or tab in report\nPASS ISO and Unicode control escapes\nPASS No embedded ISO controls\nPASS Control-containing ID remains one row\nPASS Unpaired surrogate escaped\nPASS Telugu and supplementary Unicode preserved\nPASS Literal backslash-n distinguished from newline\nPASS Identifier cannot create an extra TOTAL line\nPASS Actual total unaffected by escaped identifier\nPASS Predicate evaluated once per occurrence\nPASS Excluded row absent\nPASS Filtered total exact\nPASS Input list unchanged\nPASS Returned report independent of later source mutation\nPASS MISSING_TEXT_SOURCE\nPASS MISSING_TEXT_RULE\nPASS NullPointerException\nPASS Null entry rejected before predicate runs\nPASS RULE_FAILED\nPASS Later report unaffected by prior failed render\nPASS Four accepted rows plus header and footer\nPASS Imported Unicode ID retained\nPASS Ordinary manifest totals\nPASS Filtered manifest totals\nPASS Filtered report exact physical lines\nPASS Ordinary registry unchanged\nPASS Maximum row byte values rendered exactly\nPASS BigInteger footer unabridged\nPASS Boundary metadata registry unchanged\n41 checks passed\n=== com.atsj.survey.service.SurveyCsvExportTest ===\nPASS Header-only empty CSV\nPASS Header-only reject-all CSV\nPASS Canonical single record\nPASS Encounter order and duplicate rows\nPASS Final CRLF\nPASS No incompatible summary footer\nPASS Zero bytes rendered\nPASS Maximum values exact decimal text\nPASS Comma preserved inside quotes\nPASS Embedded quote doubled\nPASS Literal LF preserved\nPASS Literal CR preserved\nPASS Literal CRLF preserved\nPASS Tab preserved in quoted field\nPASS Spaces and literal backslash preserved\nPASS Telugu and supplementary character preserved\nPASS Exact UTF-8 round trip\nPASS Machine data preserved; not spreadsheet sanitization\nPASS CSV_UNSUPPORTED_ID_CODE_POINT\nPASS CSV_UNSUPPORTED_ID_CODE_POINT\nPASS CSV_UNSUPPORTED_ID_CODE_POINT\nPASS CSV_UNSUPPORTED_ID_CODE_POINT\nPASS Predicate once per occurrence\nPASS Filtered duplicate rows\nPASS Input list unchanged\nPASS Earlier result independent of list mutation\nPASS MISSING_CSV_SOURCE\nPASS MISSING_CSV_RULE\nPASS NullPointerException\nPASS Null input rejected before predicate\nPASS RULE_FAILED\nPASS CSV_UNSUPPORTED_ID_CODE_POINT\nPASS Excluded unsupported ID not serialized\nPASS Later export independent of failure\nPASS Ordinary accepted manifest exact CSV\nPASS Selected manifest exact CSV\nPASS Ordinary registry unchanged\nPASS Boundary metadata exact rows\nPASS Boundary registry unchanged\n39 checks passed\n=== com.atsj.survey.service.CsvFilePublisherTest ===\nPASS Absolute normalized result\nPASS CREATE publishes regular file\nPASS Exact UTF-8 bytes without BOM\nPASS Unicode and CRLF round trip\nPASS CREATE clears temporary name\nPASS CREATE rejects existing file (FileAlreadyExistsException)\nPASS CREATE collision preserves prior bytes\nPASS CREATE collision clears temporary name\nPASS Explicit REPLACE replaces all bytes\nPASS REPLACE clears temporary name\nPASS REPLACE can publish absent target\nPASS Missing parent rejected (NoSuchFileException)\nPASS No implicit directory creation\nPASS CREATE rejects existing directory (FileAlreadyExistsException)\nPASS Directory retained after rejection\nPASS REPLACE cannot overwrite directory with staged file (FileSystemException)\nPASS Directory retained after failed replacement\nPASS Failed publication clears temporary name\nPASS Malformed UTF-16 fails UTF-8 staging (UnmappableCharacterException)\nPASS Encoding failure preserves existing destination\nPASS Encoding failure prevents new publication (UnmappableCharacterException)\nPASS Failed encoding leaves no destination\nPASS Encoding failure clears staging names\nPASS Null path rejected (NullPointerException)\nPASS Null text rejected (NullPointerException)\nPASS Null mode rejected (NullPointerException)\nPASS Root rejected as output filename (IllegalArgumentException)\nPASS Isolated test directory cleaned\n28 checks passed\n=== AcceptedSurveyTest ===\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\n=== BatchSubmissionTest ===\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\n=== FullSurveyBatchTest ===\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\n=== RoutePolicyTest ===\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\n=== SubmissionTest ===\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\n=== SurveyBatchTest ===\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\n=== SurveyValidationTest ===\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\n=== TypedSubmissionTest ===\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nAll configured test entry points completed successfully.\nmkdir -p build/dist\njava -m jdk.jartool/sun.tools.jar.Main --create --file \"build/dist/atsj-manifest.jar\" --main-class \"com.atsj.survey.cli.ManifestImportDemo\" -C build/packaged/main .\nPackaged build/dist/atsj-manifest.jar"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D036-A18": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Line 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OrderedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Natural IDs=[SUR-1601, SUR-1602, SUR-1603, SUR-తెలుగు]\nImage-ranked top=[SUR-1601, SUR-1602] Next=2\nImage-ranked rest=[SUR-తెలుగు, SUR-1603]\nByte-ranked IDs=[SUR-1601, SUR-1602, SUR-తెలుగు, SUR-1603]\nOriginal order=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.FilteredReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "AND IDs=[SUR-1602, SUR-1601]\nOR IDs=[SUR-1602, SUR-1601, SUR-తెలుగు]\nNOT IDs=[SUR-1603, SUR-తెలుగు]\nPrefix IDs=[SUR-తెలుగు]\nFiltered ranked first=[SUR-1601] Total=2 Next=1\nFiltered ranked second=[SUR-1602] Has next=false\nEmpty total=0\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.StreamReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Stream ranked IDs=[SUR-1601, SUR-1602]\nPage one=[SUR-1601] Total=2 Next=1\nPage two=[SUR-1602] Has next=false\nTop ID=[SUR-1601]\nFirst encountered=SUR-1602\nMissing match=<none>\nLoop parity=true\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.NumericReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "All Surveys=4 Images=37 Bytes=370\nAll Min=3 Max=20 AvgImages=9.25\nAll MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nFiltered Surveys=2 Images=30 Bytes=300\nFiltered Min=10 Max=20 AvgImages=15.00\nFiltered MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nEmpty Surveys=0 Images=0 Bytes=0\nEmpty Min=<none> Max=<none> AvgImages=<none>\nEmpty MeanSurveyBytesPerImage=<none> WeightedBytesPerImage=<none>\nLoop parity=true\nRegistry unchanged=true Surveys=4"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.GroupedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "SMALL Surveys=2 Images=7 Bytes=70\nMEDIUM Surveys=1 Images=10 Bytes=100\nLARGE Surveys=1 Images=20 Bytes=200\nAtLeast10=false Surveys=2 Images=7 Bytes=70\nAtLeast10=true Surveys=2 Images=30 Bytes=300\nFiltered bands=[MEDIUM, LARGE]\nEmpty=false Surveys=0 Images=0 Bytes=0\nEmpty=true Surveys=0 Images=0 Bytes=0\nGroup parity=true\nPartition parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.MapReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Index keys=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nSUR-1602 images=10\nMissing ID=null\nSMALL representative=SUR-తెలుగు\nMEDIUM representative=SUR-1602\nLARGE representative=SUR-1601\nSMALL IDs=[SUR-1603, SUR-తెలుగు]\nMEDIUM IDs=[SUR-1602]\nLARGE IDs=[SUR-1601]\nIndex parity=true\nGrouped ID count=4\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OptionalReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Preferred present=true\nSelected ID=SUR-1601\nSelected images=20\nFirst eligible ID=SUR-1601\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RecordReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Selected=SurveyReviewValue[id=SUR-1601, images=20, bytes=200]\nRanked IDs=[SUR-1601]\nFirst ranked=SUR-1601\nReport size=1\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OutcomeReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Outcome=FALLBACK id=SUR-1601 images=20 bytes=200\nOptional parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.TimestampReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15 2026-11-01T06:30:00Z America/Chicago"
    ],
    [
      "output",
      "Outcome=FALLBACK id=SUR-1601 images=20 bytes=200\nReviewedAt=2026-11-01T06:30:00Z\nDisplay=2026-11-01T01:30-05:00[America/Chicago]\nInstant round trip=true\nOutcome parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.TimeWindowReviewDemo packaged/fixtures/manifest/mixed.tsv 2026-11-01 America/Chicago"
    ],
    [
      "output",
      "Report date=2026-11-01 zone=America/Chicago\nWindow UTC=[2026-11-01T05:00:00Z, 2026-11-02T06:00:00Z)\nElapsed=PT25H\nFixture reviews=4 matched=2\n2026-11-01T05:00:00Z FALLBACK id=SUR-1601 images=20 bytes=200\n2026-11-02T05:59:59.999999999Z NO_ELIGIBLE preferred=SUR-1602 fallback=SUR-1601\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.CostEstimateDemo packaged/fixtures/manifest/mixed.tsv 0.015 0.125"
    ],
    [
      "output",
      "Illustrative rates USD/image=0.015000 USD/decimal GB=0.125000\nAccepted surveys=4\nExact image cost=0.555000\nExact storage cost=0.000000046250000\nExact estimate=0.555000046250000\nRounded estimate USD=0.56\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ProcessingReferenceDemo packaged/fixtures/manifest/mixed.tsv SUR-తెలుగు PR-20261216-000042"
    ],
    [
      "output",
      "Draft reference=PR-20261216-000042\nReference date=2026-12-16 sequence=42\nSurvey=SUR-తెలుగు images=4 bytes=40\nDraft only; no job scheduled\nRegistry unchanged=true size=4"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ExactInventoryDemo packaged/fixtures/manifest/large-totals.tsv"
    ],
    [
      "output",
      "Exact surveys=2\nExact images=4294967294\nExact bytes=18446744073709551614\nLegacy exact byte conversion rejected: BigInteger out of long range\nPrior checked-long report rejected: long overflow\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.InventoryTextReportDemo packaged/fixtures/manifest/large-totals.tsv 0"
    ],
    [
      "output",
      "INVENTORY REPORT\nrow id=\"SUR-LARGE-A\" images=2147483647 bytes=9223372036854775807\nrow id=\"SUR-LARGE-B\" images=2147483647 bytes=9223372036854775807\nTOTAL surveys=2 images=4294967294 bytes=18446744073709551614\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "mkdir -p build/csv-exports"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.InventoryCsvExportDemo packaged/fixtures/manifest/large-totals.tsv 0 > build/csv-exports/jar-big.csv"
    ],
    [
      "output",
      "Registry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-035/setup/verify-csv.py big build/csv-exports/jar-big.csv"
    ],
    [
      "output",
      "big: 109 UTF-8 bytes; 2 data records; all 3 fields per record\n[\"id\", \"images\", \"bytes\"]\n[\"SUR-LARGE-A\", \"2147483647\", \"9223372036854775807\"]\n[\"SUR-LARGE-B\", \"2147483647\", \"9223372036854775807\"]\nVerified images=4294967294 bytes=18446744073709551614\nPASS independent CSV round trip"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "mkdir -p build/published"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.InventoryCsvFileDemo packaged/fixtures/manifest/mixed.tsv 0 build/published/jar.csv CREATE"
    ],
    [
      "output",
      "Mode=CREATE; output=jar.csv; bytes=103\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-035/setup/verify-csv.py mixed build/published/jar.csv"
    ],
    [
      "output",
      "mixed: 103 UTF-8 bytes; 4 data records; all 3 fields per record\n[\"id\", \"images\", \"bytes\"]\n[\"SUR-1602\", \"10\", \"100\"]\n[\"SUR-1601\", \"20\", \"200\"]\n[\"SUR-1603\", \"3\", \"30\"]\n[\"SUR-తెలుగు\", \"4\", \"40\"]\nVerified images=37 bytes=370\nPASS independent CSV round trip"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "sh ../day-018/setup/11-verify-archive.sh"
    ],
    [
      "output",
      "Artifact exists and is nonempty\ncom/atsj/survey/cli/ManifestImportDemo.class\nMain-Class: com.atsj.survey.cli.ManifestImportDemo\nExact production class set: 85\nNo extra non-class payload (no Java source or TSV fixture)"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D037-A03": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "mkdir -p build/stream-probes build/streamed"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -d build/stream-probes packaged/fixtures/streamcsv/UnclosedBufferProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/stream-probes UnclosedBufferProbe build/streamed/premature.csv"
    ],
    [
      "output",
      "File bytes before buffer closes=0\nFile bytes after resource closure=17\nException in thread \"main\" java.lang.AssertionError: Buffer not flushed before premature publication\n\tat UnclosedBufferProbe.main(UnclosedBufferProbe.java:13)"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D037-A08": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/CsvFilePublisher.java packaged/src/main/java/com/atsj/survey/service/StreamingSurveyCsv.java packaged/src/main/java/com/atsj/survey/service/StreamingCsvFilePublisher.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/stream-probes packaged/fixtures/streamcsv/ClosedBufferProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/stream-probes ClosedBufferProbe build/streamed/closed.csv"
    ],
    [
      "output",
      "Complete bytes after staged writer closes=17\nPASS closed buffer publication"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-035/setup/verify-csv.py empty build/streamed/closed.csv"
    ],
    [
      "output",
      "empty: 17 UTF-8 bytes; 0 data records; all 3 fields per record\n[\"id\", \"images\", \"bytes\"]\nVerified images=0 bytes=0\nPASS independent CSV round trip"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D037-A10": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/cli/InventoryStreamingCsvDemo.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.InventoryStreamingCsvDemo packaged/fixtures/manifest/mixed.tsv 0 build/streamed/mixed.csv CREATE"
    ],
    [
      "output",
      "Mode=CREATE; output=mixed.csv; bytes=103\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-035/setup/verify-csv.py mixed build/streamed/mixed.csv"
    ],
    [
      "output",
      "mixed: 103 UTF-8 bytes; 4 data records; all 3 fields per record\n[\"id\", \"images\", \"bytes\"]\n[\"SUR-1602\", \"10\", \"100\"]\n[\"SUR-1601\", \"20\", \"200\"]\n[\"SUR-1603\", \"3\", \"30\"]\n[\"SUR-తెలుగు\", \"4\", \"40\"]\nVerified images=37 bytes=370\nPASS independent CSV round trip"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.InventoryCsvExportDemo packaged/fixtures/manifest/mixed.tsv 0 > build/streamed/legacy.csv"
    ],
    [
      "output",
      "Registry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "cmp build/streamed/mixed.csv build/streamed/legacy.csv"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.InventoryStreamingCsvDemo packaged/fixtures/manifest/large-totals.tsv 0 build/streamed/big.csv CREATE"
    ],
    [
      "output",
      "Mode=CREATE; output=big.csv; bytes=109\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-035/setup/verify-csv.py big build/streamed/big.csv"
    ],
    [
      "output",
      "big: 109 UTF-8 bytes; 2 data records; all 3 fields per record\n[\"id\", \"images\", \"bytes\"]\n[\"SUR-LARGE-A\", \"2147483647\", \"9223372036854775807\"]\n[\"SUR-LARGE-B\", \"2147483647\", \"9223372036854775807\"]\nVerified images=4294967294 bytes=18446744073709551614\nPASS independent CSV round trip"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D037-A11": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.InventoryStreamingCsvDemo packaged/fixtures/manifest/mixed.tsv 5 build/streamed/mixed.csv REPLACE"
    ],
    [
      "output",
      "Mode=REPLACE; output=mixed.csv; bytes=55\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-035/setup/verify-csv.py filtered build/streamed/mixed.csv"
    ],
    [
      "output",
      "filtered: 55 UTF-8 bytes; 2 data records; all 3 fields per record\n[\"id\", \"images\", \"bytes\"]\n[\"SUR-1602\", \"10\", \"100\"]\n[\"SUR-1601\", \"20\", \"200\"]\nVerified images=30 bytes=300\nPASS independent CSV round trip"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.InventoryStreamingCsvDemo packaged/fixtures/manifest/mixed.tsv 100 build/streamed/empty.csv CREATE"
    ],
    [
      "output",
      "Mode=CREATE; output=empty.csv; bytes=17\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-035/setup/verify-csv.py empty build/streamed/empty.csv"
    ],
    [
      "output",
      "empty: 17 UTF-8 bytes; 0 data records; all 3 fields per record\n[\"id\", \"images\", \"bytes\"]\nVerified images=0 bytes=0\nPASS independent CSV round trip"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D037-A15": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/test packaged/src/test/java/com/atsj/survey/service/StreamingSurveyCsvTest.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/packaged/test com.atsj.survey.service.StreamingSurveyCsvTest"
    ],
    [
      "output",
      "PASS Exact legacy parity with multiline Unicode and duplicate\nPASS Predicate once per snapshot occurrence\nPASS Incremental writes not one export-sized write\nPASS Caller owns flush and close\nPASS Filtered header-only output\nPASS Null source rejected (IllegalArgumentException)\nPASS Null predicate rejected (IllegalArgumentException)\nPASS Null writer rejected (NullPointerException)\nPASS Null entry rejected before write (NullPointerException)\nPASS Invalid input produces no writes\nPASS Mid-record I/O failure propagates (IOException)\nPASS Direct writer may contain partial output\nPASS Direct writer remains caller-owned on failure\nPASS Try-with-resources retains primary body failure\nPASS Close failure becomes suppressed\nPASS Flush failure preserved during close\nPASS Nested close failure preserved\nPASS Closed staging file exact UTF-8 bytes\nPASS CREATE collision rejected (FileAlreadyExistsException)\nPASS Collision preserves complete prior export\nPASS Partial staged write failure propagated (IOException)\nPASS Failed staged write preserves previous export\nPASS Malformed UTF-16 fails when owned writer closes (MalformedInputException)\nPASS Close failure prevents replacement\nPASS Predicate failure prevents new output (IllegalStateException)\nPASS No partial file after rejected predicate\nPASS Explicit replacement writes header-only file\nPASS No staging leak after success or failure\nPASS Isolated test directory cleaned\n29 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D037-A17": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "make package JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAR='java -m jdk.jartool/sun.tools.jar.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 83 packaged production sources\nCompiling 26 packaged test sources\nCompiling 45 historical sources\n=== com.atsj.survey.service.ManifestImportTest ===\nPASS ID preserved; numeric whitespace stripped\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_ID\nPASS parser rejects INVALID_COUNT\nPASS parser rejects INVALID_BYTES\nPASS parser rejects INVALID_LATITUDE\nPASS parser rejects INVALID_LONGITUDE\nPASS mixed summary counts\nPASS physical line numbers include header\nPASS duplicate row rejected\nPASS trailing field correctly classified\nPASS blank physical row rejected\nPASS duplicate never overwrites accepted value\nPASS accepted records retain input order\nPASS UTF-8 ID decoded\nPASS inventory includes accepted records only\nPASS immutable outcome list\nPASS repeat import is insert-only\nPASS header-only manifest\nPASS bad header fails before writes\nPASS empty file must have header\nPASS missing file propagates IOException without writes\nPASS invalid UTF-8 propagates file-level IOException\nPASS null path rejected\nPASS null dependency rejected\nPASS late read failure propagates\nPASS successful earlier write remains after I/O failure\nPASS borrowed reader not closed by importer\nPASS try-with-resources owner closes reader after failure\n33 checks passed\n=== com.atsj.survey.service.ManifestParserProbe ===\nTrailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true\n=== com.atsj.survey.service.SurveyInterfaceTest ===\nPASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed\n=== com.atsj.survey.service.SurveyUpdateEqualityTest ===\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\n=== com.atsj.survey.service.SurveyRegistryTest ===\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\n=== com.atsj.survey.service.RoutingServiceTest ===\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\n=== com.atsj.survey.service.ExternalIntakeServiceTest ===\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\n=== com.atsj.survey.service.PageTest ===\nPASS first page order\nPASS first page metadata\nPASS first page next offset\nPASS partial final page\nPASS final page boundary\nPASS offset at total\nPASS empty source\nPASS overflow-safe large limit\nPASS INVALID_PAGE_OFFSET offset=-1 limit=2\nPASS INVALID_PAGE_OFFSET offset=5 limit=2\nPASS INVALID_PAGE_LIMIT offset=0 limit=0\nPASS INVALID_PAGE_LIMIT offset=0 limit=-1\nPASS MISSING_PAGE_SOURCE offset=0 limit=1\nPASS source mutation does not alter page\nPASS immutable page items\nPASS selected null element rejected\nPASS null outside selected slice not scanned\nPASS producer wildcard and typed reads\nPASS accepted survey page\nPASS row outcome page\nPASS review does not mutate registry\n21 checks passed\n=== com.atsj.survey.service.OrderedViewsTest ===\nPASS natural comparable order and duplicates\nPASS original source not sorted\nPASS explicit comparator overrides natural order\nPASS equal comparison preserves stable source order\nPASS inherited supertype comparable bound\nPASS supertype comparator consumes subtype values\nPASS empty source\nPASS single element\nPASS MISSING_REVIEW_SOURCE\nPASS MISSING_REVIEW_COMPARATOR\nPASS null element rejected before sort\nPASS sorted result immutable\nPASS source mutation does not change sorted snapshot\nPASS image descending and ID tie-break\nPASS ascending ID on equal image count\nPASS large byte counts descending\nPASS large-byte sign symmetry\nPASS ascending ID on equal bytes\nPASS comparison equality not object equality\nPASS zero comparison retains distinct entries\nPASS representative transitivity\nPASS actual manifest image order\nPASS sort before paginate\nPASS registry insertion order unchanged\nPASS registry values unchanged\nPASS actual fixture byte ranking\n26 checks passed\n=== com.atsj.survey.service.FilteredViewsTest ===\nPASS consumer predicate, encounter order and duplicates\nPASS source unchanged\nPASS shallow snapshot independent of source edit\nPASS immutable result\nPASS empty source\nPASS none match\nPASS all match\nPASS MISSING_FILTER_SOURCE\nPASS MISSING_FILTER_RULE\nPASS null element rejected before callbacks\nPASS rule evaluated once per item in encounter order\nPASS callback failure propagates\nPASS lambda and anonymous class same result\nPASS Comparable is also a functional interface\nPASS inclusive image minimum\nPASS inclusive byte minimum\nPASS zero minima valid\nPASS long boundary\nPASS NEGATIVE_IMAGE_MINIMUM\nPASS NEGATIVE_BYTE_MINIMUM\nPASS EMPTY_ID_PREFIX\nPASS EMPTY_ID_PREFIX\nPASS exact UTF-8 case-sensitive prefix\nPASS AND requires both rules\nPASS OR admits either rule\nPASS NOT complements composite\nPASS AND skips right on false\nPASS OR skips right on true\nPASS AND evaluates right on true\nPASS OR evaluates right on false\nPASS factory captures original parameter value\nPASS actual manifest preserves matching encounter order\nPASS filter then sort then paginate\nPASS second page exhausts matching total\nPASS empty filtered page\nPASS registry unchanged\n36 checks passed\n=== com.atsj.survey.service.SurveyStreamReviewTest ===\nPASS global filter-sort and duplicate preservation\nPASS stream and loop parity\nPASS source unchanged\nPASS unmodifiable stream list\nPASS result unaffected by later source replacement\nPASS sort before limit and map ID\nPASS zero preview limit\nPASS oversized preview retains all matches\nPASS alternate byte ranking\nPASS consumer variance and stable equal keys\nPASS empty ranked source\nPASS empty preview\nPASS first encounter not highest ranked\nPASS no match Optional empty\nPASS empty source fallback\nPASS findFirst short-circuits before later element\nPASS independent fresh pipelines\nPASS MISSING_STREAM_SOURCE\nPASS MISSING_STREAM_RULE\nPASS MISSING_STREAM_ORDER\nPASS NEGATIVE_STREAM_LIMIT\nPASS snapshot rejects null before short circuit\nPASS callback failure propagates\nPASS filter even then double\nPASS natural ascending stream sort\nPASS descending top three\nPASS actual manifest loop parity\nPASS actual ranked page total\nPASS actual second page\nPASS actual top ID projection\nPASS actual first matching ID\nPASS actual Unicode ID projection\nPASS actual empty ranked page\nPASS registry unchanged\n34 checks passed\n=== com.atsj.survey.service.SurveyNumericReviewTest ===\nPASS record count not image count\nPASS exact image total\nPASS exact byte total\nPASS minimum image count\nPASS maximum image count\nPASS average images per survey\nPASS unweighted mean per-survey ratio\nPASS weighted mean bytes per image\nPASS predicate applied once per record in encounter order\nPASS source unchanged\nPASS summary survives source changes\nPASS filter before reductions\nPASS one match extrema\nPASS single record average\nPASS duplicate occurrences counted\nPASS consumer variance\nPASS zero identities for no matches\nPASS empty extrema not zero\nPASS empty averages not fabricated\nPASS empty input\nPASS valid zero bytes differs from absence\nPASS widen image counts before addition\nPASS exact long upper boundary\nPASS int maximum remains representable\nPASS primitive average over widened sum\nPASS long byte overflow rejected\nPASS MISSING_NUMERIC_SOURCE\nPASS MISSING_NUMERIC_RULE\nPASS null entry rejected before predicate\nPASS callback exception propagated\nPASS int sum wrap demonstration\nPASS long sum wrap demonstration\nPASS practice exact whole sum\nPASS practice odd sum\nPASS practice even sum\nPASS practice odd square sum\nPASS actual full manifest totals\nPASS actual selected totals\nPASS actual selected extrema and average\nPASS actual byte averages\nPASS actual registry and old report unchanged\n41 checks passed\n=== com.atsj.survey.service.SurveyGroupedReviewTest ===\nPASS 9 is small\nPASS 10 is medium\nPASS 19 is medium\nPASS 20 is large\nPASS enum declaration order not encounter order\nPASS small totals\nPASS medium totals\nPASS large totals\nPASS group unweighted ratio\nPASS group weighted ratio\nPASS one filter visit per occurrence\nPASS source unchanged\nPASS summary independent of later source change\nPASS group result immutable\nPASS no matching groups\nPASS empty source has no bands\nPASS missing small key after filtering\nPASS duplicate occurrences retained\nPASS both keys in explicit order\nPASS false retains rejected records\nPASS true retains matching records\nPASS partition predicate once per occurrence\nPASS partition immutable\nPASS empty partition has both zero summaries\nPASS empty partition optional metrics absent\nPASS all match still has false key\nPASS none match still has true key\nPASS predicate supertype accepted\nPASS overflow within band rejected\nPASS overflow within partition rejected\nPASS separate representable groups even when global byte total overflows\nPASS null grouping source rejected\nPASS null partition predicate rejected\nPASS null entry rejected\nPASS no callback before snapshot validation\nPASS partition callback exception propagated\nPASS toMap rejects colliding keys\nPASS group words by length without dropping values\nPASS downstream counting counts elements in each key\nPASS manifest small\nPASS manifest medium\nPASS manifest large\nPASS manifest below threshold\nPASS manifest at or above threshold\nPASS registry and old inventory unchanged\n45 checks passed\n=== com.atsj.survey.service.SurveyMapReviewTest ===\nPASS index preserves encountered keys\nPASS index retains original immutable value\nPASS identifier lookup is exact\nPASS absent ID\nPASS empty index\nPASS index immutable\nPASS index leaves source unchanged\nPASS index owns its mapping snapshot\nPASS identical duplicate rejected\nPASS conflicting duplicate diagnostic\nPASS representatives use enum order\nPASS larger count wins, first tie retained\nPASS reverse tie retains new first\nPASS smaller later candidate cannot replace winner\nPASS other bands unaffected\nPASS absent bands not manufactured\nPASS empty representatives\nPASS representative map immutable\nPASS representatives leave source unchanged\nPASS representatives own snapshot\nPASS group keys in enum order\nPASS nested IDs preserve order and repetitions\nPASS other band projected\nPASS absent band omitted\nPASS empty grouped map\nPASS outer group map immutable\nPASS nested list immutable\nPASS grouping leaves source unchanged\nPASS grouped IDs own snapshot\nPASS null index source rejected\nPASS null representative source rejected\nPASS null grouped source rejected\nPASS null index element rejected\nPASS null representative element rejected\nPASS null group element rejected\nPASS manifest index parity\nPASS accepted first duplicate remains\nPASS manifest small representative\nPASS manifest medium representative\nPASS manifest large representative\nPASS manifest small IDs retain both records\nPASS grouped ID count equals accepted count\nPASS registry unchanged\n43 checks passed\n=== com.atsj.survey.service.SurveyOptionalReviewTest ===\nPASS present survey wraps original value\nPASS exact case-sensitive absent lookup\nPASS missing survey returns empty\nPASS legacy null API unchanged\nPASS required existing survey\nPASS required lookup reports named missing error\nPASS of rejects null\nPASS ofNullable turns null into empty\nPASS unchecked empty get fails\nPASS eligible preferred wins\nPASS fallback lookup and predicate remain lazy\nPASS missing preferred uses fallback\nPASS empty preferred skips predicate\nPASS ineligible preferred uses eligible fallback\nPASS fallback read after preferred rejection\nPASS both ineligible gives empty\nPASS both missing gives empty\nPASS same ineligible ID gives empty\nPASS same ID evaluated once\nPASS selection does not mutate registry\nPASS missing store rejected\nPASS blank ID rejected\nPASS null ID rejected\nPASS invalid fallback rejected even when primary present\nPASS null filter rejected\nPASS null choice filter rejected\nPASS invalid requests do not read store\nPASS store failure propagates without fallback\nPASS predicate failure propagates without fallback\nPASS orElse evaluates argument eagerly\nPASS orElseGet skips present fallback\nPASS orElseGet evaluates empty fallback once\nPASS map transforms present value\nPASS map skips empty value\nPASS filter skips empty value\nPASS map null result becomes empty\nPASS flatMap composes optional result\nPASS flatMap callback must return Optional\nPASS manifest preferred choice\nPASS manifest fallback choice\nPASS manifest no eligible selection\nPASS stream ID flatMaps to survey\nPASS empty stream selection remains empty\nPASS manifest registry unchanged\n44 checks passed\n=== com.atsj.survey.service.SurveyRecordReviewTest ===\nPASS record component accessors\nPASS distinct references with equal record values\nPASS equal records have equal hash\nPASS ID participates in value equality\nPASS images participate in value equality\nPASS bytes participate in value equality\nPASS equal values deduplicate in hash set\nPASS generated display names and values\nPASS domain projection matches direct value\nPASS projection equality deliberately excludes coordinates\nPASS zero bytes are permitted\nPASS null ID rejected\nPASS blank ID rejected\nPASS zero images rejected\nPASS negative images rejected\nPASS negative bytes rejected\nPASS null domain projection rejected\nPASS constructor copies mutable input\nPASS ID projection retains order\nPASS size and first value\nPASS record hash remains stable after source mutation\nPASS report equality follows ordered component list\nPASS reversed order is a different report\nPASS record list accessor immutable\nPASS derived ID list immutable\nPASS null component list rejected\nPASS null element rejected\nPASS empty report is valid\nPASS empty report has no first value\nPASS eligible preferred mapped\nPASS fallback mapped\nPASS empty selection preserved\nPASS invalid fallback still fails\nPASS rule failure does not become absence\nPASS ranking preserves existing deterministic ties\nPASS projection parity with existing ranking\nPASS review reads do not write registry\nPASS old report remains stable after actual registry update\nPASS fresh selection sees explicit registry update\nPASS no matches returns empty report\nPASS null source rejected by existing stream contract\nPASS null rule rejected by existing stream contract\nPASS null order rejected by existing stream contract\nPASS mixed manifest preferred typed value\nPASS mixed manifest fallback typed value\nPASS mixed manifest ranked IDs\nPASS mixed manifest empty report\nPASS real manifest registry unchanged\n48 checks passed\n=== com.atsj.survey.service.SurveyOutcomeReviewTest ===\nPASS instanceof binding obtains typed preferred payload\nPASS fallback carries same value type\nPASS empty outcome preserves both input IDs\nPASS variant equality uses record values\nPASS equal payloads with different variants are distinct\nPASS preferred dispatch extracts nested components\nPASS fallback dispatch extracts nested components\nPASS empty dispatch extracts both IDs\nPASS preferred optional bridge\nPASS fallback optional bridge\nPASS empty optional bridge\nPASS preferred rejects null value\nPASS fallback rejects null value\nPASS empty result rejects null preferred\nPASS empty result rejects blank fallback\nPASS formatter rejects null outcome explicitly\nPASS bridge rejects null outcome\nPASS preferred selected when eligible\nPASS preferred selection does not read or evaluate fallback\nPASS missing preferred uses typed fallback\nPASS missing preferred skips rule and reads fallback once\nPASS ineligible preferred classified as fallback\nPASS ineligible preferred and fallback read once each\nPASS both ineligible produce explicit empty variant\nPASS empty result preserves fallback lookup order\nPASS same eligible ID uses preferred variant\nPASS same selected ID read once\nPASS same absent ID produces empty variant\nPASS same missing ID read once\nPASS ID matching remains case sensitive\nPASS typed selection never writes registry\nPASS missing store rejected\nPASS invalid preferred rejected\nPASS invalid fallback rejected before preferred read\nPASS null rule rejected\nPASS all invalid requests rejected before any store read\nPASS store failure propagates unchanged without fallback\nPASS rule failure propagates unchanged without fallback\nPASS real manifest optional parity at 10\nPASS real manifest typed variant at 10\nPASS real manifest optional parity at 15\nPASS real manifest typed variant at 15\nPASS real manifest optional parity at 21\nPASS real manifest typed variant at 21\nPASS real manifest registry unchanged\nPASS header-only manifest produces explicit empty variant\n46 checks passed\n=== com.atsj.survey.service.SurveyTimestampReviewTest ===\nPASS record equality includes outcome and instant\nPASS different instants remain distinct\nPASS canonical first UTC timestamp\nPASS canonical second UTC timestamp\nPASS ISO instant text round trip\nPASS overlap has identical local date and time\nPASS first overlap offset\nPASS second overlap offset\nPASS first zoned conversion preserves instant\nPASS second zoned conversion preserves instant\nPASS explicit UTC presentation\nPASS timeline order independent of local time\nPASS null outcome rejected\nPASS null timestamp rejected\nPASS null display zone rejected\nPASS null clock rejected\nPASS preferred wrapped without changing outcome\nPASS clock result retained\nPASS one capture after preferred selection\nPASS fallback wrapped\nPASS one capture after fallback selection\nPASS normal no-selection timestamped\nPASS one capture after no selection\nPASS same ID read once and stamped once\nPASS invalid fallback rejected\nPASS invalid request never reads clock or store\nPASS store failure propagates without clock\nPASS rule failure propagates without clock\nPASS clock failure propagates without fallback\nPASS timestamped reviews never write registry\nPASS real manifest outcome parity 10\nPASS clock zone does not alter timestamp 10\nPASS deterministic capture 10\nPASS real manifest outcome parity 15\nPASS clock zone does not alter timestamp 15\nPASS deterministic capture 15\nPASS real manifest outcome parity 21\nPASS clock zone does not alter timestamp 21\nPASS deterministic capture 21\nPASS manifest registry unchanged\nPASS empty manifest yields stamped absence\n41 checks passed\n=== com.atsj.survey.service.SurveyReviewWindowTest ===\nPASS one nanosecond before start excluded\nPASS start included\nPASS last nanosecond included\nPASS end excluded\nPASS after end excluded\nPASS next window owns boundary\nPASS elapsed duration computed from instant endpoints\nPASS equal bounds yield empty window\nPASS fixed 24h lookback distinct from 25h calendar day\nPASS zero duration yields empty lookback\nPASS reversed endpoints rejected\nPASS negative lookback rejected\nPASS null start rejected\nPASS null end rejected\nPASS null point rejected\nPASS null lookback rejected\nPASS null lookback end rejected\nPASS instant underflow propagates\nPASS spring start UTC\nPASS spring end UTC\nPASS spring calendar day 23 hours\nPASS fall endpoints preserve actual offsets\nPASS fall calendar day 25 hours\nPASS UTC calendar day 24 hours\nPASS adjacent calendar windows touch without gaps\nPASS one calendar day reaches next midnight\nPASS 24 elapsed hours do not reach fall next midnight\nPASS calendar month handles shorter February\nPASS skipped civil date has empty window\nPASS null report date rejected\nPASS null calendar zone rejected\nPASS encounter order and equal duplicate entries retained\nPASS filter leaves input unchanged\nPASS filter owns independent immutable snapshot\nPASS result rejects mutation\nPASS empty input produces empty result\nPASS empty window produces empty result\nPASS null list rejected\nPASS null window rejected\nPASS null entry rejected even when no valid matches\nPASS manifest outcomes filtered by time, including absence\nPASS preferred outcome preserved\nPASS fallback outcome preserved\nPASS no eligible outcome preserved\nPASS manifest registry unchanged\n45 checks passed\n=== com.atsj.survey.service.SurveyCostEstimatorTest ===\nPASS Normalized rate equality\nPASS Normalized rate hash parity\nPASS Canonical six-place scale\nPASS Zero rates allowed\nPASS Maximum rate precision\nPASS Exact trailing-zero normalization\nPASS COST_RATE_OUT_OF_RANGE\nPASS COST_RATE_OUT_OF_RANGE\nPASS COST_RATE_PRECISION\nPASS COST_RATE_PRECISION\nPASS MISSING_COST_RATE\nPASS MISSING_COST_RATE\nPASS Image multiplication exact\nPASS Decimal GB conversion preserves one byte\nPASS No intermediate rounding\nPASS Round combined total to cents\nPASS Two half-cent lines exact\nPASS Premature rounding regression\nPASS HALF_UP exact midpoint\nPASS Below midpoint rounds down\nPASS Above midpoint rounds up\nPASS Canonical exact total scale\nPASS Aggregate image counts exceed int safely\nPASS Aggregate bytes exceed long safely\nPASS Large totals remain exact\nPASS Input list unchanged\nPASS Duplicate occurrences retained\nPASS Result independent of later list mutation\nPASS Empty estimate is zero with cents scale\nPASS Empty exact total is zero\nPASS Zero rates produce zero cost\nPASS MISSING_COST_SURVEYS\nPASS MISSING_COST_RATES\nPASS MISSING_COST_SURVEY\nPASS NEGATIVE_COST_COMPONENT\nPASS MISSING_COST_COMPONENT\nPASS Cost value canonical equality\nPASS Only four accepted manifest records priced\nPASS 37 accepted images priced exactly\nPASS 370 accepted bytes priced exactly\nPASS Manifest combined estimate exact\nPASS Manifest estimate rounded once\nPASS Manifest registry unchanged\n43 checks passed\n=== com.atsj.survey.service.ProcessingReferenceTest ===\nPASS Named date group parsed\nPASS Named sequence group parsed as integer\nPASS Leading zeros reproduced\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS MISSING_PROCESSING_REFERENCE\nPASS Leap day accepted\nPASS INVALID_REFERENCE_DATE\nPASS INVALID_REFERENCE_DATE\nPASS INVALID_REFERENCE_DATE\nPASS INVALID_REFERENCE_DATE\nPASS Minimum year accepted\nPASS Maximum supported date and sequence\nPASS REFERENCE_YEAR_OUT_OF_RANGE\nPASS REFERENCE_SEQUENCE_OUT_OF_RANGE\nPASS MISSING_REFERENCE_DATE\nPASS REFERENCE_YEAR_OUT_OF_RANGE\nPASS REFERENCE_SEQUENCE_OUT_OF_RANGE\nPASS REFERENCE_SEQUENCE_OUT_OF_RANGE\nPASS Round trip PR-20261216-000042\nPASS Round trip PR-00010101-000001\nPASS Round trip PR-99991231-999999\nPASS Round trip PR-20240229-000010\nPASS Fixture confirms Arabic locale changes numeric formatting\nPASS Canonical reference uses ASCII regardless of ambient locale\nPASS Existing Unicode survey ID preserved\nPASS Draft uses accepted snapshot metadata\nPASS Separate structured reference\nPASS UNKNOWN_SURVEY_ID\nPASS UNKNOWN_SURVEY_ID\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_ID\nPASS MISSING_SURVEY_STORE\nPASS MISSING_DRAFT_REFERENCE\nPASS MISSING_DRAFT_SURVEY\nPASS All draft attempts leave registry unchanged\nPASS Explicit later update succeeds\nPASS Existing immutable draft unaffected by later registry update\nPASS New draft sees updated metadata\n50 checks passed\n=== com.atsj.survey.service.SurveyExactInventoryTest ===\nPASS Empty exact identity\nPASS Zero bytes allowed\nPASS MISSING_EXACT_SURVEYS\nPASS MISSING_EXACT_IMAGES\nPASS MISSING_EXACT_BYTES\nPASS NEGATIVE_EXACT_TOTAL\nPASS NEGATIVE_EXACT_TOTAL\nPASS NEGATIVE_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS MISSING_EXACT_SURVEY\nPASS MISSING_EXACT_TOTAL\nPASS Largest long converts exactly\nPASS Max plus one exact\nPASS Image aggregation crosses int safely\nPASS ArithmeticException\nPASS Operands stay immutable\nPASS Right identity\nPASS Left identity\nPASS Component-wise commutativity\nPASS Component-wise associativity\nPASS Two maximum byte metadata values exact\nPASS Synthetic disjoint-summary composition exceeds long count\nPASS Synthetic image total remains exact\nPASS Synthetic byte total remains exact\nPASS No primitive aggregate ceiling\nPASS Predicate once per occurrence\nPASS Duplicate accepted occurrences retained\nPASS Filtered totals reflect repetitions\nPASS Input list unchanged\nPASS Result independent of later source mutation\nPASS Empty list identity\nPASS Reject-all identity\nPASS MISSING_EXACT_SOURCE\nPASS MISSING_EXACT_RULE\nPASS NullPointerException\nPASS Null source element rejected before predicate\nPASS RULE_FAILED\nPASS Independent partition totals combine exactly\nPASS Ordinary manifest exact totals\nPASS Legacy in-range totals agree\nPASS Ordinary registry unchanged\nPASS Both maximum metadata records accepted\nPASS Large image total exact\nPASS Large manifest byte total exact\nPASS ArithmeticException\nPASS ArithmeticException\nPASS Large registry unchanged\n51 checks passed\n=== com.atsj.survey.service.SurveyInventoryTextReportTest ===\nPASS Exact first report layout\nPASS Second report independent\nPASS No previous report rows\nPASS Earlier returned String unchanged\nPASS Empty report exact layout\nPASS Reject-all report exact layout\nPASS Encounter order preserved\nPASS Duplicate occurrences retained\nPASS Duplicate occurrences included in total\nPASS Canonical LF line endings\nPASS Backslash quote and whitespace escapes\nPASS Escaped whitespace does not add physical lines\nPASS No raw CR or tab in report\nPASS ISO and Unicode control escapes\nPASS No embedded ISO controls\nPASS Control-containing ID remains one row\nPASS Unpaired surrogate escaped\nPASS Telugu and supplementary Unicode preserved\nPASS Literal backslash-n distinguished from newline\nPASS Identifier cannot create an extra TOTAL line\nPASS Actual total unaffected by escaped identifier\nPASS Predicate evaluated once per occurrence\nPASS Excluded row absent\nPASS Filtered total exact\nPASS Input list unchanged\nPASS Returned report independent of later source mutation\nPASS MISSING_TEXT_SOURCE\nPASS MISSING_TEXT_RULE\nPASS NullPointerException\nPASS Null entry rejected before predicate runs\nPASS RULE_FAILED\nPASS Later report unaffected by prior failed render\nPASS Four accepted rows plus header and footer\nPASS Imported Unicode ID retained\nPASS Ordinary manifest totals\nPASS Filtered manifest totals\nPASS Filtered report exact physical lines\nPASS Ordinary registry unchanged\nPASS Maximum row byte values rendered exactly\nPASS BigInteger footer unabridged\nPASS Boundary metadata registry unchanged\n41 checks passed\n=== com.atsj.survey.service.SurveyCsvExportTest ===\nPASS Header-only empty CSV\nPASS Header-only reject-all CSV\nPASS Canonical single record\nPASS Encounter order and duplicate rows\nPASS Final CRLF\nPASS No incompatible summary footer\nPASS Zero bytes rendered\nPASS Maximum values exact decimal text\nPASS Comma preserved inside quotes\nPASS Embedded quote doubled\nPASS Literal LF preserved\nPASS Literal CR preserved\nPASS Literal CRLF preserved\nPASS Tab preserved in quoted field\nPASS Spaces and literal backslash preserved\nPASS Telugu and supplementary character preserved\nPASS Exact UTF-8 round trip\nPASS Machine data preserved; not spreadsheet sanitization\nPASS CSV_UNSUPPORTED_ID_CODE_POINT\nPASS CSV_UNSUPPORTED_ID_CODE_POINT\nPASS CSV_UNSUPPORTED_ID_CODE_POINT\nPASS CSV_UNSUPPORTED_ID_CODE_POINT\nPASS Predicate once per occurrence\nPASS Filtered duplicate rows\nPASS Input list unchanged\nPASS Earlier result independent of list mutation\nPASS MISSING_CSV_SOURCE\nPASS MISSING_CSV_RULE\nPASS NullPointerException\nPASS Null input rejected before predicate\nPASS RULE_FAILED\nPASS CSV_UNSUPPORTED_ID_CODE_POINT\nPASS Excluded unsupported ID not serialized\nPASS Later export independent of failure\nPASS Ordinary accepted manifest exact CSV\nPASS Selected manifest exact CSV\nPASS Ordinary registry unchanged\nPASS Boundary metadata exact rows\nPASS Boundary registry unchanged\n39 checks passed\n=== com.atsj.survey.service.CsvFilePublisherTest ===\nPASS Absolute normalized result\nPASS CREATE publishes regular file\nPASS Exact UTF-8 bytes without BOM\nPASS Unicode and CRLF round trip\nPASS CREATE clears temporary name\nPASS CREATE rejects existing file (FileAlreadyExistsException)\nPASS CREATE collision preserves prior bytes\nPASS CREATE collision clears temporary name\nPASS Explicit REPLACE replaces all bytes\nPASS REPLACE clears temporary name\nPASS REPLACE can publish absent target\nPASS Missing parent rejected (NoSuchFileException)\nPASS No implicit directory creation\nPASS CREATE rejects existing directory (FileAlreadyExistsException)\nPASS Directory retained after rejection\nPASS REPLACE cannot overwrite directory with staged file (FileSystemException)\nPASS Directory retained after failed replacement\nPASS Failed publication clears temporary name\nPASS Malformed UTF-16 fails UTF-8 staging (UnmappableCharacterException)\nPASS Encoding failure preserves existing destination\nPASS Encoding failure prevents new publication (UnmappableCharacterException)\nPASS Failed encoding leaves no destination\nPASS Encoding failure clears staging names\nPASS Null path rejected (NullPointerException)\nPASS Null text rejected (NullPointerException)\nPASS Null mode rejected (NullPointerException)\nPASS Root rejected as output filename (IllegalArgumentException)\nPASS Isolated test directory cleaned\n28 checks passed\n=== com.atsj.survey.service.StreamingSurveyCsvTest ===\nPASS Exact legacy parity with multiline Unicode and duplicate\nPASS Predicate once per snapshot occurrence\nPASS Incremental writes not one export-sized write\nPASS Caller owns flush and close\nPASS Filtered header-only output\nPASS Null source rejected (IllegalArgumentException)\nPASS Null predicate rejected (IllegalArgumentException)\nPASS Null writer rejected (NullPointerException)\nPASS Null entry rejected before write (NullPointerException)\nPASS Invalid input produces no writes\nPASS Mid-record I/O failure propagates (IOException)\nPASS Direct writer may contain partial output\nPASS Direct writer remains caller-owned on failure\nPASS Try-with-resources retains primary body failure\nPASS Close failure becomes suppressed\nPASS Flush failure preserved during close\nPASS Nested close failure preserved\nPASS Closed staging file exact UTF-8 bytes\nPASS CREATE collision rejected (FileAlreadyExistsException)\nPASS Collision preserves complete prior export\nPASS Partial staged write failure propagated (IOException)\nPASS Failed staged write preserves previous export\nPASS Malformed UTF-16 fails when owned writer closes (MalformedInputException)\nPASS Close failure prevents replacement\nPASS Predicate failure prevents new output (IllegalStateException)\nPASS No partial file after rejected predicate\nPASS Explicit replacement writes header-only file\nPASS No staging leak after success or failure\nPASS Isolated test directory cleaned\n29 checks passed\n=== AcceptedSurveyTest ===\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\n=== BatchSubmissionTest ===\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\n=== FullSurveyBatchTest ===\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\n=== RoutePolicyTest ===\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\n=== SubmissionTest ===\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\n=== SurveyBatchTest ===\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\n=== SurveyValidationTest ===\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\n=== TypedSubmissionTest ===\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nAll configured test entry points completed successfully.\nmkdir -p build/dist\njava -m jdk.jartool/sun.tools.jar.Main --create --file \"build/dist/atsj-manifest.jar\" --main-class \"com.atsj.survey.cli.ManifestImportDemo\" -C build/packaged/main .\nPackaged build/dist/atsj-manifest.jar"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D037-A18": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Line 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OrderedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Natural IDs=[SUR-1601, SUR-1602, SUR-1603, SUR-తెలుగు]\nImage-ranked top=[SUR-1601, SUR-1602] Next=2\nImage-ranked rest=[SUR-తెలుగు, SUR-1603]\nByte-ranked IDs=[SUR-1601, SUR-1602, SUR-తెలుగు, SUR-1603]\nOriginal order=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.FilteredReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "AND IDs=[SUR-1602, SUR-1601]\nOR IDs=[SUR-1602, SUR-1601, SUR-తెలుగు]\nNOT IDs=[SUR-1603, SUR-తెలుగు]\nPrefix IDs=[SUR-తెలుగు]\nFiltered ranked first=[SUR-1601] Total=2 Next=1\nFiltered ranked second=[SUR-1602] Has next=false\nEmpty total=0\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.StreamReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Stream ranked IDs=[SUR-1601, SUR-1602]\nPage one=[SUR-1601] Total=2 Next=1\nPage two=[SUR-1602] Has next=false\nTop ID=[SUR-1601]\nFirst encountered=SUR-1602\nMissing match=<none>\nLoop parity=true\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.NumericReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "All Surveys=4 Images=37 Bytes=370\nAll Min=3 Max=20 AvgImages=9.25\nAll MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nFiltered Surveys=2 Images=30 Bytes=300\nFiltered Min=10 Max=20 AvgImages=15.00\nFiltered MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nEmpty Surveys=0 Images=0 Bytes=0\nEmpty Min=<none> Max=<none> AvgImages=<none>\nEmpty MeanSurveyBytesPerImage=<none> WeightedBytesPerImage=<none>\nLoop parity=true\nRegistry unchanged=true Surveys=4"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.GroupedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "SMALL Surveys=2 Images=7 Bytes=70\nMEDIUM Surveys=1 Images=10 Bytes=100\nLARGE Surveys=1 Images=20 Bytes=200\nAtLeast10=false Surveys=2 Images=7 Bytes=70\nAtLeast10=true Surveys=2 Images=30 Bytes=300\nFiltered bands=[MEDIUM, LARGE]\nEmpty=false Surveys=0 Images=0 Bytes=0\nEmpty=true Surveys=0 Images=0 Bytes=0\nGroup parity=true\nPartition parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.MapReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Index keys=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nSUR-1602 images=10\nMissing ID=null\nSMALL representative=SUR-తెలుగు\nMEDIUM representative=SUR-1602\nLARGE representative=SUR-1601\nSMALL IDs=[SUR-1603, SUR-తెలుగు]\nMEDIUM IDs=[SUR-1602]\nLARGE IDs=[SUR-1601]\nIndex parity=true\nGrouped ID count=4\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OptionalReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Preferred present=true\nSelected ID=SUR-1601\nSelected images=20\nFirst eligible ID=SUR-1601\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RecordReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Selected=SurveyReviewValue[id=SUR-1601, images=20, bytes=200]\nRanked IDs=[SUR-1601]\nFirst ranked=SUR-1601\nReport size=1\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OutcomeReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Outcome=FALLBACK id=SUR-1601 images=20 bytes=200\nOptional parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.TimestampReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15 2026-11-01T06:30:00Z America/Chicago"
    ],
    [
      "output",
      "Outcome=FALLBACK id=SUR-1601 images=20 bytes=200\nReviewedAt=2026-11-01T06:30:00Z\nDisplay=2026-11-01T01:30-05:00[America/Chicago]\nInstant round trip=true\nOutcome parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.TimeWindowReviewDemo packaged/fixtures/manifest/mixed.tsv 2026-11-01 America/Chicago"
    ],
    [
      "output",
      "Report date=2026-11-01 zone=America/Chicago\nWindow UTC=[2026-11-01T05:00:00Z, 2026-11-02T06:00:00Z)\nElapsed=PT25H\nFixture reviews=4 matched=2\n2026-11-01T05:00:00Z FALLBACK id=SUR-1601 images=20 bytes=200\n2026-11-02T05:59:59.999999999Z NO_ELIGIBLE preferred=SUR-1602 fallback=SUR-1601\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.CostEstimateDemo packaged/fixtures/manifest/mixed.tsv 0.015 0.125"
    ],
    [
      "output",
      "Illustrative rates USD/image=0.015000 USD/decimal GB=0.125000\nAccepted surveys=4\nExact image cost=0.555000\nExact storage cost=0.000000046250000\nExact estimate=0.555000046250000\nRounded estimate USD=0.56\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ProcessingReferenceDemo packaged/fixtures/manifest/mixed.tsv SUR-తెలుగు PR-20261216-000042"
    ],
    [
      "output",
      "Draft reference=PR-20261216-000042\nReference date=2026-12-16 sequence=42\nSurvey=SUR-తెలుగు images=4 bytes=40\nDraft only; no job scheduled\nRegistry unchanged=true size=4"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ExactInventoryDemo packaged/fixtures/manifest/large-totals.tsv"
    ],
    [
      "output",
      "Exact surveys=2\nExact images=4294967294\nExact bytes=18446744073709551614\nLegacy exact byte conversion rejected: BigInteger out of long range\nPrior checked-long report rejected: long overflow\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.InventoryTextReportDemo packaged/fixtures/manifest/large-totals.tsv 0"
    ],
    [
      "output",
      "INVENTORY REPORT\nrow id=\"SUR-LARGE-A\" images=2147483647 bytes=9223372036854775807\nrow id=\"SUR-LARGE-B\" images=2147483647 bytes=9223372036854775807\nTOTAL surveys=2 images=4294967294 bytes=18446744073709551614\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "mkdir -p build/csv-exports"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.InventoryCsvExportDemo packaged/fixtures/manifest/large-totals.tsv 0 > build/csv-exports/jar-big.csv"
    ],
    [
      "output",
      "Registry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-035/setup/verify-csv.py big build/csv-exports/jar-big.csv"
    ],
    [
      "output",
      "big: 109 UTF-8 bytes; 2 data records; all 3 fields per record\n[\"id\", \"images\", \"bytes\"]\n[\"SUR-LARGE-A\", \"2147483647\", \"9223372036854775807\"]\n[\"SUR-LARGE-B\", \"2147483647\", \"9223372036854775807\"]\nVerified images=4294967294 bytes=18446744073709551614\nPASS independent CSV round trip"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "mkdir -p build/published"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.InventoryCsvFileDemo packaged/fixtures/manifest/mixed.tsv 0 build/published/jar.csv CREATE"
    ],
    [
      "output",
      "Mode=CREATE; output=jar.csv; bytes=103\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-035/setup/verify-csv.py mixed build/published/jar.csv"
    ],
    [
      "output",
      "mixed: 103 UTF-8 bytes; 4 data records; all 3 fields per record\n[\"id\", \"images\", \"bytes\"]\n[\"SUR-1602\", \"10\", \"100\"]\n[\"SUR-1601\", \"20\", \"200\"]\n[\"SUR-1603\", \"3\", \"30\"]\n[\"SUR-తెలుగు\", \"4\", \"40\"]\nVerified images=37 bytes=370\nPASS independent CSV round trip"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "mkdir -p build/streamed"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.InventoryStreamingCsvDemo packaged/fixtures/manifest/mixed.tsv 0 build/streamed/jar.csv CREATE"
    ],
    [
      "output",
      "Mode=CREATE; output=jar.csv; bytes=103\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-035/setup/verify-csv.py mixed build/streamed/jar.csv"
    ],
    [
      "output",
      "mixed: 103 UTF-8 bytes; 4 data records; all 3 fields per record\n[\"id\", \"images\", \"bytes\"]\n[\"SUR-1602\", \"10\", \"100\"]\n[\"SUR-1601\", \"20\", \"200\"]\n[\"SUR-1603\", \"3\", \"30\"]\n[\"SUR-తెలుగు\", \"4\", \"40\"]\nVerified images=37 bytes=370\nPASS independent CSV round trip"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "sh ../day-018/setup/11-verify-archive.sh"
    ],
    [
      "output",
      "Artifact exists and is nonempty\ncom/atsj/survey/cli/ManifestImportDemo.class\nMain-Class: com.atsj.survey.cli.ManifestImportDemo\nExact production class set: 90\nNo extra non-class payload (no Java source or TSV fixture)"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D038-A03": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "mkdir -p build/zip-probes build/zip-exports"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -d build/zip-probes packaged/fixtures/zipcsv/UnfinishedZipProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/zip-probes UnfinishedZipProbe build/zip-exports/unfinished.zip"
    ],
    [
      "output",
      "Bytes before central directory=78\nCannot read unfinished archive: zip END header not found\nAfter ZIP closure entries=1\nException in thread \"main\" java.lang.AssertionError: ZIP entry closed but central directory not finished\n\tat UnfinishedZipProbe.main(UnfinishedZipProbe.java:21)\nCaused by: java.util.zip.ZipException: zip END header not found\n\tat java.base/java.util.zip.ZipFile$Source.findEND(ZipFile.java:1649)\n\tat java.base/java.util.zip.ZipFile$Source.initCEN(ZipFile.java:1657)\n\tat java.base/java.util.zip.ZipFile$Source.<init>(ZipFile.java:1495)\n\tat java.base/java.util.zip.ZipFile$Source.get(ZipFile.java:1458)\n\tat java.base/java.util.zip.ZipFile$CleanableResource.<init>(ZipFile.java:724)\n\tat java.base/java.util.zip.ZipFile.<init>(ZipFile.java:251)\n\tat java.base/java.util.zip.ZipFile.<init>(ZipFile.java:180)\n\tat java.base/java.util.zip.ZipFile.<init>(ZipFile.java:194)\n\tat UnfinishedZipProbe.main(UnfinishedZipProbe.java:17)"
    ],
    [
      "note",
      "Exit code: 1"
    ]
  ],
  "D038-A08": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/ZipCsvPublisher.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/zip-probes packaged/fixtures/zipcsv/FinishedZipProbe.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/zip-probes FinishedZipProbe build/zip-exports/finished.zip"
    ],
    [
      "output",
      "Closed archive bytes=159\nEntry=inventory.csv; uncompressed bytes=17\nPASS complete central directory"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-038/setup/verify-zip.py empty build/zip-exports/finished.zip"
    ],
    [
      "output",
      "ZIP entries=1; method=DEFLATED; archive=159 bytes; compressed entry=19; uncompressed entry=17\nCRC32=39eb5b1d\n[\"id\", \"images\", \"bytes\"]\nPASS independent ZIP and CSV verification"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D038-A10": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/cli/InventoryZipExportDemo.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.InventoryZipExportDemo packaged/fixtures/manifest/mixed.tsv 0 build/zip-exports/mixed.zip CREATE"
    ],
    [
      "output",
      "Mode=CREATE; archive=mixed.zip; entry=inventory.csv; archive bytes=218\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.InventoryCsvExportDemo packaged/fixtures/manifest/mixed.tsv 0 > build/zip-exports/legacy.csv"
    ],
    [
      "output",
      "Registry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-038/setup/verify-zip.py mixed build/zip-exports/mixed.zip build/zip-exports/legacy.csv"
    ],
    [
      "output",
      "ZIP entries=1; method=DEFLATED; archive=218 bytes; compressed entry=78; uncompressed entry=103\nCRC32=94e2a0c1\n[\"id\", \"images\", \"bytes\"]\n[\"SUR-1602\", \"10\", \"100\"]\n[\"SUR-1601\", \"20\", \"200\"]\n[\"SUR-1603\", \"3\", \"30\"]\n[\"SUR-తెలుగు\", \"4\", \"40\"]\nPASS decompressed CSV byte parity\nPASS independent ZIP and CSV verification"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.InventoryZipExportDemo packaged/fixtures/manifest/large-totals.tsv 0 build/zip-exports/big.zip CREATE"
    ],
    [
      "output",
      "Mode=CREATE; archive=big.zip; entry=inventory.csv; archive bytes=208\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-038/setup/verify-zip.py big build/zip-exports/big.zip"
    ],
    [
      "output",
      "ZIP entries=1; method=DEFLATED; archive=208 bytes; compressed entry=68; uncompressed entry=109\nCRC32=7cb28f12\n[\"id\", \"images\", \"bytes\"]\n[\"SUR-LARGE-A\", \"2147483647\", \"9223372036854775807\"]\n[\"SUR-LARGE-B\", \"2147483647\", \"9223372036854775807\"]\nPASS independent ZIP and CSV verification"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D038-A11": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.InventoryZipExportDemo packaged/fixtures/manifest/mixed.tsv 5 build/zip-exports/mixed.zip REPLACE"
    ],
    [
      "output",
      "Mode=REPLACE; archive=mixed.zip; entry=inventory.csv; archive bytes=184\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-038/setup/verify-zip.py filtered build/zip-exports/mixed.zip"
    ],
    [
      "output",
      "ZIP entries=1; method=DEFLATED; archive=184 bytes; compressed entry=44; uncompressed entry=55\nCRC32=8692a26e\n[\"id\", \"images\", \"bytes\"]\n[\"SUR-1602\", \"10\", \"100\"]\n[\"SUR-1601\", \"20\", \"200\"]\nPASS independent ZIP and CSV verification"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/packaged/main com.atsj.survey.cli.InventoryZipExportDemo packaged/fixtures/manifest/mixed.tsv 100 build/zip-exports/empty.zip CREATE"
    ],
    [
      "output",
      "Mode=CREATE; archive=empty.zip; entry=inventory.csv; archive bytes=159\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-038/setup/verify-zip.py empty build/zip-exports/empty.zip"
    ],
    [
      "output",
      "ZIP entries=1; method=DEFLATED; archive=159 bytes; compressed entry=19; uncompressed entry=17\nCRC32=39eb5b1d\n[\"id\", \"images\", \"bytes\"]\nPASS independent ZIP and CSV verification"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D038-A15": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/test packaged/src/test/java/com/atsj/survey/service/ZipCsvPublisherTest.java"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/packaged/main:build/packaged/test com.atsj.survey.service.ZipCsvPublisherTest"
    ],
    [
      "output",
      "PASS Normalized archive path\nPASS Predicate once per occurrence\nPASS Exactly one archive entry\nPASS Fixed entry filename\nPASS DEFLATED compression method\nPASS Uncompressed entry size matches data\nPASS CRC matches decompressed bytes\nPASS Exact decompressed CSV parity including duplicates and multiline Unicode\nPASS CREATE rejects archive collision (FileAlreadyExistsException)\nPASS Collision preserves complete archive bytes\nPASS Exactly one archive entry\nPASS Fixed entry filename\nPASS DEFLATED compression method\nPASS Uncompressed entry size matches data\nPASS CRC matches decompressed bytes\nPASS REPLACE header-only archive\nPASS Failed entry write propagates (IOException)\nPASS Entry failure preserves previous archive\nPASS UTF-8 encoder reports malformed content (MalformedInputException)\nPASS Encoder close failure preserves archive\nPASS Predicate failure propagates (IllegalStateException)\nPASS Failed predicate leaves no new ZIP\nPASS Invalid identifier rejects ZIP content (IllegalArgumentException)\nPASS Invalid content leaves no ZIP\nPASS Temporary staging names cleaned\nPASS Isolated test directory removed\n26 checks passed"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D038-A17": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "make package JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAR='java -m jdk.jartool/sun.tools.jar.Main'"
    ],
    [
      "output",
      "rm -rf build\nmkdir -p build/packaged/main build/packaged/test build/historical\nCompiling 85 packaged production sources\nCompiling 27 packaged test sources\nCompiling 45 historical sources\n=== com.atsj.survey.service.ManifestImportTest ===\nPASS ID preserved; numeric whitespace stripped\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_COLUMN_COUNT\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_NUMERIC_FIELD\nPASS parser rejects INVALID_ID\nPASS parser rejects INVALID_COUNT\nPASS parser rejects INVALID_BYTES\nPASS parser rejects INVALID_LATITUDE\nPASS parser rejects INVALID_LONGITUDE\nPASS mixed summary counts\nPASS physical line numbers include header\nPASS duplicate row rejected\nPASS trailing field correctly classified\nPASS blank physical row rejected\nPASS duplicate never overwrites accepted value\nPASS accepted records retain input order\nPASS UTF-8 ID decoded\nPASS inventory includes accepted records only\nPASS immutable outcome list\nPASS repeat import is insert-only\nPASS header-only manifest\nPASS bad header fails before writes\nPASS empty file must have header\nPASS missing file propagates IOException without writes\nPASS invalid UTF-8 propagates file-level IOException\nPASS null path rejected\nPASS null dependency rejected\nPASS late read failure propagates\nPASS successful earlier write remains after I/O failure\nPASS borrowed reader not closed by importer\nPASS try-with-resources owner closes reader after failure\n33 checks passed\n=== com.atsj.survey.service.ManifestParserProbe ===\nTrailing empty longitude code: INVALID_NUMERIC_FIELD\nNumeric cause preserved: true\n=== com.atsj.survey.service.SurveyInterfaceTest ===\nPASS empty store through interface\nPASS empty inventory reports zero\nPASS register through interface\nPASS exact ID lookup through interface\nPASS real inventory sum\nPASS interface preserves insert-only rule\nPASS interface accepts existing correction\nPASS existing report reads fresh snapshot after update\nPASS updated value and same size\nPASS old snapshot retains old value\nPASS first-registration order retained\nPASS missing correction does not insert\nPASS rejected change leaves inventory intact\nPASS constructor does not read data\nPASS report accepts a different snapshot implementation\nPASS one snapshot per report invocation\nPASS second invocation takes a fresh snapshot\nPASS empty read-only source\nPASS long total avoids int overflow\nPASS null dependency rejected\n20 checks passed\n=== com.atsj.survey.service.SurveyUpdateEqualityTest ===\nPASS register still refuses duplicate\nPASS duplicate retains original reference\nPASS explicit existing update succeeds\nPASS replacement stored by exact ID\nPASS update maintains size\nPASS update preserves insertion order\nPASS old snapshot keeps old value\nPASS missing update refused\nPASS missing update does not insert\nPASS case-sensitive update\nPASS null replacement rejected\nPASS distinct references equal by value\nPASS reflexive\nPASS symmetric\nPASS transitive\nPASS consistent immutable comparison\nPASS not equal to null\nPASS not equal to another type\nPASS same ID with changed metadata is unequal\nPASS ID participates in equality\nPASS count participates in equality\nPASS bytes participate in equality\nPASS latitude participates in equality\nPASS longitude participates in equality\nPASS signed zero is distinct\nPASS equal values have equal hashes\nPASS hash stable for immutable value\nPASS HashSet deduplicates equal values\nPASS HashSet keeps changed metadata\nPASS HashMap finds equal value key\nPASS different metadata is a different value key\nPASS registry identity remains ID based\n32 checks passed\n=== com.atsj.survey.service.SurveyRegistryTest ===\nPASS empty registry\nPASS first registration\nPASS second registration\nPASS duplicate refused by ID value\nPASS duplicate leaves size unchanged\nPASS original reference retained\nPASS original metadata retained\nPASS missing valid ID\nPASS case-sensitive lookup\nPASS no silent trimming\nPASS separate registry instance\nPASS null survey rejected\nPASS invalid lookup ID: null\nPASS invalid lookup ID: \nPASS invalid lookup ID:  \nPASS insertion order not sorted\nPASS registration after rejected inputs\nPASS snapshot independent of later additions\nPASS new snapshot includes third survey\nPASS snapshot mutation refused\nPASS failed mutation leaves state unchanged\n21 checks passed\n=== com.atsj.survey.service.RoutingServiceTest ===\nPASS manual review\nPASS import bulk\nPASS partner check\nPASS import 99 normal\nPASS import 100 high\nPASS partner normal\nPASS manual normal\nPASS survey identity\nPASS internal policy accessible in service package\nPASS missing submission\nPASS invalid record rejected before routing\n11 checks passed\n=== com.atsj.survey.service.ExternalIntakeServiceTest ===\nPASS survey identity\nPASS import route\nPASS inclusive threshold\nPASS manual route\nPASS partner route\nPASS UNKNOWN_SOURCE\nPASS parser cause retained\nPASS original enum cause retained\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS no invented cause for status rejection\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS UNKNOWN_SOURCE\nPASS valid request after rejection\n19 checks passed\n=== com.atsj.survey.service.PageTest ===\nPASS first page order\nPASS first page metadata\nPASS first page next offset\nPASS partial final page\nPASS final page boundary\nPASS offset at total\nPASS empty source\nPASS overflow-safe large limit\nPASS INVALID_PAGE_OFFSET offset=-1 limit=2\nPASS INVALID_PAGE_OFFSET offset=5 limit=2\nPASS INVALID_PAGE_LIMIT offset=0 limit=0\nPASS INVALID_PAGE_LIMIT offset=0 limit=-1\nPASS MISSING_PAGE_SOURCE offset=0 limit=1\nPASS source mutation does not alter page\nPASS immutable page items\nPASS selected null element rejected\nPASS null outside selected slice not scanned\nPASS producer wildcard and typed reads\nPASS accepted survey page\nPASS row outcome page\nPASS review does not mutate registry\n21 checks passed\n=== com.atsj.survey.service.OrderedViewsTest ===\nPASS natural comparable order and duplicates\nPASS original source not sorted\nPASS explicit comparator overrides natural order\nPASS equal comparison preserves stable source order\nPASS inherited supertype comparable bound\nPASS supertype comparator consumes subtype values\nPASS empty source\nPASS single element\nPASS MISSING_REVIEW_SOURCE\nPASS MISSING_REVIEW_COMPARATOR\nPASS null element rejected before sort\nPASS sorted result immutable\nPASS source mutation does not change sorted snapshot\nPASS image descending and ID tie-break\nPASS ascending ID on equal image count\nPASS large byte counts descending\nPASS large-byte sign symmetry\nPASS ascending ID on equal bytes\nPASS comparison equality not object equality\nPASS zero comparison retains distinct entries\nPASS representative transitivity\nPASS actual manifest image order\nPASS sort before paginate\nPASS registry insertion order unchanged\nPASS registry values unchanged\nPASS actual fixture byte ranking\n26 checks passed\n=== com.atsj.survey.service.FilteredViewsTest ===\nPASS consumer predicate, encounter order and duplicates\nPASS source unchanged\nPASS shallow snapshot independent of source edit\nPASS immutable result\nPASS empty source\nPASS none match\nPASS all match\nPASS MISSING_FILTER_SOURCE\nPASS MISSING_FILTER_RULE\nPASS null element rejected before callbacks\nPASS rule evaluated once per item in encounter order\nPASS callback failure propagates\nPASS lambda and anonymous class same result\nPASS Comparable is also a functional interface\nPASS inclusive image minimum\nPASS inclusive byte minimum\nPASS zero minima valid\nPASS long boundary\nPASS NEGATIVE_IMAGE_MINIMUM\nPASS NEGATIVE_BYTE_MINIMUM\nPASS EMPTY_ID_PREFIX\nPASS EMPTY_ID_PREFIX\nPASS exact UTF-8 case-sensitive prefix\nPASS AND requires both rules\nPASS OR admits either rule\nPASS NOT complements composite\nPASS AND skips right on false\nPASS OR skips right on true\nPASS AND evaluates right on true\nPASS OR evaluates right on false\nPASS factory captures original parameter value\nPASS actual manifest preserves matching encounter order\nPASS filter then sort then paginate\nPASS second page exhausts matching total\nPASS empty filtered page\nPASS registry unchanged\n36 checks passed\n=== com.atsj.survey.service.SurveyStreamReviewTest ===\nPASS global filter-sort and duplicate preservation\nPASS stream and loop parity\nPASS source unchanged\nPASS unmodifiable stream list\nPASS result unaffected by later source replacement\nPASS sort before limit and map ID\nPASS zero preview limit\nPASS oversized preview retains all matches\nPASS alternate byte ranking\nPASS consumer variance and stable equal keys\nPASS empty ranked source\nPASS empty preview\nPASS first encounter not highest ranked\nPASS no match Optional empty\nPASS empty source fallback\nPASS findFirst short-circuits before later element\nPASS independent fresh pipelines\nPASS MISSING_STREAM_SOURCE\nPASS MISSING_STREAM_RULE\nPASS MISSING_STREAM_ORDER\nPASS NEGATIVE_STREAM_LIMIT\nPASS snapshot rejects null before short circuit\nPASS callback failure propagates\nPASS filter even then double\nPASS natural ascending stream sort\nPASS descending top three\nPASS actual manifest loop parity\nPASS actual ranked page total\nPASS actual second page\nPASS actual top ID projection\nPASS actual first matching ID\nPASS actual Unicode ID projection\nPASS actual empty ranked page\nPASS registry unchanged\n34 checks passed\n=== com.atsj.survey.service.SurveyNumericReviewTest ===\nPASS record count not image count\nPASS exact image total\nPASS exact byte total\nPASS minimum image count\nPASS maximum image count\nPASS average images per survey\nPASS unweighted mean per-survey ratio\nPASS weighted mean bytes per image\nPASS predicate applied once per record in encounter order\nPASS source unchanged\nPASS summary survives source changes\nPASS filter before reductions\nPASS one match extrema\nPASS single record average\nPASS duplicate occurrences counted\nPASS consumer variance\nPASS zero identities for no matches\nPASS empty extrema not zero\nPASS empty averages not fabricated\nPASS empty input\nPASS valid zero bytes differs from absence\nPASS widen image counts before addition\nPASS exact long upper boundary\nPASS int maximum remains representable\nPASS primitive average over widened sum\nPASS long byte overflow rejected\nPASS MISSING_NUMERIC_SOURCE\nPASS MISSING_NUMERIC_RULE\nPASS null entry rejected before predicate\nPASS callback exception propagated\nPASS int sum wrap demonstration\nPASS long sum wrap demonstration\nPASS practice exact whole sum\nPASS practice odd sum\nPASS practice even sum\nPASS practice odd square sum\nPASS actual full manifest totals\nPASS actual selected totals\nPASS actual selected extrema and average\nPASS actual byte averages\nPASS actual registry and old report unchanged\n41 checks passed\n=== com.atsj.survey.service.SurveyGroupedReviewTest ===\nPASS 9 is small\nPASS 10 is medium\nPASS 19 is medium\nPASS 20 is large\nPASS enum declaration order not encounter order\nPASS small totals\nPASS medium totals\nPASS large totals\nPASS group unweighted ratio\nPASS group weighted ratio\nPASS one filter visit per occurrence\nPASS source unchanged\nPASS summary independent of later source change\nPASS group result immutable\nPASS no matching groups\nPASS empty source has no bands\nPASS missing small key after filtering\nPASS duplicate occurrences retained\nPASS both keys in explicit order\nPASS false retains rejected records\nPASS true retains matching records\nPASS partition predicate once per occurrence\nPASS partition immutable\nPASS empty partition has both zero summaries\nPASS empty partition optional metrics absent\nPASS all match still has false key\nPASS none match still has true key\nPASS predicate supertype accepted\nPASS overflow within band rejected\nPASS overflow within partition rejected\nPASS separate representable groups even when global byte total overflows\nPASS null grouping source rejected\nPASS null partition predicate rejected\nPASS null entry rejected\nPASS no callback before snapshot validation\nPASS partition callback exception propagated\nPASS toMap rejects colliding keys\nPASS group words by length without dropping values\nPASS downstream counting counts elements in each key\nPASS manifest small\nPASS manifest medium\nPASS manifest large\nPASS manifest below threshold\nPASS manifest at or above threshold\nPASS registry and old inventory unchanged\n45 checks passed\n=== com.atsj.survey.service.SurveyMapReviewTest ===\nPASS index preserves encountered keys\nPASS index retains original immutable value\nPASS identifier lookup is exact\nPASS absent ID\nPASS empty index\nPASS index immutable\nPASS index leaves source unchanged\nPASS index owns its mapping snapshot\nPASS identical duplicate rejected\nPASS conflicting duplicate diagnostic\nPASS representatives use enum order\nPASS larger count wins, first tie retained\nPASS reverse tie retains new first\nPASS smaller later candidate cannot replace winner\nPASS other bands unaffected\nPASS absent bands not manufactured\nPASS empty representatives\nPASS representative map immutable\nPASS representatives leave source unchanged\nPASS representatives own snapshot\nPASS group keys in enum order\nPASS nested IDs preserve order and repetitions\nPASS other band projected\nPASS absent band omitted\nPASS empty grouped map\nPASS outer group map immutable\nPASS nested list immutable\nPASS grouping leaves source unchanged\nPASS grouped IDs own snapshot\nPASS null index source rejected\nPASS null representative source rejected\nPASS null grouped source rejected\nPASS null index element rejected\nPASS null representative element rejected\nPASS null group element rejected\nPASS manifest index parity\nPASS accepted first duplicate remains\nPASS manifest small representative\nPASS manifest medium representative\nPASS manifest large representative\nPASS manifest small IDs retain both records\nPASS grouped ID count equals accepted count\nPASS registry unchanged\n43 checks passed\n=== com.atsj.survey.service.SurveyOptionalReviewTest ===\nPASS present survey wraps original value\nPASS exact case-sensitive absent lookup\nPASS missing survey returns empty\nPASS legacy null API unchanged\nPASS required existing survey\nPASS required lookup reports named missing error\nPASS of rejects null\nPASS ofNullable turns null into empty\nPASS unchecked empty get fails\nPASS eligible preferred wins\nPASS fallback lookup and predicate remain lazy\nPASS missing preferred uses fallback\nPASS empty preferred skips predicate\nPASS ineligible preferred uses eligible fallback\nPASS fallback read after preferred rejection\nPASS both ineligible gives empty\nPASS both missing gives empty\nPASS same ineligible ID gives empty\nPASS same ID evaluated once\nPASS selection does not mutate registry\nPASS missing store rejected\nPASS blank ID rejected\nPASS null ID rejected\nPASS invalid fallback rejected even when primary present\nPASS null filter rejected\nPASS null choice filter rejected\nPASS invalid requests do not read store\nPASS store failure propagates without fallback\nPASS predicate failure propagates without fallback\nPASS orElse evaluates argument eagerly\nPASS orElseGet skips present fallback\nPASS orElseGet evaluates empty fallback once\nPASS map transforms present value\nPASS map skips empty value\nPASS filter skips empty value\nPASS map null result becomes empty\nPASS flatMap composes optional result\nPASS flatMap callback must return Optional\nPASS manifest preferred choice\nPASS manifest fallback choice\nPASS manifest no eligible selection\nPASS stream ID flatMaps to survey\nPASS empty stream selection remains empty\nPASS manifest registry unchanged\n44 checks passed\n=== com.atsj.survey.service.SurveyRecordReviewTest ===\nPASS record component accessors\nPASS distinct references with equal record values\nPASS equal records have equal hash\nPASS ID participates in value equality\nPASS images participate in value equality\nPASS bytes participate in value equality\nPASS equal values deduplicate in hash set\nPASS generated display names and values\nPASS domain projection matches direct value\nPASS projection equality deliberately excludes coordinates\nPASS zero bytes are permitted\nPASS null ID rejected\nPASS blank ID rejected\nPASS zero images rejected\nPASS negative images rejected\nPASS negative bytes rejected\nPASS null domain projection rejected\nPASS constructor copies mutable input\nPASS ID projection retains order\nPASS size and first value\nPASS record hash remains stable after source mutation\nPASS report equality follows ordered component list\nPASS reversed order is a different report\nPASS record list accessor immutable\nPASS derived ID list immutable\nPASS null component list rejected\nPASS null element rejected\nPASS empty report is valid\nPASS empty report has no first value\nPASS eligible preferred mapped\nPASS fallback mapped\nPASS empty selection preserved\nPASS invalid fallback still fails\nPASS rule failure does not become absence\nPASS ranking preserves existing deterministic ties\nPASS projection parity with existing ranking\nPASS review reads do not write registry\nPASS old report remains stable after actual registry update\nPASS fresh selection sees explicit registry update\nPASS no matches returns empty report\nPASS null source rejected by existing stream contract\nPASS null rule rejected by existing stream contract\nPASS null order rejected by existing stream contract\nPASS mixed manifest preferred typed value\nPASS mixed manifest fallback typed value\nPASS mixed manifest ranked IDs\nPASS mixed manifest empty report\nPASS real manifest registry unchanged\n48 checks passed\n=== com.atsj.survey.service.SurveyOutcomeReviewTest ===\nPASS instanceof binding obtains typed preferred payload\nPASS fallback carries same value type\nPASS empty outcome preserves both input IDs\nPASS variant equality uses record values\nPASS equal payloads with different variants are distinct\nPASS preferred dispatch extracts nested components\nPASS fallback dispatch extracts nested components\nPASS empty dispatch extracts both IDs\nPASS preferred optional bridge\nPASS fallback optional bridge\nPASS empty optional bridge\nPASS preferred rejects null value\nPASS fallback rejects null value\nPASS empty result rejects null preferred\nPASS empty result rejects blank fallback\nPASS formatter rejects null outcome explicitly\nPASS bridge rejects null outcome\nPASS preferred selected when eligible\nPASS preferred selection does not read or evaluate fallback\nPASS missing preferred uses typed fallback\nPASS missing preferred skips rule and reads fallback once\nPASS ineligible preferred classified as fallback\nPASS ineligible preferred and fallback read once each\nPASS both ineligible produce explicit empty variant\nPASS empty result preserves fallback lookup order\nPASS same eligible ID uses preferred variant\nPASS same selected ID read once\nPASS same absent ID produces empty variant\nPASS same missing ID read once\nPASS ID matching remains case sensitive\nPASS typed selection never writes registry\nPASS missing store rejected\nPASS invalid preferred rejected\nPASS invalid fallback rejected before preferred read\nPASS null rule rejected\nPASS all invalid requests rejected before any store read\nPASS store failure propagates unchanged without fallback\nPASS rule failure propagates unchanged without fallback\nPASS real manifest optional parity at 10\nPASS real manifest typed variant at 10\nPASS real manifest optional parity at 15\nPASS real manifest typed variant at 15\nPASS real manifest optional parity at 21\nPASS real manifest typed variant at 21\nPASS real manifest registry unchanged\nPASS header-only manifest produces explicit empty variant\n46 checks passed\n=== com.atsj.survey.service.SurveyTimestampReviewTest ===\nPASS record equality includes outcome and instant\nPASS different instants remain distinct\nPASS canonical first UTC timestamp\nPASS canonical second UTC timestamp\nPASS ISO instant text round trip\nPASS overlap has identical local date and time\nPASS first overlap offset\nPASS second overlap offset\nPASS first zoned conversion preserves instant\nPASS second zoned conversion preserves instant\nPASS explicit UTC presentation\nPASS timeline order independent of local time\nPASS null outcome rejected\nPASS null timestamp rejected\nPASS null display zone rejected\nPASS null clock rejected\nPASS preferred wrapped without changing outcome\nPASS clock result retained\nPASS one capture after preferred selection\nPASS fallback wrapped\nPASS one capture after fallback selection\nPASS normal no-selection timestamped\nPASS one capture after no selection\nPASS same ID read once and stamped once\nPASS invalid fallback rejected\nPASS invalid request never reads clock or store\nPASS store failure propagates without clock\nPASS rule failure propagates without clock\nPASS clock failure propagates without fallback\nPASS timestamped reviews never write registry\nPASS real manifest outcome parity 10\nPASS clock zone does not alter timestamp 10\nPASS deterministic capture 10\nPASS real manifest outcome parity 15\nPASS clock zone does not alter timestamp 15\nPASS deterministic capture 15\nPASS real manifest outcome parity 21\nPASS clock zone does not alter timestamp 21\nPASS deterministic capture 21\nPASS manifest registry unchanged\nPASS empty manifest yields stamped absence\n41 checks passed\n=== com.atsj.survey.service.SurveyReviewWindowTest ===\nPASS one nanosecond before start excluded\nPASS start included\nPASS last nanosecond included\nPASS end excluded\nPASS after end excluded\nPASS next window owns boundary\nPASS elapsed duration computed from instant endpoints\nPASS equal bounds yield empty window\nPASS fixed 24h lookback distinct from 25h calendar day\nPASS zero duration yields empty lookback\nPASS reversed endpoints rejected\nPASS negative lookback rejected\nPASS null start rejected\nPASS null end rejected\nPASS null point rejected\nPASS null lookback rejected\nPASS null lookback end rejected\nPASS instant underflow propagates\nPASS spring start UTC\nPASS spring end UTC\nPASS spring calendar day 23 hours\nPASS fall endpoints preserve actual offsets\nPASS fall calendar day 25 hours\nPASS UTC calendar day 24 hours\nPASS adjacent calendar windows touch without gaps\nPASS one calendar day reaches next midnight\nPASS 24 elapsed hours do not reach fall next midnight\nPASS calendar month handles shorter February\nPASS skipped civil date has empty window\nPASS null report date rejected\nPASS null calendar zone rejected\nPASS encounter order and equal duplicate entries retained\nPASS filter leaves input unchanged\nPASS filter owns independent immutable snapshot\nPASS result rejects mutation\nPASS empty input produces empty result\nPASS empty window produces empty result\nPASS null list rejected\nPASS null window rejected\nPASS null entry rejected even when no valid matches\nPASS manifest outcomes filtered by time, including absence\nPASS preferred outcome preserved\nPASS fallback outcome preserved\nPASS no eligible outcome preserved\nPASS manifest registry unchanged\n45 checks passed\n=== com.atsj.survey.service.SurveyCostEstimatorTest ===\nPASS Normalized rate equality\nPASS Normalized rate hash parity\nPASS Canonical six-place scale\nPASS Zero rates allowed\nPASS Maximum rate precision\nPASS Exact trailing-zero normalization\nPASS COST_RATE_OUT_OF_RANGE\nPASS COST_RATE_OUT_OF_RANGE\nPASS COST_RATE_PRECISION\nPASS COST_RATE_PRECISION\nPASS MISSING_COST_RATE\nPASS MISSING_COST_RATE\nPASS Image multiplication exact\nPASS Decimal GB conversion preserves one byte\nPASS No intermediate rounding\nPASS Round combined total to cents\nPASS Two half-cent lines exact\nPASS Premature rounding regression\nPASS HALF_UP exact midpoint\nPASS Below midpoint rounds down\nPASS Above midpoint rounds up\nPASS Canonical exact total scale\nPASS Aggregate image counts exceed int safely\nPASS Aggregate bytes exceed long safely\nPASS Large totals remain exact\nPASS Input list unchanged\nPASS Duplicate occurrences retained\nPASS Result independent of later list mutation\nPASS Empty estimate is zero with cents scale\nPASS Empty exact total is zero\nPASS Zero rates produce zero cost\nPASS MISSING_COST_SURVEYS\nPASS MISSING_COST_RATES\nPASS MISSING_COST_SURVEY\nPASS NEGATIVE_COST_COMPONENT\nPASS MISSING_COST_COMPONENT\nPASS Cost value canonical equality\nPASS Only four accepted manifest records priced\nPASS 37 accepted images priced exactly\nPASS 370 accepted bytes priced exactly\nPASS Manifest combined estimate exact\nPASS Manifest estimate rounded once\nPASS Manifest registry unchanged\n43 checks passed\n=== com.atsj.survey.service.ProcessingReferenceTest ===\nPASS Named date group parsed\nPASS Named sequence group parsed as integer\nPASS Leading zeros reproduced\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_REFERENCE_SHAPE\nPASS MISSING_PROCESSING_REFERENCE\nPASS Leap day accepted\nPASS INVALID_REFERENCE_DATE\nPASS INVALID_REFERENCE_DATE\nPASS INVALID_REFERENCE_DATE\nPASS INVALID_REFERENCE_DATE\nPASS Minimum year accepted\nPASS Maximum supported date and sequence\nPASS REFERENCE_YEAR_OUT_OF_RANGE\nPASS REFERENCE_SEQUENCE_OUT_OF_RANGE\nPASS MISSING_REFERENCE_DATE\nPASS REFERENCE_YEAR_OUT_OF_RANGE\nPASS REFERENCE_SEQUENCE_OUT_OF_RANGE\nPASS REFERENCE_SEQUENCE_OUT_OF_RANGE\nPASS Round trip PR-20261216-000042\nPASS Round trip PR-00010101-000001\nPASS Round trip PR-99991231-999999\nPASS Round trip PR-20240229-000010\nPASS Fixture confirms Arabic locale changes numeric formatting\nPASS Canonical reference uses ASCII regardless of ambient locale\nPASS Existing Unicode survey ID preserved\nPASS Draft uses accepted snapshot metadata\nPASS Separate structured reference\nPASS UNKNOWN_SURVEY_ID\nPASS UNKNOWN_SURVEY_ID\nPASS INVALID_REFERENCE_SHAPE\nPASS INVALID_ID\nPASS MISSING_SURVEY_STORE\nPASS MISSING_DRAFT_REFERENCE\nPASS MISSING_DRAFT_SURVEY\nPASS All draft attempts leave registry unchanged\nPASS Explicit later update succeeds\nPASS Existing immutable draft unaffected by later registry update\nPASS New draft sees updated metadata\n50 checks passed\n=== com.atsj.survey.service.SurveyExactInventoryTest ===\nPASS Empty exact identity\nPASS Zero bytes allowed\nPASS MISSING_EXACT_SURVEYS\nPASS MISSING_EXACT_IMAGES\nPASS MISSING_EXACT_BYTES\nPASS NEGATIVE_EXACT_TOTAL\nPASS NEGATIVE_EXACT_TOTAL\nPASS NEGATIVE_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS INCONSISTENT_EXACT_TOTAL\nPASS MISSING_EXACT_SURVEY\nPASS MISSING_EXACT_TOTAL\nPASS Largest long converts exactly\nPASS Max plus one exact\nPASS Image aggregation crosses int safely\nPASS ArithmeticException\nPASS Operands stay immutable\nPASS Right identity\nPASS Left identity\nPASS Component-wise commutativity\nPASS Component-wise associativity\nPASS Two maximum byte metadata values exact\nPASS Synthetic disjoint-summary composition exceeds long count\nPASS Synthetic image total remains exact\nPASS Synthetic byte total remains exact\nPASS No primitive aggregate ceiling\nPASS Predicate once per occurrence\nPASS Duplicate accepted occurrences retained\nPASS Filtered totals reflect repetitions\nPASS Input list unchanged\nPASS Result independent of later source mutation\nPASS Empty list identity\nPASS Reject-all identity\nPASS MISSING_EXACT_SOURCE\nPASS MISSING_EXACT_RULE\nPASS NullPointerException\nPASS Null source element rejected before predicate\nPASS RULE_FAILED\nPASS Independent partition totals combine exactly\nPASS Ordinary manifest exact totals\nPASS Legacy in-range totals agree\nPASS Ordinary registry unchanged\nPASS Both maximum metadata records accepted\nPASS Large image total exact\nPASS Large manifest byte total exact\nPASS ArithmeticException\nPASS ArithmeticException\nPASS Large registry unchanged\n51 checks passed\n=== com.atsj.survey.service.SurveyInventoryTextReportTest ===\nPASS Exact first report layout\nPASS Second report independent\nPASS No previous report rows\nPASS Earlier returned String unchanged\nPASS Empty report exact layout\nPASS Reject-all report exact layout\nPASS Encounter order preserved\nPASS Duplicate occurrences retained\nPASS Duplicate occurrences included in total\nPASS Canonical LF line endings\nPASS Backslash quote and whitespace escapes\nPASS Escaped whitespace does not add physical lines\nPASS No raw CR or tab in report\nPASS ISO and Unicode control escapes\nPASS No embedded ISO controls\nPASS Control-containing ID remains one row\nPASS Unpaired surrogate escaped\nPASS Telugu and supplementary Unicode preserved\nPASS Literal backslash-n distinguished from newline\nPASS Identifier cannot create an extra TOTAL line\nPASS Actual total unaffected by escaped identifier\nPASS Predicate evaluated once per occurrence\nPASS Excluded row absent\nPASS Filtered total exact\nPASS Input list unchanged\nPASS Returned report independent of later source mutation\nPASS MISSING_TEXT_SOURCE\nPASS MISSING_TEXT_RULE\nPASS NullPointerException\nPASS Null entry rejected before predicate runs\nPASS RULE_FAILED\nPASS Later report unaffected by prior failed render\nPASS Four accepted rows plus header and footer\nPASS Imported Unicode ID retained\nPASS Ordinary manifest totals\nPASS Filtered manifest totals\nPASS Filtered report exact physical lines\nPASS Ordinary registry unchanged\nPASS Maximum row byte values rendered exactly\nPASS BigInteger footer unabridged\nPASS Boundary metadata registry unchanged\n41 checks passed\n=== com.atsj.survey.service.SurveyCsvExportTest ===\nPASS Header-only empty CSV\nPASS Header-only reject-all CSV\nPASS Canonical single record\nPASS Encounter order and duplicate rows\nPASS Final CRLF\nPASS No incompatible summary footer\nPASS Zero bytes rendered\nPASS Maximum values exact decimal text\nPASS Comma preserved inside quotes\nPASS Embedded quote doubled\nPASS Literal LF preserved\nPASS Literal CR preserved\nPASS Literal CRLF preserved\nPASS Tab preserved in quoted field\nPASS Spaces and literal backslash preserved\nPASS Telugu and supplementary character preserved\nPASS Exact UTF-8 round trip\nPASS Machine data preserved; not spreadsheet sanitization\nPASS CSV_UNSUPPORTED_ID_CODE_POINT\nPASS CSV_UNSUPPORTED_ID_CODE_POINT\nPASS CSV_UNSUPPORTED_ID_CODE_POINT\nPASS CSV_UNSUPPORTED_ID_CODE_POINT\nPASS Predicate once per occurrence\nPASS Filtered duplicate rows\nPASS Input list unchanged\nPASS Earlier result independent of list mutation\nPASS MISSING_CSV_SOURCE\nPASS MISSING_CSV_RULE\nPASS NullPointerException\nPASS Null input rejected before predicate\nPASS RULE_FAILED\nPASS CSV_UNSUPPORTED_ID_CODE_POINT\nPASS Excluded unsupported ID not serialized\nPASS Later export independent of failure\nPASS Ordinary accepted manifest exact CSV\nPASS Selected manifest exact CSV\nPASS Ordinary registry unchanged\nPASS Boundary metadata exact rows\nPASS Boundary registry unchanged\n39 checks passed\n=== com.atsj.survey.service.CsvFilePublisherTest ===\nPASS Absolute normalized result\nPASS CREATE publishes regular file\nPASS Exact UTF-8 bytes without BOM\nPASS Unicode and CRLF round trip\nPASS CREATE clears temporary name\nPASS CREATE rejects existing file (FileAlreadyExistsException)\nPASS CREATE collision preserves prior bytes\nPASS CREATE collision clears temporary name\nPASS Explicit REPLACE replaces all bytes\nPASS REPLACE clears temporary name\nPASS REPLACE can publish absent target\nPASS Missing parent rejected (NoSuchFileException)\nPASS No implicit directory creation\nPASS CREATE rejects existing directory (FileAlreadyExistsException)\nPASS Directory retained after rejection\nPASS REPLACE cannot overwrite directory with staged file (FileSystemException)\nPASS Directory retained after failed replacement\nPASS Failed publication clears temporary name\nPASS Malformed UTF-16 fails UTF-8 staging (UnmappableCharacterException)\nPASS Encoding failure preserves existing destination\nPASS Encoding failure prevents new publication (UnmappableCharacterException)\nPASS Failed encoding leaves no destination\nPASS Encoding failure clears staging names\nPASS Null path rejected (NullPointerException)\nPASS Null text rejected (NullPointerException)\nPASS Null mode rejected (NullPointerException)\nPASS Root rejected as output filename (IllegalArgumentException)\nPASS Isolated test directory cleaned\n28 checks passed\n=== com.atsj.survey.service.StreamingSurveyCsvTest ===\nPASS Exact legacy parity with multiline Unicode and duplicate\nPASS Predicate once per snapshot occurrence\nPASS Incremental writes not one export-sized write\nPASS Caller owns flush and close\nPASS Filtered header-only output\nPASS Null source rejected (IllegalArgumentException)\nPASS Null predicate rejected (IllegalArgumentException)\nPASS Null writer rejected (NullPointerException)\nPASS Null entry rejected before write (NullPointerException)\nPASS Invalid input produces no writes\nPASS Mid-record I/O failure propagates (IOException)\nPASS Direct writer may contain partial output\nPASS Direct writer remains caller-owned on failure\nPASS Try-with-resources retains primary body failure\nPASS Close failure becomes suppressed\nPASS Flush failure preserved during close\nPASS Nested close failure preserved\nPASS Closed staging file exact UTF-8 bytes\nPASS CREATE collision rejected (FileAlreadyExistsException)\nPASS Collision preserves complete prior export\nPASS Partial staged write failure propagated (IOException)\nPASS Failed staged write preserves previous export\nPASS Malformed UTF-16 fails when owned writer closes (MalformedInputException)\nPASS Close failure prevents replacement\nPASS Predicate failure prevents new output (IllegalStateException)\nPASS No partial file after rejected predicate\nPASS Explicit replacement writes header-only file\nPASS No staging leak after success or failure\nPASS Isolated test directory cleaned\n29 checks passed\n=== com.atsj.survey.service.ZipCsvPublisherTest ===\nPASS Normalized archive path\nPASS Predicate once per occurrence\nPASS Exactly one archive entry\nPASS Fixed entry filename\nPASS DEFLATED compression method\nPASS Uncompressed entry size matches data\nPASS CRC matches decompressed bytes\nPASS Exact decompressed CSV parity including duplicates and multiline Unicode\nPASS CREATE rejects archive collision (FileAlreadyExistsException)\nPASS Collision preserves complete archive bytes\nPASS Exactly one archive entry\nPASS Fixed entry filename\nPASS DEFLATED compression method\nPASS Uncompressed entry size matches data\nPASS CRC matches decompressed bytes\nPASS REPLACE header-only archive\nPASS Failed entry write propagates (IOException)\nPASS Entry failure preserves previous archive\nPASS UTF-8 encoder reports malformed content (MalformedInputException)\nPASS Encoder close failure preserves archive\nPASS Predicate failure propagates (IllegalStateException)\nPASS Failed predicate leaves no new ZIP\nPASS Invalid identifier rejects ZIP content (IllegalArgumentException)\nPASS Invalid content leaves no ZIP\nPASS Temporary staging names cleaned\nPASS Isolated test directory removed\n26 checks passed\n=== AcceptedSurveyTest ===\nPASS all accessor values\nPASS fractional average\nPASS MISSING_RECORD\nPASS INVALID_ID\nPASS INVALID_COUNT\nPASS INVALID_BYTES\nPASS INVALID_LATITUDE\nPASS INVALID_LONGITUDE\nPASS compact array and order\nPASS empty import\nPASS all invalid import\nPASS null import contract\n12 checks passed\n=== BatchSubmissionTest ===\nPASS zero arguments\nPASS one argument default\nPASS multiple arguments\nPASS array order\nPASS explicit source\nPASS input unchanged\nPASS coordinate preserved\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\n12 checks passed\n=== FullSurveyBatchTest ===\nPASS valid record\nPASS invalid latitude\nPASS missing record\nPASS blank ID\nPASS null ID\nPASS mixed totals\nPASS first invalid index\nPASS empty batch\nPASS all valid\nPASS null array contract\n10 checks passed\n=== RoutePolicyTest ===\nPASS manual route\nPASS import route\nPASS partner route\nPASS statement parity MANUAL\nPASS statement parity IMPORT\nPASS statement parity PARTNER\nPASS import below threshold\nPASS import at threshold\nPASS partner not import\nPASS null route rejected\nPASS invalid count rejected\nPASS external parser preserved\n12 checks passed\n=== SubmissionTest ===\nPASS constructor default\nPASS constructor explicit\nPASS overload defaults agree\nPASS explicit source preserved\nPASS coordinate preserved\nPASS fractional average\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS missing accepted survey\nPASS INVALID_LATITUDE\n10 checks passed\n=== SurveyBatchTest ===\nPASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\n=== SurveyValidationTest ===\nPASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed\n=== TypedSubmissionTest ===\nPASS three categories\nPASS enum identity\nPASS display label\nPASS default\nPASS order and typed source\nPASS metadata preserved\nPASS external partner\nPASS empty batch\nPASS UNKNOWN_SOURCE\nPASS UNKNOWN_SOURCE\nPASS INVALID_SOURCE\nPASS INVALID_SOURCE\nPASS MISSING_ARRAY\nPASS MISSING_RECORD\nPASS INVALID_LATITUDE\nPASS typed null source\nPASS legacy contract unchanged\n17 checks passed\nAll configured test entry points completed successfully.\nmkdir -p build/dist\njava -m jdk.jartool/sun.tools.jar.Main --create --file \"build/dist/atsj-manifest.jar\" --main-class \"com.atsj.survey.cli.ManifestImportDemo\" -C build/packaged/main .\nPackaged build/dist/atsj-manifest.jar"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ],
  "D038-A18": [
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Line 2: ACCEPTED\nLine 3: ACCEPTED\nLine 4: DUPLICATE_ID\nLine 5: INVALID_NUMERIC_FIELD\nLine 6: INVALID_NUMERIC_FIELD\nLine 7: INVALID_COLUMN_COUNT\nLine 8: INVALID_COUNT\nLine 9: INVALID_LATITUDE\nLine 10: INVALID_COLUMN_COUNT\nLine 11: ACCEPTED\nLine 12: ACCEPTED\nAttempted=11 Accepted=4 Rejected=7\nRegistry size=4 Total images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OrderedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Natural IDs=[SUR-1601, SUR-1602, SUR-1603, SUR-తెలుగు]\nImage-ranked top=[SUR-1601, SUR-1602] Next=2\nImage-ranked rest=[SUR-తెలుగు, SUR-1603]\nByte-ranked IDs=[SUR-1601, SUR-1602, SUR-తెలుగు, SUR-1603]\nOriginal order=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.FilteredReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "AND IDs=[SUR-1602, SUR-1601]\nOR IDs=[SUR-1602, SUR-1601, SUR-తెలుగు]\nNOT IDs=[SUR-1603, SUR-తెలుగు]\nPrefix IDs=[SUR-తెలుగు]\nFiltered ranked first=[SUR-1601] Total=2 Next=1\nFiltered ranked second=[SUR-1602] Has next=false\nEmpty total=0\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.StreamReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Stream ranked IDs=[SUR-1601, SUR-1602]\nPage one=[SUR-1601] Total=2 Next=1\nPage two=[SUR-1602] Has next=false\nTop ID=[SUR-1601]\nFirst encountered=SUR-1602\nMissing match=<none>\nLoop parity=true\nOriginal IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nRegistry unchanged=true Images=37"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.NumericReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "All Surveys=4 Images=37 Bytes=370\nAll Min=3 Max=20 AvgImages=9.25\nAll MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nFiltered Surveys=2 Images=30 Bytes=300\nFiltered Min=10 Max=20 AvgImages=15.00\nFiltered MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00\nEmpty Surveys=0 Images=0 Bytes=0\nEmpty Min=<none> Max=<none> AvgImages=<none>\nEmpty MeanSurveyBytesPerImage=<none> WeightedBytesPerImage=<none>\nLoop parity=true\nRegistry unchanged=true Surveys=4"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.GroupedReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "SMALL Surveys=2 Images=7 Bytes=70\nMEDIUM Surveys=1 Images=10 Bytes=100\nLARGE Surveys=1 Images=20 Bytes=200\nAtLeast10=false Surveys=2 Images=7 Bytes=70\nAtLeast10=true Surveys=2 Images=30 Bytes=300\nFiltered bands=[MEDIUM, LARGE]\nEmpty=false Surveys=0 Images=0 Bytes=0\nEmpty=true Surveys=0 Images=0 Bytes=0\nGroup parity=true\nPartition parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.MapReviewDemo packaged/fixtures/manifest/mixed.tsv"
    ],
    [
      "output",
      "Index keys=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]\nSUR-1602 images=10\nMissing ID=null\nSMALL representative=SUR-తెలుగు\nMEDIUM representative=SUR-1602\nLARGE representative=SUR-1601\nSMALL IDs=[SUR-1603, SUR-తెలుగు]\nMEDIUM IDs=[SUR-1602]\nLARGE IDs=[SUR-1601]\nIndex parity=true\nGrouped ID count=4\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OptionalReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Preferred present=true\nSelected ID=SUR-1601\nSelected images=20\nFirst eligible ID=SUR-1601\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RecordReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Selected=SurveyReviewValue[id=SUR-1601, images=20, bytes=200]\nRanked IDs=[SUR-1601]\nFirst ranked=SUR-1601\nReport size=1\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OutcomeReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15"
    ],
    [
      "output",
      "Outcome=FALLBACK id=SUR-1601 images=20 bytes=200\nOptional parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.TimestampReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15 2026-11-01T06:30:00Z America/Chicago"
    ],
    [
      "output",
      "Outcome=FALLBACK id=SUR-1601 images=20 bytes=200\nReviewedAt=2026-11-01T06:30:00Z\nDisplay=2026-11-01T01:30-05:00[America/Chicago]\nInstant round trip=true\nOutcome parity=true\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.TimeWindowReviewDemo packaged/fixtures/manifest/mixed.tsv 2026-11-01 America/Chicago"
    ],
    [
      "output",
      "Report date=2026-11-01 zone=America/Chicago\nWindow UTC=[2026-11-01T05:00:00Z, 2026-11-02T06:00:00Z)\nElapsed=PT25H\nFixture reviews=4 matched=2\n2026-11-01T05:00:00Z FALLBACK id=SUR-1601 images=20 bytes=200\n2026-11-02T05:59:59.999999999Z NO_ELIGIBLE preferred=SUR-1602 fallback=SUR-1601\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.CostEstimateDemo packaged/fixtures/manifest/mixed.tsv 0.015 0.125"
    ],
    [
      "output",
      "Illustrative rates USD/image=0.015000 USD/decimal GB=0.125000\nAccepted surveys=4\nExact image cost=0.555000\nExact storage cost=0.000000046250000\nExact estimate=0.555000046250000\nRounded estimate USD=0.56\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ProcessingReferenceDemo packaged/fixtures/manifest/mixed.tsv SUR-తెలుగు PR-20261216-000042"
    ],
    [
      "output",
      "Draft reference=PR-20261216-000042\nReference date=2026-12-16 sequence=42\nSurvey=SUR-తెలుగు images=4 bytes=40\nDraft only; no job scheduled\nRegistry unchanged=true size=4"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ExactInventoryDemo packaged/fixtures/manifest/large-totals.tsv"
    ],
    [
      "output",
      "Exact surveys=2\nExact images=4294967294\nExact bytes=18446744073709551614\nLegacy exact byte conversion rejected: BigInteger out of long range\nPrior checked-long report rejected: long overflow\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.InventoryTextReportDemo packaged/fixtures/manifest/large-totals.tsv 0"
    ],
    [
      "output",
      "INVENTORY REPORT\nrow id=\"SUR-LARGE-A\" images=2147483647 bytes=9223372036854775807\nrow id=\"SUR-LARGE-B\" images=2147483647 bytes=9223372036854775807\nTOTAL surveys=2 images=4294967294 bytes=18446744073709551614\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "mkdir -p build/csv-exports"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.InventoryCsvExportDemo packaged/fixtures/manifest/large-totals.tsv 0 > build/csv-exports/jar-big.csv"
    ],
    [
      "output",
      "Registry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-035/setup/verify-csv.py big build/csv-exports/jar-big.csv"
    ],
    [
      "output",
      "big: 109 UTF-8 bytes; 2 data records; all 3 fields per record\n[\"id\", \"images\", \"bytes\"]\n[\"SUR-LARGE-A\", \"2147483647\", \"9223372036854775807\"]\n[\"SUR-LARGE-B\", \"2147483647\", \"9223372036854775807\"]\nVerified images=4294967294 bytes=18446744073709551614\nPASS independent CSV round trip"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "mkdir -p build/published"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.InventoryCsvFileDemo packaged/fixtures/manifest/mixed.tsv 0 build/published/jar.csv CREATE"
    ],
    [
      "output",
      "Mode=CREATE; output=jar.csv; bytes=103\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-035/setup/verify-csv.py mixed build/published/jar.csv"
    ],
    [
      "output",
      "mixed: 103 UTF-8 bytes; 4 data records; all 3 fields per record\n[\"id\", \"images\", \"bytes\"]\n[\"SUR-1602\", \"10\", \"100\"]\n[\"SUR-1601\", \"20\", \"200\"]\n[\"SUR-1603\", \"3\", \"30\"]\n[\"SUR-తెలుగు\", \"4\", \"40\"]\nVerified images=37 bytes=370\nPASS independent CSV round trip"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "mkdir -p build/streamed"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.InventoryStreamingCsvDemo packaged/fixtures/manifest/mixed.tsv 0 build/streamed/jar.csv CREATE"
    ],
    [
      "output",
      "Mode=CREATE; output=jar.csv; bytes=103\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-035/setup/verify-csv.py mixed build/streamed/jar.csv"
    ],
    [
      "output",
      "mixed: 103 UTF-8 bytes; 4 data records; all 3 fields per record\n[\"id\", \"images\", \"bytes\"]\n[\"SUR-1602\", \"10\", \"100\"]\n[\"SUR-1601\", \"20\", \"200\"]\n[\"SUR-1603\", \"3\", \"30\"]\n[\"SUR-తెలుగు\", \"4\", \"40\"]\nVerified images=37 bytes=370\nPASS independent CSV round trip"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "mkdir -p build/zip-exports"
    ],
    [
      "output",
      "(No stdout/stderr)"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.InventoryZipExportDemo packaged/fixtures/manifest/mixed.tsv 0 build/zip-exports/jar.zip CREATE"
    ],
    [
      "output",
      "Mode=CREATE; archive=jar.zip; entry=inventory.csv; archive bytes=218\nRegistry unchanged=true"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "python3 ../day-038/setup/verify-zip.py mixed build/zip-exports/jar.zip"
    ],
    [
      "output",
      "ZIP entries=1; method=DEFLATED; archive=218 bytes; compressed entry=78; uncompressed entry=103\nCRC32=94e2a0c1\n[\"id\", \"images\", \"bytes\"]\n[\"SUR-1602\", \"10\", \"100\"]\n[\"SUR-1601\", \"20\", \"200\"]\n[\"SUR-1603\", \"3\", \"30\"]\n[\"SUR-తెలుగు\", \"4\", \"40\"]\nPASS independent ZIP and CSV verification"
    ],
    [
      "note",
      "Exit code: 0"
    ],
    [
      "note",
      "Verified Linux / GNU Make / OpenJDK 21 compiler and jar modules / Python 3"
    ],
    [
      "command",
      "sh ../day-018/setup/11-verify-archive.sh"
    ],
    [
      "output",
      "Artifact exists and is nonempty\ncom/atsj/survey/cli/ManifestImportDemo.class\nMain-Class: com.atsj.survey.cli.ManifestImportDemo\nExact production class set: 94\nNo extra non-class payload (no Java source or TSV fixture)"
    ],
    [
      "note",
      "Exit code: 0"
    ]
  ]
};
