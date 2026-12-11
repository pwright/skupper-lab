# Skupper hello world: explainable Ansible deployment

Deploy the Skupper V2 hello-world application across two Kubernetes namespaces. The playbook uses the supplied `skupper.v2` collection. An aggregate callback explains each component while the standard Ansible callback continues to report task results.

## Intent

A frontend in west uses the local `backend:8080` endpoint to access a backend workload in east. The workload is not directly exposed to the client network. The sites are in one Kubernetes cluster for this example; no cloud infrastructure or Kubernetes installation is performed.

## Prerequisites

- Python 3.11 or later (3.11 or 3.12 recommended), `kubectl` and access to a non-production Kubernetes cluster.
- A running Skupper V2 controller and its CRDs, compatible with the collection's `skupper.io/v2alpha1` resources. Configure the controller and cluster so the west site can obtain a reachable link endpoint and east can reach that endpoint. Some clusters need explicit link access configuration or a load balancer implementation.
- Two **dedicated, initially empty** namespaces, `west` and `east`, watched by the controller. Do not use existing application namespaces or production credentials. You need permission to create the workloads and Skupper resources and to exec into pods.
- Network access to install the Python dependencies and pull the container images. Images use the unpinned references from the source test fixtures; pin digests for reproducibility beyond this example.
- Optional: `just` for convenience commands.

The runtime collection code is bundled under `collections/ansible_collections/skupper/v2`; no Galaxy installation is needed. It comes from your supplied ZIP, version `2.2.2-preview`, archive commit `32df758390db2ed8fdb312f7e15cfbd44681ff4c`. The bundled code, original README, metadata and GPL license are unchanged. Generated upstream HTML docs, CI, packaging scripts and upstream tests are not required for this example and are not included.

## Run

Extract the ZIP and change into `skupper-hello-world-explain/`. Use this directory for all commands so Ansible reads the included `ansible.cfg`.

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt

# Confirm the destination before creating anything.
kubectl --kubeconfig "$HOME/.kube/config" config current-context
kubectl --kubeconfig "$HOME/.kube/config" get namespaces

# Run only if these are new, dedicated demo namespaces.
kubectl --kubeconfig "$HOME/.kube/config" create namespace west
kubectl --kubeconfig "$HOME/.kube/config" create namespace east

ansible-playbook hello-world.yml --syntax-check
ansible-playbook hello-world.yml --list-tasks
ansible-playbook hello-world.yml
```

If the namespaces already exist and are dedicated to this demo, skip creation. Edit `vars.yml` to select a kubeconfig file, context or alternative namespace names. Use the same context in manual `kubectl` commands. Callback inspection examples use the default names; update them if you change the names.

To compare with the normal Ansible experience:

```sh
ANSIBLE_CALLBACKS_ENABLED='' ansible-playbook hello-world.yml
```

The callback writes to stderr; it does not replace stdout. To record the combined output, use Bash with `pipefail` so a failing playbook also fails the pipeline:

```bash
set -o pipefail
ansible-playbook hello-world.yml 2>&1 | tee deployment.log
```

Treat logs as potentially sensitive. The two token tasks use `no_log: true`, and the custom callback deliberately avoids task arguments and result payloads. Do not enable Ansible debugging or other callbacks that may disclose credentials. The ordinary Ansible callback still prints task names, statuses, and the explicit HTTP response task.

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

## Inspect the deployment

The manifests are in `resources/`. Each file contains one resource, so you can inspect the exact inputs to the collection's `resource` module without downloading remote YAML during a run.

```sh
kubectl -n west get sites,listeners,pods,services
kubectl -n east get sites,links,connectors,pods
kubectl -n west get listener backend -o yaml
kubectl -n east get connector backend -o yaml
kubectl -n west exec deploy/fedora -- curl --fail http://backend:8080/api/hello
```

The CLI equivalents are conceptual: the collection submits resources directly rather than invoking the Skupper CLI. If you have the matching Skupper CLI installed, inspect each namespace with `skupper site status`, `skupper link status`, `skupper listener status`, and `skupper connector status`, selecting the appropriate namespace. Do not dump token or Secret objects into logs.

To test the frontend separately, run:

```sh
kubectl -n west port-forward deployment/frontend 7070:8080
```

Open <http://localhost:7070> in a browser. The automated test checks the backend path from a diagnostic pod, not the browser UI. The test assumes the Fedora diagnostic image supplies curl, as in the upstream integration test. If it does not, use a diagnostic image that provides curl and supports the fixture's long-running command.

## Reuse the callback

`callback_plugins/explain.py` listens for task-start and runner-result events. It reads a Markdown file when it first encounters an `explain_<component>` tag, and emits a status line for every tagged task. For example:

```yaml
- name: Submit Listener backend in west
  skupper.v2.resource:
    namespace: "{{ west_namespace }}"
    path: "{{ playbook_dir }}/resources/west/listener-backend.yaml"
  tags: [explain_listener]
