package com.atsj;
import java.util.Map;
import software.amazon.awssdk.services.dynamodb.DynamoDbClient;
import software.amazon.awssdk.services.dynamodb.model.*;
public class MetadataWriter {
 private final DynamoDbClient db;
 public MetadataWriter(DynamoDbClient db){this.db=db;}
 public void register(ImageKey key) {
  try {
   db.putItem(r->r.tableName("ImageryMetadata")
    .item(Map.of("projectId",AttributeValue.fromS(key.projectId()),
       "objectKey",AttributeValue.fromS(key.objectKey()),
       "status",AttributeValue.fromS("RECEIVED")))
    .conditionExpression("attribute_not_exists(projectId)"));
  } catch(ConditionalCheckFailedException duplicate) {
   // Already registered; do not reset existing processing state.
  }
 }
}
