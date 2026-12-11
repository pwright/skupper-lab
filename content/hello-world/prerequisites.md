## Prerequisites

- Python 3.11 or later (3.11 or 3.12 recommended), `kubectl` and access to a non-production Kubernetes cluster.
- A running Skupper V2 controller and its CRDs, compatible with the collection's `skupper.io/v2alpha1` resources. Configure the controller and cluster so the west site can obtain a reachable link endpoint and east can reach that endpoint. Some clusters need explicit link access configuration or a load balancer implementation.
- Two **dedicated, initially empty** namespaces, `west` and `east`, watched by the controller. Do not use existing application namespaces or production credentials. You need permission to create the workloads and Skupper resources and to exec into pods.
- Network access to install the Python dependencies and pull the container images. Images use the unpinned references from the source test fixtures; pin digests for reproducibility beyond this example.
- Optional: `just` for convenience commands.

The runtime collection code is bundled under `collections/ansible_collections/skupper/v2`; no Galaxy installation is needed. It comes from your supplied ZIP, version `2.2.2-preview`, archive commit `32df758390db2ed8fdb312f7e15cfbd44681ff4c`. The bundled code, original README, metadata and GPL license are unchanged. Generated upstream HTML docs, CI, packaging scripts and upstream tests are not required for this example and are not included.

