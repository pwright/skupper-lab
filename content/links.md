## What happens here

East initiates a secure Skupper link to the listening site at west using the supported bootstrap mechanism for the pinned release. After the link is established, the orchestrator applies a west Listener and an east Connector with matching service intent. The client at west can then consume the backend at east over the established application network.

> **Why this matters:** Link initiation and application traffic direction are independent. In the mixed profile, east can sit behind local libvirt NAT and connect outbound to public west, while west consumes east’s service. ServiceLB alone cannot provide inbound reachability through NAT.

## Actions

- From east, resolve west’s advertised endpoint and check required TCP reachability after exposure is ready.
- Use the selected release’s supported bootstrap mechanism and protect temporary tokens and certificates.
- Apply native Listener and Connector resources with compatible routing keys and service ports.
- Inspect site, router-access and link status; remove temporary bootstrap material.

## What to verify

- The secure link is established and TLS identity matches the advertised endpoint.
- The west Listener and east Connector are ready with the intended backend mapping.
- The basic mixed topology works without a VPN or direct routing between cluster pod networks.
