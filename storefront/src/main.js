import { products } from './products.js';
import { reducedMotion } from './stage.js';

const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};
const pick = document.getElementById('pick');
const ticket = document.getElementById('ticket');
const stage = document.getElementById('stage');
let scene;

const choose = (id) => {
  const p = products.find((x) => x.id === id);
  pick.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === id)));
  ticket.replaceChildren(el('strong', { textContent: p.name }), el('p', { textContent: p.what }), el('p', { textContent: `${p.status}. ${p.note}` }), p.href ? el('a', { href: p.href, textContent: p.cta }) : '');
  scene?.choose(id);
};

for (const p of products) {
  const b = el('button', { type: 'button', textContent: p.name, onclick: () => choose(p.id) });
  b.dataset.id = p.id;
  pick.append(b);
  document.getElementById('list').append(
    el(
      'li',
      {},
      el('h3', { textContent: p.name }),
      el('div', {}, el('p', { textContent: p.what }), el('p', {}, el('b', { textContent: `${p.status}. ` }), p.note)),
      p.href ? el('a', { className: 'go', href: p.href, textContent: p.cta }) : '',
    ),
  );
}
choose(products[0].id);

const start = async () => {
  const { mountCounter } = await import('./counter-scene.js');
  // Canvas text needs the sign font before the labels are painted.
  await document.fonts.load('40px "Bowlby One"').catch(() => {});
  scene = mountCounter(stage, { first: products[0].id, still: reducedMotion(), onPick: choose });
};
if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 800 });
else setTimeout(start, 200);
