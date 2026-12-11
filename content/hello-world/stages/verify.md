## Verify HTTP path

Call the backend from a Fedora diagnostic workload at west. A successful HTTP response proves the cross-site application path.

## What Ansible does

Create a Fedora diagnostic workload and call backend from west

## What is actually verified

Successful HTTP response over the cross-site application path

> **Execution boundary:** The stages are documentation tags, not independent entry points: do not use `--tags` or `--start-at-task` to run a partial deployment. `--check` is deliberately rejected.

[Read the original deployment sequence](content/hello-world/deployment-sequence.md).

[Read the related guide section](content/hello-world/inspect.md).

```sh
kubectl -n west exec deploy/fedora -- curl --fail http://backend:8080/api/hello
```

The automated test checks the backend path from a diagnostic pod, not the browser UI.
