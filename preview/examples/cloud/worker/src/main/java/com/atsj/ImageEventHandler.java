package com.atsj;
import com.amazonaws.services.lambda.runtime.Context;
import com.amazonaws.services.lambda.runtime.RequestHandler;
import com.amazonaws.services.lambda.runtime.events.S3Event;
import software.amazon.awssdk.services.dynamodb.DynamoDbClient;
import software.amazon.awssdk.services.dynamodb.model.AttributeValue;
import java.util.Map;
public class ImageEventHandler implements RequestHandler<S3Event,Void> {
  private final DynamoDbClient db = DynamoDbClient.create();
  public Void handleRequest(S3Event event, Context context) {
    for (var record : event.getRecords()) {
      String key = record.getS3().getObject().getUrlDecodedKey();
      String projectId = key.split("/", 2)[0];
      db.putItem(r -> r.tableName("ImageryMetadata").item(Map.of(
        "projectId", AttributeValue.fromS(projectId),
        "objectKey", AttributeValue.fromS(key),
        "status", AttributeValue.fromS("RECEIVED"))));
    }
    return null;
  }
}
