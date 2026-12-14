window.ATSJ_DEMO={
  "ATSJ-001": {
    "app": "Slack",
    "screen": "Engineering / #survey-platform",
    "body": "Maya · Lead|Please implement a read-only survey project endpoint for ATSJ-101.\nRavi · QA|Use the seeded project SUR-101. Check both HTTP response and UI.\nYou|I will verify the database, API and deployment.",
    "result": "",
    "title": "Morning stand-up",
    "path": "communication/standup.md",
    "step": 2,
    "color": "#b798e9"
  },
  "ATSJ-002": {
    "app": "Jira",
    "screen": "ATSJ-101 · Survey project details",
    "body": "Status|In progress\nAssignee|Junior Java developer\nAcceptance criteria|GET /api/projects/SUR-101 → 200 with name and status\nMissing ID|404\nUI|Display the same project and status",
    "result": "",
    "title": "Review acceptance criteria",
    "path": "tickets/ATSJ-101.md",
    "step": 4,
    "color": "#779fea"
  },
  "ATSJ-003": {
    "app": "Confluence",
    "screen": "Engineering wiki / Survey API",
    "body": "Endpoint|GET /api/projects/{id}\nResponse|{\"id\":\"SUR-101\",\"name\":\"Hyderabad Survey\",\"status\":\"READY\"}\nError|404 PROJECT_NOT_FOUND\nStorage|PostgreSQL projects table",
    "result": "",
    "title": "Read the API contract",
    "path": "docs/project-api.md",
    "step": 6,
    "color": "#9ab8ff"
  },
  "ATSJ-004": {
    "app": "DBeaver",
    "screen": "PostgreSQL / ats_demo / SQL Editor",
    "body": "CREATE TABLE projects (id VARCHAR(30) PRIMARY KEY, name VARCHAR(100) NOT NULL, status VARCHAR(20) NOT NULL);\nINSERT INTO projects VALUES ('SUR-101', 'Hyderabad Survey', 'READY');\nSELECT id, name, status FROM projects WHERE id = 'SUR-101';",
    "result": "1 row · SUR-101 | Hyderabad Survey | READY",
    "title": "Create and seed the project table",
    "path": "database/V001__projects.sql",
    "step": 8,
    "color": "#a5c7ad"
  },
  "ATSJ-005": {
    "app": "IntelliJ IDEA",
    "screen": "IntelliJ / ProjectController.java",
    "body": "package com.atsj;\nimport org.springframework.http.ResponseEntity;\nimport org.springframework.jdbc.core.JdbcTemplate;\nimport org.springframework.web.bind.annotation.*;\nimport java.util.Map;\n@RestController\n@RequestMapping(\"/api/projects\")\npublic class ProjectController {\n  private final JdbcTemplate jdbc;\n  public ProjectController(JdbcTemplate jdbc) { this.jdbc = jdbc; }\n  @GetMapping(\"/{id}\")\n  public ResponseEntity<Map<String,Object>> find(@PathVariable String id) {\n    var rows = jdbc.queryForList(\"SELECT id, name, status FROM projects WHERE id = ?\", id);\n    return rows.isEmpty() ? ResponseEntity.notFound().build() : ResponseEntity.ok(rows.get(0));\n  }\n}",
    "result": "",
    "title": "Implement the Java endpoint",
    "path": "application/backend/src/main/java/com/atsj/ProjectController.java",
    "step": 10,
    "color": "#79bf9c"
  },
  "ATSJ-006": {
    "app": "Terminal",
    "screen": "Terminal / backend",
    "body": "cd application/backend\nmvn spring-boot:run",
    "result": "Simulated: Tomcat started on port 8080",
    "title": "Start the backend locally",
    "path": "execution/run-local.sh",
    "step": 12,
    "color": "#a3d6af"
  },
  "ATSJ-007": {
    "app": "Postman",
    "screen": "My Workspace / Survey API",
    "body": "GET http://localhost:8080/api/projects/SUR-101\nAccept: application/json\n\nGET http://localhost:8080/api/projects/UNKNOWN",
    "result": "200 OK · {\"id\":\"SUR-101\",\"name\":\"Hyderabad Survey\",\"status\":\"READY\"}\n404 Not Found · empty body (demo implementation)",
    "title": "Test success and missing project",
    "path": "verification/project-api.http",
    "step": 14,
    "color": "#f0a373"
  },
  "ATSJ-008": {
    "app": "VS Code",
    "screen": "VS Code / ProjectCard.jsx",
    "body": "import {useEffect,useState} from 'react';\nexport default function ProjectCard(){\n  const [project,setProject]=useState(null);\n  const [error,setError]=useState('');\n  useEffect(()=>{fetch('/api/projects/SUR-101')\n    .then(r=>{if(!r.ok)throw Error('Project unavailable');return r.json();})\n    .then(setProject).catch(e=>setError(e.message));},[]);\n  if(error)return <p>{error}</p>;\n  return project ? <article><h2>{project.name}</h2><p>{project.id} · {project.status}</p></article> : <p>Loading…</p>;\n}",
    "result": "",
    "title": "Render the project in React",
    "path": "application/frontend/src/ProjectCard.jsx",
    "step": 16,
    "color": "#64a9df"
  },
  "ATSJ-009": {
    "app": "Chrome DevTools",
    "screen": "Chrome DevTools / Network",
    "body": "Request URL|http://localhost:5173/api/projects/SUR-101\nMethod|GET\nStatus|200 OK\nResponse|{\"id\":\"SUR-101\",\"name\":\"Hyderabad Survey\",\"status\":\"READY\"}\nNote|Vite development proxy forwards /api to localhost:8080",
    "result": "",
    "title": "Inspect the frontend network request",
    "path": "verification/browser-network.txt",
    "step": 18,
    "color": "#d9c77b"
  },
  "ATSJ-010": {
    "app": "GeoPlatform",
    "screen": "ATSJ GeoPlatform / Project overview",
    "body": "{\"id\":\"SUR-101\",\"name\":\"Hyderabad Survey\",\"status\":\"READY\",\"view\":\"Project overview\"}",
    "result": "",
    "title": "Verify the product feature",
    "path": "product/survey-card.json",
    "step": 20,
    "color": "#69c9b9"
  },
  "ATSJ-011": {
    "app": "GitHub",
    "screen": "GitHub / Pull requests / #101",
    "body": "Branch|feature/ATSJ-101-project-details\nChanged files|V001__projects.sql, ProjectController.java, ProjectCard.jsx\nReview|Parameter binding is correct; add integration tests before real merge.\nDemo disposition|Approved for illustrative replay",
    "result": "",
    "title": "Review and commit the change",
    "path": "reviews/PR-101.md",
    "step": 22,
    "color": "#b7c1cd"
  },
  "ATSJ-012": {
    "app": "GitHub Actions",
    "screen": "Actions / Example CI",
    "body": "name: Example CI\non: [pull_request]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-java@v4\n        with:\n          distribution: temurin\n          java-version: '21'\n      - run: mvn -f application/backend/pom.xml verify",
    "result": "Simulated job plan · checkout → setup Java → verify (not executed)",
    "title": "Inspect a build pipeline",
    "path": ".github/workflows/example-ci.yml",
    "step": 24,
    "color": "#8fbbd8"
  },
  "ATSJ-013": {
    "app": "Docker Desktop",
    "screen": "Docker Desktop / Images",
    "body": "FROM eclipse-temurin:21-jre\nWORKDIR /app\nCOPY target/atsj.jar app.jar\nEXPOSE 8080\nENTRYPOINT [\"java\",\"-jar\",\"app.jar\"]",
    "result": "Demo image: atsj-api:0.1 · not built",
    "title": "Package the backend image",
    "path": "deployment/Dockerfile",
    "step": 26,
    "color": "#71b7e8"
  },
  "ATSJ-014": {
    "app": "AWS Console",
    "screen": "AWS / S3 + Lambda + DynamoDB",
    "body": "{\"bucket\":\"atsj-demo-imagery-example\",\"object\":\"SUR-101/preview.tif\",\"event\":\"ObjectCreated\",\"lambda\":\"image-metadata\",\"table\":\"ImageryMetadata\",\"partitionKey\":\"projectId\",\"sortKey\":\"objectKey\"}",
    "result": "S3 → Lambda → DynamoDB · illustrative",
    "title": "Plan object storage and metadata",
    "path": "cloud/resources.json",
    "step": 28,
    "color": "#e6b26c"
  },
  "ATSJ-015": {
    "app": "Kubernetes",
    "screen": "Kubernetes / Workloads",
    "body": "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: atsj-api\nspec:\n  replicas: 2\n  selector:\n    matchLabels: {app: atsj-api}\n  template:\n    metadata:\n      labels: {app: atsj-api}\n    spec:\n      containers:\n        - name: api\n          image: example.invalid/atsj-api:0.1\n          ports:\n            - containerPort: 8080",
    "result": "Desired replicas: 2 · actual cluster not provisioned",
    "title": "Inspect deployment configuration",
    "path": "deployment/k8s.yaml",
    "step": 30,
    "color": "#a3a8f1"
  },
  "ATSJ-016": {
    "app": "Grafana",
    "screen": "Grafana / API health",
    "body": "{\"window\":\"5m\",\"requestsPerSecond\":12,\"p95LatencyMs\":85,\"errorRatePercent\":0.2,\"metricSource\":\"synthetic demo\"}",
    "result": "",
    "title": "Inspect production-style metrics",
    "path": "observability/metrics.json",
    "step": 32,
    "color": "#e5a879"
  }
};

