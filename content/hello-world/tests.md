## Tests and limitations

```sh
python -m unittest discover -s tests -v
```

Five tests passed when the archive was produced: callback deduplication/status/golden output, unsafe tags, reset, resource references and token logging flags, and routing-key consistency. YAML was parsed locally. The callback tests use an Ansible API stub. Ansible and kubectl were not available in the creation environment; the Ansible syntax check, real callback integration, Kubernetes deployment, link reconciliation and browser test have not been executed. Run the syntax check and live test in your own disposable cluster before using this as a reference.
