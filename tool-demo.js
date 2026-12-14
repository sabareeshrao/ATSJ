window.ATSJ_DEMO={
  "ATSJ-R001": {
    "app": "IntelliJ IDEA",
    "domain": "REST APIs",
    "phase": "01 · Java REST APIs",
    "path": "services/survey-api/src/main/java/com/atsj/SurveyController.java",
    "title": "Expose aerial survey metadata",
    "screen": "IntelliJ IDEA / SurveyController.java",
    "body": "package com.atsj;\nimport org.springframework.web.bind.annotation.*;\nimport java.util.List;\n@RestController\n@RequestMapping(\"/api/surveys\")\npublic class SurveyController {\n    @GetMapping\n    public List<Survey> list() {\n        return List.of(new Survey(\"SUR-101\", \"Hyderabad survey\", \"READY\",\n            17.3850, 78.4867));\n    }\n    record Survey(String id, String name, String status,\n                  double latitude, double longitude) {}\n}",
    "te": "మన application లో aerial survey information ని frontend కి అందించడానికి ముందుగా REST API అవసరం. Spring Boot లో @RestController తో HTTP request handle చేసే class create చేస్తున్నాం. GET /api/surveys కి response JSON రూపంలో వస్తుంది. ప్రస్తుతం ఒక sample record వాడుతున్నాం; తర్వాత database మరియు imagery processing service ని connect చేస్తాం. Latitude, longitude ద్వారా map లో survey location చూపించవచ్చు. ఇక్కడ మన పని software development; GIS software లో survey తయారు చేయడం కాదు.",
    "color": "#79bf9c",
    "layer": "Java source",
    "result": "Sample JSON response · SUR-101 / READY / 17.3850, 78.4867",
    "step": 2
  },
  "ATSJ-R002": {
    "app": "React",
    "domain": "Web mapping",
    "phase": "02 · React mapping interface",
    "path": "mapping-ui/src/SurveyMap.jsx",
    "title": "Display the survey on a map",
    "screen": "React / SurveyMap.jsx",
    "body": "import {useEffect, useState} from \"react\";\nimport {MapContainer, Marker, Popup, TileLayer} from \"react-leaflet\";\nexport default function SurveyMap() {\n  const [surveys, setSurveys] = useState([]);\n  useEffect(() => { fetch(\"/api/surveys\")\n    .then(r => { if (!r.ok) throw Error(\"API failed\"); return r.json(); })\n    .then(setSurveys).catch(console.error); }, []);\n  return <MapContainer center={[17.385,78.4867]} zoom={12} style={{height: 360}}>\n    <TileLayer url=\"https://tile.openstreetmap.org/{z}/{x}/{y}.png\"\n      attribution=\"&copy; OpenStreetMap contributors\"/>\n    {surveys.map(s => <Marker key={s.id} position={[s.latitude,s.longitude]}>\n      <Popup>{s.name} · {s.status}</Popup>\n    </Marker>)}\n  </MapContainer>;\n}",
    "te": "Backend నుంచి survey data వస్తోంది కాబట్టి React ద్వారా map మీద marker చూపించవచ్చు. useEffect లో API call చేసి response ని state లో store చేస్తున్నాం. Survey latitude, longitude values ని Marker కి pass చేస్తే geographical location display అవుతుంది. React Leaflet మన proposed mapping library; ఆమె résumé లో React మాత్రమే confirm అయింది. Map rendering కి GIS operator అవ్వాల్సిన అవసరం లేదు కానీ coordinate order, data format లాంటి basics తెలుసుకోవాలి.",
    "color": "#64a9df",
    "layer": "React source",
    "result": "Illustrative map marker · SUR-101",
    "step": 4
  },
  "ATSJ-R003": {
    "app": "Docker Desktop",
    "domain": "Microservices",
    "phase": "03 · Microservices & containers",
    "path": "services/survey-api/Dockerfile",
    "title": "Containerize the survey API",
    "screen": "Docker Desktop / Images",
    "body": "FROM eclipse-temurin:21-jre\nWORKDIR /app\nCOPY target/survey-api.jar app.jar\nEXPOSE 8080\nENTRYPOINT [\"java\",\"-jar\",\"app.jar\"]",
    "te": "మన survey API ఒక independent service గా package చేస్తున్నాం. JAR file ని Java runtime ఉన్న container image లో copy చేస్తే developer machine నుంచి deployment environment వరకు same execution setup ఉంటుంది. Image immutable artifact, container దాని running instance. మరో imagery worker service ని కూడా విడిగా containerize చేయడం వల్ల అవసరమైన service ని మాత్రమే scale చేయవచ్చు. Build అయిన JAR లేకుండా ఈ Dockerfile execute కాదు.",
    "color": "#71b7e8",
    "layer": "Container configuration",
    "result": "Planned image · survey-api:0.1 · not built",
    "step": 6
  },
  "ATSJ-R004": {
    "app": "Kubernetes",
    "domain": "Microservices",
    "phase": "03 · Microservices & containers",
    "path": "deploy/survey-api.yaml",
    "title": "Scale the survey API independently",
    "screen": "Kubernetes / Workloads",
    "body": "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: survey-api\nspec:\n  replicas: 2\n  selector:\n    matchLabels: {app: survey-api}\n  template:\n    metadata:\n      labels: {app: survey-api}\n    spec:\n      containers:\n        - name: api\n          image: example.invalid/survey-api:0.1\n          ports:\n            - containerPort: 8080",
    "te": "ఒక aerial survey application కి requests ఎక్కువైనప్పుడు ఒక్క instance మీద load పెరుగుతుంది. Kubernetes Deployment ద్వారా desired replicas define చేస్తున్నాం. ఒక Pod fail అయితే controller replacement Pod create చేయడానికి ప్రయత్నిస్తుంది. API మరియు processing worker వేర్వేరు workloads అయితే workload కి తగ్గట్టు independently scale చేయవచ్చు. నిజంగా deploy చేయాలంటే registry image, Service, configuration మరియు health probes అవసరం.",
    "color": "#a3a8f1",
    "layer": "Orchestration plan",
    "result": "Desired replicas: 2 · cluster not provisioned",
    "step": 8
  },
  "ATSJ-R005": {
    "app": "AWS S3",
    "domain": "Serverless imagery pipeline",
    "phase": "04 · AWS imagery pipeline",
    "path": "cloud/s3-upload.json",
    "title": "Receive an aerial imagery object",
    "screen": "AWS S3 / Objects",
    "body": "{\n  \"bucket\": \"atsj-training-imagery-example\",\n  \"key\": \"SUR-101/preview.tif\",\n  \"contentType\": \"image/tiff\",\n  \"event\": \"s3:ObjectCreated:*\"\n}",
    "te": "ఇప్పుడు survey metadata మాత్రమే కాకుండా aerial imagery కూడా manage చేయాలి. TIFF file లాంటి పెద్ద binary data ని DynamoDB item లో store చేయడం కంటే S3 object storage సరైన option. Bucket మరియు object key ద్వారా file identify చేయవచ్చు. Upload complete అయినప్పుడు S3 event notification configure చేస్తే processing workflow start అవుతుంది. ఈ demo bucket fictitious; real AWS resources create చేయలేదు.",
    "color": "#e6b26c",
    "layer": "Cloud storage",
    "result": "Synthetic object · SUR-101/preview.tif",
    "step": 10
  },
  "ATSJ-R006": {
    "app": "AWS Lambda",
    "domain": "Serverless imagery pipeline",
    "phase": "04 · AWS imagery pipeline",
    "path": "cloud/worker/src/main/java/com/atsj/ImageEventHandler.java",
    "title": "Extract metadata from the imagery event",
    "screen": "AWS Lambda / Function code",
    "body": "package com.atsj;\nimport com.amazonaws.services.lambda.runtime.Context;\nimport com.amazonaws.services.lambda.runtime.RequestHandler;\nimport com.amazonaws.services.lambda.runtime.events.S3Event;\nimport software.amazon.awssdk.services.dynamodb.DynamoDbClient;\nimport software.amazon.awssdk.services.dynamodb.model.AttributeValue;\nimport java.util.Map;\npublic class ImageEventHandler implements RequestHandler<S3Event,Void> {\n  private final DynamoDbClient db = DynamoDbClient.create();\n  public Void handleRequest(S3Event event, Context context) {\n    for (var record : event.getRecords()) {\n      String key = record.getS3().getObject().getUrlDecodedKey();\n      String projectId = key.split(\"/\", 2)[0];\n      db.putItem(r -> r.tableName(\"ImageryMetadata\").item(Map.of(\n        \"projectId\", AttributeValue.fromS(projectId),\n        \"objectKey\", AttributeValue.fromS(key),\n        \"status\", AttributeValue.fromS(\"RECEIVED\"))));\n    }\n    return null;\n  }\n}",
    "te": "S3 లో file upload అయిన తర్వాత Lambda event receive చేస్తుంది. Object key నుంచి survey ID extract చేసి DynamoDB లో metadata record save చేస్తున్నాం. Lambda కి పూర్తి server manually manage చేయాల్సిన అవసరం ఉండదు. ఈ sample actual image pixels process చేయదు; metadata registration మాత్రమే. తర్వాత image validation, thumbnail generation, failure retry మరియు duplicate events handling add చేస్తాం. Function కి DynamoDB write permission అవసరం.",
    "color": "#edaa76",
    "layer": "Serverless Java",
    "result": "Synthetic execution · metadata registered as RECEIVED",
    "step": 12
  },
  "ATSJ-R007": {
    "app": "AWS DynamoDB",
    "domain": "Serverless imagery pipeline",
    "phase": "04 · AWS imagery pipeline",
    "path": "cloud/dynamodb-item.json",
    "title": "Store searchable imagery metadata",
    "screen": "AWS DynamoDB / Explore items",
    "body": "{\n  \"table\": \"ImageryMetadata\",\n  \"partitionKey\": \"projectId\",\n  \"sortKey\": \"objectKey\",\n  \"item\": {\n    \"projectId\": \"SUR-101\",\n    \"objectKey\": \"SUR-101/preview.tif\",\n    \"status\": \"RECEIVED\"\n  }\n}",
    "te": "Lambda save చేసిన metadata ఇప్పుడు DynamoDB లో కనిపిస్తుంది. Partition key projectId వల్ల ఒక survey కి సంబంధించిన objects query చేయడం సులభం. Sort key objectKey వల్ల ఒక survey కింద multiple images distinguish చేయవచ్చు. అదే key తో event మళ్లీ వస్తే అదే item overwrite అవుతుంది; production లో stale events మరియు state transitions కూడా handle చేయాలి. S3 లో actual image ఉంటుంది, DynamoDB లో దానికి సంబంధించిన metadata ఉంటుంది.",
    "color": "#e9c17f",
    "layer": "NoSQL metadata",
    "result": "Synthetic item · SUR-101 / preview.tif / RECEIVED",
    "step": 14
  },
  "ATSJ-R008": {
    "app": "Database indexing",
    "domain": "Performance optimization",
    "phase": "05 · Performance engineering",
    "path": "performance/imagery-index.json",
    "title": "Replace a scan with a keyed query",
    "screen": "DynamoDB / Access pattern comparison",
    "body": "{\n  \"before\": \"Scan all items and filter by projectId\",\n  \"after\": \"Query partition key projectId = SUR-101\",\n  \"index\": \"Table primary key: projectId + objectKey\",\n  \"note\": \"For status-only searches, evaluate a separate GSI.\"\n}",
    "te": "Data పెరిగినప్పుడు ప్రతి record scan చేసి filter చేయడం expensive కావచ్చు. మనకు projectId ముందే తెలుసు కాబట్టి DynamoDB Query ద్వారా ఆ partition కి సంబంధించిన records మాత్రమే read చేయాలి. Table key design ఒక access pattern కి సరిపోతే unnecessary scan avoid అవుతుంది. ఇతర search patterns కోసం GSI అవసరమా అని workload ఆధారంగా decide చేయాలి. Actual performance numbers benchmark చేసిన తర్వాతే చెప్పాలి.",
    "color": "#c9b0e5",
    "layer": "Database access pattern",
    "result": "Comparison only · no measured latency or cost claims",
    "step": 16
  },
  "ATSJ-R009": {
    "app": "Code refactoring",
    "domain": "Performance optimization",
    "phase": "05 · Performance engineering",
    "path": "services/survey-api/src/main/java/com/atsj/ImageryRepository.java",
    "title": "Refactor the data access code",
    "screen": "IntelliJ IDEA / ImageryRepository.java",
    "body": "package com.atsj;\nimport java.util.List;\nimport java.util.Map;\nimport software.amazon.awssdk.services.dynamodb.DynamoDbClient;\nimport software.amazon.awssdk.services.dynamodb.model.AttributeValue;\npublic class ImageryRepository {\n  private final DynamoDbClient db;\n  public ImageryRepository(DynamoDbClient db) { this.db = db; }\n  public List<Map<String,AttributeValue>> findBySurvey(String id) {\n    var request = software.amazon.awssdk.services.dynamodb.model.QueryRequest.builder()\n      .tableName(\"ImageryMetadata\")\n      .keyConditionExpression(\"projectId = :id\")\n      .expressionAttributeValues(Map.of(\":id\", AttributeValue.fromS(id)))\n      .build();\n    var items = new java.util.ArrayList<Map<String,AttributeValue>>();\n    db.queryPaginator(request).forEach(page -> items.addAll(page.items()));\n    return items;\n  }\n}",
    "te": "ముందు data access logic లో scan వాడితే table పెరిగే కొద్దీ latency మరియు read cost పెరిగే అవకాశం ఉంది. ఇప్పుడు repository class లో query logic isolate చేస్తున్నాం. Query pagination కూడా handle చేస్తున్నాం కాబట్టి first page మాత్రమే తీసుకునే bug ఉండదు. కానీ unlimited results memory లో collect చేయడం పెద్ద dataset కి సరిపోదు; production API లో bounded pagination introduce చేయాలి. Refactoring తర్వాత behavior correct గా ఉందా tests తో, speed మెరుగుపడిందా benchmark తో prove చేయాలి.",
    "color": "#b0cda4",
    "layer": "Refactored Java source",
    "result": "Illustrative code change · benchmark pending",
    "step": 18
  }
};

