package com.atsj;
import java.util.regex.Pattern;
public class SurveyLookup {
  private static final Pattern ID = Pattern.compile("SUR-[0-9]{3}");
  public static boolean isValid(String id) {
    return id != null && ID.matcher(id).matches();
  }
}
