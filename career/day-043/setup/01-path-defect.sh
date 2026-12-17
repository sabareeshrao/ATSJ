mkdir -p build/manifest-probes build/request-manifest/root/valid
java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -d build/manifest-probes packaged/fixtures/batchmanifest/NaiveResolveProbe.java
java -cp build/manifest-probes NaiveResolveProbe build/request-manifest/root
