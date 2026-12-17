# Composition and ownership

`ManifestIntakeComposition.local(settings)` constructs a fresh local store and adapter, then builds the existing bounded intake and receipt facade. It creates no global singleton. The nested session exposes the selected immutable settings, conditional intake, and coherent snapshot. The same session retains the store for seed and intake.

`withPort(settings, port)` accepts an application-owned versioned port. The caller owns the supplied lifecycle and consistency contract. Separate local sessions never share state accidentally; explicitly sharing a port intentionally shares its state. Worker pools remain invocation-scoped in the existing bounded importer. Composition does not turn the in-memory token into durable or distributed state.

This is plain Java dependency construction, not Spring or a dependency-injection framework. It prepares a clean seam for future adapters without changing validated domain contracts.
