## Deployment sequence

| Stage | What Ansible does | What is actually verified |
| --- | --- | --- |
| Target environment | Resolve kubeconfig context; inspect namespaces and Site API | API access and namespace existence |
| Sites | Submit two Site manifests | Site Ready conditions |
| Link | Obtain an AccessToken from west and apply it in east | A Link resource exists in east (not necessarily connected) |
| Backend | Submit one backend Deployment | Deployment rollout |
| Connector | Submit Connector in east | API operation succeeded, not component readiness |
| Listener | Submit Listener in west | API operation succeeded, not component readiness |
| Frontend | Submit frontend Deployment | Deployment rollout |
| Verify | Create a Fedora diagnostic workload and call backend from west | Successful HTTP response over the cross-site application path |

See `examples/console.txt` for an illustrative excerpt. The exact interleaving of ordinary output and explanations depends on Ansible and the terminal. The stages are documentation tags, not independent entry points: do not use `--tags` or `--start-at-task` to run a partial deployment. Use `--list-tasks` to see the sequence. `--check` is deliberately rejected: the supplied token module does not return a usable token in check mode.

