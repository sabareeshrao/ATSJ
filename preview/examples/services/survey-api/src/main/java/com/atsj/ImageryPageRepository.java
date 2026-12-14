package com.atsj;
import java.util.Map;
import software.amazon.awssdk.services.dynamodb.DynamoDbClient;
import software.amazon.awssdk.services.dynamodb.model.*;
public class ImageryPageRepository {
 private final DynamoDbClient db;
 public ImageryPageRepository(DynamoDbClient db){this.db=db;}
 public QueryResponse page(String project,Map<String,AttributeValue> cursor) {
  var b=QueryRequest.builder().tableName("ImageryMetadata")
    .keyConditionExpression("projectId = :id")
    .expressionAttributeValues(Map.of(":id",AttributeValue.fromS(project)))
    .limit(25);
  if(cursor!=null&&!cursor.isEmpty())b.exclusiveStartKey(cursor);
  return db.query(b.build());
 }
}
