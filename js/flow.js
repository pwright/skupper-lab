(function () {
  'use strict';
  var SVG_NS = 'http://www.w3.org/2000/svg';
  var nodes = [
    { id: 'plan', step: 1, x: 35, y: 58, w: 260, h: 132, hue: 'source', shortTitle: 'Plan the lab', stack: 'Intent · Ansible · just', tagline: 'Resolve inputs, policy and a run ID', narration: 'Start with provider-neutral host requirements and an unchanged scenario. Planning allocates no resources.', mdFile: 'content/plan.md', source: 'lifecycle.md', kind: 'Intent' },
    { id: 'provision', step: 2, x: 340, y: 58, w: 260, h: 132, hue: 'source', shortTitle: 'Provision hosts', stack: 'Hetzner · libvirt · Existing SSH', tagline: 'Create or discover compatible machines', narration: 'Adapters translate a provider profile into reachable hosts and record ownership after every allocation.', mdFile: 'content/provision.md', source: 'providers.md', kind: 'Infrastructure' },
    { id: 'inventory', step: 3, x: 645, y: 58, w: 260, h: 132, hue: 'source', shortTitle: 'Normalize inventory', stack: 'inventory.yml · state.yml', tagline: 'Separate host facts from resource ownership', narration: 'Normalized inventory is the portability boundary. Separate state records tell teardown what the run owns.', mdFile: 'content/inventory.md', source: 'architecture.md', kind: 'Infrastructure' },
    { id: 'configure', step: 4, x: 645, y: 259, w: 260, h: 132, hue: 'platform', shortTitle: 'Configure platforms', stack: 'Fedora · K3s · ServiceLB', tagline: 'One independent cluster per host', narration: 'Verify Fedora and capacity, then install pinned K3s on each host. Podman support follows the initial milestone.', mdFile: 'content/configure.md', source: 'networking.md', kind: 'Platform' },
    { id: 'sites', step: 5, x: 340, y: 259, w: 260, h: 132, hue: 'platform', shortTitle: 'Deploy workloads & sites', stack: 'Skupper V2 · Native resources', tagline: 'Map logical sites to hosts and namespaces', narration: 'Check the local backend, create west and east sites, and prepare west for listening link access.', mdFile: 'content/sites.md', source: 'scenarios.md', kind: 'Network' },
    { id: 'links', step: 6, x: 35, y: 259, w: 260, h: 132, hue: 'platform', shortTitle: 'Link & expose services', stack: 'TLS · Listener · Connector', tagline: 'East connects; west consumes the service', narration: 'East initiates a secure link to west. A west Listener reaches the east backend through its Connector.', mdFile: 'content/links.md', source: 'networking.md', kind: 'Network' },
    { id: 'verify', step: 7, x: 35, y: 460, w: 260, h: 132, hue: 'outcome', shortTitle: 'Verify connectivity', stack: 'TCP echo · Scenario assertions', tagline: 'Prove the application response', narration: 'Run the client at west and assert the expected response from east. Resource readiness alone is insufficient.', mdFile: 'content/verify.md', source: 'scenarios.md', kind: 'Validation' },
    { id: 'evidence', step: 8, x: 340, y: 460, w: 260, h: 132, hue: 'outcome', shortTitle: 'Collect evidence', stack: 'Versions · Status · Sanitized logs', tagline: 'Capture observed results, even on failure', narration: 'Collect actual outputs, versions and diagnostics before cleanup, including when a stage or assertion fails.', mdFile: 'content/evidence.md', source: 'lifecycle.md', kind: 'Evidence' },
    { id: 'destroy', step: 9, x: 645, y: 460, w: 260, h: 132, hue: 'outcome', shortTitle: 'Destroy owned resources', stack: 'Run state · Provider reconciliation', tagline: 'Remove allocations; report residuals', narration: 'Delete explicitly owned resources, preserve borrowed hosts, and report any resources that remain.', mdFile: 'content/destroy.md', source: 'lifecycle.md', kind: 'Lifecycle' }
  ];
  var palette = { source: '#4486a9', platform: '#229386', outcome: '#8c76b2' };
  var cache = new Map(), requestVersion = 0, selected = 0, view = 'lifecycle', zoom = 1, walking = false;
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
    byId('step-label').textContent = 'STAGE ' + pad(node.step) + ' / 09';
    byId('step-counter').textContent = pad(node.step) + ' / 09';
    byId('inspector-title').textContent = node.shortTitle;
    byId('inspector-stack').textContent = node.stack;
    byId('inspector-tagline').textContent = node.tagline;
    byId('inspector-kind').textContent = node.kind;
    byId('markdown-source').setAttribute('href', node.mdFile);
    byId('context-source').setAttribute('href', node.source);
    byId('previous').disabled = selected === 0;
    byId('next').disabled = selected === nodes.length - 1;
    byId('narration').textContent = 'Stage ' + node.step + ' of 9 · ' + node.narration;
    body.scrollTop = 0;
    updateSelection();
    if (updateHash && location.hash !== '#' + node.id) history.pushState(null, '', '#' + node.id);
    if (location.protocol === 'file:') {
      body.setAttribute('aria-busy', 'false');
      message('To read this stage, serve the folder over HTTP. Run python3 -m http.server 8000 and open http://localhost:8000/flow.html. You can also open the Stage Markdown link below.');
      return;
    }
    body.setAttribute('aria-busy', 'true');
    message('Loading stage details…');
    loadMarkdown(node.mdFile).then(function (markdown) {
      if (version !== requestVersion) return;
      body.replaceChildren(window.UsdFlowMarkdown.render(markdown));
      body.setAttribute('aria-busy', 'false');
    }).catch(function () {
      if (version !== requestVersion) return;
      body.setAttribute('aria-busy', 'false');
      message('Could not load ' + node.mdFile + '. Check that the content folder is available beside flow.html on your HTTP server.', true);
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
    var group = svgEl('g', { class: 'usd-flow-node', role: 'button', tabindex: '0', 'aria-label': 'Stage ' + node.step + ': ' + title, 'aria-pressed': 'false', 'data-node-id': node.id, transform: 'translate(' + p.x + ' ' + p.y + ')' }, svg);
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
  function lifecycle() {
    nodes.slice(0, -1).forEach(function (node, i) {
      var next = nodes[i + 1], x1, y1, x2, y2;
      if (next.y === node.y) {
        var right = next.x > node.x; x1 = right ? node.x + node.w : node.x; y1 = node.y + node.h / 2;
        x2 = right ? next.x - 6 : next.x + next.w + 6; y2 = y1;
      } else { x1 = node.x + node.w / 2; y1 = node.y + node.h; x2 = x1; y2 = next.y - 6; }
      svgEl('path', { d: 'M ' + x1 + ' ' + y1 + ' L ' + x2 + ' ' + y2, class: 'usd-flow-edge', 'marker-end': 'url(#arrow)' }, svg);
    });
    [[35, 38, '01—03 / INTENT & INFRASTRUCTURE'], [35, 239, '04—06 / PLATFORM & APPLICATION NETWORK'], [35, 440, '07—09 / VERIFY, RECORD & CLEAN UP']].forEach(function (label) { svgEl('text', { x: label[0], y: label[1], class: 'usd-flow-edge-label' }, svg, label[2]); });
    nodes.forEach(function (node) { card(node); });
    svgEl('text', { x: 470, y: 630, 'text-anchor': 'middle', class: 'usd-flow-topology-note' }, svg, 'Collect diagnostics on failure, then reconcile and clean up owned resources.');
  }
  function topology() {
    svgEl('rect', { x: 25, y: 45, width: 410, height: 480, rx: 12, class: 'usd-flow-topology-boundary' }, svg);
    svgEl('rect', { x: 505, y: 45, width: 410, height: 480, rx: 12, class: 'usd-flow-topology-boundary' }, svg);
    svgEl('text', { x: 50, y: 80, class: 'usd-flow-topology-label' }, svg, 'WEST / PUBLIC CLOUD');
    svgEl('text', { x: 530, y: 80, class: 'usd-flow-topology-label' }, svg, 'EAST / LOCAL LIBVIRT NAT');
    svgEl('text', { x: 50, y: 106, class: 'usd-flow-topology-note' }, svg, 'Listening site · independent K3s');
    svgEl('text', { x: 530, y: 106, class: 'usd-flow-topology-note' }, svg, 'Connecting site · independent K3s');
    svgEl('path', { d: 'M 580 175 C 505 125 435 125 360 175', class: 'usd-flow-link-line', 'marker-end': 'url(#link-arrow)' }, svg);
    svgEl('text', { x: 470, y: 132, 'text-anchor': 'middle', fill: '#238d81', 'font-size': 12 }, svg, 'East initiates TLS link');
    svgEl('path', { d: 'M 362 250 C 430 285 510 285 578 250', class: 'usd-flow-traffic-line', 'marker-end': 'url(#traffic-arrow)', 'marker-start': 'url(#traffic-arrow)' }, svg);
    svgEl('text', { x: 470, y: 300, 'text-anchor': 'middle', fill: '#8972ac', 'font-size': 12 }, svg, 'Established application data path');
    svgEl('path', { d: 'M 230 345 L 230 278', class: 'usd-flow-traffic-line', 'marker-end': 'url(#traffic-arrow)' }, svg);
    svgEl('path', { d: 'M 710 278 L 710 345', class: 'usd-flow-traffic-line', 'marker-end': 'url(#traffic-arrow)' }, svg);
    card(nodes[5], { x: 100, y: 145, w: 260, h: 132 }, 'West · Listener');
    card(nodes[5], { x: 580, y: 145, w: 260, h: 132 }, 'East · Connector');
    card(nodes[6], { x: 100, y: 350, w: 260, h: 132 }, 'West · Test client');
    card(nodes[4], { x: 580, y: 350, w: 260, h: 132 }, 'East · TCP echo backend');
    svgEl('text', { x: 470, y: 565, 'text-anchor': 'middle', class: 'usd-flow-topology-label' }, svg, 'LINK DIRECTION ≠ APPLICATION DIRECTION');
    svgEl('text', { x: 470, y: 595, 'text-anchor': 'middle', class: 'usd-flow-topology-note' }, svg, 'West consumes the east service. East needs outbound access through NAT.');
    svgEl('text', { x: 470, y: 620, 'text-anchor': 'middle', class: 'usd-flow-topology-note' }, svg, 'No direct inter-cluster pod routing is required for this basic topology.');
  }
  function setZoom(value) {
    zoom = Math.max(.75, Math.min(1.75, value));
    svg.style.width = (zoom * 100) + '%';
    byId('zoom-reset').textContent = Math.round(zoom * 100) + '%';
    byId('zoom-in').disabled = zoom === 1.75;
    byId('zoom-out').disabled = zoom === .75;
  }
  function setView(nextView) {
    view = nextView;
    ['lifecycle', 'topology'].forEach(function (name) {
      byId(name + '-tab').setAttribute('aria-selected', String(name === view));
      byId(name + '-tab').tabIndex = name === view ? 0 : -1;
    });
    byId('diagram-panel').setAttribute('aria-labelledby', view + '-tab');
    byId('view-kicker').textContent = view === 'lifecycle' ? 'THE LAB LIFECYCLE' : 'THE MIXED-PROVIDER SCENARIO';
    byId('view-description').textContent = view === 'lifecycle' ? 'One scenario. Any compatible provider.' : 'Link initiation and service consumption are independent.';
    byId('map-meta').textContent = view === 'lifecycle' ? '9 stages · end to end' : '2 sites · independent clusters';
    svg.setAttribute('aria-label', view === 'lifecycle' ? 'Nine-stage Skupper lab lifecycle' : 'Mixed cloud and local Skupper topology');
    svg.replaceChildren(); defs();
    if (view === 'lifecycle') lifecycle(); else topology();
    updateSelection(); setZoom(1); byId('diagram-scroll').scrollLeft = 0;
  }
  function fromHash() {
    var id = location.hash.slice(1), index = nodes.findIndex(function (node) { return node.id === id; });
    selectNode(index < 0 ? 0 : index, false);
  }
  byId('previous').addEventListener('click', function () { selectNode(selected - 1, true); });
  byId('next').addEventListener('click', function () { selectNode(selected + 1, true); });
  ['lifecycle', 'topology'].forEach(function (name) {
    byId(name + '-tab').addEventListener('click', function () { setView(name); });
    byId(name + '-tab').addEventListener('keydown', function (event) {
      if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].indexOf(event.key) < 0) return;
      event.preventDefault(); event.stopPropagation();
      setView(event.key === 'Home' ? 'lifecycle' : event.key === 'End' ? 'topology' : view === 'lifecycle' ? 'topology' : 'lifecycle');
      byId(view + '-tab').focus();
    });
  });
  byId('zoom-in').addEventListener('click', function () { setZoom(zoom + .25); });
  byId('zoom-out').addEventListener('click', function () { setZoom(zoom - .25); });
  byId('zoom-reset').addEventListener('click', function () { setZoom(1); });
  byId('walkthrough').addEventListener('click', function () {
    walking = !walking; byId('narration').hidden = !walking;
    this.textContent = walking ? 'Exit walkthrough' : '▷ Start walkthrough';
    this.setAttribute('aria-pressed', String(walking));
    if (walking) { setView('lifecycle'); selectNode(0, true); }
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
  setView('lifecycle'); fromHash();
}());
