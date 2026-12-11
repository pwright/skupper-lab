## What happens here

The adapter produces normalized inventory with stable logical aliases, SSH connection details, host addresses, capacity, platform and reachability facts. A separate state.yml stores provider IDs, ownership and lifecycle checkpoints. Downstream Fedora, platform and scenario roles consume normalized inventory instead of provider-specific allocation details.

> **Why this matters:** Inventory is the provider substitution boundary, but an address does not prove ownership. Conflating inventory and deletion authority risks destroying borrowed machines or missing auxiliary resources.

## Actions

- Map observed facts to ansible_host, ansible_user, private_ip, public_ip, host_fqdn, cpu, memory_mib and platform.
- Keep credential values, private keys and bootstrap tokens out of inventory and state.
- Write state atomically under a per-run lock; keep observed run directories out of Git.
- Map logical site IDs to a host and namespace without encoding a permanent one-VM-per-site rule.

## What to verify

- Switching provider profiles preserves logical west/east aliases and unchanged scenario inputs.
- Unknown addresses remain null and management addresses are separate from advertised link endpoints.
- state.yml records explicit ownership and all allocations needed for recovery and teardown.
