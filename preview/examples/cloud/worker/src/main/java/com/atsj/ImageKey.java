package com.atsj;
public record ImageKey(String projectId,String objectKey) {
 public static ImageKey parse(String key) {
   String[] parts=key.split("/",2);
   if(parts.length!=2 || !parts[0].matches("SUR-[0-9]{3}")
       || parts[1].isBlank() || !parts[1].toLowerCase(java.util.Locale.ROOT).endsWith(".tif"))
     throw new IllegalArgumentException("Unsupported imagery key");
   return new ImageKey(parts[0],key);
 }
}
