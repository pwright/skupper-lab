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

