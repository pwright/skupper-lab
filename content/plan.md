## What happens here

Ansible’s proposed run coordinator resolves provider-neutral host requirements, a provider profile, a scenario and a verification policy. It validates references, capacity, network feasibility and cost assumptions, allocates a unique run ID, and records sanitized inputs and version pins. The proposed just interface is a thin entry point; no justfile or playbooks are implemented in this repository.

> **Why this matters:** A scenario must survive a change of provider. Keeping infrastructure placement separate from service intent prevents cloud details from leaking into application tests. Planning must allocate no billable resources; unknown costs must remain explicitly unknown.

## Actions

- Choose a local, cloud, mixed or existing-host profile without editing the scenario.
- Require Fedora, 4 vCPUs and at least 6144 MiB RAM per host; accept a larger supported cloud allocation.
- Select compatible Fedora, K3s and Skupper V2 version pins; compatibility remains an integration gate.
- Define ownership, expiry and any maximum cost. Review examples/lab.yml and the proposed command contract in lifecycle.md.

## What to verify

- Input references resolve, and the intended endpoint is feasible for the chosen profile.
- Local hardware can support two guests plus the host; two 6 GiB guests need more than 12 GiB physical RAM.
- The plan reports applicable charges and policy violations before provisioning.
