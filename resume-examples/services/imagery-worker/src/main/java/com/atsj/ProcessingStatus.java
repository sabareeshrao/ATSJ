package com.atsj;
public enum ProcessingStatus {
 RECEIVED, PROCESSING, PROCESSED, FAILED;
 public boolean canMoveTo(ProcessingStatus next) {
  return switch(this) {
   case RECEIVED -> next == PROCESSING;
   case PROCESSING -> next == PROCESSED || next == FAILED;
   case FAILED -> next == PROCESSING;
   case PROCESSED -> false;
  };
 }
}
