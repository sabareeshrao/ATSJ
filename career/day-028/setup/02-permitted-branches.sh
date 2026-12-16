java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/sealed-probe packaged/fixtures/sealed/SealedExtensionProbe.java
java -cp build/packaged/main:build/sealed-probe SealedExtensionProbe
