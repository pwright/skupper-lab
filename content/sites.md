## What happens here

The scenario orchestrator deploys the west client and east TCP echo backend, verifies local backend health, and maps each logical Skupper site to its host and namespace. It installs the pinned Skupper V2 components and creates the sites with native resources. West prepares externally reachable listening access; east is the connecting site.

> **Why this matters:** Healthy local workloads are a prerequisite for diagnosing the application network. Native version-specific resources keep the lab aligned with documentation instead of introducing a second Skupper resource language.

## Actions

- Pin the upstream TCP echo or YAML example revision and apply the matching workload manifests.
- Verify the east backend locally before debugging cross-site connectivity.
- Create west and east sites, enabling the required link access on west.
- Inspect generated Services and router-access status; Site link access defaults to none unless enabled.

## What to verify

- The east backend is healthy and site placement matches the intended host and namespace.
- West advertises an endpoint reachable from east with a compatible TLS identity.
- Provider and guest firewalls allow only the release-specific link and bootstrap access required.
