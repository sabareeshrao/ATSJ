# Packaged survey slice (Day 011)

This is the next evolution of the flat Day 001–010 project, not a second unrelated product. Historical src/ and fixtures/ are preserved for old lessons. Main sources use src/main/java/com/atsj/survey/{domain,service,cli}; tests use src/test/java. No build tool or real broker yet.

Domain owns validated metadata and value objects; service coordinates preparation and routing; cli invokes public APIs. RoutePolicy is package-private, behind RoutingService. RouteDecision is a local result, not evidence of an enqueued job.

Compile from career/project with a JDK; the actual reference compiler and outputs are in ../../day-011/VERIFICATION.md. Use a separate output tree (packaged/out) from the default-package lessons. Negative fixtures are deliberately excluded from normal compilation.

## Day 012 extension

Add error/SurveyInputException, ExternalIntakeService and IntakeDemo without altering Day 011 source. Recover per item only at CLI, preserve known parser cause, and return stable input error codes. Negative fixtures excluded from main compilation. See [actual reference evidence](../../day-012/VERIFICATION.md).

## Day 013 extension

Add SurveyRegistry and RegistryDemo, storing immutable AcceptedSurvey objects by exact ID in LinkedHashMap. Insert-only duplicate rejection, lookup and unmodifiable ordered snapshots; no persistence or update API yet. See [actual reference evidence](../../day-013/VERIFICATION.md).
