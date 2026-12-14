if (count <= 0) return "INVALID_COUNT";
if (bytes < 0) return "INVALID_BYTES";
if (!Double.isFinite(latitude) || latitude < -90 || latitude > 90) {
    return "INVALID_LATITUDE";
}
// First failed rule returns immediately.
return "VALID"; // excerpt; longitude check added in final class
