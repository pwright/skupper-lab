## Repeat runs and cleanup

The upstream `resource` module defaults to `state: present` (create only). It does not update existing resource definitions. The playbook skips token issuance if **any** Link exists in east, which is why the namespaces must be dedicated to this example. If a link is broken, or token issuance/redemption fails partway through and the grant expires, reset the dedicated demo namespaces and run again. This is a learning example, not a production lifecycle manager. It does not perform link repair, garbage collection or rollback.

Cleanup is intentionally manual. Deleting namespaces destroys all resources in them. Verify the selected cluster and that both namespaces contain only this demo before running:

```sh
kubectl delete namespace east west
```

If cleanup stalls, investigate controller reconciliation and namespace finalizers; do not blindly remove finalizers. The existing Skupper controller is left installed.

