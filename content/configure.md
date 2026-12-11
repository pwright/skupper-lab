## What happens here

Fedora roles verify the operating system, capacity, SSH and security prerequisites. Platform roles then install a pinned single-node K3s cluster on each VM and report readiness with a working local Kubernetes context. ServiceLB is retained for the first experiment; Podman support is a later platform extension.

> **Why this matters:** Independent clusters keep infrastructure topology separate from the application network. K3s ServiceLB uses available host ports and reports node addresses; it neither allocates a new public IP per Service nor makes a private host reachable through NAT.

## Actions

- Keep SELinux enabled and apply the platform-specific Fedora prerequisites.
- Install compatible pinned K3s versions and wait for node and system-service readiness.
- Retain CoreDNS, Flannel and ServiceLB; consider disabling Traefik to avoid unnecessary host-port use.
- Run cluster administration over SSH by default instead of exposing the Kubernetes API publicly.

## What to verify

- Both independent clusters have ready nodes and working local Kubernetes contexts.
- DNS and service forwarding work, and ServiceLB has the required host ports available.
- Management access is restricted; cluster-internal ports such as Flannel UDP 8472 are not publicly exposed.
