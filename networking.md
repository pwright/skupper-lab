# Networking

## Three different address spaces

| Plane | Purpose | Requirements |
|---|---|---|
| Management | SSH, Ansible and optional remote Kubernetes administration | Reachable from the control node; private or public |
| Skupper link | Router-to-router connectivity and link bootstrap | Reachable from the connecting site; appropriate TLS identity and TCP ports |
| Application | Local service access and routing keys across the VAN | Local DNS/service resolution; no direct inter-cluster pod routing required |

A single host may use different addresses for these planes. `ansible_host` is not necessarily the address to advertise for Skupper link access.

## K3s baseline

K3s provides Flannel, CoreDNS, Kubernetes service forwarding and ServiceLB. Retain ServiceLB for the first experiment. Consider disabling Traefik to avoid unnecessary host port consumption. Keep one independent single-node cluster per VM, not one stretched cluster across hosting providers.

When a Site enables Kubernetes LoadBalancer link access, Skupper can create the resources required for an externally accessible endpoint. ServiceLB schedules pods using available host ports and reports node addresses in Service status. It does not allocate a new independent public IP per Service and does not create internet reachability through NAT. Inspect the resulting Service and router-access status before using the endpoint. The Site default is `linkAccess: none`; `linkAccess: default` selects the platform's access mechanism when enabled.

Set node address options only when needed and validated for the host's network configuration; do not substitute a NAT address that is not appropriate for K3s. Multiple LoadBalancer services using the same port may conflict on one node. Treat that conflict as a test case, not an infrastructure assumption.

## Reachability profiles

| Profile | Listening endpoint | Connecting site |
|---|---|---|
| All-local, same libvirt network | Private VM IP or private DNS | Same virtual network |
| All-cloud | Public IP/DNS or mutually reachable private network | Cloud peer |
| Mixed cloud/local | Cloud public IP or public DNS | Local VM with outbound access through NAT |
| Local listening site, remote cloud peer | Explicit forwarding or overlay plus correct advertised endpoint | Cloud peer; not supported automatically in MVP |

```mermaid
flowchart LR
  subgraph CLOUD[Public cloud]
    W[West: K3s listening site]
    U[West client]
    U --> W
  end
  subgraph LOCAL[Fedora / libvirt NAT]
    E[East: K3s connecting site]
    B[East backend]
    E --> B
  end
  E -->|Initiate secure link| W
  W <-->|Established application data path| E
```

The direction used to establish a link is distinct from the direction of application traffic. The backend can reside at the connecting site. No external load balancer, VPN or direct pod-to-pod routing between clusters is necessary for the basic mixed topology.

## DNS, firewalls and security

- Use unique guest hostnames and independently validate DNS from the intended client. Private labs may use controlled local DNS or hosts entries. Public DNS requires a real DNS zone/provider or an explicitly chosen dynamic DNS service.
- Determine required Skupper ports from the pinned release, generated Services and link bootstrap configuration. Do not hard-code an incomplete port list into a generic provider adapter.
- Restrict SSH and any remote Kubernetes API access to trusted management sources. Prefer SSH execution for cluster administration.
- Allow only required inbound link/bootstrap ports on listening sites and required outbound access on connecting sites. Check provider and guest firewalls, NAT and certificate identity.
- Do not expose Flannel VXLAN (UDP 8472), kubelet or other cluster-internal ports to the public internet. Keep SELinux enabled and apply platform-specific prerequisites.
- Protect SSH keys, Kubernetes credentials, access tokens, link certificates and private keys. Redact logs and delete temporary bootstrap material.

## Preflight and diagnostics

1. Confirm management SSH access and guest hostname/IP.
2. From the connecting site, resolve the advertised endpoint and check required TCP reachability after exposure is ready.
3. Inspect node addresses, Services, EndpointSlices, ServiceLB pods, and Skupper site/router-access/link status.
4. Confirm the advertised DNS name or IP is compatible with the actual link TLS configuration.
5. Exercise the application from its intended consumer namespace. Record actual response and latency where relevant.

For overlapping CIDRs, use separate clusters with identical pod/service ranges and demonstrate a working Skupper application path. Do not attempt to route directly between those overlapping networks.
