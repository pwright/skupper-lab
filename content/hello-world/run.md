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

