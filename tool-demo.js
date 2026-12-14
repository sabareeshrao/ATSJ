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
    "step": 2,
    "day": 0,
    "time": "Demo"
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
    "step": 4,
    "day": 0,
    "time": "Demo"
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
    "step": 6,
    "day": 0,
    "time": "Demo"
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
    "step": 8,
    "day": 0,
    "time": "Demo"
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
    "step": 10,
    "day": 0,
    "time": "Demo"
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
    "step": 12,
    "day": 0,
    "time": "Demo"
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
    "step": 14,
    "day": 0,
    "time": "Demo"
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
    "step": 16,
    "day": 0,
    "time": "Demo"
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
    "step": 18,
    "day": 0,
    "time": "Demo"
  },
  "ATSJ-D1-01": {
    "app": "IntelliJ IDEA",
    "domain": "REST APIs",
    "phase": "Day 01 · Survey API — validation and error handling",
    "path": "services/survey-api/src/main/java/com/atsj/SurveyLookup.java",
    "title": "Validate the requested survey ID",
    "screen": "IntelliJ IDEA / SurveyLookup.java",
    "body": "package com.atsj;\nimport java.util.regex.Pattern;\npublic class SurveyLookup {\n  private static final Pattern ID = Pattern.compile(\"SUR-[0-9]{3}\");\n  public static boolean isValid(String id) {\n    return id != null && ID.matcher(id).matches();\n  }\n}",
    "te": "మన baseline API sample survey list ఇస్తోంది. ఇప్పుడు individual survey lookup add చేసే ముందు ID format validate చేద్దాం. SUR-101 లాంటి ID valid, కానీ arbitrary text invalid. Request ని database వరకు పంపకముందే validate చేస్తే unnecessary work తగ్గుతుంది. అయితే valid format ఉన్న ప్రతి ID database లో ఉండాలనే guarantee లేదు; existence check వేరుగా చేయాలి.",
    "color": "#79bf9c",
    "layer": "Java source",
    "result": "Examples: SUR-101 → valid; abc → invalid",
    "step": 20,
    "day": 1,
    "time": "09:15"
  },
  "ATSJ-D1-02": {
    "app": "IntelliJ IDEA",
    "domain": "REST APIs",
    "phase": "Day 01 · Survey API — validation and error handling",
    "path": "services/survey-api/src/main/java/com/atsj/SurveyDetailController.java",
    "title": "Return 400 or 404 for invalid or missing surveys",
    "screen": "IntelliJ IDEA / SurveyDetailController.java",
    "body": "package com.atsj;\nimport org.springframework.http.ResponseEntity;\nimport org.springframework.web.bind.annotation.*;\nimport java.util.Map;\n@RestController\n@RequestMapping(\"/api/surveys\")\npublic class SurveyDetailController {\n @GetMapping(\"/{id}\")\n public ResponseEntity<?> find(@PathVariable String id) {\n   if (!SurveyLookup.isValid(id)) return ResponseEntity.badRequest().build();\n   if (!id.equals(\"SUR-101\")) return ResponseEntity.notFound().build();\n   return ResponseEntity.ok(Map.of(\"id\",id,\"name\",\"Hyderabad survey\",\n     \"status\",\"READY\",\"latitude\",17.385,\"longitude\",78.4867));\n }\n}",
    "te": "ఇప్పుడు validation method ని controller లో ఉపయోగిస్తున్నాం. Invalid format అయితే 400, valid ID ఉన్నా record లేకపోతే 404. ఈ distinction client కి error cause అర్థం చేసుకోవడానికి ఉపయోగపడుతుంది. ప్రస్తుతం in-memory sample record వాడుతున్నాం. తర్వాత persistent repository connect చేయవచ్చు. API contract stable గా ఉండటం వల్ల React component కి data source మారిన విషయం తెలియాల్సిన అవసరం లేదు.",
    "color": "#79bf9c",
    "layer": "Java source",
    "result": "Expected HTTP: 200 / 400 / 404",
    "step": 22,
    "day": 1,
    "time": "10:45"
  },
  "ATSJ-D1-03": {
    "app": "IntelliJ IDEA",
    "domain": "REST APIs",
    "phase": "Day 01 · Survey API — validation and error handling",
    "path": "services/survey-api/src/test/java/com/atsj/SurveyDetailControllerTest.java",
    "title": "Add regression tests for API responses",
    "screen": "IntelliJ IDEA / SurveyDetailControllerTest.java",
    "body": "package com.atsj;\nimport org.junit.jupiter.api.Test;\nimport static org.junit.jupiter.api.Assertions.*;\nclass SurveyDetailControllerTest {\n private final SurveyDetailController controller = new SurveyDetailController();\n @Test void valid() { assertEquals(200, controller.find(\"SUR-101\").getStatusCode().value()); }\n @Test void malformed() { assertEquals(400, controller.find(\"abc\").getStatusCode().value()); }\n @Test void missing() { assertEquals(404, controller.find(\"SUR-999\").getStatusCode().value()); }\n}",
    "te": "Feature implement చేసిన తర్వాత expected behavior future changes లో break కాకుండా regression tests రాయాలి. ఇక్కడ controller method ని directly call చేసి మూడు cases verify చేస్తున్నాం. ఇవి HTTP integration tests కావు; actual routing మరియు JSON serialization కోసం MockMvc tests కూడా అవసరం. Tests నిజంగా execute చేసిన output ఇక్కడ లేదు; ఇది training expectation.",
    "color": "#79bf9c",
    "layer": "Java source",
    "result": "3 proposed unit cases · not executed",
    "step": 24,
    "day": 1,
    "time": "13:30"
  },
  "ATSJ-D1-04": {
    "app": "React",
    "domain": "Web mapping",
    "phase": "Day 01 · Survey API — validation and error handling",
    "path": "mapping-ui/src/SurveyStatus.jsx",
    "title": "Connect map selection to survey details",
    "screen": "React / SurveyStatus.jsx",
    "body": "import {useEffect,useState} from \"react\";\nexport default function SurveyStatus({id}) {\n const [state,setState]=useState({loading:true});\n useEffect(()=>{\n   const abort=new AbortController();\n   setState({loading:true});\n   fetch(\"/api/surveys/\"+encodeURIComponent(id),{signal:abort.signal})\n     .then(r=>{if(!r.ok)throw Error(\"Survey unavailable: \"+r.status);return r.json()})\n     .then(data=>setState({data}))\n     .catch(e=>{if(e.name!==\"AbortError\")setState({error:e.message})});\n   return ()=>abort.abort();\n },[id]);\n if(state.loading)return <p>Loading…</p>;\n if(state.error)return <p role=\"alert\">{state.error}</p>;\n return <section>{state.data.name} · {state.data.status}</section>;\n}",
    "te": "Map లో user marker select చేసినప్పుడు detail API call చేయాలి. id మారితే useEffect మళ్లీ execute అవుతుంది. పాత request ఇంకా pending ఉంటే AbortController ద్వారా cancel చేస్తున్నాం; లేకపోతే previous selection response కొత్త selection ని overwrite చేయొచ్చు. Loading, error, success మూడు states handle చేయడం frontend లో ముఖ్యమైన పని.",
    "color": "#64a9df",
    "layer": "React source",
    "result": "Map selection → SUR-101 · READY",
    "step": 26,
    "day": 1,
    "time": "15:30"
  },
  "ATSJ-D2-01": {
    "app": "AWS S3",
    "domain": "Serverless imagery pipeline",
    "phase": "Day 02 · Aerial imagery — event-driven metadata",
    "path": "cloud/day02-object.json",
    "title": "Inspect a newly uploaded survey image",
    "screen": "AWS S3 / day02-object.json",
    "body": "{\"bucket\":\"atsj-training-imagery-example\",\"key\":\"SUR-101/tile-001.tif\",\"sizeBytes\":5242880,\"event\":\"ObjectCreated:Put\",\"versionId\":\"demo-v1\"}",
    "te": "మొదటి రోజు survey details complete అయ్యాయి. ఇప్పుడు అదే SUR-101 project కి imagery upload వస్తోంది. S3 object key లో project ID మరియు file పేరు ఉన్నాయి. Event లోని metadata ద్వారా worker ఏ object process చేయాలో తెలుసుకుంటుంది. sizeBytes sample value మాత్రమే; actual image upload జరగలేదు.",
    "color": "#e6b26c",
    "layer": "Cloud storage",
    "result": "Object created · SUR-101/tile-001.tif",
    "step": 28,
    "day": 2,
    "time": "09:15"
  },
  "ATSJ-D2-02": {
    "app": "AWS Lambda",
    "domain": "Serverless imagery pipeline",
    "phase": "Day 02 · Aerial imagery — event-driven metadata",
    "path": "cloud/worker/src/main/java/com/atsj/ImageKey.java",
    "title": "Reject malformed imagery event keys",
    "screen": "AWS Lambda / ImageKey.java",
    "body": "package com.atsj;\npublic record ImageKey(String projectId,String objectKey) {\n public static ImageKey parse(String key) {\n   String[] parts=key.split(\"/\",2);\n   if(parts.length!=2 || !parts[0].matches(\"SUR-[0-9]{3}\")\n       || parts[1].isBlank() || !parts[1].toLowerCase(java.util.Locale.ROOT).endsWith(\".tif\"))\n     throw new IllegalArgumentException(\"Unsupported imagery key\");\n   return new ImageKey(parts[0],key);\n }\n}",
    "te": "S3 event వచ్చిందంటే ప్రతి key మన expected format లో ఉంటుందని assume చేయకూడదు. Parser లో survey prefix, file name, TIFF extension validate చేస్తున్నాం. Extension check alone actual TIFF format prove చేయదు; later file signature validation అవసరం. Invalid key ని process చేయకపోవడం వల్ల తప్పు metadata records create కాకుండా ఉంటాయి.",
    "color": "#edaa76",
    "layer": "Serverless Java",
    "result": "Expected: SUR-101/tile-001.tif → accepted",
    "step": 30,
    "day": 2,
    "time": "10:45"
  },
  "ATSJ-D2-03": {
    "app": "AWS Lambda",
    "domain": "Serverless imagery pipeline",
    "phase": "Day 02 · Aerial imagery — event-driven metadata",
    "path": "cloud/worker/src/main/java/com/atsj/MetadataWriter.java",
    "title": "Prevent duplicate upload registration",
    "screen": "AWS Lambda / MetadataWriter.java",
    "body": "package com.atsj;\nimport java.util.Map;\nimport software.amazon.awssdk.services.dynamodb.DynamoDbClient;\nimport software.amazon.awssdk.services.dynamodb.model.*;\npublic class MetadataWriter {\n private final DynamoDbClient db;\n public MetadataWriter(DynamoDbClient db){this.db=db;}\n public void register(ImageKey key) {\n  try {\n   db.putItem(r->r.tableName(\"ImageryMetadata\")\n    .item(Map.of(\"projectId\",AttributeValue.fromS(key.projectId()),\n       \"objectKey\",AttributeValue.fromS(key.objectKey()),\n       \"status\",AttributeValue.fromS(\"RECEIVED\")))\n    .conditionExpression(\"attribute_not_exists(projectId)\"));\n  } catch(ConditionalCheckFailedException duplicate) {\n   // Already registered; do not reset existing processing state.\n  }\n }\n}",
    "te": "S3 notifications duplicate గా రావచ్చు. అదే object కి metadata మళ్లీ save చేస్తే already PROCESSED status ని RECEIVED గా overwrite చేసే ప్రమాదం ఉంది. Conditional write తో item మొదటిసారి ఉన్నప్పుడే register చేస్తున్నాం. ఇక్కడ object key ఒక logical upload అని assume చేస్తున్నాం; versioned updates process చేయాలంటే version ID లేదా sequencer strategy అవసరం.",
    "color": "#edaa76",
    "layer": "Serverless Java",
    "result": "First event → inserted; duplicate → no overwrite (illustrative)",
    "step": 32,
    "day": 2,
    "time": "13:30"
  },
  "ATSJ-D2-04": {
    "app": "AWS DynamoDB",
    "domain": "Serverless imagery pipeline",
    "phase": "Day 02 · Aerial imagery — event-driven metadata",
    "path": "cloud/day02-items.json",
    "title": "Verify the resulting metadata item",
    "screen": "AWS DynamoDB / day02-items.json",
    "body": "{\"table\":\"ImageryMetadata\",\"partitionKey\":\"projectId\",\"sortKey\":\"objectKey\",\"items\":[{\"projectId\":\"SUR-101\",\"objectKey\":\"SUR-101/preview.tif\",\"status\":\"RECEIVED\"},{\"projectId\":\"SUR-101\",\"objectKey\":\"SUR-101/tile-001.tif\",\"status\":\"RECEIVED\"}],\"duplicateWrites\":\"ignored in scenario\"}",
    "te": "Lambda conditional write చేసిన తర్వాత table లో రెండు distinct image objects కనిపిస్తున్నాయి. రెండింటికీ projectId ఒకటే అయినా objectKey వేరు కాబట్టి separate items. Duplicate notification కి third item create కాలేదు. ఇవి simulated records; actual cloud console లో Query చేసి verify చేయడం hands-on exercise.",
    "color": "#e9c17f",
    "layer": "NoSQL metadata",
    "result": "2 synthetic items · same project",
    "step": 34,
    "day": 2,
    "time": "15:30"
  },
  "ATSJ-D3-01": {
    "app": "IntelliJ IDEA",
    "domain": "Microservices",
    "phase": "Day 03 · Processing microservices — image status workflow",
    "path": "services/imagery-worker/src/main/java/com/atsj/ProcessingStatus.java",
    "title": "Define imagery state transitions",
    "screen": "IntelliJ IDEA / ProcessingStatus.java",
    "body": "package com.atsj;\npublic enum ProcessingStatus {\n RECEIVED, PROCESSING, PROCESSED, FAILED;\n public boolean canMoveTo(ProcessingStatus next) {\n  return switch(this) {\n   case RECEIVED -> next == PROCESSING;\n   case PROCESSING -> next == PROCESSED || next == FAILED;\n   case FAILED -> next == PROCESSING;\n   case PROCESSED -> false;\n  };\n }\n}",
    "te": "ఇప్పటివరకు upload metadata register చేశాం. Actual worker processing lifecycle track చేయడానికి status transitions define చేస్తున్నాం. RECEIVED నుంచి PROCESSING, అక్కడి నుంచి PROCESSED లేదా FAILED. Failed job retry చేయవచ్చు; processed item ని అనుకోకుండా reset చేయకూడదు. ఈ rules ని service లో enforce చేయాలి; enum ఒక్కటే database concurrency solve చేయదు.",
    "color": "#79bf9c",
    "layer": "Java source",
    "result": "RECEIVED → PROCESSING → PROCESSED / FAILED",
    "step": 36,
    "day": 3,
    "time": "09:15"
  },
  "ATSJ-D3-02": {
    "app": "IntelliJ IDEA",
    "domain": "Microservices",
    "phase": "Day 03 · Processing microservices — image status workflow",
    "path": "services/imagery-worker/src/main/java/com/atsj/ProcessingStore.java",
    "title": "Claim one image with a conditional update",
    "screen": "IntelliJ IDEA / ProcessingStore.java",
    "body": "package com.atsj;\nimport java.util.Map;\nimport software.amazon.awssdk.services.dynamodb.DynamoDbClient;\nimport software.amazon.awssdk.services.dynamodb.model.AttributeValue;\npublic class ProcessingStore {\n private final DynamoDbClient db;\n public ProcessingStore(DynamoDbClient db){this.db=db;}\n public void claim(String project,String object) {\n  db.updateItem(r->r.tableName(\"ImageryMetadata\")\n   .key(Map.of(\"projectId\",AttributeValue.fromS(project),\n               \"objectKey\",AttributeValue.fromS(object)))\n   .updateExpression(\"SET #s = :next\")\n   .conditionExpression(\"#s = :old\")\n   .expressionAttributeNames(Map.of(\"#s\",\"status\"))\n   .expressionAttributeValues(Map.of(\":old\",AttributeValue.fromS(\"RECEIVED\"),\n                                      \":next\",AttributeValue.fromS(\"PROCESSING\"))));\n }\n}",
    "te": "Multiple worker instances ఒకే image ని తీసుకోవచ్చు. అందుకే ముందు status RECEIVED గా ఉంటే మాత్రమే PROCESSING కి update చేయడానికి conditional expression వాడుతున్నాం. ఒక worker claim చేసిన తర్వాత ఇంకొకటి condition fail అవుతుంది. Worker crash అయితే lease లేదా timeout recovery design అవసరం. ఈ sample claim operation మాత్రమే; image transformation ఇంకా implement చేయలేదు.",
    "color": "#79bf9c",
    "layer": "Java source",
    "result": "Expected conditional update · one successful claimant",
    "step": 38,
    "day": 3,
    "time": "10:45"
  },
  "ATSJ-D3-03": {
    "app": "Docker Desktop",
    "domain": "Microservices",
    "phase": "Day 03 · Processing microservices — image status workflow",
    "path": "services/imagery-worker/Dockerfile",
    "title": "Package the worker separately from the API",
    "screen": "Docker Desktop / Dockerfile",
    "body": "FROM eclipse-temurin:21-jre\nWORKDIR /app\nCOPY target/imagery-worker.jar app.jar\nENTRYPOINT [\"java\",\"-jar\",\"app.jar\"]",
    "te": "Survey API user requests handle చేస్తుంది; imagery worker background processing కోసం వేరే component. రెండింటికీ separate Docker images ఉండటం వల్ల API change లేకుండా worker release చేయవచ్చు. Worker jar కి main entry point, dependencies మరియు job source configuration కావాలి. ఈ Dockerfile build చేయడానికి పూర్తి artifact ఇంకా అవసరం.",
    "color": "#71b7e8",
    "layer": "Container configuration",
    "result": "Planned image · imagery-worker:0.1",
    "step": 40,
    "day": 3,
    "time": "13:30"
  },
  "ATSJ-D3-04": {
    "app": "Kubernetes",
    "domain": "Microservices",
    "phase": "Day 03 · Processing microservices — image status workflow",
    "path": "deploy/imagery-worker.yaml",
    "title": "Define independent worker replicas",
    "screen": "Kubernetes / imagery-worker.yaml",
    "body": "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: imagery-worker\nspec:\n  replicas: 2\n  selector:\n    matchLabels: {app: imagery-worker}\n  template:\n    metadata:\n      labels: {app: imagery-worker}\n    spec:\n      containers:\n        - name: worker\n          image: example.invalid/imagery-worker:0.1\n          resources:\n            requests: {cpu: 250m, memory: 256Mi}\n            limits: {cpu: \"1\", memory: 512Mi}",
    "te": "ఇప్పుడు API deployment కి independent గా worker deployment define చేస్తున్నాం. Imagery workload పెరిగితే worker replicas adjust చేయవచ్చు. CPU, memory requests scheduling కి ఉపయోగపడతాయి; limits container resource usage కి boundary. Real registry, AWS identity, job source మరియు retry policy లేకుండా deploy చేయడం సాధ్యం కాదు. మన demo desired architecture చూపిస్తుంది.",
    "color": "#a3a8f1",
    "layer": "Orchestration plan",
    "result": "Desired worker replicas: 2 · simulated",
    "step": 42,
    "day": 3,
    "time": "15:30"
  },
  "ATSJ-D4-01": {
    "app": "AWS DynamoDB",
    "domain": "Serverless imagery pipeline",
    "phase": "Day 04 · React mapping — show processing state and recover failures",
    "path": "cloud/day04-processing-state.json",
    "title": "Inspect the simulated worker outcomes",
    "screen": "AWS DynamoDB / day04-processing-state.json",
    "body": "{\"table\":\"ImageryMetadata\",\"items\":[{\"projectId\":\"SUR-101\",\"objectKey\":\"SUR-101/preview.tif\",\"status\":\"PROCESSED\"},{\"projectId\":\"SUR-101\",\"objectKey\":\"SUR-101/tile-001.tif\",\"status\":\"FAILED\",\"reason\":\"Synthetic validation failure\"}]}",
    "te": "Worker result ఆధారంగా ఒక image PROCESSED, ఇంకొకటి FAILED గా ఉన్న scenario తీసుకున్నాం. ఈ outcome synthetic మాత్రమే; actual processing algorithm run కాలేదు. Frontend కి error state చూపించడానికి status information అవసరం. Failure reason ని user-friendly message గా expose చేయాలి; sensitive internal logs client కి పంపకూడదు.",
    "color": "#e9c17f",
    "layer": "NoSQL metadata",
    "result": "1 processed · 1 failed (scenario)",
    "step": 44,
    "day": 4,
    "time": "09:15"
  },
  "ATSJ-D4-02": {
    "app": "IntelliJ IDEA",
    "domain": "REST APIs",
    "phase": "Day 04 · React mapping — show processing state and recover failures",
    "path": "services/survey-api/src/main/java/com/atsj/ImageryController.java",
    "title": "Expose per-survey imagery status",
    "screen": "IntelliJ IDEA / ImageryController.java",
    "body": "package com.atsj;\nimport java.util.List;\nimport org.springframework.web.bind.annotation.*;\n@RestController\n@RequestMapping(\"/api/surveys/{id}/imagery\")\npublic class ImageryController {\n private final ImageryRepository repository;\n public ImageryController(ImageryRepository repository){this.repository=repository;}\n @GetMapping public List<Item> list(@PathVariable String id) {\n  return repository.findBySurvey(id).stream()\n    .map(x->new Item(x.get(\"objectKey\").s(),x.get(\"status\").s())).toList();\n }\n record Item(String objectKey,String status){}\n}",
    "te": "DynamoDB internal AttributeValue structure ని frontend కి direct గా పంపడం కంటే చిన్న response DTO create చేస్తున్నాం. ImageryRepository query ద్వారా survey records తీసుకుని objectKey, status మాత్రమే expose చేస్తున్నాం. Repository bean configuration, ID validation మరియు pagination ఇంకా add చేయాలి. API contract మారకుండా internal storage implementation change చేయగలం.",
    "color": "#79bf9c",
    "layer": "Java source",
    "result": "Expected response: preview.tif PROCESSED; tile-001.tif FAILED",
    "step": 46,
    "day": 4,
    "time": "10:45"
  },
  "ATSJ-D4-03": {
    "app": "React",
    "domain": "Web mapping",
    "phase": "Day 04 · React mapping — show processing state and recover failures",
    "path": "mapping-ui/src/ImageryStatus.jsx",
    "title": "Display processed and failed imagery in the map sidebar",
    "screen": "React / ImageryStatus.jsx",
    "body": "import {useEffect,useState} from \"react\";\nexport default function ImageryStatus({id}) {\n const [items,setItems]=useState([]),[error,setError]=useState(\"\");\n useEffect(()=>{\n  const c=new AbortController();\n  setItems([]);setError(\"\");\n  fetch(\"/api/surveys/\"+encodeURIComponent(id)+\"/imagery\",{signal:c.signal})\n   .then(r=>{if(!r.ok)throw Error(\"Imagery unavailable\");return r.json()})\n   .then(setItems).catch(e=>{if(e.name!==\"AbortError\")setError(e.message)});\n  return ()=>c.abort();\n },[id]);\n return <aside>{error&&<p role=\"alert\">{error}</p>}\n  {items.map(x=><div key={x.objectKey}>{x.objectKey} · {x.status}</div>)}\n </aside>;\n}",
    "te": "Map లో survey location మాత్రమే కాకుండా imagery processing progress కూడా చూపిస్తే user కి dataset ready అయిందా అనేది తెలుస్తుంది. API నుంచి items retrieve చేసి ప్రతి objectKey కి stable React key ఇస్తున్నాం. Failed item ని processed లాగా చూపించకూడదు. ఈ component list display చేస్తుంది; actual imagery tiles render చేయడం వేరే feature.",
    "color": "#64a9df",
    "layer": "React source",
    "result": "Survey sidebar · PROCESSED / FAILED",
    "step": 48,
    "day": 4,
    "time": "13:30"
  },
  "ATSJ-D4-04": {
    "app": "React",
    "domain": "Web mapping",
    "phase": "Day 04 · React mapping — show processing state and recover failures",
    "path": "mapping-ui/scenarios/day04-map.json",
    "title": "Inspect the map and failure state together",
    "screen": "React / day04-map.json",
    "body": "{\"surveyId\":\"SUR-101\",\"latitude\":17.385,\"longitude\":78.4867,\"name\":\"Hyderabad survey\",\"imagery\":[{\"name\":\"preview.tif\",\"status\":\"PROCESSED\"},{\"name\":\"tile-001.tif\",\"status\":\"FAILED\"}]}",
    "te": "ఇప్పుడు map marker, survey detail, imagery status అన్నీ ఒకే project ID ద్వారా connect అయ్యాయి. User కి ఒక tile ready, ఇంకొకటి failed అని తెలుస్తుంది. Failed image ని retry చేయడానికి backend authorization మరియు idempotent job workflow అవసరం. Map display లో latitude-longitude order correct గా ఉండాలి. ఈ visual mockup కి real satellite image లేదు.",
    "color": "#64a9df",
    "layer": "React source",
    "result": "Illustrative map · 1 ready / 1 failed",
    "step": 50,
    "day": 4,
    "time": "15:30"
  },
  "ATSJ-D5-01": {
    "app": "Database indexing",
    "domain": "Performance optimization",
    "phase": "Day 05 · Performance — bounded queries, indexing and refactoring",
    "path": "performance/day05-access-pattern.json",
    "title": "Choose a status-specific secondary index",
    "screen": "Database indexing / day05-access-pattern.json",
    "body": "{\"table\":\"ImageryMetadata\",\"accessPattern\":\"Find FAILED objects for SUR-101\",\"gsi\":{\"name\":\"ProjectStatusIndex\",\"partitionKey\":\"projectStatus\",\"sortKey\":\"objectKey\",\"projection\":\"KEYS_ONLY\"},\"sampleKey\":\"SUR-101#FAILED\",\"tradeoff\":\"extra writes and index storage; eventual consistency\"}",
    "te": "రోజు నాలుగు లో failed images కనిపించాయి. అన్ని surveys నుంచి failed records scan చేయడం scalable కాదు. Project-specific failure queue అవసరమైతే projectStatus అనే derived key తో GSI design చేయవచ్చు. Index వల్ల reads తగ్గే అవకాశం ఉన్నా extra write cost, storage మరియు eventual consistency ఉంటాయి. Existing items backfill చేసి write path లో key maintain చేసిన తర్వాతే GSI query పనిచేస్తుంది.",
    "color": "#c9b0e5",
    "layer": "Database access pattern",
    "result": "Proposed GSI · not provisioned",
    "step": 52,
    "day": 5,
    "time": "09:15"
  },
  "ATSJ-D5-02": {
    "app": "Code refactoring",
    "domain": "Performance optimization",
    "phase": "Day 05 · Performance — bounded queries, indexing and refactoring",
    "path": "services/survey-api/src/main/java/com/atsj/ImageryPageRepository.java",
    "title": "Replace unbounded reads with a page-sized query",
    "screen": "Code refactoring / ImageryPageRepository.java",
    "body": "package com.atsj;\nimport java.util.Map;\nimport software.amazon.awssdk.services.dynamodb.DynamoDbClient;\nimport software.amazon.awssdk.services.dynamodb.model.*;\npublic class ImageryPageRepository {\n private final DynamoDbClient db;\n public ImageryPageRepository(DynamoDbClient db){this.db=db;}\n public QueryResponse page(String project,Map<String,AttributeValue> cursor) {\n  var b=QueryRequest.builder().tableName(\"ImageryMetadata\")\n    .keyConditionExpression(\"projectId = :id\")\n    .expressionAttributeValues(Map.of(\":id\",AttributeValue.fromS(project)))\n    .limit(25);\n  if(cursor!=null&&!cursor.isEmpty())b.exclusiveStartKey(cursor);\n  return db.query(b.build());\n }\n}",
    "te": "Baseline repository లో అన్ని pages memory లో collect చేశాం. Dataset పెద్దదైతే response size, memory usage పెరుగుతాయి. ఇప్పుడు ఒక్క request కి 25 evaluated items limit తో query చేస్తున్నాం. LastEvaluatedKey ని next page cursor గా ఉపయోగించవచ్చు. Cursor ని client కి safe opaque token గా encode చేసి validate చేయాలి. Limit ఉన్నా DynamoDB 1 MB boundary వల్ల తక్కువ items రావచ్చు.",
    "color": "#b0cda4",
    "layer": "Refactored Java source",
    "result": "Expected page size ≤ 25 · continuation key when available",
    "step": 54,
    "day": 5,
    "time": "10:45"
  },
  "ATSJ-D5-03": {
    "app": "Database indexing",
    "domain": "Performance optimization",
    "phase": "Day 05 · Performance — bounded queries, indexing and refactoring",
    "path": "performance/day05-benchmark-plan.json",
    "title": "Define a controlled scan-versus-query benchmark",
    "screen": "Database indexing / day05-benchmark-plan.json",
    "body": "{\"dataset\":\"synthetic 100000 items across 1000 surveys\",\"compare\":[\"Scan + filter\",\"Query by projectId\"],\"measure\":[\"ConsumedCapacity\",\"p50 latency\",\"p95 latency\",\"returned items\"],\"controls\":[\"same dataset\",\"same region\",\"same request count\",\"warm-up\"],\"results\":null}",
    "te": "Performance optimization అంటే code change చేసి faster అని చెప్పడం కాదు. Same dataset, region, request count తో Scan మరియు Query compare చేయాలి. ConsumedCapacity, p50, p95 latency collect చేస్తాం. Returned items match అవుతున్నాయా correctness కూడా check చేయాలి. ఇక్కడ benchmark plan మాత్రమే ఉంది; measured numbers invent చేయడం లేదు.",
    "color": "#c9b0e5",
    "layer": "Database access pattern",
    "result": "Benchmark pending · no fabricated measurements",
    "step": 56,
    "day": 5,
    "time": "13:30"
  },
  "ATSJ-D5-04": {
    "app": "Kubernetes",
    "domain": "Microservices",
    "phase": "Day 05 · Performance — bounded queries, indexing and refactoring",
    "path": "deploy/day05-scale-plan.yaml",
    "title": "Plan worker scaling using workload evidence",
    "screen": "Kubernetes / day05-scale-plan.yaml",
    "body": "# Illustrative HPA; requires metrics-server and a deployed worker.\napiVersion: autoscaling/v2\nkind: HorizontalPodAutoscaler\nmetadata:\n  name: imagery-worker\nspec:\n  scaleTargetRef:\n    apiVersion: apps/v1\n    kind: Deployment\n    name: imagery-worker\n  minReplicas: 2\n  maxReplicas: 5\n  metrics:\n    - type: Resource\n      resource:\n        name: cpu\n        target:\n          type: Utilization\n          averageUtilization: 70",
    "te": "Database query optimize చేసిన తర్వాత కూడా processing workload ఎక్కువైతే worker scale అవసరం కావచ్చు. HPA CPU metric ఆధారంగా replicas adjust చేస్తుంది. Worker job queue backlog కి CPU ఎప్పుడూ సరైన signal కాదు; production లో queue-depth metrics consider చేయాలి. Metrics server, real deployment, resource requests prerequisites. ఇది scaling plan మాత్రమే; actual cluster results verify కాలేదు.",
    "color": "#a3a8f1",
    "layer": "Orchestration plan",
    "result": "Planned HPA · min 2 / max 5 · not deployed",
    "step": 58,
    "day": 5,
    "time": "15:30"
  }
};
window.ATSJ_DAYS=[
  {
    "day": 1,
    "title": "Survey API — validation and error handling",
    "start": 19,
    "end": 26
  },
  {
    "day": 2,
    "title": "Aerial imagery — event-driven metadata",
    "start": 27,
    "end": 34
  },
  {
    "day": 3,
    "title": "Processing microservices — image status workflow",
    "start": 35,
    "end": 42
  },
  {
    "day": 4,
    "title": "React mapping — show processing state and recover failures",
    "start": 43,
    "end": 50
  },
  {
    "day": 5,
    "title": "Performance — bounded queries, indexing and refactoring",
    "start": 51,
    "end": 58
  }
];

