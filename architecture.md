# Implementation architecture

## Logical architecture

```mermaid
flowchart TD
  CLI[just / ansible-playbook] --> RUN[Run coordinator]
  I[Infrastructure intent + provider profile] --> RUN
  S[Scenario + verification intent] --> RUN
  RUN --> P[Provider adapters]
  P --> H[Hetzner API]
  P --> L[libvirt / KVM]
  P --> X[Existing SSH hosts]
  P --> R[Run state + normalized inventory]
  R --> C[Fedora and platform roles]
  C --> K[K3s / Podman]
  K --> D[Skupper V2 deployment]
  S --> D
  D --> T[Scenario assertions]
  T --> E[Evidence bundle]
  R --> Z[Ownership-aware teardown]
```

The control node runs Ansible and stores run state. It need not be a member of the application network. It must reach the provider APIs (or libvirt endpoint) and the SSH endpoints. Ansible can execute Kubernetes operations on a managed K3s host to avoid exporting cluster credentials to the internet.

## Layer responsibilities

| Layer | Responsibilities | Must not do |
|---|---|---|
| Coordinator | Validate inputs, allocate run ID, dispatch lifecycle, record progress | Embed provider-specific resource logic |
| Provider adapter | Create/discover/delete machines, networking and DNS as applicable; report observed facts | Install Skupper or interpret routing keys |
| Inventory | Normalize machine identity, addresses, connection settings and platform | Store private keys or token values |
| Fedora role | Verify OS, capacity, SSH, prerequisites and security configuration | Change provider allocation |
| Platform role | Install pinned K3s or Podman; report readiness | Determine business service exposure |
| Scenario orchestrator | Map logical site IDs to host/namespace; configure links; apply native resources | Call provider APIs |
| Verification | Wait for readiness, exercise services, test negative cases | Treat resource readiness alone as successful traffic |
| Evidence and teardown | Collect sanitized status; reconcile owned resources | Delete borrowed infrastructure |

## Interfaces and state

- Input: `lab.yml` defines logical hosts and platform requirements. Provider profiles select the provider and physical allocation for each host.
- Input: scenario defines sites, link direction, workload and Skupper resource paths, and assertions. Scenario paths are relative to the scenario directory.
- Output: `inventory.yml` exposes SSH connection details plus observed address/reachability metadata. Host names in the inventory are stable logical aliases, not provider resource names.
- Output: `state.yml` records provider IDs, ownership, auxiliary resources and lifecycle progress. Update it after each successful allocation, not only after the entire run succeeds.
- Output: `evidence/` contains sanitized resource status, version data, logs and test outcomes.

Keep desired inputs under version control. Keep observed state, credentials and temporary link material out of Git. The state record is required for safe recovery and deletion; inventory alone does not establish ownership.

## Site-to-platform mapping

Initially one site per host and one cluster per K3s host. A site has a logical ID, a host reference, and a namespace. A future scenario can bind multiple sites to one host if its platform and available external ports permit this. Never encode a one-VM-per-site assumption in the scenario format.

For K3s, a platform role supplies a working local Kubernetes context. For Podman, it supplies the required container and system services for the chosen Skupper version. The orchestration layer selects the platform-specific deployment method while preserving logical site names and routing keys.

## Substitution test

Keep `examples/lab.yml` and `examples/network.yml` unchanged. Apply the all-local, all-cloud or mixed provider profile. The provider layer must fulfill the declared requirements or return a clear incompatibility. Platform and scenario roles consume normalized inventory only.

Provider independence does not mean every topology is possible everywhere: a private VM cannot fulfill an internet-facing requirement without extra network configuration. See [networking.md](networking.md).