(()=>{
const ide=window.CODE_IDE, demos=window.ATSJ_DEMO, $=id=>document.getElementById(id), select=$('toolIndex'),host=$('toolPreview'),editor=$('editor'),toggle=$('toolView');
let enabled=true, key="";
select.add(new Option("Software demos · 16",""));
for(const d of Object.values(demos))select.add(new Option(d.app+" · step "+d.step,d.step));
select.onchange=()=>{if(select.value)ide.setStep(Number(select.value));select.value="";};
toggle.onclick=()=>{enabled=!enabled;toggle.setAttribute("aria-pressed",String(enabled));key="";render()};
function node(tag,value,cls){const el=document.createElement(tag);if(value!==undefined)el.textContent=value;if(cls)el.className=cls;return el}
function rows(parent,items){for(const item of items){const line=node("div",undefined,"toolRow");line.append(node("b",item[0]),node("span",item[1]));parent.append(line)}}
function render(){
 const st=ide.state,event=ide.replay[st.step-1], b=st.selected||event?.block,d=demos[b?.lessonId];const k=st.step+"|"+(b?.lessonId||"")+"|"+enabled+"|"+st.activePath;
 if(k===key)return;key=k;
 const show=!!(enabled&&d&&!["IntelliJ IDEA","VS Code","Terminal"].includes(d.app)&&b.number<=st.step);
 host.hidden=!show;editor.style.visibility=show?"hidden":"";
 if(!show)return;
 host.replaceChildren();const header=node("div",undefined,"toolHead"),brand=node("strong",d.screen);brand.style.color=d.color;header.append(brand,node("span","SIMULATION","toolTag"));host.append(header);
 const nav=node("div",undefined,"toolNav"),tabs={
 "Slack":["Channels","#survey-platform","Thread"],"Jira":["Backlog","Sprint","Issue details"],"Confluence":["Space","Pages","API contract"],"DBeaver":["SQL Editor","Results","Data"],"Postman":["Collections","GET","Response"],"Chrome DevTools":["Elements","Console","Network"],"GeoPlatform":["Projects","Datasets","Overview"],"GitHub":["Code","Pull requests","Files changed"],"GitHub Actions":["Actions","Workflow","Jobs"],"Docker Desktop":["Containers","Images","Volumes"],"AWS Console":["S3","Lambda","DynamoDB"],"Kubernetes":["Workloads","Deployments","Pods"],"Grafana":["Dashboards","API health","Last 5m"]};
 for(const t of tabs[d.app]||[])nav.append(node("span",t));host.append(nav);
 const body=node("div",undefined,"toolBody");body.append(node("h3",d.title));
 if(d.app==="GeoPlatform"){const card=node("div",undefined,"toolResult");card.append(node("strong","Hyderabad Survey"),node("div","SUR-101 · READY"));body.append(card,node("div",undefined,"toolMap"))}
 else if(d.app==="Grafana"){const v=JSON.parse(d.body),grid=node("div",undefined,"toolMetric");for(const [label,val] of [["Requests/s",v.requestsPerSecond],["p95 latency",v.p95LatencyMs+" ms"],["Error rate",v.errorRatePercent+"%"]]){const c=node("div");c.append(node("b",val),node("span",label));grid.append(c)}body.append(grid);const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 300 80");svg.setAttribute("width","100%");const p=document.createElementNS(svg.namespaceURI,"polyline");p.setAttribute("points","0,60 30,58 60,46 90,53 120,31 150,40 180,46 210,35 240,39 270,23 300,35");p.setAttribute("fill","none");p.setAttribute("stroke","#82c9a0");p.setAttribute("stroke-width","2");svg.append(p);body.append(svg)}
 else if(d.app==="AWS Console"){const v=JSON.parse(d.body);rows(body,[["S3 bucket",v.bucket],["Object",v.object],["Event",v.event],["Lambda",v.lambda],["DynamoDB",v.table],["Keys",v.partitionKey+" / "+v.sortKey]])}
 else if(d.app==="Postman"){const req=node("div",undefined,"toolResult");req.textContent="GET   http://localhost:8080/api/projects/SUR-101";body.append(req,node("pre",d.body,"toolCode"))}
 else if(["Slack","Jira","Confluence","Chrome DevTools","GitHub"].includes(d.app)){rows(body,d.body.split("\n").map(l=>{const i=l.indexOf("|");return i<0?["",l]:[l.slice(0,i),l.slice(i+1)]}))}
 else body.append(node("pre",d.body,"toolCode"));
 if(d.result)body.append(node("div",d.result,"toolResult"));
 body.append(node("div","Illustrative replay · not a live tool, server, AWS account or cluster. Use Tool preview to return to original source editor.","toolCaption"));host.append(body)
}
new MutationObserver(render).observe($('selection'),{childList:true,subtree:true,characterData:true});render();
})();
