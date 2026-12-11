# Intents

## Primary job to be done

When I need to investigate, document or verify Skupper V2 behavior, I want to create a reproducible application network on infrastructure I can replace, so that I can concentrate on connectivity rather than maintaining a permanent laboratory.

## Goals

| ID | Intent | Observable result |
|---|---|---|
| G01 | Obtain a Fedora host with 4 vCPUs, at least 6 GiB RAM, an IP address and a hostname. | Ansible connects using SSH and reports the requested capacity, or fails with an explicit mismatch. |
| G02 | Replace hosting infrastructure without changing a Skupper scenario. | The same scenario runs using Hetzner, libvirt or existing-host inventory. |
| G03 | Use inexpensive, short-lived infrastructure. | A plan reports proposed resources and estimated cost; teardown confirms removal of owned billable resources. |
| G04 | Run independent Kubernetes clusters and non-Kubernetes sites. | K3s and, subsequently, Podman platform roles produce a ready environment. |
| G05 | Specify network and application connectivity declaratively. | Native Skupper V2 resource definitions and explicit link intent determine the deployment. |
| G06 | Test real networking conditions. | Verify links over public, private and NAT-constrained networks, including overlapping Kubernetes CIDRs. |
| G07 | Reproduce documentation examples. | Store sanitized commands, resource status and assertions as evidence for each version and platform. |
| G08 | Automate lifecycle operations with minimal bespoke software. | Ansible collections and upstream roles implement the work; a thin justfile provides convenient commands. |
| G09 | Mix cloud and local hosts. | A local connecting site establishes a link to a publicly reachable cloud listening site. |

## Separate the dimensions of intent

| Dimension | Question | Authoritative input |
|---|---|---|
| Infrastructure | What machines exist, where, and with what capacity? | Provider-neutral host requirements and provider profile |
| Platform | What execution environment does each host provide? | Host platform settings and pinned role variables |
| Network | Which sites belong to the application network? Which sites initiate links? | Scenario topology and link-access requirements |
| Application | Which service is available at which site? | Native workload and Skupper Listener/Connector definitions |
| Verification | What result proves the intended behavior? | Scenario assertions |
| Lifecycle | How long should resources exist and who owns them? | Run policy and recorded resource ownership |

Network topology is not infrastructure topology. The site that initiates a link need not be the site that consumes the service. A host can eventually contain multiple sites; a site is not synonymous with a VM.

## Constraints

- Use Skupper V2 terminology and version-specific resources.
- Prefer Fedora, open-source software, SSH, Ansible and declarative configuration.
- Do not require a web UI, a VPN or globally unique pod/service addresses for the basic scenario.
- Require public reachability only when the scenario needs it; a local-only lab can use private IP addresses and locally resolvable hostnames.
- Do not assume that a public IP provides DNS or that a hostname is reachable from every peer.
- Preserve SELinux and restrict inbound firewall access. Do not expose cluster-internal networking ports to the internet.
- Respect the requested CPU and RAM unless the user explicitly selects a smaller profile.
- Do not destroy borrowed hosts, networks or disks.

## Non-goals for the first implementation

Production hosting, highly available Kubernetes control planes, a custom cloud control plane, universal provider support, a new Skupper resource language, automatic VPN deployment, OKD support, and a graphical interface.

## Acceptance criteria

The initial implementation passes G01, G02, G03, G04 (K3s only), G05, G07 and G08 using a two-site scenario on both Hetzner and libvirt. G06 and G09 require a subsequent mixed-provider test. Podman support follows the initial K3s milestone.
