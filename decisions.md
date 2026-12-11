# Architecture decisions

All decisions are proposals based on the discussion. They can be revised independently of the example files.

| ID | Proposed decision | Rationale / trade-off |
|---|---|---|
| D01 | Ansible first; no OpenTofu initially | One orchestration stack is simpler for disposable experiments. Persistent infrastructure state may justify OpenTofu later. |
| D02 | Inventory is the provider boundary | Standard SSH-based roles are portable. Additional state is still necessary for cleanup. |
| D03 | Fedora as initial guest OS | Matches the desired host environment. Provider image availability and platform compatibility must be verified. |
| D04 | 4 vCPUs and at least 6144 MiB RAM | Matches requested capacity. Local hardware may not support two simultaneous guests; smaller profiles require explicit opt-in. |
| D05 | K3s single-node clusters, ServiceLB retained | Lightweight Kubernetes and straightforward external service access; limited fidelity for other distributions. |
| D06 | Local libvirt and Hetzner as first providers | Exercise two substantially different provisioning and networking mechanisms. |
| D07 | Provider profiles separate from scenario intent | The same test can execute locally, remotely or across both. |
| D08 | Native Skupper V2 YAML | Reuse documented APIs instead of inventing a DSL. A thin topology file handles placement and orchestration. |
| D09 | Public cloud listening site in mixed MVP | Avoid inbound NAT configuration in the local environment. Does not cover every topology. |
| D10 | SSH-based cluster administration by default | Avoid exposing Kubernetes API publicly; remote kubeconfig access remains optional. |
| D11 | Ownership records and cleanup by default | Avoid cost leakage and unintended deletion. |
| D12 | Evidence collection for documentation tests | Makes observed behavior reusable and reviewable. |

## Open questions

| Question | Impact |
|---|---|
| Which Fedora, K3s and Skupper V2 versions should be pinned? | Determines actual installation and compatibility matrix. |
| How much RAM and disk is available on the intended Fedora hypervisor? | Determines whether an all-local two-host test is practical. |
| Is DNS needed for every host, or only listening endpoints? | Determines local DNS and public DNS adapters. |
| Which cloud region and cost ceiling apply? | Determines instance selection and approval policy. |
| Which Skupper Ansible collection features work for the target release? | Determines whether native resource modules or upstream CLI orchestration fill gaps. |
| Which link bootstrap mechanism should be standardized? | Determines credential lifecycle, tests and firewall requirements. |
| How should interrupted runs be reconciled or expired? | Determines reliable recovery and scheduled cleanup. |
| Which additional platforms and documentation scenarios are highest priority? | Determines post-MVP sequencing. |

## Known limitations

No hosts were provisioned for this design. No Ansible roles, Skupper links, ServiceLB endpoints or tests were executed. Provider prices and current image stock are deliberately not fixed in the specification. The example configuration is a proposed contract, not an upstream API or an executable Ansible inventory generator.
