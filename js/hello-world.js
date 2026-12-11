(function () {
  'use strict';
  var SVG_NS = 'http://www.w3.org/2000/svg';
  var nodes = [
  {
    "id": "target",
    "step": 1,
    "x": 35,
    "y": 58,
    "w": 260,
    "h": 132,
    "hue": "source",
    "shortTitle": "Target environment",
    "stack": "Kubeconfig · Namespaces · Site API",
    "tagline": "API access and namespace existence",
    "narration": "Confirm the intended non-production cluster and dedicated west/east namespaces. The controller and Kubernetes cluster already exist.",
    "mdFile": "content/hello-world/stages/target.md",
    "kind": "Deployment",
    "guide": "prerequisites",
    "evidence": "API access and namespace existence"
  },
  {
    "id": "sites",
    "step": 2,
    "x": 340,
    "y": 58,
    "w": 260,
    "h": 132,
    "hue": "platform",
    "shortTitle": "Create sites",
    "stack": "west · east · Site resources",
    "tagline": "Wait for both Site Ready conditions",
    "narration": "Submit the two Site manifests and wait for Site Ready conditions before obtaining link material.",
    "mdFile": "content/hello-world/stages/sites.md",
    "kind": "Deployment",
    "guide": "deployment-sequence",
    "evidence": "Site Ready conditions"
  },
  {
    "id": "link",
    "step": 3,
    "x": 645,
    "y": 58,
    "w": 260,
    "h": 132,
    "hue": "platform",
    "shortTitle": "Establish link intent",
    "stack": "AccessToken · west to east",
    "tagline": "Link exists; connection is not yet proven",
    "narration": "Obtain an AccessToken from west and apply it in east. Link existence does not establish that the link is connected.",
    "mdFile": "content/hello-world/stages/link.md",
    "kind": "Deployment",
    "guide": "deployment-sequence",
    "evidence": "A Link resource exists in east (not necessarily connected)"
  },
  {
    "id": "backend",
    "step": 4,
    "x": 645,
    "y": 259,
    "w": 260,
    "h": 132,
    "hue": "platform",
    "shortTitle": "Deploy backend",
    "stack": "east · Deployment · One replica",
    "tagline": "Wait for the backend rollout",
    "narration": "Deploy the backend workload in east and wait for its rollout. The workload is not directly exposed to the client network.",
    "mdFile": "content/hello-world/stages/backend.md",
    "kind": "Deployment",
    "guide": "source",
    "evidence": "Deployment rollout"
  },
  {
    "id": "connector",
    "step": 5,
    "x": 340,
    "y": 259,
    "w": 260,
    "h": 132,
    "hue": "platform",
    "shortTitle": "Create Connector",
    "stack": "east · backend-8080 routing key",
    "tagline": "API success; readiness is not checked",
    "narration": "Submit the Connector in east. This task proves API operation success, not component readiness.",
    "mdFile": "content/hello-world/stages/connector.md",
    "kind": "Deployment",
    "guide": "deployment-sequence",
    "evidence": "API operation succeeded, not component readiness"
  },
  {
    "id": "listener",
    "step": 6,
    "x": 35,
    "y": 259,
    "w": 260,
    "h": 132,
    "hue": "platform",
    "shortTitle": "Create Listener",
    "stack": "west · backend:8080 endpoint",
    "tagline": "API success; readiness is not checked",
    "narration": "Submit the Listener in west. Its local backend:8080 endpoint uses the matching backend-8080 routing key.",
    "mdFile": "content/hello-world/stages/listener.md",
    "kind": "Deployment",
    "guide": "callback",
    "evidence": "API operation succeeded, not component readiness"
  },
  {
    "id": "frontend",
    "step": 7,
    "x": 35,
    "y": 460,
    "w": 260,
    "h": 132,
    "hue": "platform",
    "shortTitle": "Deploy frontend",
    "stack": "west · Frontend Deployment",
    "tagline": "Wait for the frontend rollout",
    "narration": "Deploy the frontend at west and wait for its rollout. The automated diagnostic probe does not test the browser UI.",
    "mdFile": "content/hello-world/stages/frontend.md",
    "kind": "Deployment",
    "guide": "inspect",
    "evidence": "Deployment rollout"
  },
  {
    "id": "verify",
    "step": 8,
    "x": 340,
    "y": 460,
    "w": 260,
    "h": 132,
    "hue": "outcome",
    "shortTitle": "Verify HTTP path",
    "stack": "west · Fedora diagnostic pod · curl",
    "tagline": "Require a successful backend response",
    "narration": "Call the backend from a Fedora diagnostic workload at west. A successful HTTP response proves the cross-site application path.",
    "mdFile": "content/hello-world/stages/verify.md",
    "kind": "Deployment",
    "guide": "inspect",
    "evidence": "Successful HTTP response over the cross-site application path"
  },
  {
    "id": "guide-overview",
    "step": 9,
    "shortTitle": "Overview",
    "stack": "Original supplied guide · Section 1",
    "tagline": "Original text, preserved without abridgment.",
    "narration": "Read the supplied overview section in full.",
    "mdFile": "content/hello-world/overview.md",
    "kind": "Guide"
  },
  {
    "id": "guide-intent",
    "step": 10,
    "shortTitle": "Intent",
    "stack": "Original supplied guide · Section 2",
    "tagline": "Original text, preserved without abridgment.",
    "narration": "Read the supplied intent section in full.",
    "mdFile": "content/hello-world/intent.md",
    "kind": "Guide"
  },
  {
    "id": "guide-prerequisites",
    "step": 11,
    "shortTitle": "Prerequisites",
    "stack": "Original supplied guide · Section 3",
    "tagline": "Original text, preserved without abridgment.",
    "narration": "Read the supplied prerequisites section in full.",
    "mdFile": "content/hello-world/prerequisites.md",
    "kind": "Guide"
  },
  {
    "id": "guide-run",
    "step": 12,
    "shortTitle": "Run",
    "stack": "Original supplied guide · Section 4",
    "tagline": "Original text, preserved without abridgment.",
    "narration": "Read the supplied run section in full.",
    "mdFile": "content/hello-world/run.md",
    "kind": "Guide"
  },
  {
    "id": "guide-deployment-sequence",
    "step": 13,
    "shortTitle": "Deployment sequence",
    "stack": "Original supplied guide · Section 5",
    "tagline": "Original text, preserved without abridgment.",
    "narration": "Read the supplied deployment sequence section in full.",
    "mdFile": "content/hello-world/deployment-sequence.md",
    "kind": "Guide"
  },
  {
    "id": "guide-inspect",
    "step": 14,
    "shortTitle": "Inspect the deployment",
    "stack": "Original supplied guide · Section 6",
    "tagline": "Original text, preserved without abridgment.",
    "narration": "Read the supplied inspect the deployment section in full.",
    "mdFile": "content/hello-world/inspect.md",
    "kind": "Guide"
  },
  {
    "id": "guide-callback",
    "step": 15,
    "shortTitle": "Reuse the callback",
    "stack": "Original supplied guide · Section 7",
    "tagline": "Original text, preserved without abridgment.",
    "narration": "Read the supplied reuse the callback section in full.",
    "mdFile": "content/hello-world/callback.md",
    "kind": "Guide"
  },
  {
    "id": "guide-cleanup",
    "step": 16,
    "shortTitle": "Repeat runs and cleanup",
    "stack": "Original supplied guide · Section 8",
    "tagline": "Original text, preserved without abridgment.",
    "narration": "Read the supplied repeat runs and cleanup section in full.",
    "mdFile": "content/hello-world/cleanup.md",
    "kind": "Guide"
  },
  {
    "id": "guide-source",
    "step": 17,
    "shortTitle": "Source and changes",
    "stack": "Original supplied guide · Section 9",
    "tagline": "Original text, preserved without abridgment.",
    "narration": "Read the supplied source and changes section in full.",
    "mdFile": "content/hello-world/source.md",
    "kind": "Guide"
  },
  {
    "id": "guide-files",
    "step": 18,
    "shortTitle": "Files",
    "stack": "Original supplied guide · Section 10",
    "tagline": "Original text, preserved without abridgment.",
    "narration": "Read the supplied files section in full.",
    "mdFile": "content/hello-world/files.md",
    "kind": "Guide"
  },
  {
    "id": "guide-tests",
    "step": 19,
    "shortTitle": "Tests and limitations",
    "stack": "Original supplied guide · Section 11",
    "tagline": "Original text, preserved without abridgment.",
    "narration": "Read the supplied tests and limitations section in full.",
    "mdFile": "content/hello-world/tests.md",
    "kind": "Guide"
  }
];
  var palette = { source: '#4486a9', platform: '#229386', outcome: '#8c76b2' };
  var cache = new Map(), requestVersion = 0, selected = 0, zoom = 1, walking = false;
  var svg = document.getElementById('diagram'), body = document.getElementById('inspector-body');
  function byId(id) { return document.getElementById(id); }
  function pad(value) { return String(value).padStart(2, '0'); }
  function svgEl(tag, attrs, parent, text) {
    var el = document.createElementNS(SVG_NS, tag);
    Object.keys(attrs || {}).forEach(function (key) { el.setAttribute(key, attrs[key]); });
    if (text !== undefined) el.textContent = text;
    if (parent) parent.appendChild(el);
    return el;
  }
  function message(text, retry) {
    body.replaceChildren(); var p = document.createElement('p'); p.textContent = text; body.appendChild(p);
    if (retry) { var button = document.createElement('button'); button.type = 'button'; button.className = 'usd-flow-retry'; button.textContent = 'Try again'; button.addEventListener('click', function () { selectNode(selected, false); }); body.appendChild(button); }
  }
  function loadMarkdown(path) {
    if (cache.has(path)) return cache.get(path);
    var pending = fetch(path).then(function (response) {
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return response.text();
    });
    cache.set(path, pending);
    pending.catch(function () { if (cache.get(path) === pending) cache.delete(path); });
    return pending;
  }
  function updateSelection() {
    svg.querySelectorAll('[data-node-id]').forEach(function (el) {
      el.setAttribute('aria-pressed', String(el.getAttribute('data-node-id') === nodes[selected].id));
    });
  }
  function selectNode(index, updateHash) {
    selected = Math.max(0, Math.min(nodes.length - 1, index));
    var node = nodes[selected], version = ++requestVersion;
    byId('step-label').textContent = (selected < 8 ? 'STAGE ' + pad(node.step) + ' / 08' : 'GUIDE ' + pad(selected - 7) + ' / 11');
    byId('step-counter').textContent = pad(node.step) + ' / ' + pad(nodes.length);
    byId('inspector-title').textContent = node.shortTitle;
    byId('inspector-stack').textContent = node.stack;
    byId('inspector-tagline').textContent = node.tagline;
    byId('inspector-kind').textContent = node.kind;
    byId('markdown-source').setAttribute('href', node.mdFile);
    byId('guide-select').value = selected < 8 ? '' : node.id;
    byId('context-source').setAttribute('href', 'content/hello-world/README.md');
    byId('previous').disabled = selected === 0;
    byId('next').disabled = selected === nodes.length - 1;
    byId('narration').textContent = 'Item ' + node.step + ' of ' + nodes.length + ' · ' + node.narration;
    body.scrollTop = 0;
    updateSelection();
    if (updateHash && location.hash !== '#' + node.id) history.pushState(null, '', '#' + node.id);
    if (location.protocol === 'file:') {
      body.setAttribute('aria-busy', 'false');
      message('To read this document, serve the folder over HTTP. Run python3 -m http.server 8000 and open http://localhost:8000/hello-world.html. You can also open the Original Markdown link below.');
      return;
    }
    body.setAttribute('aria-busy', 'true');
    message('Loading source document…');
    loadMarkdown(node.mdFile).then(function (markdown) {
      if (version !== requestVersion) return;
      body.replaceChildren(window.UsdFlowMarkdown.render(markdown));
      body.setAttribute('aria-busy', 'false');
    }).catch(function () {
      if (version !== requestVersion) return;
      body.setAttribute('aria-busy', 'false');
      message('Could not load ' + node.mdFile + '. Check that the content/hello-world files are available beside hello-world.html on your HTTP server.', true);
    });
  }
  function defs() {
    var d = svgEl('defs', {}, svg);
    [['arrow', '#a8b8c5'], ['link-arrow', '#238d81'], ['traffic-arrow', '#8972ac']].forEach(function (item) {
      var marker = svgEl('marker', { id: item[0], viewBox: '0 0 10 10', refX: '9', refY: '5', markerWidth: '6', markerHeight: '6', orient: 'auto-start-reverse' }, d);
      svgEl('path', { d: 'M 0 0 L 10 5 L 0 10 z', fill: item[1] }, marker);
    });
  }
  function card(node, position, override) {
    var p = position || node, title = override || node.shortTitle;
    var group = svgEl('g', { class: 'usd-flow-node', role: 'button', tabindex: '0', 'aria-label': 'Document ' + node.step + ': ' + title, 'aria-pressed': 'false', 'data-node-id': node.id, transform: 'translate(' + p.x + ' ' + p.y + ')' }, svg);
    svgEl('title', {}, group, node.narration);
    svgEl('rect', { width: p.w, height: p.h, rx: '7' }, group);
    svgEl('line', { x1: 18, y1: 22, x2: 32, y2: 22, stroke: palette[node.hue], class: 'usd-flow-node-accent' }, group);
    svgEl('text', { x: 42, y: 26, class: 'usd-flow-node-step' }, group, pad(node.step));
    svgEl('text', { x: 18, y: 54, class: 'usd-flow-node-title' }, group, title);
    svgEl('text', { x: 18, y: 77, class: 'usd-flow-node-stack' }, group, node.stack);
    svgEl('text', { x: 18, y: 105, class: 'usd-flow-node-tagline' }, group, node.tagline);
    group.addEventListener('click', function () { selectNode(node.step - 1, true); });
    group.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); selectNode(node.step - 1, true); }
    });
  }
  function renderArchitecture() {
    svg.replaceChildren(); defs();
    nodes.slice(0, 7).forEach(function (node, i) {
      var next = nodes[i + 1], x1, y1, x2, y2;
      if (next.y === node.y) {
        var right = next.x > node.x; x1 = right ? node.x + node.w : node.x; y1 = node.y + node.h / 2;
        x2 = right ? next.x - 6 : next.x + next.w + 6; y2 = y1;
      } else { x1 = node.x + node.w / 2; y1 = node.y + node.h; x2 = x1; y2 = next.y - 6; }
      svgEl('path', { d: 'M ' + x1 + ' ' + y1 + ' L ' + x2 + ' ' + y2, class: 'usd-flow-edge', 'marker-end': 'url(#arrow)' }, svg);
    });
    [[35, 38, '01—03 / TARGET, SITES & LINK'], [35, 239, '04—06 / BACKEND, CONNECTOR & LISTENER'], [35, 440, '07—08 / FRONTEND & APPLICATION PROBE']].forEach(function (label) {
      svgEl('text', { x: label[0], y: label[1], class: 'usd-flow-edge-label' }, svg, label[2]);
    });
    nodes.slice(0, 8).forEach(function (node) { card(node); });
    svgEl('text', { x: 665, y: 490, class: 'usd-flow-topology-label' }, svg, 'WHAT THE CALLBACK KNOWS');
    ['Task statuses describe Ansible', 'operations, not component health.', 'The callback never queries', 'Kubernetes. Waits and the HTTP', 'probe establish actual evidence.'].forEach(function (line, i) {
      svgEl('text', { x: 665, y: 517 + i * 19, class: 'usd-flow-topology-note' }, svg, line);
    });
    updateSelection();
  }
  nodes.slice(8).forEach(function (node) {
    var option = document.createElement('option'); option.value = node.id; option.textContent = node.shortTitle;
    byId('guide-select').appendChild(option);
  });
  byId('guide-select').addEventListener('change', function () {
    var id = this.value, index = nodes.findIndex(function (node) { return node.id === id; });
    if (index >= 0) selectNode(index, true);
  });
  function setZoom(value) {
    zoom = Math.max(.75, Math.min(1.75, value));
    svg.style.width = (zoom * 100) + '%';
    byId('zoom-reset').textContent = Math.round(zoom * 100) + '%';
    byId('zoom-in').disabled = zoom === 1.75;
    byId('zoom-out').disabled = zoom === .75;
  }
  function fromHash() {
    var id = location.hash.slice(1), index = nodes.findIndex(function (node) { return node.id === id; });
    selectNode(index < 0 ? 0 : index, false);
  }
  byId('previous').addEventListener('click', function () { selectNode(selected - 1, true); });
  byId('next').addEventListener('click', function () { selectNode(selected + 1, true); });
  byId('zoom-in').addEventListener('click', function () { setZoom(zoom + .25); });
  byId('zoom-out').addEventListener('click', function () { setZoom(zoom - .25); });
  byId('zoom-reset').addEventListener('click', function () { setZoom(1); });
  byId('walkthrough').addEventListener('click', function () {
    walking = !walking; byId('narration').hidden = !walking;
    this.textContent = walking ? 'Exit walkthrough' : '▷ Start walkthrough';
    this.setAttribute('aria-pressed', String(walking));
    if (walking) { selectNode(0, true); }
  });
  document.addEventListener('keydown', function (event) {
    if (event.altKey || event.ctrlKey || event.metaKey || /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName) || event.target.isContentEditable) return;
    if (event.key === 'Escape' && walking) { byId('walkthrough').click(); return; }
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault(); selectNode(selected + (event.key === 'ArrowRight' ? 1 : -1), true);
    // Keep keyboard focus aligned with selection while moving through the SVG.
    if (svg.contains(document.activeElement)) {
      var target = svg.querySelector('[data-node-id="' + nodes[selected].id + '"]');
      if (target) target.focus();
    }
  });
  window.addEventListener('hashchange', fromHash);
  byId('file-notice').hidden = location.protocol !== 'file:';
  byId('walkthrough').setAttribute('aria-pressed', 'false');
  renderArchitecture(); fromHash();
}());
