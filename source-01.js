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
  }
};
