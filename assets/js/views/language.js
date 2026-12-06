// After a level is chosen: pick the language to play in, or leave it random.
// Each level has a handful of snippets per language, so a chosen language
// comes first and the rest of the game is random (see buildGame).
import { LEVELS } from '../config.js';
import { languagesAt } from '../engine.js';
import { LANGUAGE_LABEL } from '../highlight.js';
import { h } from '../dom.js';
import { ctx } from '../context.js';

/** Asks which language to play, then calls onChoose(languageId), or onChoose(null) for random. */
export function pickLanguage(levelId, onChoose) {
  const langs = languagesAt(ctx.content.snippets, levelId);
  // Nothing to choose between (or no dialog support): play the usual random game.
  if (langs.length < 2 || typeof HTMLDialogElement !== 'function') { onChoose(null); return; }

  let choice = null;
  const lvl = LEVELS[levelId];
  const chip = (id, label, count) => h('label', { class: 'lang-chip' },
    h('input', { type: 'radio', name: 'language', value: id || '', checked: id === null, onchange: () => { choice = id; } }),
    h('span', {}, label, count ? h('small', { text: ` ${count}` }) : null));

  const dialog = h('dialog', { class: 'whatsnew card lang-pick', 'aria-labelledby': 'lang-pick-title' },
    h('p', { class: 'eyebrow', text: `${lvl.label.toUpperCase()} GAME` }),
    h('h2', { id: 'lang-pick-title', text: 'Which language?' }),
    h('p', { class: 'muted', text: 'Pick one to see its snippets first, or leave it on random. The rest of the game is a mix of code, and every game also has some mobile and config code.' }),
    h('fieldset', { class: 'lang-set' },
      h('legend', { class: 'sr-only', text: 'Language' }),
      chip(null, 'Any language (random)'),
      langs.map((l) => chip(l.id, LANGUAGE_LABEL[l.id] || l.id, l.count))),
    h('p', { class: 'hint', text: 'The number is how many snippets that language has at this level.' }),
    h('div', { class: 'btn-row' },
      h('button', { class: 'btn btn-primary', type: 'button', onclick: () => { dialog.close(); onChoose(choice); }, text: 'Start game' }),
      h('button', { class: 'btn btn-ghost', type: 'button', onclick: () => dialog.close(), text: 'Cancel' })));
  dialog.addEventListener('close', () => dialog.remove());
  document.body.append(dialog);
  dialog.showModal();
}
