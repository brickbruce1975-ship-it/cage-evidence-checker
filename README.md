# CAGE Evidence Checker
MedDroid SDK 0.2.0 developer utility for testing evidence-bundle structure locally. No patient records, storage, network permission, or medical claims. The optional offline AI button generates a fixed fictional nonmedical example; the built-in examples work without the AI runtime.

## Reproduce
Requires Python 3.10+ and Node.js. Run:
```sh
python -m pip install meddroid-sdk==0.2.0
meddroid app check .
node tests.js
```
The SDK check validates the manifest and code rules; the 15 synthetic tests validate the pure checker. Neither clinical performance nor the live MedDroid Providers runtime is established by those tests. No real patient information should be entered. The MedDroid runtime supplies './sdk' and './kit'; for local editor typing, regenerate SDK type stubs from a fresh scaffold. The public manifest identifies the maintainer with a GitHub no-reply address; use repository issues for source feedback.
