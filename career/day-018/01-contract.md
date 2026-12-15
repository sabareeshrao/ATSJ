# Java application packaging and artifact launch
- Package the current ATSJ manifest CLI without changing the existing application Java files.
- A JAR is a ZIP-based archive of compiled classes and optional resources; runnable JAR metadata names the entry point.
- Production classes only, never test or historical classes, Java source, or local TSV fixtures. Survey data remains external.
- Demonstrate a plain archive, the missing-entry-point failure, then a runnable archive with a Main-Class.
- Add a package target that depends on successful clean regression tests and writes build/dist/atsj-manifest.jar.
- Verify the archive contents, manifest, external file path behavior, exit statuses and test gating.
- Local JDK 21 + GNU Make / POSIX shell; no dependencies, Spring Boot packaging, signing, deployment or learner mastery claim.
