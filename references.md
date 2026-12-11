# Upstream references

Use upstream projects as implementation building blocks. The selected versions must be pinned and integration-tested before use. Links are starting points, not a compatibility guarantee.

| Resource | Purpose |
|---|---|
| [Ansible Hetzner collection](https://docs.ansible.com/projects/ansible/latest/collections/hetzner/hcloud/index.html) | Cloud resource management |
| [Hetzner server module](https://docs.ansible.com/projects/ansible/latest/collections/hetzner/hcloud/server_module.html) | Provision and remove servers |
| [Hetzner dynamic inventory](https://docs.ansible.com/projects/ansible/latest/collections/hetzner/hcloud/hcloud_inventory.html) | Discover cloud hosts |
| [Hetzner pricing](https://www.hetzner.com/cloud/) | Runtime pricing and capacity selection |
| [libvirt Ansible collection](https://docs.ansible.com/projects/ansible/latest/collections/community/libvirt/index.html) | Local VM management |
| [virt_cloud_instance module](https://docs.ansible.com/projects/ansible/latest/collections/community/libvirt/virt_cloud_instance_module.html) | Cloud-image-based local VM provisioning |
| [Fedora Cloud](https://fedoraproject.org/cloud/) | Guest images |
| [cloud-init](https://cloud-init.io/) | Initial guest configuration |
| [K3s networking services](https://docs.k3s.io/networking/networking-services) | ServiceLB, DNS, policy and ingress |
| [K3s requirements](https://docs.k3s.io/installation/requirements) | Resource and firewall requirements |
| [K3s Ansible](https://github.com/k3s-io/k3s-ansible) | Candidate K3s installation roles |
| [Skupper Site](https://skupper.io/resources/site.html) | Link-access intent |
| [Skupper RouterAccess](https://skupper.io/resources/router-access.html) | Router access and TLS |
| [Skupper Ansible](https://github.com/skupperproject/skupper-ansible) | Candidate Skupper V2 orchestration |
| [Skupper TCP echo](https://github.com/skupperproject/skupper-example-tcp-echo) | Starting scenario |
| [Skupper YAML example](https://github.com/skupperproject/skupper-example-yaml) | Declarative resource examples |
| [Kubernetes Ansible collection](https://docs.ansible.com/projects/ansible/latest/collections/kubernetes/core/index.html) | Kubernetes resource management |
| [Podman Ansible collection](https://docs.ansible.com/projects/ansible/latest/collections/containers/podman/index.html) | Container workload management |
| [just](https://github.com/casey/just) | Command runner |

The Hetzner server/inventory modules, libvirt cloud instance module, K3s networking behavior, and Skupper Site/RouterAccess semantics were checked against upstream documentation during preparation. Other dependencies are candidates for the implementation phase; no integration testing was performed.
