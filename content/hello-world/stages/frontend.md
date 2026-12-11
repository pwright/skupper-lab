## Deploy frontend

Deploy the frontend at west and wait for its rollout. The automated diagnostic probe does not test the browser UI.

## What Ansible does

Submit frontend Deployment

## What is actually verified

Deployment rollout

> **Execution boundary:** The stages are documentation tags, not independent entry points: do not use `--tags` or `--start-at-task` to run a partial deployment. `--check` is deliberately rejected.

[Read the original deployment sequence](content/hello-world/deployment-sequence.md).

[Read the related guide section](content/hello-world/inspect.md).
