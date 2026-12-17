java -version
make --version | head -n 1
python3 --version
log=$(mktemp); if make package JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAR='java -m jdk.jartool/sun.tools.jar.Main' > "$log" 2>&1; then status=0; else status=$?; fi; mkdir -p build/day54-audit; cp "$log" build/day54-audit/regression.txt; cat "$log"; rm -f "$log"; exit "$status"
