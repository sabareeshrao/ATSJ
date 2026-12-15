# Day 018 handover
- Existing manifest CLI now has a repeatable executable JAR build: make package depends on the full clean regression target and archives production classes only.
- Plain JAR could run with -cp and explicit main but java -jar failed with missing Main-Class. Corrected archive names com.atsj.survey.cli.ManifestImportDemo and launches successfully.
- 32 production class entries (including compiler-generated nested class), exact production class set; no test classes, Java source or TSV data. Input file stays external, resolved against process working directory.
- A failed test prevented artifact generation. Normal clean package: all 230 prior assertions and parser probe passed; mixed import 11 attempted, 4 accepted, 7 rejected, 37 images. CLI error statuses preserved.
- Local artifact generated under ignored build/dist; no external dependencies, signature, reproducibility-bytes claim, installer or deploy. Native Windows/IDE and browser visual verification pending.
- Next: introduce generic reusable typed utilities and stronger compile-time contracts without duplicating registry behavior. M06/M07 remain verified, advanced milestones remain planned.
