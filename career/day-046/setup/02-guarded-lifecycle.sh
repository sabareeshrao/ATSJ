java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/RemediationWorkItem.java packaged/src/main/java/com/atsj/survey/cli/RemediationLifecycleDemo.java
java -cp build/packaged/main com.atsj.survey.cli.RemediationLifecycleDemo build/lifecycle/root build/lifecycle/mixed.tsv REVIEW-46 direct
java -cp build/packaged/main com.atsj.survey.cli.RemediationLifecycleDemo build/lifecycle/root build/lifecycle/mixed.tsv REVIEW-46 walkthrough > build/lifecycle/trace.txt
cat build/lifecycle/trace.txt
python3 ../day-046/setup/verify-lifecycle.py walkthrough build/lifecycle/trace.txt
