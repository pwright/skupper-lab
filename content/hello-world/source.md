## Source and changes

The source README includes a Kubernetes hello-world example with `skupper.v2.resource` and `skupper.v2.token` and a separate Podman example. This project uses the Kubernetes variant. The local manifests derive from `tests/integration/targets/token/files/site_west_kube.yml` and `site_east_kube.yml`. Site names are changed to west/east, the backend is reduced from three replicas to one, and the multi-document fixtures are split by component. The matching `backend-8080` routing key and images are preserved. The HTTP probe follows `tests/integration/targets/token/defaults/main.yml`, with failure and timeout options added. Stage order, callback, notes, preflight and waits are new.

