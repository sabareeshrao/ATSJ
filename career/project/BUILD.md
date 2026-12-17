# Java build: Maven migration

Prerequisites: a **full JDK 21**, Maven 3.9.9 (reference version), GNU Make, POSIX shell, Python 3 and access to Maven Central or an organization-approved mirror. Use JDK binaries `java`, `javac` and `jar`. Maven caches dependencies under its local repository; do not commit the cache or proxy settings.

From `career/project`:

```sh
mvn --version
sh packaged/verify-registry.sh
make package
mvn -B -ntp -C clean verify
python3 packaged/verify-maven-archive.py
java -jar target/atsj-manifest-0.59.0.jar packaged/fixtures/manifest/mixed.tsv
```

Maven compiles the packaged Java sources and runs JUnit Jupiter: 45 legacy packaged mains via a dynamic-test bridge plus two native JUnit cases at Day 59. Historical unnamed-package exercises run separately through Make (eight mains), never in the Maven production archive. The parity script compares the registry with the Make inventory; add new packaged regression mains to both lists. Test dependencies must remain test scoped. The archive verifier compares the exact class set independently and allows only standard Maven metadata. Maven output is under `target/`; Make output is under `build/`.

The initial local execution environment has no direct Maven Central resolution and a stripped JDK compiler module without native `--release 21` support; the Maven POM retains the full JDK 21 release contract. Local Maven model validation, JUnit console tests and Make packaging were verified separately; the clean Maven build and its archive require full JDK and plugin resolution. The Java build workflow runs these commands independently on a GitHub-hosted JDK. Review its actual result before declaring the full chain accepted. Static analysis and toolchain pinning remain next work.

## Day 60 — strict quality build

The historical local limitation above is retained for provenance. Use the [Day 60 pinned build guide](../day-060/quality-build.md) for current full-JDK setup, strict compiler checking, independent Make regression, Maven archive validation and two-clean-build byte comparison. Consult the actual [Day 60 evidence](../day-060/VERIFICATION.md) for the status of the hosted full build.

## Day 65 — separate version-aware manifest operator

After packaging, launch from the same production archive without changing the legacy manifest entry point:

```sh
java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 intake.tsv
sh ../day-065/setup/operator-acceptance.sh
```

This creates a fresh local store for the seed and conditional intake, not a durable registry. See [operator contract](../day-065/01-contract.md) and [exit policy](../day-065/02-exit-policy.md) for status codes, snapshot scope and uncertainty.

## Day 66 — immutable startup configuration

The existing three-argument operator defaults to two workers. Set a JVM property or environment variable at startup:

```sh
ATSJ_INTAKE_WORKERS=1 java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 intake.tsv
java -Datsj.intake.workers=4 -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.VersionedManifestOperator seed.tsv 1 intake.tsv
sh ../day-066/setup/config-acceptance.sh
```

The property takes precedence; present values must be 1–4. Invalid selected config exits 2 before composition or file access. See [startup contract](../day-066/01-contract.md) and [composition ownership](../day-066/02-composition.md).

## Day 67 — conditional application request and result

The plain Java session exposes `execute(new ManifestIntakeRequest(path, expectedVersion))` for a trusted local Path. The CLI uses the same application result; its previous process contract remains unchanged. The trusted receipt API remains available for internal diagnosis. See [request contract](../day-067/01-contract.md), [result policy](../day-067/02-result-policy.md) and [focused test](../day-067/setup/focused-regression.sh).