(()=>{
"use strict";
const ide=window.CODE_IDE,demos=window.ATSJ_DEMO,days=window.ATSJ_DAYS,$=id=>document.getElementById(id),select=$("toolIndex"),dayIndex=$("dayIndex"),host=$("toolPreview"),editor=$("editor"),toggle=$("toolView"),right=document.querySelector(".ide");
const pathDemo=new Map(Object.values(demos).map(d=>[d.path,d]));let enabled=true,key="";
dayIndex.add(new Option("Working day · jump",""));dayIndex.add(new Option("Baseline demo",1));for(const day of days)dayIndex.add(new Option("Day "+day.day+" · "+day.title,day.start));
dayIndex.onchange=()=>{if(dayIndex.value)ide.setStep(Number(dayIndex.value));dayIndex.value=""};
select.add(new Option("Software · jump",""));for(const app of [...new Set(Object.values(demos).map(d=>d.app))]){const group=document.createElement("optgroup");group.label=app;for(const d of Object.values(demos).filter(d=>d.app===app))group.append(new Option((d.day?"Day "+d.day+" · ":"Demo · ")+d.title+" · "+d.step,d.step));select.append(group)}
select.onchange=()=>{if(select.value)ide.setStep(Number(select.value));select.value=""};
toggle.onclick=()=>{enabled=!enabled;toggle.setAttribute("aria-pressed",String(enabled));key="";render()};
function node(tag,value,cls){const el=document.createElement(tag);if(value!==undefined)el.textContent=value;if(cls)el.className=cls;return el}
function rows(parent,items){for(const [label,value] of items){const line=node("div",undefined,"toolRow");line.append(node("b",String(label)),node("span",typeof value==="object"?JSON.stringify(value):String(value??"")));parent.append(line)}}
function table(parent,headers,values){const el=node("table",undefined,"toolTable"),head=node("thead"),hr=node("tr");for(const h of headers)hr.append(node("th",h));head.append(hr);el.append(head);const tbody=node("tbody");for(const row of values){const tr=node("tr");for(const value of row)tr.append(node("td",String(value??"")));tbody.append(tr)}el.append(tbody);parent.append(el)}
function card(parent,title,text){const e=node("div",undefined,"toolCard");e.append(node("strong",title),node("div",text));parent.append(e)}
function theme(app){if(app.startsWith("AWS")||app==="Database indexing")return "aws";if(app==="Docker Desktop")return "docker";if(app==="Kubernetes")return "kubernetes";if(app==="React")return "react";return "intellij"}
const navs={"React":["GeoPlatform","Survey map","Imagery status"],"Docker Desktop":["Containers","Images","Builds"],"Kubernetes":["Workloads","Deployments","Pods"],"AWS S3":["Amazon S3","Buckets","Objects"],"AWS Lambda":["Lambda","Functions","Code","Monitor"],"AWS DynamoDB":["DynamoDB","Tables","Explore items"],"Database indexing":["DynamoDB","Indexes","Access patterns"]};
function render(){
 const st=ide.state,event=ide.replay[st.step-1],b=st.selected||event?.block,d=demos[b?.lessonId]||pathDemo.get(st.activePath)||pathDemo.get(event?.path),now=pathDemo.get(event?.path);
 const k=st.step+"|"+(b?.lessonId||"")+"|"+enabled+"|"+st.activePath;if(k===key)return;key=k;
 right.dataset.theme=enabled?theme(d?.app||"IntelliJ IDEA"):"intellij";right.dataset.software=d?.app||"IntelliJ IDEA";
 $("dayClock").textContent=now?.day?"Day "+now.day+" · "+now.time:"Baseline demo";
 const show=!!(enabled&&d&&b&&b.number<=st.step&&!["IntelliJ IDEA","Code refactoring"].includes(d.app));host.hidden=!show;editor.style.visibility=show?"hidden":"";if(!show)return;
 host.replaceChildren();const header=node("div",undefined,"toolHead");header.append(node("strong",d.app==="Database indexing"?"AWS DynamoDB · Indexes":d.app==="React"?"ATSJ GeoPlatform · React":d.app),node("span","SIMULATED","toolTag"));host.append(header);
 const nav=node("div",undefined,"toolNav");for(const n of navs[d.app]||[])nav.append(node("span",n));host.append(nav);
 const body=node("div",undefined,"toolBody");body.append(node("div",d.screen,"toolSectionTitle"),node("h3",d.title));
 let v;try{v=JSON.parse(d.body)}catch{}
 if(d.app==="React"){
 card(body,"Hyderabad survey","SUR-101 · 17.3850, 78.4867");body.append(node("div",undefined,"toolMap"));
 if(v?.imagery)table(body,["Imagery","Status"],v.imagery.map(x=>[x.name,x.status]));else if(d.day===4)table(body,["Imagery","Status"],[["preview.tif","PROCESSED"],["tile-001.tif","FAILED"]]);else card(body,"Survey status","READY · illustrative");
 if(!v)body.append(node("pre",d.body,"toolCode"));
 }else if(d.app==="AWS S3"&&v){
 card(body,"Bucket",v.bucket||"atsj-training-imagery-example");table(body,["Object key","Type / event","Size"],[[v.key,v.contentType||v.event,v.sizeBytes?v.sizeBytes+" bytes":"sample"]]);rows(body,Object.entries(v).filter(([k])=>!["bucket","key","sizeBytes"].includes(k)));
 }else if(d.app==="AWS DynamoDB"&&v){
 card(body,v.table||"ImageryMetadata","Partition key: projectId · sort key: objectKey");const items=v.items||(v.item?[v.item]:[]);table(body,["Project ID","Object key","Status"],items.map(x=>[x.projectId,x.objectKey,x.status]));if(v.duplicateWrites)card(body,"Conditional write",v.duplicateWrites);
 }else if(d.app==="Database indexing"&&v){card(body,v.gsi?.name||"Query access pattern",v.accessPattern||"Compare scan and query");rows(body,Object.entries(v))}
 else if(d.app==="AWS Lambda"){card(body,"Function · Java runtime","Training function / code and event replay");body.append(node("pre",d.body,"toolCode"))}
 else if(d.app==="Docker Desktop"){const name=d.path.includes("imagery-worker")?"imagery-worker:0.1":"survey-api:0.1";table(body,["Image","Tag","State"],[[name.split(":")[0],name.split(":")[1],"Not built"]]);body.append(node("pre",d.body,"toolCode"))}
 else if(d.app==="Kubernetes"){const worker=d.path.includes("worker")||d.day===5;table(body,["Workload","Desired","Actual"],[[worker?"imagery-worker":"survey-api",d.day===5?"2–5":"2","Not provisioned"]]);body.append(node("pre",d.body,"toolCode"))}
 else body.append(node("pre",d.body,"toolCode"));
 if(d.result)body.append(node("div",d.result,"toolResult"));body.append(node("div","Illustrative training replay · no live software, cloud account or server. Tool preview toggles original editor.","toolCaption"));host.append(body)
}
new MutationObserver(render).observe($("selection"),{childList:true,subtree:true,characterData:true});render();
})();
