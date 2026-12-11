## What happens here

Ownership-aware teardown uses recorded provider IDs and reconciled ownership facts to remove run-created machines and auxiliary resources. It preserves borrowed hosts and reports any residual resource IDs when deletion fails. Destruction is idempotent and remains part of the complete lifecycle even after a test failure.

> **Why this matters:** A powered-off cloud instance can still incur charges, and separately billed resources can outlive it. Broad name-prefix deletion is unsafe; explicit ownership and truthful residual reports prevent both unintended deletion and hidden cost leakage.

## Actions

- Collect evidence first, then reconcile state with actual provider resources and ownership tags.
- Delete explicitly owned instances, disks, IP allocations, firewall and DNS resources as applicable.
- Preserve borrowed infrastructure; apply only separately defined cleanup for scenario-owned changes on borrowed hosts.
- Report residual IDs and failed deletion with a nonzero status. Use separate scheduled reconciliation if unattended expiry is required.

## What to verify

- All owned resources are removed, or the remaining IDs and failures are clearly reported.
- Rerunning destroy is safe and never deletes borrowed hosts, networks or disks.
- No separately billed owned resources remain unnoticed; a TTL in a file is not treated as enforced cleanup.
