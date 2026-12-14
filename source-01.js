window.DEEPRESEARCH_SOURCE_PARTS={
  "communication/standup.md": {
    "text": "Maya · Lead|Please implement a read-only survey project endpoint for ATSJ-101.\nRavi · QA|Use the seeded project SUR-101. Check both HTTP response and UI.\nYou|I will verify the database, API and deployment.\n"
  },
  "tickets/ATSJ-101.md": {
    "text": "Status|In progress\nAssignee|Junior Java developer\nAcceptance criteria|GET /api/projects/SUR-101 → 200 with name and status\nMissing ID|404\nUI|Display the same project and status\n"
  },
  "docs/project-api.md": {
    "text": "Endpoint|GET /api/projects/{id}\nResponse|{\"id\":\"SUR-101\",\"name\":\"Hyderabad Survey\",\"status\":\"READY\"}\nError|404 PROJECT_NOT_FOUND\nStorage|PostgreSQL projects table\n"
  },
  "database/V001__projects.sql": {
    "text": "CREATE TABLE projects (id VARCHAR(30) PRIMARY KEY, name VARCHAR(100) NOT NULL, status VARCHAR(20) NOT NULL);\nINSERT INTO projects VALUES ('SUR-101', 'Hyderabad Survey', 'READY');\nSELECT id, name, status FROM projects WHERE id = 'SUR-101';\n"
  },
  "application/backend/src/main/java/com/atsj/ProjectController.java": {
    "text": "package com.atsj;\nimport org.springframework.http.ResponseEntity;\nimport org.springframework.jdbc.core.JdbcTemplate;\nimport org.springframework.web.bind.annotation.*;\nimport java.util.Map;\n@RestController\n@RequestMapping(\"/api/projects\")\npublic class ProjectController {\n  private final JdbcTemplate jdbc;\n  public ProjectController(JdbcTemplate jdbc) { this.jdbc = jdbc; }\n  @GetMapping(\"/{id}\")\n  public ResponseEntity<Map<String,Object>> find(@PathVariable String id) {\n    var rows = jdbc.queryForList(\"SELECT id, name, status FROM projects WHERE id = ?\", id);\n    return rows.isEmpty() ? ResponseEntity.notFound().build() : ResponseEntity.ok(rows.get(0));\n  }\n}\n"
  },
  "execution/run-local.sh": {
    "text": "cd application/backend\nmvn spring-boot:run\n"
  },
  "verification/project-api.http": {
    "text": "GET http://localhost:8080/api/projects/SUR-101\nAccept: application/json\n\nGET http://localhost:8080/api/projects/UNKNOWN\n"
  },
  "application/frontend/src/ProjectCard.jsx": {
    "text": "import {useEffect,useState} from 'react';\nexport default function ProjectCard(){\n  const [project,setProject]=useState(null);\n  const [error,setError]=useState('');\n  useEffect(()=>{fetch('/api/projects/SUR-101')\n    .then(r=>{if(!r.ok)throw Error('Project unavailable');return r.json();})\n    .then(setProject).catch(e=>setError(e.message));},[]);\n  if(error)return <p>{error}</p>;\n  return project ? <article><h2>{project.name}</h2><p>{project.id} · {project.status}</p></article> : <p>Loading…</p>;\n}\n"
  },
  "verification/browser-network.txt": {
    "text": "Request URL|http://localhost:5173/api/projects/SUR-101\nMethod|GET\nStatus|200 OK\nResponse|{\"id\":\"SUR-101\",\"name\":\"Hyderabad Survey\",\"status\":\"READY\"}\nNote|Vite development proxy forwards /api to localhost:8080\n"
  },
  "product/survey-card.json": {
    "text": "{\"id\":\"SUR-101\",\"name\":\"Hyderabad Survey\",\"status\":\"READY\",\"view\":\"Project overview\"}\n"
  },
  "reviews/PR-101.md": {
    "text": "Branch|feature/ATSJ-101-project-details\nChanged files|V001__projects.sql, ProjectController.java, ProjectCard.jsx\nReview|Parameter binding is correct; add integration tests before real merge.\nDemo disposition|Approved for illustrative replay\n"
  },
  ".github/workflows/example-ci.yml": {
    "text": "name: Example CI\non: [pull_request]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-java@v4\n        with:\n          distribution: temurin\n          java-version: '21'\n      - run: mvn -f application/backend/pom.xml verify\n"
  },
  "deployment/Dockerfile": {
    "text": "FROM eclipse-temurin:21-jre\nWORKDIR /app\nCOPY target/atsj.jar app.jar\nEXPOSE 8080\nENTRYPOINT [\"java\",\"-jar\",\"app.jar\"]\n"
  },
  "cloud/resources.json": {
    "text": "{\"bucket\":\"atsj-demo-imagery-example\",\"object\":\"SUR-101/preview.tif\",\"event\":\"ObjectCreated\",\"lambda\":\"image-metadata\",\"table\":\"ImageryMetadata\",\"partitionKey\":\"projectId\",\"sortKey\":\"objectKey\"}\n"
  },
  "deployment/k8s.yaml": {
    "text": "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: atsj-api\nspec:\n  replicas: 2\n  selector:\n    matchLabels: {app: atsj-api}\n  template:\n    metadata:\n      labels: {app: atsj-api}\n    spec:\n      containers:\n        - name: api\n          image: example.invalid/atsj-api:0.1\n          ports:\n            - containerPort: 8080\n"
  },
  "observability/metrics.json": {
    "text": "{\"window\":\"5m\",\"requestsPerSecond\":12,\"p95LatencyMs\":85,\"errorRatePercent\":0.2,\"metricSource\":\"synthetic demo\"}\n"
  }
};
