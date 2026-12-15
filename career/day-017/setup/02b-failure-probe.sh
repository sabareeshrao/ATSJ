# Historical failing semantics on the initial Makefile; then repeat after correction.
# MissingTest is a deliberate negative test entry, not a source file.
make test-packaged JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' PACKAGED_TESTS='com.atsj.survey.service.MissingTest com.atsj.survey.service.ManifestParserProbe'
