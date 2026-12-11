# Portable Skupper laboratory

**Status:** architecture proposal, not a runnable implementation.

## Purpose

Build disposable, reproducible environments for developing, demonstrating and testing Skupper V2. Run the same application connectivity scenario on rented cloud hosts, Fedora-hosted VMs, or existing machines. Mix hosting providers in one experiment when required.

The initial target is a Fedora host with 4 vCPUs, at least 6 GiB RAM, an IP address, a hostname and SSH access. Cloud instances may have 8 GiB where 6 GiB is unavailable. Use K3s as the initial Kubernetes platform and add Podman for hybrid experiments.

## Design in one sentence

Use Ansible to translate infrastructure intent into an inventory of reachable hosts, configure each platform, apply native Skupper V2 resources, test application connectivity, collect evidence, and remove owned infrastructure.

## Read in this order

| File | Purpose |
|---|---|
| [intents.md](intents.md) | Goals, use cases, constraints and success criteria |
| [architecture.md](architecture.md) | Layers, interfaces and data flow |
| [providers.md](providers.md) | Replaceable cloud and local VM adapters |
| [networking.md](networking.md) | Management access, DNS, ServiceLB, NAT and Skupper links |
| [scenarios.md](scenarios.md) | Test scenarios and documentation testing |
| [lifecycle.md](lifecycle.md) | CLI contract, state, costs, cleanup and logging |
| [implementation.md](implementation.md) | Repository structure, dependencies and staged delivery |
| [decisions.md](decisions.md) | Proposed decisions and unresolved questions |
| [references.md](references.md) | Upstream software and documentation |
| [examples/README.md](examples/README.md) | Illustrative configuration and generated inventory |

## First milestone

1. Provision two independent Fedora VMs with SSH access.
2. Install a single-node K3s cluster on each VM.
3. Create a Skupper listening site on west and a connecting site on east.
4. Access an east TCP service from a west listener.
5. Collect resource status and the test result.
6. Destroy only the infrastructure created by this run.
7. Repeat without modifying the scenario, using a different provider profile.

## Scope

This archive contains a design and sample data contracts. It does not contain executable playbooks, a working justfile, credentials or provisioned infrastructure. All interface names and sample intent formats are proposals. No cloud expenditure is necessary to review this design.

## Interactive architecture explorer

Open [flow.html](flow.html) through any static HTTP server, or serve this directory locally:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000/flow.html`. The page uses local classic scripts and needs no build or package installation. It also works below a GitHub Pages project path such as `/repo-name/flow.html`.

Select a lifecycle stage to read its Markdown in the inspector, use Previous/Next or the left/right arrow keys, or start the guided walkthrough. The Mixed topology tab explains the separate link and application traffic directions. Use the zoom controls for a closer view; on small screens, scroll the diagram horizontally.

Edit stage bodies in `content/<node-id>.md`, structural metadata in `js/flow.js`, and styles in `css/layout.css`. The local `js/vendor/mini-md.js` renders a safe Markdown subset as DOM nodes; raw HTML stays text. Opening via `file://` shows the diagram and instructions for serving Markdown over HTTP.

For the system layers and original source documents, open [architecture.html](architecture.html) on the same server. Its diagram references all ten root-level Markdown files directly, including this README, and renders their tables in the inspector. Use [flow.html](flow.html) for the detailed lab lifecycle.

The [hello-world explorer](hello-world.html) covers the supplied explainable Ansible deployment guide. Its eight-stage diagram distinguishes operations from actual verification. The eleven original sections are preserved in `content/hello-world/`, with a complete copy in `content/hello-world/README.md` and separate stage notes in `content/hello-world/stages/`. The deployment archive described by that guide is not bundled with these static pages.
