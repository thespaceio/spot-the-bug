// "Seen in the wild": real CVEs that show the same kind of mistake as a challenge or a flaw type.
// Our code is always original; the CVE is a real, public case of the same flaw class.
import { h } from '../dom.js';

const CVE_RE = /^CVE-\d{4}-\d{4,}$/;
export const cveUrl = (id) => `https://nvd.nist.gov/vuln/detail/${id}`;

/** A small block listing CVEs, or null when there are none. items: [{ id, note }] */
export function cveBlock(items, { heading = 'Seen in the wild' } = {}) {
  const list = (items || []).filter((c) => c && CVE_RE.test(c.id));
  if (!list.length) return null;
  return h('div', { class: 'cve-block' },
    h('h3', { text: heading }),
    h('ul', { class: 'cve-list' }, list.map((c) => h('li', {},
      h('a', { class: 'cve-id', href: cveUrl(c.id), target: '_blank', rel: 'noopener noreferrer', text: c.id }),
      c.note ? h('span', { class: 'cve-note', text: ` ${c.note}` }) : null))),
    h('p', { class: 'cve-foot muted', text: 'The code above is our own. The CVE is a real, public case of the same kind of mistake.' }));
}
