## What happens here

The run collects sanitized task logs, Kubernetes and Skupper resource status, version data and application assertion results before teardown. For documentation tests, the evidence also identifies the documentation revision, provider, platform and execution time. Collection is required after failures as well as successful runs.

> **Why this matters:** Observed evidence makes experiments reproducible and helps separate provider, platform and scenario failures. Invented sample output cannot demonstrate that a documented procedure worked, and raw credentials would make evidence unsafe to share.

## Actions

- Collect versions, site and link status, Services, EndpointSlices, ServiceLB diagnostics and test outcomes.
- Capture the actual command output and relevant documentation or manifest revision.
- Redact credential values, private keys, link certificates and sensitive ephemeral data.
- Write evidence into the run directory before destroying the environment.

## What to verify

- The bundle identifies versions, provider, scenario, execution time and explicit assertion outcomes.
- Evidence exists for failed stages and includes actionable diagnostics.
- No private keys, access tokens or Kubernetes credentials appear in exported output.
