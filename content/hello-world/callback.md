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

