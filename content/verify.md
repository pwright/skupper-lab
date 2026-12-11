## What happens here

Verification waits for resources with bounded retries, then runs the client from its intended consumer namespace at west. The initial TCP echo assertion checks that the expected application response comes from the backend at east. Relevant negative assertions follow a positive baseline and use bounded timeouts.

> **Why this matters:** Ready Kubernetes objects and an open TCP port do not prove application behavior. A negative result can otherwise be mistaken for successful isolation when the environment itself is broken.

## Actions

- Check resource readiness, then send a request through the west Listener and assert the expected response.
- Record the actual response and latency when relevant to the scenario.
- Exercise relevant negative cases with a known-working positive baseline.
- Repeat the unchanged scenario on Hetzner and libvirt to validate provider substitution; mixed-provider testing follows.

## What to verify

- The positive application assertion passes and matches documented behavior.
- Negative tests distinguish intended denial from general failure with explicit timeouts.
- Failed stages and assertions return a nonzero exit status and lead to evidence collection.
