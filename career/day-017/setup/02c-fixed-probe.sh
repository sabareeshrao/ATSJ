# Same deliberate missing entry; corrected test target must stop and return nonzero.
make test-packaged JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' PACKAGED_TESTS='com.atsj.survey.service.MissingTest com.atsj.survey.service.ManifestParserProbe'
