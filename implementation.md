# Implementation roadmap

## Proposed repository

```text
skupper-lab/
├── README.md
├── intents.md
├── architecture.md
├── justfile
├── ansible.cfg
├── requirements.yml
├── lab.yml
├── profiles/
│   ├── local.yml
│   ├── cloud.yml
│   ├── mixed.yml
│   └── existing.yml
├── playbooks/
│   ├── plan.yml
│   ├── provision.yml
│   ├── configure.yml
│   ├── deploy.yml
│   ├── verify.yml
│   ├── collect.yml
│   └── destroy.yml
├── roles/
│   ├── provider_hetzner/
│   ├── provider_libvirt/
│   ├── provider_existing/
│   ├── fedora/
│   ├── k3s/
│   ├── podman/
│   └── skupper/
├── scenarios/
│   └── tcp-echo/
├── tests/
│   ├── fixtures/
│   ├── golden/
│   └── integration/
└── runs/               # Git-ignored
```

## Reuse upstream projects

| Dependency | Use |
|---|---|
| Ansible Core | Orchestration and inventory |
| `hetzner.hcloud` | Cloud provisioning and discovery |
| `community.libvirt` | Local VM provisioning |
| `k3s-io/k3s-ansible` | Candidate K3s installation automation; evaluate for single-node Fedora hosts |
| `skupper.v2` | Candidate resource and link automation; verify against selected Skupper V2 release |
| `kubernetes.core` | Apply Kubernetes resources and read status |
| `containers.podman` | Later Podman scenario support |
| Fedora Cloud Base and cloud-init | Initial VM configuration |
| just | Thin developer command interface |

Pin compatible versions after the initial integration test. Do not assume the latest version of each component is compatible. See [references.md](references.md).

## Delivery stages

| Stage | Deliverable | Exit gate |
|---|---|---|
| 0 | Intent validation, normalized inventory fixtures, state model | Sample profiles and reference integrity validated; no cloud access needed |
| 1 | Existing-host adapter and K3s role | Two manually supplied hosts execute TCP echo scenario successfully |
| 2 | Hetzner adapter | One fresh run provisions, verifies and removes two cloud hosts, including failure cleanup |
| 3 | libvirt adapter | Identical scenario passes on two local VMs, with no scenario edits |
| 4 | Mixed-provider operation | Local connecting site reaches public listening site; DNS, NAT and firewall assertions pass |
| 5 | Podman and documentation integration | Hybrid scenario passes; reproducible evidence linked to a documentation revision |
| 6 | Advanced scenarios | Multi-key listeners, multi-VAN, redundant connectors, policy and port conflict tests |

Stages 2 and 3 can be reversed if local hardware capacity permits. Use existing-host provisioning first to isolate scenario errors from cloud API errors. Do not add a second provisioning framework until there is a demonstrated need.

## Test strategy

- Static: lint YAML and Ansible playbooks; validate intent fields and cross-file references.
- Unit/contract: mock provider results, check size selection, unknown addresses, cost limits, ownership and inventory generation against fixtures.
- Integration: test provision, rerun, partial failure, cleanup, and a passing application assertion on each provider.
- Substitution: compare normalized logical facts and application assertions, not provider-specific IP addresses.
- Security: ensure no secrets in output, no unneeded public ports and no deletion of borrowed infrastructure.

## Minimum implementation boundary

The first usable release needs two provider adapters, one platform role, one two-site scenario and a reliable destroy operation. The only necessary custom code should be small validation or state-handling helpers if Ansible cannot express those responsibilities clearly. No new service, web server, database or UI is required.