```

`explain/listener.md` explains what the Listener does and gives inspection commands. Add other components by creating a Markdown file and using one matching tag. A component name must contain only ASCII letters and digits. Markdown is displayed as plain terminal text; no Markdown renderer is required. The callback has no Skupper-specific logic.

Task OK/changed/skipped/failed are Ansible operation statuses, not inferred component health. The callback never queries Kubernetes. Explicit playbook wait and verification tasks establish evidence.

## Repeat runs and cleanup

The upstream `resource` module defaults to `state: present` (create only). It does not update existing resource definitions. The playbook skips token issuance if **any** Link exists in east, which is why the namespaces must be dedicated to this example. If a link is broken, or token issuance/redemption fails partway through and the grant expires, reset the dedicated demo namespaces and run again. This is a learning example, not a production lifecycle manager. It does not perform link repair, garbage collection or rollback.

Cleanup is intentionally manual. Deleting namespaces destroys all resources in them. Verify the selected cluster and that both namespaces contain only this demo before running:

```sh
kubectl delete namespace east west
```

If cleanup stalls, investigate controller reconciliation and namespace finalizers; do not blindly remove finalizers. The existing Skupper controller is left installed.

## Source and changes

The source README includes a Kubernetes hello-world example with `skupper.v2.resource` and `skupper.v2.token` and a separate Podman example. This project uses the Kubernetes variant. The local manifests derive from `tests/integration/targets/token/files/site_west_kube.yml` and `site_east_kube.yml`. Site names are changed to west/east, the backend is reduced from three replicas to one, and the multi-document fixtures are split by component. The matching `backend-8080` routing key and images are preserved. The HTTP probe follows `tests/integration/targets/token/defaults/main.yml`, with failure and timeout options added. Stage order, callback, notes, preflight and waits are new.

## Files

```text
README.md                     # setup, usage, inspection and limitations
hello-world.yml               # executable playbook
ansible.cfg                    # local collection and callback setup
inventory.yml                  # control node only
vars.yml                       # target namespaces and kubeconfig
requirements.txt               # Python dependencies
justfile                       # setup, syntax, plan, deploy, plain and test
resources/{west,east}/         # one resource per YAML file
explain/                       # component Markdown explanations
callback_plugins/explain.py    # generic aggregate callback
examples/console.txt           # illustrative console excerpt
tests/                         # structural and stub-based golden tests
collections/                   # bundled collection runtime source and license
```

## Tests and limitations

```sh
python -m unittest discover -s tests -v
```

Five tests passed when the archive was produced: callback deduplication/status/golden output, unsafe tags, reset, resource references and token logging flags, and routing-key consistency. YAML was parsed locally. The callback tests use an Ansible API stub. Ansible and kubectl were not available in the creation environment; the Ansible syntax check, real callback integration, Kubernetes deployment, link reconciliation and browser test have not been executed. Run the syntax check and live test in your own disposable cluster before using this as a reference.
