# Day 17 clean test build already completed, production root is populated.
mkdir -p build/dist
java -m jdk.jartool/sun.tools.jar.Main --create --file build/dist/atsj-manifest.jar -C build/packaged/main .
test -s build/dist/atsj-manifest.jar
