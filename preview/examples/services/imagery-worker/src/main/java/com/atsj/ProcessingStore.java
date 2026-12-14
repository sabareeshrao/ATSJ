package com.atsj;
import java.util.Map;
import software.amazon.awssdk.services.dynamodb.DynamoDbClient;
import software.amazon.awssdk.services.dynamodb.model.AttributeValue;
public class ProcessingStore {
 private final DynamoDbClient db;
 public ProcessingStore(DynamoDbClient db){this.db=db;}
 public void claim(String project,String object) {
  db.updateItem(r->r.tableName("ImageryMetadata")
   .key(Map.of("projectId",AttributeValue.fromS(project),
               "objectKey",AttributeValue.fromS(object)))
   .updateExpression("SET #s = :next")
   .conditionExpression("#s = :old")
   .expressionAttributeNames(Map.of("#s","status"))
   .expressionAttributeValues(Map.of(":old",AttributeValue.fromS("RECEIVED"),
                                      ":next",AttributeValue.fromS("PROCESSING"))));
 }
}
