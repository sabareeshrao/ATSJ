# Same probe after replacing narrowing subtraction with Long.compare.
make compile JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main'
mkdir -p build/order-probe
java -m jdk.compiler/com.sun.tools.javac.Main -cp build/packaged/main -d build/order-probe packaged/fixtures/ordering/ByteOrderProbe.java
java -cp build/packaged/main:build/order-probe ByteOrderProbe
