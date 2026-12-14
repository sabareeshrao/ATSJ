boolean countOk = count > 0;
boolean bytesOk = bytes >= 0;
boolean latOk = latitude >= -90 && latitude <= 90;
boolean lonOk = longitude >= -180 && longitude <= 180;
boolean allOk = countOk && bytesOk && latOk && lonOk;
// Equality: == and !=. Relational: <, <=, >, >=.
