# Example intent files

These YAML documents illustrate a proposed data contract. They are not executable playbooks, Kubernetes resources or Skupper CRDs. `inventory.example.yml` is an illustrative normalized Ansible inventory, not a live inventory. All addresses are examples; public addresses use RFC 5737 documentation ranges.

`lab.yml` specifies logical hosts and platform requirements. `profiles.yml` supplies alternate physical placements and network reachability. `network.yml` defines site placement and link direction. `application.yml` identifies the desired service and its assertion; the native manifests are implementation targets, not omitted files in this archive.

The same lab, network and application files should work under any compatible profile. The mixed profile assigns west to a cloud listening endpoint and east to a local connecting site. The local profile requires that both guests can reach one another. The cloud profile requires that the intended link ports are reachable on west.

No live DNS or secrets are included. `memory_mib: 6144` represents the minimum RAM. The provider can report an observed 8192 MiB cloud allocation without altering the desired minimum.
