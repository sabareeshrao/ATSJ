window.DEEPRESEARCH_SOURCE_PARTS={
  "services/survey-api/src/main/java/com/atsj/SurveyController.java": {
    "text": "package com.atsj;\nimport org.springframework.web.bind.annotation.*;\nimport java.util.List;\n@RestController\n@RequestMapping(\"/api/surveys\")\npublic class SurveyController {\n    @GetMapping\n    public List<Survey> list() {\n        return List.of(new Survey(\"SUR-101\", \"Hyderabad survey\", \"READY\",\n            17.3850, 78.4867));\n    }\n    record Survey(String id, String name, String status,\n                  double latitude, double longitude) {}\n}\n"
  },
  "mapping-ui/src/SurveyMap.jsx": {
    "text": "import {useEffect, useState} from \"react\";\nimport {MapContainer, Marker, Popup, TileLayer} from \"react-leaflet\";\nexport default function SurveyMap() {\n  const [surveys, setSurveys] = useState([]);\n  useEffect(() => { fetch(\"/api/surveys\")\n    .then(r => { if (!r.ok) throw Error(\"API failed\"); return r.json(); })\n    .then(setSurveys).catch(console.error); }, []);\n  return <MapContainer center={[17.385,78.4867]} zoom={12} style={{height: 360}}>\n    <TileLayer url=\"https://tile.openstreetmap.org/{z}/{x}/{y}.png\"\n      attribution=\"&copy; OpenStreetMap contributors\"/>\n    {surveys.map(s => <Marker key={s.id} position={[s.latitude,s.longitude]}>\n      <Popup>{s.name} · {s.status}</Popup>\n    </Marker>)}\n  </MapContainer>;\n}\n"
  },
  "services/survey-api/Dockerfile": {
    "text": "FROM eclipse-temurin:21-jre\nWORKDIR /app\nCOPY target/survey-api.jar app.jar\nEXPOSE 8080\nENTRYPOINT [\"java\",\"-jar\",\"app.jar\"]\n"
  },
  "deploy/survey-api.yaml": {
    "text": "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: survey-api\nspec:\n  replicas: 2\n  selector:\n    matchLabels: {app: survey-api}\n  template:\n    metadata:\n      labels: {app: survey-api}\n    spec:\n      containers:\n        - name: api\n          image: example.invalid/survey-api:0.1\n          ports:\n            - containerPort: 8080\n"
  },
  "cloud/s3-upload.json": {
    "text": "{\n  \"bucket\": \"atsj-training-imagery-example\",\n  \"key\": \"SUR-101/preview.tif\",\n  \"contentType\": \"image/tiff\",\n  \"event\": \"s3:ObjectCreated:*\"\n}\n"
  },
  "cloud/worker/src/main/java/com/atsj/ImageEventHandler.java": {
    "text": "package com.atsj;\nimport com.amazonaws.services.lambda.runtime.Context;\nimport com.amazonaws.services.lambda.runtime.RequestHandler;\nimport com.amazonaws.services.lambda.runtime.events.S3Event;\nimport software.amazon.awssdk.services.dynamodb.DynamoDbClient;\nimport software.amazon.awssdk.services.dynamodb.model.AttributeValue;\nimport java.util.Map;\npublic class ImageEventHandler implements RequestHandler<S3Event,Void> {\n  private final DynamoDbClient db = DynamoDbClient.create();\n  public Void handleRequest(S3Event event, Context context) {\n    for (var record : event.getRecords()) {\n      String key = record.getS3().getObject().getUrlDecodedKey();\n      String projectId = key.split(\"/\", 2)[0];\n      db.putItem(r -> r.tableName(\"ImageryMetadata\").item(Map.of(\n        \"projectId\", AttributeValue.fromS(projectId),\n        \"objectKey\", AttributeValue.fromS(key),\n        \"status\", AttributeValue.fromS(\"RECEIVED\"))));\n    }\n    return null;\n  }\n}\n"
  },
  "cloud/dynamodb-item.json": {
    "text": "{\n  \"table\": \"ImageryMetadata\",\n  \"partitionKey\": \"projectId\",\n  \"sortKey\": \"objectKey\",\n  \"item\": {\n    \"projectId\": \"SUR-101\",\n    \"objectKey\": \"SUR-101/preview.tif\",\n    \"status\": \"RECEIVED\"\n  }\n}\n"
  },
  "performance/imagery-index.json": {
    "text": "{\n  \"before\": \"Scan all items and filter by projectId\",\n  \"after\": \"Query partition key projectId = SUR-101\",\n  \"index\": \"Table primary key: projectId + objectKey\",\n  \"note\": \"For status-only searches, evaluate a separate GSI.\"\n}\n"
  },
  "services/survey-api/src/main/java/com/atsj/ImageryRepository.java": {
    "text": "package com.atsj;\nimport java.util.List;\nimport java.util.Map;\nimport software.amazon.awssdk.services.dynamodb.DynamoDbClient;\nimport software.amazon.awssdk.services.dynamodb.model.AttributeValue;\npublic class ImageryRepository {\n  private final DynamoDbClient db;\n  public ImageryRepository(DynamoDbClient db) { this.db = db; }\n  public List<Map<String,AttributeValue>> findBySurvey(String id) {\n    var request = software.amazon.awssdk.services.dynamodb.model.QueryRequest.builder()\n      .tableName(\"ImageryMetadata\")\n      .keyConditionExpression(\"projectId = :id\")\n      .expressionAttributeValues(Map.of(\":id\", AttributeValue.fromS(id)))\n      .build();\n    var items = new java.util.ArrayList<Map<String,AttributeValue>>();\n    db.queryPaginator(request).forEach(page -> items.addAll(page.items()));\n    return items;\n  }\n}\n"
  },
  "services/survey-api/src/main/java/com/atsj/SurveyLookup.java": {
    "text": "package com.atsj;\nimport java.util.regex.Pattern;\npublic class SurveyLookup {\n  private static final Pattern ID = Pattern.compile(\"SUR-[0-9]{3}\");\n  public static boolean isValid(String id) {\n    return id != null && ID.matcher(id).matches();\n  }\n}\n"
  },
  "services/survey-api/src/main/java/com/atsj/SurveyDetailController.java": {
    "text": "package com.atsj;\nimport org.springframework.http.ResponseEntity;\nimport org.springframework.web.bind.annotation.*;\nimport java.util.Map;\n@RestController\n@RequestMapping(\"/api/surveys\")\npublic class SurveyDetailController {\n @GetMapping(\"/{id}\")\n public ResponseEntity<?> find(@PathVariable String id) {\n   if (!SurveyLookup.isValid(id)) return ResponseEntity.badRequest().build();\n   if (!id.equals(\"SUR-101\")) return ResponseEntity.notFound().build();\n   return ResponseEntity.ok(Map.of(\"id\",id,\"name\",\"Hyderabad survey\",\n     \"status\",\"READY\",\"latitude\",17.385,\"longitude\",78.4867));\n }\n}\n"
  },
  "services/survey-api/src/test/java/com/atsj/SurveyDetailControllerTest.java": {
    "text": "package com.atsj;\nimport org.junit.jupiter.api.Test;\nimport static org.junit.jupiter.api.Assertions.*;\nclass SurveyDetailControllerTest {\n private final SurveyDetailController controller = new SurveyDetailController();\n @Test void valid() { assertEquals(200, controller.find(\"SUR-101\").getStatusCode().value()); }\n @Test void malformed() { assertEquals(400, controller.find(\"abc\").getStatusCode().value()); }\n @Test void missing() { assertEquals(404, controller.find(\"SUR-999\").getStatusCode().value()); }\n}\n"
  },
  "mapping-ui/src/SurveyStatus.jsx": {
    "text": "import {useEffect,useState} from \"react\";\nexport default function SurveyStatus({id}) {\n const [state,setState]=useState({loading:true});\n useEffect(()=>{\n   const abort=new AbortController();\n   setState({loading:true});\n   fetch(\"/api/surveys/\"+encodeURIComponent(id),{signal:abort.signal})\n     .then(r=>{if(!r.ok)throw Error(\"Survey unavailable: \"+r.status);return r.json()})\n     .then(data=>setState({data}))\n     .catch(e=>{if(e.name!==\"AbortError\")setState({error:e.message})});\n   return ()=>abort.abort();\n },[id]);\n if(state.loading)return <p>Loading…</p>;\n if(state.error)return <p role=\"alert\">{state.error}</p>;\n return <section>{state.data.name} · {state.data.status}</section>;\n}\n"
  },
  "cloud/day02-object.json": {
    "text": "{\"bucket\":\"atsj-training-imagery-example\",\"key\":\"SUR-101/tile-001.tif\",\"sizeBytes\":5242880,\"event\":\"ObjectCreated:Put\",\"versionId\":\"demo-v1\"}\n"
  },
  "cloud/worker/src/main/java/com/atsj/ImageKey.java": {
    "text": "package com.atsj;\npublic record ImageKey(String projectId,String objectKey) {\n public static ImageKey parse(String key) {\n   String[] parts=key.split(\"/\",2);\n   if(parts.length!=2 || !parts[0].matches(\"SUR-[0-9]{3}\")\n       || parts[1].isBlank() || !parts[1].toLowerCase(java.util.Locale.ROOT).endsWith(\".tif\"))\n     throw new IllegalArgumentException(\"Unsupported imagery key\");\n   return new ImageKey(parts[0],key);\n }\n}\n"
  },
  "cloud/worker/src/main/java/com/atsj/MetadataWriter.java": {
    "text": "package com.atsj;\nimport java.util.Map;\nimport software.amazon.awssdk.services.dynamodb.DynamoDbClient;\nimport software.amazon.awssdk.services.dynamodb.model.*;\npublic class MetadataWriter {\n private final DynamoDbClient db;\n public MetadataWriter(DynamoDbClient db){this.db=db;}\n public void register(ImageKey key) {\n  try {\n   db.putItem(r->r.tableName(\"ImageryMetadata\")\n    .item(Map.of(\"projectId\",AttributeValue.fromS(key.projectId()),\n       \"objectKey\",AttributeValue.fromS(key.objectKey()),\n       \"status\",AttributeValue.fromS(\"RECEIVED\")))\n    .conditionExpression(\"attribute_not_exists(projectId)\"));\n  } catch(ConditionalCheckFailedException duplicate) {\n   // Already registered; do not reset existing processing state.\n  }\n }\n}\n"
  },
  "cloud/day02-items.json": {
    "text": "{\"table\":\"ImageryMetadata\",\"partitionKey\":\"projectId\",\"sortKey\":\"objectKey\",\"items\":[{\"projectId\":\"SUR-101\",\"objectKey\":\"SUR-101/preview.tif\",\"status\":\"RECEIVED\"},{\"projectId\":\"SUR-101\",\"objectKey\":\"SUR-101/tile-001.tif\",\"status\":\"RECEIVED\"}],\"duplicateWrites\":\"ignored in scenario\"}\n"
  },
  "services/imagery-worker/src/main/java/com/atsj/ProcessingStatus.java": {
    "text": "package com.atsj;\npublic enum ProcessingStatus {\n RECEIVED, PROCESSING, PROCESSED, FAILED;\n public boolean canMoveTo(ProcessingStatus next) {\n  return switch(this) {\n   case RECEIVED -> next == PROCESSING;\n   case PROCESSING -> next == PROCESSED || next == FAILED;\n   case FAILED -> next == PROCESSING;\n   case PROCESSED -> false;\n  };\n }\n}\n"
  },
  "services/imagery-worker/src/main/java/com/atsj/ProcessingStore.java": {
    "text": "package com.atsj;\nimport java.util.Map;\nimport software.amazon.awssdk.services.dynamodb.DynamoDbClient;\nimport software.amazon.awssdk.services.dynamodb.model.AttributeValue;\npublic class ProcessingStore {\n private final DynamoDbClient db;\n public ProcessingStore(DynamoDbClient db){this.db=db;}\n public void claim(String project,String object) {\n  db.updateItem(r->r.tableName(\"ImageryMetadata\")\n   .key(Map.of(\"projectId\",AttributeValue.fromS(project),\n               \"objectKey\",AttributeValue.fromS(object)))\n   .updateExpression(\"SET #s = :next\")\n   .conditionExpression(\"#s = :old\")\n   .expressionAttributeNames(Map.of(\"#s\",\"status\"))\n   .expressionAttributeValues(Map.of(\":old\",AttributeValue.fromS(\"RECEIVED\"),\n                                      \":next\",AttributeValue.fromS(\"PROCESSING\"))));\n }\n}\n"
  },
  "services/imagery-worker/Dockerfile": {
    "text": "FROM eclipse-temurin:21-jre\nWORKDIR /app\nCOPY target/imagery-worker.jar app.jar\nENTRYPOINT [\"java\",\"-jar\",\"app.jar\"]\n"
  },
  "deploy/imagery-worker.yaml": {
    "text": "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: imagery-worker\nspec:\n  replicas: 2\n  selector:\n    matchLabels: {app: imagery-worker}\n  template:\n    metadata:\n      labels: {app: imagery-worker}\n    spec:\n      containers:\n        - name: worker\n          image: example.invalid/imagery-worker:0.1\n          resources:\n            requests: {cpu: 250m, memory: 256Mi}\n            limits: {cpu: \"1\", memory: 512Mi}\n"
  },
  "cloud/day04-processing-state.json": {
    "text": "{\"table\":\"ImageryMetadata\",\"items\":[{\"projectId\":\"SUR-101\",\"objectKey\":\"SUR-101/preview.tif\",\"status\":\"PROCESSED\"},{\"projectId\":\"SUR-101\",\"objectKey\":\"SUR-101/tile-001.tif\",\"status\":\"FAILED\",\"reason\":\"Synthetic validation failure\"}]}\n"
  },
  "services/survey-api/src/main/java/com/atsj/ImageryController.java": {
    "text": "package com.atsj;\nimport java.util.List;\nimport org.springframework.web.bind.annotation.*;\n@RestController\n@RequestMapping(\"/api/surveys/{id}/imagery\")\npublic class ImageryController {\n private final ImageryRepository repository;\n public ImageryController(ImageryRepository repository){this.repository=repository;}\n @GetMapping public List<Item> list(@PathVariable String id) {\n  return repository.findBySurvey(id).stream()\n    .map(x->new Item(x.get(\"objectKey\").s(),x.get(\"status\").s())).toList();\n }\n record Item(String objectKey,String status){}\n}\n"
  },
  "mapping-ui/src/ImageryStatus.jsx": {
    "text": "import {useEffect,useState} from \"react\";\nexport default function ImageryStatus({id}) {\n const [items,setItems]=useState([]),[error,setError]=useState(\"\");\n useEffect(()=>{\n  const c=new AbortController();\n  setItems([]);setError(\"\");\n  fetch(\"/api/surveys/\"+encodeURIComponent(id)+\"/imagery\",{signal:c.signal})\n   .then(r=>{if(!r.ok)throw Error(\"Imagery unavailable\");return r.json()})\n   .then(setItems).catch(e=>{if(e.name!==\"AbortError\")setError(e.message)});\n  return ()=>c.abort();\n },[id]);\n return <aside>{error&&<p role=\"alert\">{error}</p>}\n  {items.map(x=><div key={x.objectKey}>{x.objectKey} · {x.status}</div>)}\n </aside>;\n}\n"
  },
  "mapping-ui/scenarios/day04-map.json": {
    "text": "{\"surveyId\":\"SUR-101\",\"latitude\":17.385,\"longitude\":78.4867,\"name\":\"Hyderabad survey\",\"imagery\":[{\"name\":\"preview.tif\",\"status\":\"PROCESSED\"},{\"name\":\"tile-001.tif\",\"status\":\"FAILED\"}]}\n"
  },
  "performance/day05-access-pattern.json": {
    "text": "{\"table\":\"ImageryMetadata\",\"accessPattern\":\"Find FAILED objects for SUR-101\",\"gsi\":{\"name\":\"ProjectStatusIndex\",\"partitionKey\":\"projectStatus\",\"sortKey\":\"objectKey\",\"projection\":\"KEYS_ONLY\"},\"sampleKey\":\"SUR-101#FAILED\",\"tradeoff\":\"extra writes and index storage; eventual consistency\"}\n"
  },
  "services/survey-api/src/main/java/com/atsj/ImageryPageRepository.java": {
    "text": "package com.atsj;\nimport java.util.Map;\nimport software.amazon.awssdk.services.dynamodb.DynamoDbClient;\nimport software.amazon.awssdk.services.dynamodb.model.*;\npublic class ImageryPageRepository {\n private final DynamoDbClient db;\n public ImageryPageRepository(DynamoDbClient db){this.db=db;}\n public QueryResponse page(String project,Map<String,AttributeValue> cursor) {\n  var b=QueryRequest.builder().tableName(\"ImageryMetadata\")\n    .keyConditionExpression(\"projectId = :id\")\n    .expressionAttributeValues(Map.of(\":id\",AttributeValue.fromS(project)))\n    .limit(25);\n  if(cursor!=null&&!cursor.isEmpty())b.exclusiveStartKey(cursor);\n  return db.query(b.build());\n }\n}\n"
  },
  "performance/day05-benchmark-plan.json": {
    "text": "{\"dataset\":\"synthetic 100000 items across 1000 surveys\",\"compare\":[\"Scan + filter\",\"Query by projectId\"],\"measure\":[\"ConsumedCapacity\",\"p50 latency\",\"p95 latency\",\"returned items\"],\"controls\":[\"same dataset\",\"same region\",\"same request count\",\"warm-up\"],\"results\":null}\n"
  },
  "deploy/day05-scale-plan.yaml": {
    "text": "# Illustrative HPA; requires metrics-server and a deployed worker.\napiVersion: autoscaling/v2\nkind: HorizontalPodAutoscaler\nmetadata:\n  name: imagery-worker\nspec:\n  scaleTargetRef:\n    apiVersion: apps/v1\n    kind: Deployment\n    name: imagery-worker\n  minReplicas: 2\n  maxReplicas: 5\n  metrics:\n    - type: Resource\n      resource:\n        name: cpu\n        target:\n          type: Utilization\n          averageUtilization: 70\n"
  }
};
