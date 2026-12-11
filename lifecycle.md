# Lifecycle and operational interface

## Proposed command interface

The commands below are a contract for the future justfile, not implemented commands.

```sh
just plan local tcp-echo
just provision local tcp-echo
just configure RUN_ID
just deploy RUN_ID
just verify RUN_ID
just collect RUN_ID
just destroy RUN_ID

# Complete lifecycle, with cleanup even on test failure
just run mixed tcp-echo
```

Provider profiles: `local`, `cloud`, `mixed`, and `existing`. An explicit run ID identifies a particular deployment. The same scenario can run concurrently in different environments. A plan must not allocate billable resources.

## Run state

```text
runs/<run-id>/
├── inputs/             # Resolved, sanitized inputs and version pins
├── inventory.yml       # Observed host facts and SSH configuration
├── state.yml           # Resource IDs, ownership and lifecycle checkpoints
├── logs/               # Sanitized task output
└── evidence/           # Assertions, versions, diagnostics
```

Use a unique run ID in resource names and ownership tags. Lock state updates per run and write atomically. Record each allocation as soon as possible. On interruption, reconcile state against provider tags before allocating replacements. Protect run directories with restrictive file permissions. Do not write credential values into state or evidence.

## Lifecycle guarantees

| Stage | Success criterion |
|---|---|
| Plan | Valid inputs, feasible capacity, required permissions, estimated resource costs and network constraints |
| Provision | All required hosts exist; ownership recorded; SSH reachable |
| Configure | OS and platform versions match requested settings |
| Deploy | Site/link/application resources converge or fail with actionable diagnostics |
| Verify | Scenario assertions pass or return explicit failures |
| Collect | Sanitized evidence is available even after a failure |
| Destroy | Owned resources removed or residual resource IDs reported |

Rerunning a stage must converge or fail safely. A failed stage must return a nonzero exit status. Destruction is idempotent and uses explicit ownership, not a broad name-prefix search. A failed teardown must not be reported as success. Borrowed hosts are never deleted; scenario-owned changes on them require a separately defined cleanup contract.

## Cost control

- Query current prices and include applicable taxes, primary IPs, volumes, snapshots, load balancers and DNS fees when relevant.
- Show a cost estimate before cloud provisioning. Treat unknown charges as unknown, not zero.
- Define a per-run time-to-live and optional maximum cost; reject a plan that violates the configured policy.
- A powered-off cloud VM can still incur charges. Delete owned instances to stop instance charges and check separately billed resources.
- Run a separately scheduled stale-resource reconciliation job if unattended cleanup is required. A TTL in a file does not enforce itself.
- Permit explicit retention for debugging; report the cost implications and new expiry time.

## Logging and automation

Use standard Ansible logging and callbacks. For any thin helper CLI, accept file input and stdin where meaningful, write machine-readable results to stdout, send progress/errors to stderr, support optional output files, quote file paths, and use exit codes. Do not mix progress logs with JSON output. Support parallel runs with separate state directories. Use `no_log` for sensitive Ansible operations and sanitize exported evidence. Test input/output contracts with fixtures and golden tests.
