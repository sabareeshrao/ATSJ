package com.atsj;
import java.util.List;
import java.util.Map;
import software.amazon.awssdk.services.dynamodb.DynamoDbClient;
import software.amazon.awssdk.services.dynamodb.model.AttributeValue;
public class ImageryRepository {
  private final DynamoDbClient db;
  public ImageryRepository(DynamoDbClient db) { this.db = db; }
  public List<Map<String,AttributeValue>> findBySurvey(String id) {
    var request = software.amazon.awssdk.services.dynamodb.model.QueryRequest.builder()
      .tableName("ImageryMetadata")
      .keyConditionExpression("projectId = :id")
      .expressionAttributeValues(Map.of(":id", AttributeValue.fromS(id)))
      .build();
    var items = new java.util.ArrayList<Map<String,AttributeValue>>();
    db.queryPaginator(request).forEach(page -> items.addAll(page.items()));
    return items;
  }
}
