## Target environment

Confirm the intended non-production cluster and dedicated west/east namespaces. The controller and Kubernetes cluster already exist.

## What Ansible does

Resolve kubeconfig context; inspect namespaces and Site API

## What is actually verified

API access and namespace existence

> **Execution boundary:** The stages are documentation tags, not independent entry points: do not use `--tags` or `--start-at-task` to run a partial deployment. `--check` is deliberately rejected.

[Read the original deployment sequence](content/hello-world/deployment-sequence.md).

[Read the related guide section](content/hello-world/prerequisites.md).
