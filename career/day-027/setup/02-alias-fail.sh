java -m jdk.compiler/com.sun.tools.javac.Main -d build/record-probe packaged/fixtures/records/UnsafeRecordProbe.java
java -cp build/record-probe UnsafeRecordProbe
