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

