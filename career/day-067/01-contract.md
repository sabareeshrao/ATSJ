# Application request boundary

A conditional intake request consists of a trusted local Path and a nonnegative expected version. Reject null, empty or all-whitespace paths and negative versions during request construction, before invoking the service. Preserve the caller's exact Path value: do not normalize, resolve, test existence, read the file or infer a version in this value object.

The application use case calls the existing conditional receipt service exactly once. Missing files and malformed manifests remain classified receipt outcomes; programmer errors and interruption still propagate. No blind retry. This is not an HTTP request, arbitrary remote path authorization, file upload or a persistence feature. A future transport adapter must own path/upload policy before constructing a request.
