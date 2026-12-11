## Deploy backend

Deploy the backend workload in east and wait for its rollout. The workload is not directly exposed to the client network.

## What Ansible does

Submit one backend Deployment

## What is actually verified

Deployment rollout

> **Execution boundary:** The stages are documentation tags, not independent entry points: do not use `--tags` or `--start-at-task` to run a partial deployment. `--check` is deliberately rejected.

[Read the original deployment sequence](content/hello-world/deployment-sequence.md).

[Read the related guide section](content/hello-world/source.md).
