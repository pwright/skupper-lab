# Scenarios and verification

A scenario defines sites, link intent, workload resources, native Skupper V2 resources and assertions. It must not depend on a cloud API, a provider machine name or a hard-coded IP address.

## Scenario catalogue

| ID | Scenario | Assertion | Priority |
|---|---|---|---|
| S01 | Two K3s sites, TCP echo | A client at west receives the expected response from east through its listener. | MVP |
| S02 | Provider substitution | S01 passes on both libvirt and Hetzner without changes to scenario files. | MVP |
| S03 | Mixed cloud and local NAT | East initiates a link to west and S01 passes. | Next |
| S04 | Hybrid K3s and Podman | The same service contract works across platforms. | Next |
| S05 | Identical cluster CIDRs | Application traffic works without direct inter-cluster pod routing. | Next |
| S06 | Multi-key listener | Traffic reaches the expected backends according to the pinned release's semantics. | Later |
| S07 | Multiple VANs | Intended services are accessible; unintended cross-VAN access fails. | Later |
| S08 | Redundant connectors and failure | A controlled interruption produces the expected recovery behavior. | Later |
| S09 | Policy and external ports | Denied connectivity remains denied; conflicting host ports are diagnosed. | Later |

## Scenario contents

```text
scenarios/tcp-echo/
├── README.md
├── network.yml
├── workloads/
│   ├── west-client.yml
│   └── east-backend.yml
├── skupper/
│   ├── west-listener.yml
│   └── east-connector.yml
└── assertions.yml
```

This is the target repository layout, not a set of implemented manifests. Start from the upstream Skupper V2 TCP echo or YAML example. Pin the source revision. Prefer native resource files over templates that introduce a second resource language. Keep temporary link and credential material out of these directories.

## Execution order

1. Install the pinned Skupper components and wait for platform readiness.
2. Deploy workloads and verify local backend health.
3. Create sites, enable required link access, and establish links using the supported bootstrap mechanism for the pinned version.
4. Apply listeners and connectors.
5. Wait for resource readiness with bounded retries.
6. Execute an application-level positive assertion from the consumer.
7. Execute relevant negative assertions and record results.
8. Collect evidence before teardown.

## Documentation testing

Use the same manifests and command fragments that appear in documentation. Maintain a mapping from a procedure or example to its scenario and expected assertions. Record the documentation revision, Skupper version, platform version, provider, test output and execution time. Capture observed output rather than generating plausible sample output. Redact credentials and ephemeral sensitive values before publication.

Readiness and a passing TCP probe alone do not prove all application semantics. Assertions must match the documented behavior. A negative assertion must include a positive baseline and a bounded timeout to distinguish denial from a broken environment.
