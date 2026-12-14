# Install JDK 21 from a trusted distribution first.
# Replace the example with the actual installation directory.
$env:JAVA_HOME = 'C:\Program Files\Java\jdk-21'
$env:Path = "$env:JAVA_HOME\bin;$env:Path"
Test-Path "$env:JAVA_HOME\bin\javac.exe"
java -version
javac -version
where.exe java
