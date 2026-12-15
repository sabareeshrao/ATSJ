# ATSJ-011 — Package organization
Preserve the flat source tree for Days 001–010.
Introduce a parallel evolution at career/project/packaged.
Domain owns survey data, validation and typed submissions.
Service owns preparation and routing orchestration; CLI calls public service APIs.
Keep RoutePolicy internal to the service package.
Preserve all previous route and validation behavior.
Use separate main and test roots; build tooling is a later milestone dependency.
