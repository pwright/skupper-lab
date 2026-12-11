/* mini-md: zero-dependency DOM Markdown subset. Raw HTML is always text.
 * Supports headings, paragraphs, lists, quotes, tables, fenced code, links and emphasis.
 * No innerHTML, embedded images, event attributes, or executable URL schemes.
 */
(function () {
  'use strict';
  function safeLink(value) {
    var href = value.trim();
    // Reject protocol-relative URLs, control characters, backslashes and active schemes.
    if (!href || /[\u0000-\u0020\u007f\\]/.test(href) || /&#(?:x[0-9a-f]+|[0-9]+);?/i.test(href) || /^\/\//.test(href)) return null;
    if (/^[a-z][a-z0-9+.-]*:/i.test(href) && !/^https?:/i.test(href)) return null;
    return href;
  }
  function inline(parent, text) {
    var pattern = /(`[^`\n]+`|\*\*[^*\n]+\*\*|\*[^*\n]+\*|\[[^\]\n]+\]\([^\s)]+\))/g;
    var last = 0, match;
    while ((match = pattern.exec(text))) {
      parent.appendChild(document.createTextNode(text.slice(last, match.index)));
      var token = match[0], el;
      if (token[0] === '`') { el = document.createElement('code'); el.textContent = token.slice(1, -1); }
      else if (token.slice(0, 2) === '**') { el = document.createElement('strong'); el.textContent = token.slice(2, -2); }
      else if (token[0] === '*') { el = document.createElement('em'); el.textContent = token.slice(1, -1); }
      else {
        var parts = /^\[([^\]]+)\]\((.+)\)$/.exec(token), href = safeLink(parts[2]);
        el = document.createElement(href ? 'a' : 'span');
        el.textContent = parts[1];
        if (href) { el.setAttribute('href', href); el.setAttribute('rel', 'noopener noreferrer'); }
      }
      parent.appendChild(el); last = pattern.lastIndex;
    }
    parent.appendChild(document.createTextNode(text.slice(last)));
  }
  function tableCells(line) {
    return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(function (cell) { return cell.trim(); });
  }
  function isTable(lines, index) {
    return index + 1 < lines.length && lines[index].indexOf('|') >= 0 &&
      tableCells(lines[index + 1]).every(function (cell) { return /^:?-{3,}:?$/.test(cell); });
  }
  function render(markdown) {
    var root = document.createDocumentFragment(), lines = String(markdown).replace(/\r\n?/g, '\n').split('\n'), i = 0;
    function blockStart(line) { return /^(#{1,6}\s|\s*[-*+]\s|\s*\d+\.\s|>\s?|```)/.test(line); }
    while (i < lines.length) {
      var line = lines[i], el, match;
      if (!line.trim()) { i++; continue; }
      if (isTable(lines, i)) {
        el = document.createElement('table');
        var head = document.createElement('thead'), headRow = document.createElement('tr');
        var headers = tableCells(line);
        headers.forEach(function (cell) {
          var th = document.createElement('th'); th.setAttribute('scope', 'col'); inline(th, cell); headRow.appendChild(th);
        });
        head.appendChild(headRow); el.appendChild(head);
        var tbody = document.createElement('tbody'); i += 2;
        while (i < lines.length && lines[i].trim() && lines[i].indexOf('|') >= 0) {
          var row = document.createElement('tr'), cells = tableCells(lines[i++]);
          headers.forEach(function (_, index) {
            var td = document.createElement('td'); inline(td, cells[index] || ''); row.appendChild(td);
          });
          tbody.appendChild(row);
        }
        el.appendChild(tbody);
      } else if (/^```/.test(line)) {
        el = document.createElement('pre'); var code = document.createElement('code'), contents = []; i++;
        while (i < lines.length && !/^```/.test(lines[i])) contents.push(lines[i++]);
        if (i < lines.length) i++;
        code.textContent = contents.join('\n'); el.appendChild(code);
      } else if ((match = /^(#{1,6})\s+(.+)$/.exec(line))) {
        el = document.createElement('h' + match[1].length); inline(el, match[2]); i++;
      } else if (/^>/.test(line)) {
        el = document.createElement('blockquote'); var quote = [];
        while (i < lines.length && /^>/.test(lines[i])) quote.push(lines[i++].replace(/^>\s?/, ''));
        el.appendChild(render(quote.join('\n')));
      } else if (/^\s*(?:[-*+]|\d+\.)\s+/.test(line)) {
        var ordered = /^\s*\d+\./.test(line); el = document.createElement(ordered ? 'ol' : 'ul');
        var listPattern = ordered ? /^\s*\d+\.\s+(.*)$/ : /^\s*[-*+]\s+(.*)$/;
        while (i < lines.length && (match = listPattern.exec(lines[i]))) {
          var item = document.createElement('li'); inline(item, match[1]); el.appendChild(item); i++;
        }
      } else {
        el = document.createElement('p'); var paragraph = [line]; i++;
        while (i < lines.length && lines[i].trim() && !blockStart(lines[i]) && !isTable(lines, i)) paragraph.push(lines[i++]);
        inline(el, paragraph.join(' '));
      }
      root.appendChild(el);
    }
    return root;
  }
  window.UsdFlowMarkdown = Object.freeze({ render: render });
}());
