# Quality build — repeatable Java reference

Requirements: full JDK 21 (Temurin used by CI), POSIX shell, GNU Make, Python 3, curl, tar, sha512sum/sha256sum, and Maven Central or an approved artifact source. From career/project use a fresh installation directory:

```sh
sh tooling/bootstrap-maven.sh /tmp/atsj-toolchain
MVN=/tmp/atsj-toolchain/apache-maven-3.9.9/bin/mvn
sh tooling/verify-toolchain.sh "$MVN"
sh packaged/verify-registry.sh
make package JAVAC_FLAGS='--release 21 -encoding UTF-8 -Xlint:all -Werror'
"$MVN" -B -ntp -C clean verify
python3 packaged/verify-maven-archive.py
java -jar target/atsj-manifest-0.59.0.jar packaged/fixtures/manifest/mixed.tsv
sh tooling/verify-reproducible.sh "$MVN"
```

The bootstrap script also accepts a locally supplied copy of the pinned tarball as argument two. A checksum failure prevents extraction; expected digest is checked before install. Maven's local cache is deliberately not committed. The second clean build is offline to check the same cached dependencies and compare the artifact bytes. The timestamp is pinned in the existing POM. This proves repeatability for the observed runner/toolchain, not bit-for-bit builds across arbitrary OS/JDK patch versions.

Strict compiler lint: -Xlint:all enables supported warnings; -Werror fails compilation on any warning. Maven uses the same flags for packaged production and test sources. Make's independent strict path also checks unnamed-package exercises. Explicit serialVersionUID declarations address four inherited Serializable exception warnings; the project has no persisted Java-object-stream compatibility contract. No blanket warning suppression.

The local execution environment lacked the javac launcher and --release metadata; local verification explicitly used the JDK compiler module with source/target 21 and the separately verified JUnit console jar. Full release-mode verification is the independent hosted workflow. See Day 60 VERIFICATION.md for actual logs.
