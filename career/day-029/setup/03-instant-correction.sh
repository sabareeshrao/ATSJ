java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/TimestampedReview.java
java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/time-probe packaged/fixtures/time/UnambiguousInstantTimestamp.java
java -cp build/packaged/main:build/time-probe UnambiguousInstantTimestamp
