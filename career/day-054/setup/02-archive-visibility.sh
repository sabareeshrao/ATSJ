mkdir -p build/day54-audit
sh ../day-018/setup/11-verify-archive.sh > build/day54-audit/archive.txt
cat build/day54-audit/archive.txt
java -m jdk.jdeps/com.sun.tools.javap.Main -p -classpath build/dist/atsj-manifest.jar com.atsj.survey.domain.AcceptedSurvey com.atsj.survey.service.RoutePolicy com.atsj.survey.service.RoutingService > build/day54-audit/visibility.txt
cat build/day54-audit/visibility.txt