(()=>{
const ide=window.CODE_IDE, demos=window.ATSJ_DEMO, $=id=>document.getElementById(id), select=$('toolIndex'),host=$('toolPreview'),editor=$('editor'),toggle=$('toolView');
let enabled=true, key="";
select.add(new Option("Résumé demos · 9",""));
for(const d of Object.values(demos))select.add(new Option(d.app+" · step "+d.step,d.step));
select.onchange=()=>{if(select.value)ide.setStep(Number(select.value));select.value="";};
toggle.onclick=()=>{enabled=!enabled;toggle.setAttribute("aria-pressed",String(enabled));key="";render()};
function node(tag,value,cls){const el=document.createElement(tag);if(value!==undefined)el.textContent=value;if(cls)el.className=cls;return el}
function rows(parent,items){for(const item of items){const line=node("div",undefined,"toolRow");line.append(node("b",item[0]),node("span",item[1]));parent.append(line)}}
function render(){
 const st=ide.state,event=ide.replay[st.step-1], b=st.selected||event?.block,d=demos[b?.lessonId];const k=st.step+"|"+(b?.lessonId||"")+"|"+enabled+"|"+st.activePath;
 if(k===key)return;key=k;
 const show=!!(enabled&&d&&!["IntelliJ IDEA","Code refactoring"].includes(d.app)&&b.number<=st.step);
 host.hidden=!show;editor.style.visibility=show?"hidden":"";
 if(!show)return;
 host.replaceChildren();const header=node("div",undefined,"toolHead"),brand=node("strong",d.screen);brand.style.color=d.color;header.append(brand,node("span","SIMULATION","toolTag"));host.append(header);
 const nav=node("div",undefined,"toolNav"),tabs={
 "Slack":["Channels","#survey-platform","Thread"],"Jira":["Backlog","Sprint","Issue details"],"Confluence":["Space","Pages","API contract"],"DBeaver":["SQL Editor","Results","Data"],"Postman":["Collections","GET","Response"],"Chrome DevTools":["Elements","Console","Network"],"GeoPlatform":["Projects","Datasets","Overview"],"GitHub":["Code","Pull requests","Files changed"],"GitHub Actions":["Actions","Workflow","Jobs"],"Docker Desktop":["Containers","Images","Volumes"],"AWS Console":["S3","Lambda","DynamoDB"],"Kubernetes":["Workloads","Deployments","Pods"],"Grafana":["Dashboards","API health","Last 5m"],"React":["Map","Layers","Survey markers"],"AWS S3":["Buckets","Objects","Properties"],"AWS Lambda":["Functions","Code","Monitor"],"AWS DynamoDB":["Tables","Explore items","Indexes"],"Database indexing":["Access patterns","Scan","Query"]};
 for(const t of tabs[d.app]||[])nav.append(node("span",t));host.append(nav);
 const body=node("div",undefined,"toolBody");body.append(node("h3",d.title));
 if(d.app==="React"){const card=node("div",undefined,"toolResult");card.append(node("strong","Hyderabad survey"),node("div","SUR-101 · READY · 17.3850, 78.4867"));body.append(card,node("div",undefined,"toolMap"))}
 else if(d.app==="Grafana"){const v=JSON.parse(d.body),grid=node("div",undefined,"toolMetric");for(const [label,val] of [["Requests/s",v.requestsPerSecond],["p95 latency",v.p95LatencyMs+" ms"],["Error rate",v.errorRatePercent+"%"]]){const c=node("div");c.append(node("b",val),node("span",label));grid.append(c)}body.append(grid);const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 300 80");svg.setAttribute("width","100%");const p=document.createElementNS(svg.namespaceURI,"polyline");p.setAttribute("points","0,60 30,58 60,46 90,53 120,31 150,40 180,46 210,35 240,39 270,23 300,35");p.setAttribute("fill","none");p.setAttribute("stroke","#82c9a0");p.setAttribute("stroke-width","2");svg.append(p);body.append(svg)}
 else if(d.app==="AWS S3"||d.app==="AWS DynamoDB"||d.app==="Database indexing"){const v=JSON.parse(d.body);rows(body,Object.entries(v).map(([k,val])=>[k,typeof val==="object"?JSON.stringify(val):String(val)]))}
 else if(d.app==="Postman"){const req=node("div",undefined,"toolResult");req.textContent="GET   http://localhost:8080/api/projects/SUR-101";body.append(req,node("pre",d.body,"toolCode"))}
 else if(["Slack","Jira","Confluence","Chrome DevTools","GitHub"].includes(d.app)){rows(body,d.body.split("\n").map(l=>{const i=l.indexOf("|");return i<0?["",l]:[l.slice(0,i),l.slice(i+1)]}))}
 else body.append(node("pre",d.body,"toolCode"));
 if(d.result)body.append(node("div",d.result,"toolResult"));
 body.append(node("div","Illustrative replay · not a live tool, server, AWS account or cluster. Use Tool preview to return to original source editor.","toolCaption"));host.append(body)
}
new MutationObserver(render).observe($('selection'),{childList:true,subtree:true,characterData:true});render();
})();
