# Day 001 reference verification

Environment: Linux, OpenJDK 21.0.12.1 (javac 21.0.12.1).
Source: career/project/src/SurveyDiagnostic.java.

Commands executed in an isolated local directory:
javac -d out SurveyDiagnostic.java
javap -classpath out -c SurveyDiagnostic
java -cp out SurveyDiagnostic
java -cp out SurveyDiagnostics
java -cp out SurveyDiagnostic

Results:
Compilation succeeded. javap displayed constructor and main, including getstatic, ldc, invokevirtual and return.
Correct command:
ATSJ local diagnostic
Survey ID: SUR-101
Environment: READY

Incorrect class name:
Error: Could not find or load main class SurveyDiagnostics
Caused by: java.lang.ClassNotFoundException: SurveyDiagnostics
Exit code: 1
Correct command executed successfully again.

Windows PowerShell and IntelliJ interactions are guided replay; local learner verification is pending.
