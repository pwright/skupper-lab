# Infrastructure providers

## Adapter contract

Each provider implements these logical operations with existing Ansible modules wherever practical.

| Operation | Input | Result |
|---|---|---|
| validate | Host requirements, provider settings, ownership mode | Capacity and reachability feasibility, required credentials |
| plan | Validated inputs | Proposed allocations, cost assumptions, potential incompatibilities |
| provision | Run ID, host ID, image, capacity, access requirements | Provider resource ID and observed addresses; state recorded |
| discover | Resource ID or existing host definition | Current facts and reachability |
| destroy | Recorded owned resource IDs | Deletion results and residual resource report |

The adapter must never silently select a smaller machine. It can select a larger supported size and report the change. It must distinguish unknown costs from zero costs and distinguish private addresses from internet-facing addresses.

## Initial implementations

| Provider | Upstream building blocks | Notes |
|---|---|---|
| Hetzner Cloud | `hetzner.hcloud.server`, `hetzner.hcloud.hcloud` inventory, firewall modules | CX33-class x86 machine is a candidate; check actual image, capacity, region and price at runtime. Public IPv4 and DNS may incur charges. |
| Local Fedora/KVM | `community.libvirt.virt_cloud_instance`, Fedora Cloud image, cloud-init | Allocate 4 vCPUs and 6144 MiB; use libvirt NAT or an explicitly configured bridge. Verify VM address via guest agent or DHCP leases. |
| Existing hosts | Static inventory, `ansible.builtin` | No create/delete operation. Require compatible Fedora and SSH access. |

Other providers can be added later: DigitalOcean, Vultr, Proxmox and OpenStack. Do not write a generalized cloud abstraction before two concrete adapters have passed the substitution test.

## Fedora virtualization

Use QEMU/KVM, libvirt, a Fedora Cloud Base image, cloud-init and storage overlays where supported. Cache and verify base images. Give each VM independent writable storage. Configure SSH public keys and unique hostnames; do not clone host keys. Cockpit Machines or virt-manager can be used for manual inspection but are not dependencies.

Before provisioning, check available RAM, disk, hardware virtualization and libvirt permissions. Two 6 GiB guests plus the host require more than 12 GiB of physical RAM; do not attempt this on an 8 GiB workstation without explicitly reducing requirements or using a second machine.

## Provider metadata

Inventory should expose `ansible_host`, `ansible_user`, `host_fqdn` (if assigned), `private_ip`, `public_ip`, `platform`, `cpu`, `memory_mib` and reachability facts. Fields that are unknown or unavailable are null. A hostname must be set on the guest; DNS resolution must be validated separately if the scenario requires it.

Use a separate provider-owned state record for cloud IDs, libvirt domain UUIDs, volumes, firewall rules and DNS records. Tag owned resources with a lab/run identifier where the provider supports it.
