(function () {
  'use strict';
  var SVG_NS = 'http://www.w3.org/2000/svg';
  var nodes = [
    {"id": "overview", "step": 1, "x": 340, "y": 58, "w": 260, "h": 132, "hue": "source", "shortTitle": "Lab overview", "stack": "Purpose · Scope · First milestone", "tagline": "A portable, disposable Skupper V2 lab", "narration": "Start with the proposed lab purpose and first two-site milestone. This repository describes a design, not runnable automation.", "mdFile": "README.md", "kind": "Overview"},
    {"id": "intents", "step": 2, "x": 35, "y": 58, "w": 260, "h": 132, "hue": "source", "shortTitle": "Infrastructure intent", "stack": "Host · Platform · Verification intent", "tagline": "Keep desired behavior provider-neutral", "narration": "Intent separates machine capacity, platform, network, application, verification and lifecycle requirements.", "mdFile": "intents.md", "kind": "Intent"},
    {"id": "coordinator", "step": 3, "x": 340, "y": 259, "w": 260, "h": 132, "hue": "source", "shortTitle": "Run coordinator", "stack": "Ansible · Inventory · Run state", "tagline": "Validate, dispatch and record progress", "narration": "The coordinator joins infrastructure and scenario intent. Normalized inventory separates provider adapters from platform and scenario roles.", "mdFile": "architecture.md", "kind": "Architecture"},
    {"id": "providers", "step": 4, "x": 35, "y": 259, "w": 260, "h": 132, "hue": "platform", "shortTitle": "Provider adapters", "stack": "Hetzner · libvirt · Existing SSH", "tagline": "Return host facts; record ownership", "narration": "Adapters validate, plan, provision, discover and destroy infrastructure. They do not install Skupper or interpret routing keys.", "mdFile": "providers.md", "kind": "Infrastructure"},
    {"id": "networking", "step": 5, "x": 645, "y": 259, "w": 260, "h": 132, "hue": "platform", "shortTitle": "Platforms & links", "stack": "Fedora · K3s · Skupper V2", "tagline": "Separate management, link and app planes", "narration": "Configure independent clusters and reachable link endpoints. East can connect outbound through NAT while west consumes its service.", "mdFile": "networking.md", "kind": "Network"},
    {"id": "scenarios", "step": 6, "x": 645, "y": 58, "w": 260, "h": 132, "hue": "platform", "shortTitle": "Scenario & assertions", "stack": "Native resources · TCP echo", "tagline": "Declare topology and prove behavior", "narration": "Provider-independent scenarios supply site placement, native resources and application assertions. Readiness alone is insufficient.", "mdFile": "scenarios.md", "kind": "Verification"},
    {"id": "lifecycle", "step": 7, "x": 340, "y": 460, "w": 260, "h": 132, "hue": "outcome", "shortTitle": "Evidence & teardown", "stack": "Run state · Logs · Ownership", "tagline": "Collect evidence; delete owned resources", "narration": "Capture sanitized evidence even after failure. Teardown uses explicit ownership and reports residual resources.", "mdFile": "lifecycle.md", "kind": "Lifecycle"},
    {"id": "implementation", "step": 8, "x": 340, "y": 690, "w": 260, "h": 132, "hue": "outcome", "shortTitle": "Implementation roadmap", "stack": "Roles · Contracts · Delivery stages", "tagline": "Deliver and test the design in stages", "narration": "Begin with contract validation and existing hosts, then add provider adapters, substitution tests and later hybrid scenarios.", "mdFile": "implementation.md", "kind": "Implementation"},
    {"id": "decisions", "step": 9, "x": 645, "y": 690, "w": 260, "h": 132, "hue": "outcome", "shortTitle": "Decisions & open questions", "stack": "Trade-offs · Pins · Remaining choices", "tagline": "Track proposals and unresolved choices", "narration": "Review the proposed design decisions and open questions, including version pins, DNS, cost ceilings and bootstrap mechanisms.", "mdFile": "decisions.md", "kind": "Decisions"},
    {"id": "references", "step": 10, "x": 35, "y": 690, "w": 260, "h": 132, "hue": "outcome", "shortTitle": "Upstream building blocks", "stack": "Ansible · Fedora · K3s · Skupper", "tagline": "Pin and integration-test dependencies", "narration": "Upstream projects supply implementation building blocks. Their documentation links are starting points, not a compatibility guarantee.", "mdFile": "references.md", "kind": "References"}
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
    byId('step-label').textContent = 'DOCUMENT ' + pad(node.step) + ' / ' + pad(nodes.length);
    byId('step-counter').textContent = pad(node.step) + ' / ' + pad(nodes.length);
    byId('inspector-title').textContent = node.shortTitle;
    byId('inspector-stack').textContent = node.stack;
    byId('inspector-tagline').textContent = node.tagline;
    byId('inspector-kind').textContent = node.kind;
    byId('markdown-source').setAttribute('href', node.mdFile);
    byId('previous').disabled = selected === 0;
    byId('next').disabled = selected === nodes.length - 1;
    byId('narration').textContent = 'Document ' + node.step + ' of ' + nodes.length + ' · ' + node.narration;
    body.scrollTop = 0;
    updateSelection();
    if (updateHash && location.hash !== '#' + node.id) history.pushState(null, '', '#' + node.id);
    if (location.protocol === 'file:') {
      body.setAttribute('aria-busy', 'false');
      message('To read this document, serve the folder over HTTP. Run python3 -m http.server 8000 and open http://localhost:8000/architecture.html. You can also open the Original Markdown link below.');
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
      message('Could not load ' + node.mdFile + '. Check that the root Markdown files are available beside architecture.html on your HTTP server.', true);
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
    function edge(path, both, label, x, y) {
      var attrs = { d: path, class: 'usd-flow-edge', 'marker-end': 'url(#arrow)' };
      if (both) attrs['marker-start'] = 'url(#arrow)';
      svgEl('path', attrs, svg);
      if (label) svgEl('text', { x: x, y: y, class: 'usd-flow-edge-label' }, svg, label);
    }
    edge('M 470 190 V 253', false);
    edge('M 165 190 V 225 H 400 V 253', false);
    edge('M 775 190 V 225 H 540 V 253', false);
    edge('M 301 325 H 334', true);
    edge('M 600 325 H 639', false);
    edge('M 775 190 V 253', false);
    edge('M 470 391 V 454', false, 'STATE', 480, 427);
    edge('M 775 391 V 425 H 550 V 454', false);
    edge('M 165 391 V 525 H 334', false, 'OWNERSHIP', 190, 514);
    svgEl('line', { x1: 35, y1: 640, x2: 905, y2: 640, stroke: '#c5d5df', 'stroke-dasharray': '5 5' }, svg);
    svgEl('text', { x: 35, y: 674, class: 'usd-flow-edge-label' }, svg, 'SUPPORTING DESIGN CONTEXT / NOT EXECUTION STAGES');
    nodes.forEach(function (node) { card(node); });
    updateSelection();
  }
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
