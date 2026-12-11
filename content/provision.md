## What happens here

Provider adapters create or discover the logical west and east hosts. Hetzner uses cloud APIs, Fedora/KVM uses libvirt and cloud-init, and existing-host mode uses supplied SSH machines. Each successful allocation immediately records its provider identity and ownership in run state, then reports observed addresses and SSH settings.

> **Why this matters:** Adapters absorb differences in image selection, capacity and networking. Recording each allocation makes partial failures recoverable; waiting until the full run succeeds could leave untracked billable resources.

## Actions

- Validate credentials, image availability, capacity and reachability before allocating.
- Use unique guest hostnames, independent writable disks and SSH public keys; do not clone host keys.
- Persist VM IDs, volumes, firewall and DNS resources with explicit ownership after each allocation.
- Discover existing hosts without assuming permission to create or delete them.

## What to verify

- Ansible reaches both hosts by SSH and observes the requested CPU and memory.
- Public and private address fields describe actual reachability; unknown fields are null.
- Every created resource is recoverable from recorded state or provider ownership tags.
