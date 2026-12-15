# Deliberately restore the initial flags for a negative compilation probe.
make compile JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAVAC_FLAGS='--release 21 -encoding UTF-8'
test -f /usr/lib/jvm/java-21-openjdk-amd64/lib/ct.sym
