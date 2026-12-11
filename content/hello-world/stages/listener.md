## Create Listener

Submit the Listener in west. Its local backend:8080 endpoint uses the matching backend-8080 routing key.

## What Ansible does

Submit Listener in west

## What is actually verified

API operation succeeded, not component readiness

> **Execution boundary:** The stages are documentation tags, not independent entry points: do not use `--tags` or `--start-at-task` to run a partial deployment. `--check` is deliberately rejected.

[Read the original deployment sequence](content/hello-world/deployment-sequence.md).

[Read the related guide section](content/hello-world/callback.md).
