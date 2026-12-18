/* EXAME NEXUS — aplicação da prova (100% no navegador, sem dependências) */
(() => {
'use strict';

// ───────────────────────── utilidades ─────────────────────────
const NIVEL = { intermediaria: 'Intermediária', dificil: 'Difícil', muito_dificil: 'Muito difícil' };
const NIVEIS = ['intermediaria', 'dificil', 'muito_dificil'];
const NIVEL_PL = { intermediaria: 'intermediárias', dificil: 'difíceis', muito_dificil: 'muito difíceis' };
const META = { intermediaria: 0.2, dificil: 0.5, muito_dificil: 0.3 };
const LETRAS = ['A', 'B', 'C', 'D', 'E'];
const LS = { cfg: 'nexus.config.v1', extra: 'nexus.extra.v1', tent: 'nexus.tentativas.v1', sess: 'nexus.sessao.v1', pin: 'nexus.pin.v1' };

const mem = {};
const store = {
  get(k, d) {
    let raw = null;
    try { raw = localStorage.getItem(k); } catch (e) { raw = null; }
    if (raw == null && k in mem) raw = mem[k];
    if (raw == null) return d;
    try { return JSON.parse(raw); } catch (e) { return d; }
  },
  set(k, v) {
    let s;
    try { s = JSON.stringify(v); } catch (e) { return; }
    if (s === undefined) return;
    mem[k] = s;
    try { localStorage.setItem(k, s); } catch (e) { /* segue só em memória */ }
  },
  del(k) { delete mem[k]; try { localStorage.removeItem(k); } catch (e) { /* ignora */ } }
};

function h(tag, props, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (v === true) e.setAttribute(k, '');
    else e.setAttribute(k, v);
  }
  for (const kid of kids.flat(Infinity)) { if (kid == null || kid === false) continue; e.append(kid.nodeType ? kid : document.createTextNode(String(kid))); }
  return e;
}
const $ = s => document.querySelector(s);
const app = $('#app');
const fmtTempo = s => { if (!isFinite(s)) return '∞'; s = Math.max(0, Math.round(s)); const hh = Math.floor(s / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60; return (hh ? hh + ':' : '') + String(mm).padStart(2, '0') + ':' + String(ss).padStart(2, '0'); };
const fmtData = t => { const d = new Date(t); return isFinite(d) ? d.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }) : '—'; };
const pct = (a, b) => b ? Math.round(1000 * a / b) / 10 : 0;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const getTentativas = () => { const t = store.get(LS.tent, []); return Array.isArray(t) ? t.filter(a => a && typeof a === 'object' && a.id) : []; };
const num = x => String(x).replace('.', ',');
const rid = () => Math.random().toString(36).slice(2, 10);
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function baixar(nome, texto, tipo) {
  const url = URL.createObjectURL(new Blob([texto], { type: tipo || 'application/json' }));
  const a = h('a', { href: url, download: nome }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1500);
}

// ───────────────────────── configuração ─────────────────────────
const CFG0 = {
  tempoMin: 180, nQuestoes: 35, embaralharQuestoes: false, embaralharAlternativas: true,
  correcao: { modo: 'imediata', nota: true, alternativaCorreta: true, alternativaEscolhida: true, resolucao: true, formulas: true, explicacao: true, referencias: true }
};
const numClamp = (v, d, a, b) => { const n = +v; return v == null || v === '' || !isFinite(n) ? d : clamp(Math.round(n), a, b); };
const getCfg = () => {
  const bruto = store.get(LS.cfg, null);
  const c = bruto && typeof bruto === 'object' ? bruto : {};
  const cfg = Object.assign({}, CFG0, c, { correcao: Object.assign({}, CFG0.correcao, c.correcao && typeof c.correcao === 'object' ? c.correcao : {}) });
  cfg.tempoMin = numClamp(cfg.tempoMin, CFG0.tempoMin, 0, 600);
  cfg.nQuestoes = numClamp(cfg.nQuestoes, CFG0.nQuestoes, 1, 9999);
  cfg.embaralharQuestoes = !!cfg.embaralharQuestoes;
  cfg.embaralharAlternativas = !!cfg.embaralharAlternativas;
  if (cfg.correcao.modo !== 'bloqueada') cfg.correcao.modo = 'imediata';
  ['nota', 'alternativaCorreta', 'alternativaEscolhida', 'resolucao', 'formulas', 'explicacao', 'referencias']
    .forEach(k => cfg.correcao[k] = !!cfg.correcao[k]);
  return cfg;
};
const getPin = () => { const p = store.get(LS.pin, 'admin'); return typeof p === 'string' && p ? p : 'admin'; };

// ───────────────────────── banco de questões ─────────────────────────
let BASE = [];
const questaoUtil = q => !!(q && typeof q === 'object' && typeof q.id === 'string' && q.id &&
  Array.isArray(q.alternativas) && q.alternativas.length > 0 &&
  q.alternativas.every(a => a && a.id != null && typeof a.texto === 'string') &&
  typeof q.correta === 'string');
const getExtra = () => { const e = store.get(LS.extra, []); return Array.isArray(e) ? e.filter(questaoUtil) : []; };
const banco = () => {
  const vistos = new Set();
  return BASE.concat(getExtra()).filter(q => {
    if (!questaoUtil(q) || vistos.has(q.id)) return false;
    vistos.add(q.id); return true;
  });
};
const porId = id => banco().find(q => q.id === id);

function normalizarBanco(dados) {
  const qs = Array.isArray(dados) ? dados : dados && Array.isArray(dados.questoes) ? dados.questoes : null;
  if (!qs) throw new Error('banco de questões com formato inválido');
  return qs;
}

async function carregarBanco() {
  try {
    if (location.protocol === 'file:') throw new Error('file:// usa o banco embutido');
    const r = await fetch('data/questoes.json', { cache: 'no-store' });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    BASE = normalizarBanco(await r.json());
  } catch (e) {
    if (window.NEXUS_BANCO_EMBUTIDO) BASE = normalizarBanco(window.NEXUS_BANCO_EMBUTIDO);
    else throw e;
  }
}
const srcSeguro = s => {
  if (typeof s !== 'string' || !s) return false;
  const m = /^([a-z][a-z0-9+.-]*):/i.exec(s);
  if (!m) return true;
  const esq = m[1].toLowerCase();
  return esq === 'http' || esq === 'https' || (esq === 'data' && /^data:image\//i.test(s));
};
const imgSrc = q => {
  if (!q.imagem) return null;
  const s = q.imagem.arquivo || (q.imagem.svg ? 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(q.imagem.svg) : q.imagem.data || null);
  return srcSeguro(s) ? s : null;
};

function validarQuestao(q, idsExistentes) {
  const erros = [];
  const exige = (c, m) => { if (!c) erros.push(m); };
  exige(q && typeof q === 'object', 'não é um objeto');
  if (erros.length) return erros;
  ['id', 'disciplina', 'assunto', 'enunciado'].forEach(k => exige(typeof q[k] === 'string' && q[k].trim(), `campo “${k}” ausente`));
  exige(NIVEIS.includes(q.nivel), 'nivel deve ser intermediaria, dificil ou muito_dificil');
  exige(Array.isArray(q.alternativas) && q.alternativas.length === 5, 'são necessárias exatamente 5 alternativas');
  if (Array.isArray(q.alternativas)) {
    const ids = q.alternativas.map(a => a && a.id);
    exige(ids.every(id => typeof id === 'string' && id.trim()), 'alternativa sem id');
    exige(new Set(ids).size === ids.length, 'ids de alternativas repetidos');
    exige(q.alternativas.every(a => a && typeof a.texto === 'string' && a.texto.trim()), 'alternativa sem texto');
    exige(new Set(q.alternativas.map(a => String(a.texto).trim().toLowerCase())).size === q.alternativas.length, 'alternativas duplicadas');
    exige(ids.includes(q.correta), 'campo “correta” deve ser o id de uma alternativa');
  }
  exige(Array.isArray(q.resolucao) ? q.resolucao.length > 0 && q.resolucao.every(x => typeof x === 'string' && x.trim()) : (typeof q.resolucao === 'string' && q.resolucao.trim()), 'resolução ausente ou inválida');
  exige(typeof q.explicacao === 'string' && q.explicacao.trim(), 'explicação ausente');
  if (q.formula != null) exige(typeof q.formula === 'string', 'campo “formula” deve ser texto');
  if (q.codigo != null) exige(typeof q.codigo === 'object' && typeof q.codigo.texto === 'string' && q.codigo.texto.trim(), 'campo “codigo” inválido');
  if (q.formulas != null) exige(Array.isArray(q.formulas) && q.formulas.every(x => typeof x === 'string'), 'campo “formulas” deve ser uma lista de textos');
  if (q.referencias != null) exige(Array.isArray(q.referencias) && q.referencias.every(x => typeof x === 'string'), 'campo “referencias” deve ser uma lista de textos');
  if (q.imagem) {
    exige(q.imagem.arquivo || q.imagem.svg || q.imagem.data, 'imagem sem arquivo/svg');
    exige(srcSeguro(q.imagem.arquivo || q.imagem.data || (q.imagem.svg ? 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(q.imagem.svg) : null)), 'imagem com endereço não permitido');
  }
  if (q.id) exige(!idsExistentes.has(q.id), `id “${q.id}” já existe`);
  return erros;
}

function sortearProva(cfg) {
  const todas = banco();
  if (!todas.length) return [];
  const n = clamp(Math.round(+cfg.nQuestoes) || todas.length, 1, todas.length);
  let sel;
  if (n >= todas.length) sel = todas.slice();
  else {
    const alvo = { intermediaria: Math.round(n * META.intermediaria), dificil: Math.round(n * META.dificil) };
    alvo.muito_dificil = Math.max(0, n - alvo.intermediaria - alvo.dificil);
    sel = [];
    for (const nivel of NIVEIS) sel.push(...shuffle(todas.filter(q => q.nivel === nivel)).slice(0, alvo[nivel]));
    if (sel.length < n) { const ids = new Set(sel.map(q => q.id)); sel.push(...shuffle(todas.filter(q => !ids.has(q.id))).slice(0, n - sel.length)); }
    // mantém a ordem original do banco
    const pos = new Map(todas.map((q, i) => [q.id, i]));
    sel.sort((a, b) => pos.get(a.id) - pos.get(b.id));
  }
  return cfg.embaralharQuestoes ? shuffle(sel) : sel;
}

// ───────────────────────── componentes de questão ─────────────────────────
function figura(q, grande) {
  const src = imgSrc(q);
  if (!src) return null;
  const abrir = () => abrirZoom(src, q.imagem.alt || '', q.id + ' — figura');
  return h('figure', { class: 'fig' },
    h('img', { src, alt: q.imagem.alt || 'Figura da questão', loading: 'lazy', onclick: abrir, title: 'Clique para ampliar' }),
    h('figcaption', null, h('span', null, q.imagem.legenda || ''), h('button', { type: 'button', class: 'btn sec peq', onclick: abrir }, '🔍 Ampliar')));
}
function blocoCodigo(q) {
  const out = [];
  if (q.formula) out.push(h('div', { class: 'cod-rot' }, 'Fórmulas / dados'), h('pre', { class: 'formula', tabindex: 0 }, q.formula));
  if (q.codigo) out.push(h('div', { class: 'cod-rot' }, 'Código (' + ({ cpp: 'C++', ada: 'Ada', javascript: 'JavaScript', html: 'HTML' }[q.codigo.linguagem] || q.codigo.linguagem) + ')'), h('pre', { class: 'cod', tabindex: 0 }, q.codigo.texto));
  return out;
}
const origemTxt = o => o ? 'Questão ' + (/adaptad/i.test(o) ? 'adaptada' : 'autoral') + (/ITA|IME/.test(o) ? ' (estilo ITA/IME — não é questão oficial)' : '') : '';
function cabQuestao(q, numero) {
  return h('div', { class: 'q-cab' },
    numero ? h('span', { class: 'q-num' }, 'Questão ' + numero) : h('span', { class: 'q-num' }, q.id),
    h('span', { class: 'badge disc' }, q.disciplina),
    h('span', { class: 'badge n-' + q.nivel }, NIVEL[q.nivel]),
    h('span', { class: 'badge orig', title: q.origem || '' }, origemTxt(q.origem) || q.id),
    h('span', { class: 'mut peq' }, q.assunto));
}

// ───────────────────────── zoom de imagens ─────────────────────────
const Z = { s: 1, x: 0, y: 0, iw: 1, ih: 1, pts: new Map(), d0: 0 };
const zEl = $('#zoom'), zPalco = $('#zoom-palco'), zImg = $('#zoom-img');
function zAplicar() { zImg.style.width = Z.iw * Z.s + 'px'; zImg.style.height = Z.ih * Z.s + 'px'; zImg.style.left = Z.x + 'px'; zImg.style.top = Z.y + 'px'; $('#zoom-nivel').textContent = Math.round(Z.s * 100) + '%'; }
function zAjustar() {
  const r = zPalco.getBoundingClientRect();
  if (!r.width || !r.height || !Z.iw || !Z.ih) return;
  Z.s = Math.min(r.width / Z.iw, r.height / Z.ih) * 0.97;
  Z.x = (r.width - Z.iw * Z.s) / 2; Z.y = (r.height - Z.ih * Z.s) / 2; zAplicar();
}
function zEm(cx, cy, f) {
  if (!Z.s || !isFinite(f)) return;
  const ns = Math.min(16, Math.max(0.1, Z.s * f));
  Z.x = cx - (cx - Z.x) * ns / Z.s; Z.y = cy - (cy - Z.y) * ns / Z.s; Z.s = ns; zAplicar();
}
function abrirZoom(src, alt, titulo) {
  if (!src) return;
  $('#zoom-titulo').textContent = titulo || 'Figura'; zImg.alt = alt || '';
  Z.pts.clear(); Z.d0 = 0; Z.iw = 800; Z.ih = 600; Z.s = 1; Z.x = 0; Z.y = 0;
  zEl.hidden = false; document.body.style.overflow = 'hidden';
  zImg.onload = () => { Z.iw = zImg.naturalWidth || 800; Z.ih = zImg.naturalHeight || 600; zAjustar(); };
  zImg.onerror = () => { Z.iw = 800; Z.ih = 600; zAjustar(); };
  zImg.src = src; if (zImg.complete && zImg.naturalWidth) zImg.onload();
  $('#zoom .fechar').focus();
}
function fecharZoom() {
  zEl.hidden = true; document.body.style.overflow = ''; zImg.onload = null; zImg.onerror = null;
  zImg.removeAttribute('src'); Z.pts.clear(); Z.d0 = 0;
}
zEl.addEventListener('click', e => {
  const z = e.target.dataset && e.target.dataset.z; if (!z) return;
  const r = zPalco.getBoundingClientRect(), cx = r.width / 2, cy = r.height / 2;
  if (z === 'in') zEm(cx, cy, 1.35); else if (z === 'out') zEm(cx, cy, 1 / 1.35); else if (z === 'fit') zAjustar(); else if (z === '1') { Z.s = 1; Z.x = (r.width - Z.iw) / 2; Z.y = (r.height - Z.ih) / 2; zAplicar(); } else if (z === 'close') fecharZoom();
});
zPalco.addEventListener('wheel', e => { e.preventDefault(); const r = zPalco.getBoundingClientRect(); zEm(e.clientX - r.left, e.clientY - r.top, Math.exp(-e.deltaY * 0.0016)); }, { passive: false });
zPalco.addEventListener('dblclick', e => { const r = zPalco.getBoundingClientRect(); zEm(e.clientX - r.left, e.clientY - r.top, 1.8); });
zPalco.addEventListener('pointerdown', e => { zPalco.setPointerCapture(e.pointerId); Z.pts.set(e.pointerId, [e.clientX, e.clientY]); if (Z.pts.size === 2) { const [a, b] = [...Z.pts.values()]; Z.d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
zPalco.addEventListener('pointermove', e => {
  if (!Z.pts.has(e.pointerId)) return;
  const prev = Z.pts.get(e.pointerId); Z.pts.set(e.pointerId, [e.clientX, e.clientY]);
  if (Z.pts.size === 1) { Z.x += e.clientX - prev[0]; Z.y += e.clientY - prev[1]; zAplicar(); }
  else if (Z.pts.size === 2) { const [a, b] = [...Z.pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (Z.d0) { const r = zPalco.getBoundingClientRect(); zEm((a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top, d / Z.d0); } Z.d0 = d; }
});
['pointerup', 'pointercancel'].forEach(t => zPalco.addEventListener(t, e => { Z.pts.delete(e.pointerId); Z.d0 = 0; }));
window.addEventListener('resize', () => { if (!zEl.hidden) zAjustar(); });

// ───────────────────────── modal simples ─────────────────────────
function modal(conteudo) {
  const m = $('#modal'), c = $('#modal-corpo'); c.replaceChildren(conteudo); m.hidden = false;
  const f = c.querySelector('input,button'); if (f) f.focus();
  return () => { m.hidden = true; c.replaceChildren(); };
}
function confirmar(titulo, texto, rotulo, perigo) {
  return new Promise(res => {
    const fechar = modal(h('div', null, h('h2', null, titulo), h('p', null, texto),
      h('div', { class: 'acoes' }, h('span', { class: 'esp' }),
        h('button', { class: 'btn sec', type: 'button', onclick: () => { fechar(); res(false); } }, 'Cancelar'),
        h('button', { class: 'btn' + (perigo ? ' perigo' : ''), type: 'button', onclick: () => { fechar(); res(true); } }, rotulo || 'Confirmar'))));
  });
}

// ───────────────────────── sessão de prova ─────────────────────────
let sess = null, timerId = null, qAtual = 0, encerrando = false;
const salvarSess = () => { if (sess) store.set(LS.sess, sess); else store.del(LS.sess); };
const sessaoValida = s => !!(s && typeof s === 'object' && Array.isArray(s.ordem) && s.ordem.length &&
  s.alt && typeof s.alt === 'object' && s.respostas && typeof s.respostas === 'object' && isFinite(s.inicio));

function iniciarProva(nome) {
  const cfg = getCfg(), qs = sortearProva(cfg);
  if (!qs.length) { window.alert('Nenhuma questão disponível no banco.'); return; }
  const alt = {};
  qs.forEach(q => { const ids = q.alternativas.map(a => a.id); alt[q.id] = cfg.embaralharAlternativas ? shuffle(ids) : ids; });
  sess = { id: rid(), nome: String(nome || '').trim() || 'Candidato', inicio: Date.now(), limiteMin: cfg.tempoMin, ordem: qs.map(q => q.id), alt, respostas: {}, marcadas: [], atual: 0 };
  salvarSess(); qAtual = 0; telaProva();
}
const tempoRestante = () => !sess ? 0 : sess.limiteMin ? sess.limiteMin * 60 - (Date.now() - sess.inicio) / 1000 : Infinity;

function telaProva() {
  clearInterval(timerId);
  if (!sessaoValida(sess)) { sess = null; store.del(LS.sess); return telaInicio(); }
  if (!Array.isArray(sess.marcadas)) sess.marcadas = [];
  qAtual = clamp(Math.round(qAtual) || 0, 0, sess.ordem.length - 1);
  Object.keys(sess.respostas).forEach(id => {
    const q = porId(id);
    if (!q || !q.alternativas.some(a => a.id === sess.respostas[id])) delete sess.respostas[id];
  });
  const total = sess.ordem.length;
  const info = $('#topo-info');
  const timer = h('span', { class: 'timer', role: 'timer', 'aria-label': 'Tempo restante' });
  const prog = h('span', { class: 'mut' });
  info.replaceChildren(prog, sess.limiteMin ? timer : '');
  const tick = () => {
    if (!sess) { clearInterval(timerId); return; }
    const r = tempoRestante();
    if (sess.limiteMin) { timer.textContent = fmtTempo(r); timer.classList.toggle('baixo', r < 300); }
    prog.textContent = Object.keys(sess.respostas).length + '/' + total + ' respondidas';
    if (r <= 0) { clearInterval(timerId); encerrar(true); }
  };
  tick(); timerId = setInterval(tick, 1000);

  const navGrid = h('div', { class: 'nav-grid' });
  const corpo = h('div');
  function pintaNav() {
    navGrid.replaceChildren(...sess.ordem.map((id, i) => h('button', {
      type: 'button', class: [sess.respostas[id] ? 'resp' : '', sess.marcadas.includes(id) ? 'marc' : '', i === qAtual ? 'atual' : ''].join(' '),
      'aria-label': 'Ir para a questão ' + (i + 1) + (sess.respostas[id] ? ' (respondida)' : ''), 'aria-current': i === qAtual ? 'step' : null,
      onclick: () => { qAtual = i; mostra(); }
    }, i + 1)));
    tick();
  }
  function mostra() {
    if (!sess) return;
    qAtual = clamp(qAtual, 0, sess.ordem.length - 1);
    sess.atual = qAtual;
    const id = sess.ordem[qAtual], q = porId(id);
    if (!q) {
      salvarSess();
      corpo.replaceChildren(h('article', { class: 'card' },
        h('h2', null, 'Questão indisponível'),
        h('p', { class: 'mut' }, 'A questão ' + id + ' não está mais no banco (pode ter sido removida durante a prova).'),
        h('div', { class: 'acoes' },
          h('button', { class: 'btn sec', type: 'button', disabled: qAtual === 0, onclick: () => { qAtual--; mostra(); } }, '← Anterior'),
          h('button', { class: 'btn sec', type: 'button', disabled: qAtual === total - 1, onclick: () => { qAtual++; mostra(); } }, 'Próxima →'),
          h('span', { class: 'esp' }),
          h('button', { class: 'btn', type: 'button', onclick: () => encerrar(false) }, 'Encerrar prova'))));
      pintaNav();
      return;
    }
    const idsQ = q.alternativas.map(a => a.id);
    let ordemAlt = Array.isArray(sess.alt[id]) ? sess.alt[id].filter(a => idsQ.includes(a)) : [];
    ordemAlt = ordemAlt.concat(idsQ.filter(a => !ordemAlt.includes(a)));
    sess.alt[id] = ordemAlt;
    salvarSess();
    const marcada = sess.marcadas.includes(id);
    const alts = ordemAlt.map((aid, i) => {
      const a = q.alternativas.find(x => x.id === aid);
      if (!a) return null;
      const sel = sess.respostas[id] === aid;
      const inp = h('input', { type: 'radio', name: 'alt-' + id, value: aid, checked: sel, onchange: () => { sess.respostas[id] = aid; salvarSess(); mostra(); } });
      return h('li', null, h('label', { class: 'alt' + (sel ? ' sel' : '') , style: 'margin:0;font-weight:500' }, inp, h('span', { class: 'l' }, LETRAS[i] + ')'), h('span', null, a.texto)));
    }).filter(Boolean);
    corpo.replaceChildren(h('article', { class: 'card', 'aria-labelledby': 'enun' },
      cabQuestao(q, (qAtual + 1) + ' de ' + total),
      h('p', { class: 'enun', id: 'enun' }, q.enunciado),
      figura(q), blocoCodigo(q),
      h('ul', { class: 'alts', role: 'radiogroup', 'aria-label': 'Alternativas' }, alts),
      h('div', { class: 'acoes' },
        h('button', { class: 'btn sec', type: 'button', disabled: qAtual === 0, onclick: () => { qAtual--; mostra(); } }, '← Anterior'),
        h('button', { class: 'btn sec', type: 'button', disabled: qAtual === total - 1, onclick: () => { qAtual++; mostra(); } }, 'Próxima →'),
        sess.respostas[id] ? h('button', { class: 'btn sec', type: 'button', onclick: () => { delete sess.respostas[id]; salvarSess(); mostra(); } }, 'Limpar resposta') : null,
        h('label', { class: 'inline marcar' }, h('input', { type: 'checkbox', checked: marcada, onchange: e => { sess.marcadas = e.target.checked ? sess.marcadas.concat(id) : sess.marcadas.filter(x => x !== id); salvarSess(); pintaNav(); } }), 'Marcar para revisar'),
        h('span', { class: 'esp' }),
        h('button', { class: 'btn', type: 'button', onclick: () => encerrar(false) }, 'Encerrar prova'))));
    pintaNav();
    const rs = corpo.querySelector('input[type=radio]:checked'); if (rs && document.activeElement === document.body) rs.focus({ preventScroll: true });
  }
  app.replaceChildren(h('div', { class: 'prova' }, corpo,
    h('aside', { class: 'nav card', 'aria-label': 'Navegação entre questões' },
      h('h3', { style: 'margin-top:0' }, 'Questões'), navGrid,
      h('div', { class: 'legenda' },
        h('span', null, h('i', { class: 'sw', style: 'background:#dbeafe' }), 'respondida'),
        h('span', null, h('i', { class: 'sw', style: 'box-shadow:inset 0 -4px 0 #f59e0b' }), 'marcada'),
        h('span', null, h('i', { class: 'sw' }), 'em branco')),
      h('p', { class: 'mut peq' }, 'Atalhos: ← → mudam de questão; teclas A–E escolhem a alternativa mostrada.'))));
  mostra(); window.scrollTo(0, 0);
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (!zEl.hidden) fecharZoom(); return; }
  if (!sess || !zEl.hidden || e.ctrlKey || e.altKey || e.metaKey) return;
  const modalEl = $('#modal');
  if (modalEl && !modalEl.hidden) return;
  if (!$('.prova')) return;
  const ae = document.activeElement || document.body;
  const emCampo = /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName) && !/^(radio|checkbox)$/.test(ae.type || '');
  if (emCampo) return;
  const total = sess.ordem.length;
  const irPara = i => { const b = document.querySelectorAll('.nav-grid button')[i]; if (b) b.click(); };
  const emOpcao = /^(radio|checkbox)$/.test(ae.type || '');
  if (e.key === 'ArrowRight' && !emOpcao && qAtual < total - 1) irPara(qAtual + 1);
  else if (e.key === 'ArrowLeft' && !emOpcao && qAtual > 0) irPara(qAtual - 1);
  else if (/^[a-eA-E]$/.test(e.key)) { const r = document.querySelectorAll('.alts input')[LETRAS.indexOf(e.key.toUpperCase())]; if (r) { r.checked = true; r.dispatchEvent(new Event('change')); } }
});

async function encerrar(porTempo) {
  if (!sess || encerrando) return;
  const s = sess;
  const total = s.ordem.length, vazias = total - Object.keys(s.respostas).length;
  if (!porTempo) {
    encerrando = true;
    let ok = false;
    try {
      ok = await confirmar('Encerrar a prova?', vazias ? `Há ${vazias} questão(ões) em branco. Depois de encerrada, a prova não pode ser reaberta.` : 'Todas as questões foram respondidas. Depois de encerrada, a prova não pode ser reaberta.', 'Encerrar agora');
    } finally { encerrando = false; }
    if (!ok || sess !== s) return;
  }
  clearInterval(timerId);
  if (!zEl.hidden) fecharZoom();
  const acertos = s.ordem.filter(id => { const q = porId(id); return q && s.respostas[id] === q.correta; }).length;
  const att = { id: s.id, nome: s.nome, inicio: s.inicio, fim: Date.now(), porTempo: !!porTempo, ordem: s.ordem, alt: s.alt, respostas: s.respostas, total, acertos, liberada: false };
  const lista = getTentativas();
  if (!lista.some(a => a.id === att.id)) lista.push(att);
  store.set(LS.tent, lista);
  sess = null; store.del(LS.sess);
  telaResultado(att.id, true);
}

// ───────────────────────── resultado e correção ─────────────────────────
const visivel = att => { const c = getCfg().correcao; return c.modo === 'imediata' || att.liberada; };
function agrega(att, chave) {
  const m = {};
  att.ordem.forEach(id => { const q = porId(id); if (!q) return; const k = q[chave]; m[k] = m[k] || { n: 0, ok: 0 }; m[k].n++; if (att.respostas[id] === q.correta) m[k].ok++; });
  return m;
}
function telaResultado(attId, recemEncerrada) {
  clearInterval(timerId); $('#topo-info').replaceChildren(h('span', { class: 'mut' }, 'Resultado'));
  const att = getTentativas().find(a => a.id === attId);
  if (!att || !Array.isArray(att.ordem)) return telaInicio();
  att.total = att.total || att.ordem.length;
  att.acertos = Number.isFinite(att.acertos) ? att.acertos : 0;
  att.respostas = att.respostas && typeof att.respostas === 'object' ? att.respostas : {};
  att.alt = att.alt && typeof att.alt === 'object' ? att.alt : {};
  const cfg = getCfg(), c = cfg.correcao, vis = visivel(att);
  const respondidas = Object.keys(att.respostas).length;
  const partes = [];
  partes.push(h('section', { class: 'card' },
    h('h1', null, recemEncerrada ? 'Prova encerrada' : 'Resultado da prova'),
    h('p', { class: 'mut' }, `${att.nome} · ${fmtData(att.inicio)} · duração ${fmtTempo((att.fim - att.inicio) / 1000)}${att.porTempo ? ' (tempo esgotado)' : ''}`),
    vis && c.nota ? h('div', { class: 'res-topo' },
      h('div', null, h('div', { class: 'nota' }, att.acertos + '/' + att.total), h('div', { class: 'mut' }, 'acertos')),
      h('div', { style: 'flex:1;min-width:220px' }, h('div', { style: 'font-weight:700;font-size:22px' }, num(pct(att.acertos, att.total)) + '%'), h('div', { class: 'barra' }, h('i', { style: 'width:' + pct(att.acertos, att.total) + '%' })), h('p', { class: 'mut peq' }, `${respondidas} respondidas · ${att.total - respondidas} em branco`)))
      : h('div', { class: 'aviso' }, !vis ? 'Suas respostas foram registradas. A correção e o gabarito ainda não foram liberados pelo administrador.' : 'Suas respostas foram registradas. O administrador optou por não exibir a nota.'),
    h('div', { class: 'acoes' }, h('button', { class: 'btn', type: 'button', onclick: telaInicio }, 'Voltar ao início'), vis ? h('button', { class: 'btn sec', type: 'button', onclick: () => window.print() }, 'Imprimir') : null)));
  if (vis && c.nota) {
    const tab = (titulo, m, rot) => h('div', null, h('h3', null, titulo), h('table', { class: 't' }, h('thead', null, h('tr', null, h('th', null, 'Grupo'), h('th', null, 'Acertos'), h('th', null, '%'))),
      h('tbody', null, Object.keys(m).map(k => h('tr', null, h('td', null, rot ? rot[k] : k), h('td', null, m[k].ok + '/' + m[k].n), h('td', null, num(pct(m[k].ok, m[k].n)) + '%'))))));
    partes.push(h('section', { class: 'card grid2' }, tab('Por disciplina', agrega(att, 'disciplina')), tab('Por nível de dificuldade', agrega(att, 'nivel'), NIVEL)));
  }
  const flags = ['alternativaCorreta', 'alternativaEscolhida', 'resolucao', 'formulas', 'explicacao', 'referencias'].some(k => c[k]);
  if (vis && flags) {
    partes.push(h('h2', null, 'Correção comentada'));
    att.ordem.forEach((id, i) => { const b = blocoRevisao(att, id, i + 1, c); if (b) partes.push(b); });
  }
  app.replaceChildren(...partes); window.scrollTo(0, 0);
}
function blocoRevisao(att, id, n, c) {
  const q = porId(id); if (!q) return null;
  c = c || {};
  const esc = att.respostas ? att.respostas[id] : undefined, ok = esc === q.correta;
  const idsQ = q.alternativas.map(a => a.id);
  const base = att.alt && Array.isArray(att.alt[id]) ? att.alt[id].filter(aid => idsQ.includes(aid)) : [];
  const ordem = base.concat(idsQ.filter(aid => !base.includes(aid)));
  const alts = ordem.map((aid, i) => {
    const a = q.alternativas.find(x => x.id === aid); if (!a) return null;
    const cls = ['alt static'];
    if (c.alternativaCorreta && aid === q.correta) cls.push('certa');
    if (c.alternativaEscolhida && aid === esc) cls.push(c.alternativaCorreta ? (ok ? 'certa' : 'errada') : 'sel');
    const marca = [c.alternativaEscolhida && aid === esc ? 'sua resposta' : '', c.alternativaCorreta && aid === q.correta ? 'gabarito' : ''].filter(Boolean).join(' · ');
    return h('li', null, h('div', { class: cls.join(' ') }, h('span', { class: 'l' }, LETRAS[i] + ')'), h('span', null, a.texto, marca ? h('em', { class: 'mut peq' }, '  — ' + marca) : '')));
  }).filter(Boolean);
  const status = c.alternativaCorreta ? (esc ? (ok ? 'ok' : 'no') : 'nr') : '';
  const box = (titulo, conteudo) => h('div', { class: 'res-box' }, h('strong', null, titulo), conteudo);
  const res = (Array.isArray(q.resolucao) ? q.resolucao : [q.resolucao]).filter(s => s != null && String(s).trim());
  const formulas = Array.isArray(q.formulas) ? q.formulas : [];
  const refs = Array.isArray(q.referencias) ? q.referencias : [];
  return h('article', { class: 'card rev ' + status },
    cabQuestao(q, n),
    c.alternativaCorreta ? h('p', null, h('strong', null, status === 'ok' ? '✔ Você acertou.' : status === 'no' ? '✖ Você errou.' : '○ Em branco.')) : null,
    h('p', { class: 'enun' }, q.enunciado), figura(q), blocoCodigo(q),
    h('ul', { class: 'alts' }, alts),
    c.resolucao && res.length ? box('Resolução detalhada', h('ol', null, res.map(s => h('li', null, s)))) : null,
    c.formulas && formulas.length ? box('Fórmulas utilizadas', h('ul', null, formulas.map(s => h('li', null, h('code', null, s))))) : null,
    c.explicacao && q.explicacao ? box('Explicação técnica', h('p', { style: 'margin:6px 0 0' }, q.explicacao)) : null,
    c.referencias && refs.length ? box('Referências para estudo', h('ul', null, refs.map(s => h('li', null, s)))) : null);
}

// ───────────────────────── início ─────────────────────────
function telaInicio() {
  clearInterval(timerId);
  const cfg = getCfg(), todas = banco(), n = Math.min(cfg.nQuestoes, todas.length);
  const cont = Object.fromEntries(NIVEIS.map(k => [k, todas.filter(q => q.nivel === k).length]));
  const discs = [...new Set(todas.map(q => q.disciplina).filter(Boolean))];
  let salva = store.get(LS.sess, null);
  if (salva && !sessaoValida(salva)) { store.del(LS.sess); salva = null; }
  $('#topo-info').replaceChildren(h('span', { class: 'mut' }, ''));
  const inp = h('input', { type: 'text', id: 'nome', placeholder: 'Nome completo', autocomplete: 'name', maxlength: 80, style: 'width:100%;max-width:420px' });
  const tent = getTentativas().slice().reverse();
  app.replaceChildren(...[
    h('section', { class: 'card' },
      h('h1', null, 'EXAME NEXUS'),
      h('p', { class: 'mut' }, 'Avaliação técnica multidisciplinar de nível avançado: raciocínio, interpretação de figuras, aplicação de fórmulas, análise de sistemas e resolução de problemas.'),
      todas.length ? null : h('div', { class: 'aviso' }, 'Nenhuma questão válida no banco. Importe questões pela Administração ou confira data/questoes.json.'),
      h('div', { class: 'grid2' },
        h('div', null, h('h3', null, 'A prova'), h('ul', null,
          h('li', null, n + ' questões de múltipla escolha, cinco alternativas, uma única correta.'),
          h('li', null, cfg.tempoMin ? 'Tempo: ' + fmtTempo(cfg.tempoMin * 60) + ' h (cronômetro automático).' : 'Sem limite de tempo.'),
          h('li', null, 'Nível: ' + NIVEIS.map(k => `${cont[k]} ${NIVEL_PL[k]}`).join(', ') + ' no banco.'),
          h('li', null, 'Disciplinas: ' + discs.join(', ') + '.'),
          h('li', null, 'Figuras podem ser ampliadas (clique ou botão “Ampliar”); use calculadora científica e rascunho.'),
          h('li', null, 'Nenhuma resposta é revelada durante a prova.'))),
        h('div', null,
          salva ? h('div', { class: 'aviso' }, h('strong', null, 'Há uma prova em andamento'), h('p', { style: 'margin:4px 0 8px' }, `${salva.nome} — iniciada em ${fmtData(salva.inicio)}.`),
            h('button', { class: 'btn', type: 'button', onclick: () => { sess = salva; qAtual = Number.isFinite(salva.atual) ? salva.atual : 0; if (tempoRestante() <= 0) encerrar(true); else telaProva(); } }, 'Continuar prova'),
            ' ', h('button', { class: 'btn sec', type: 'button', onclick: async () => { if (await confirmar('Descartar prova em andamento?', 'As respostas já dadas serão perdidas.', 'Descartar', true)) { sess = null; store.del(LS.sess); telaInicio(); } } }, 'Descartar'))
            : h('div', null, h('label', { for: 'nome' }, 'Nome do candidato'), inp,
              h('div', { class: 'acoes' }, h('button', { class: 'btn', type: 'button', onclick: () => { if (!inp.value.trim()) { inp.focus(); return; } iniciarProva(inp.value); } }, 'Iniciar prova')))))),
    tent.length ? h('section', { class: 'card' }, h('h2', null, 'Provas realizadas neste dispositivo'),
      h('table', { class: 't' }, h('thead', null, h('tr', null, h('th', null, 'Candidato'), h('th', null, 'Data'), h('th', null, 'Resultado'), h('th', null, ''))),
        h('tbody', null, tent.map(a => h('tr', null, h('td', null, a.nome), h('td', null, fmtData(a.fim)),
          h('td', null, visivel(a) && cfg.correcao.nota ? `${Number(a.acertos) || 0}/${Number(a.total) || 0} (${num(pct(Number(a.acertos) || 0, Number(a.total) || 0))}%)` : 'aguardando liberação'),
          h('td', null, h('button', { class: 'btn sec peq', type: 'button', onclick: () => telaResultado(a.id) }, 'Abrir'))))))) : null,
    h('p', { class: 'mut peq' }, 'Os dados ficam armazenados somente neste navegador. As questões são originais ou adaptadas; as inspiradas em provas do ITA/IME estão identificadas e não são reproduções oficiais.')].filter(Boolean));
  window.scrollTo(0, 0);
}

// ───────────────────────── administração ─────────────────────────
function pedirPin() {
  const inp = h('input', { type: 'password', id: 'pin', autocomplete: 'off', style: 'width:100%' });
  const msg = h('p', { class: 'peq', style: 'color:var(--bad);min-height:1.2em' });
  const fechar = modal(h('form', { onsubmit: e => { e.preventDefault(); if (inp.value === String(getPin())) { fechar(); telaAdmin('config'); } else { msg.textContent = 'PIN incorreto.'; inp.select(); } } },
    h('h2', null, 'Área do administrador'), h('label', { for: 'pin' }, 'PIN de acesso'), inp, msg,
    h('div', { class: 'acoes' }, h('span', { class: 'esp' }), h('button', { class: 'btn sec', type: 'button', onclick: () => fechar() }, 'Cancelar'), h('button', { class: 'btn', type: 'submit' }, 'Entrar'))));
}

function telaAdmin(aba) {
  clearInterval(timerId); $('#topo-info').replaceChildren(h('span', { class: 'mut' }, 'Administração'));
  const tabs = [['config', 'Configuração'], ['res', 'Resultados'], ['banco', 'Banco de questões']];
  const corpo = h('div');
  app.replaceChildren(h('div', { class: 'tabs', role: 'tablist' }, tabs.map(([k, t]) => h('button', { type: 'button', role: 'tab', class: k === aba ? 'on' : '', 'aria-selected': k === aba, onclick: () => telaAdmin(k) }, t)),
    h('span', { style: 'flex:1' }), h('button', { class: 'btn sec peq', type: 'button', onclick: telaInicio }, '← Sair da administração')), corpo);
  const render = ({ config: adminConfig, res: adminResultados, banco: adminBanco })[aba] || adminConfig;
  render(corpo);
  window.scrollTo(0, 0);
}

function adminConfig(corpo) {
  const cfg = getCfg(), c = cfg.correcao;
  const chk = (rot, val, set) => h('label', { class: 'inline' }, h('input', { type: 'checkbox', checked: val, onchange: e => set(e.target.checked) }), rot);
  const salvar = () => { store.set(LS.cfg, cfg); aviso.textContent = 'Configuração salva.'; setTimeout(() => aviso.textContent = '', 2000); };
  const aviso = h('span', { class: 'mut', role: 'status' });
  const nq = h('input', { type: 'number', min: 1, max: Math.max(1, banco().length), value: clamp(cfg.nQuestoes, 1, Math.max(1, banco().length)), style: 'width:100px' });
  const tm = h('input', { type: 'number', min: 0, max: 600, value: cfg.tempoMin, style: 'width:100px' });
  corpo.replaceChildren(
    getPin() === 'admin' ? h('div', { class: 'aviso' }, 'O PIN padrão (“admin”) ainda está em uso. Altere-o abaixo.') : null,
    h('section', { class: 'card' }, h('h2', null, 'Parâmetros da prova'),
      h('div', { class: 'grid2' },
        h('div', null, h('label', null, 'Número de questões (banco atual: ' + banco().length + ')'), nq, h('p', { class: 'mut peq' }, 'Se for menor que o banco, a seleção é sorteada respeitando 20% intermediárias, 50% difíceis e 30% muito difíceis.')),
        h('div', null, h('label', null, 'Tempo limite (minutos; 0 = sem limite)'), tm)),
      chk('Embaralhar a ordem das questões', cfg.embaralharQuestoes, v => cfg.embaralharQuestoes = v),
      chk('Embaralhar as alternativas de cada questão', cfg.embaralharAlternativas, v => cfg.embaralharAlternativas = v)),
    h('section', { class: 'card' }, h('h2', null, 'Correção após o encerramento da prova'),
      h('p', { class: 'mut' }, 'Durante a prova nada é revelado. Depois de encerrada, o candidato verá somente o que estiver marcado aqui.'),
      h('label', null, 'Quando liberar a correção'),
      (() => { const s = h('select', { onchange: e => c.modo = e.target.value }, h('option', { value: 'imediata' }, 'Imediatamente ao encerrar'), h('option', { value: 'bloqueada' }, 'Somente quando o administrador liberar (aba Resultados)')); s.value = c.modo; return s; })(),
      h('div', { class: 'grid2', style: 'margin-top:10px' }, h('div', null,
        chk('Nota e desempenho (acertos, % e quadro por disciplina/nível)', c.nota, v => c.nota = v),
        chk('Alternativa correta (gabarito)', c.alternativaCorreta, v => c.alternativaCorreta = v),
        chk('Alternativa escolhida pelo candidato', c.alternativaEscolhida, v => c.alternativaEscolhida = v)),
        h('div', null,
          chk('Resolução detalhada', c.resolucao, v => c.resolucao = v),
          chk('Fórmulas utilizadas', c.formulas, v => c.formulas = v),
          chk('Explicação técnica', c.explicacao, v => c.explicacao = v),
          chk('Referências para estudo', c.referencias, v => c.referencias = v)))),
    h('section', { class: 'card' }, h('h2', null, 'Segurança e dados'),
      h('label', { for: 'novopin' }, 'Novo PIN do administrador'),
      h('input', { type: 'password', id: 'novopin', autocomplete: 'new-password', placeholder: 'mínimo 4 caracteres' }),
      h('p', { class: 'mut peq' }, 'Atenção: este aplicativo roda inteiramente no navegador. O PIN e o gabarito não são proteção contra quem inspeciona o código; para uso em seleção real, hospede a correção em um servidor.'),
      h('div', { class: 'acoes' }, h('button', { class: 'btn perigo peq', type: 'button', onclick: async () => { if (await confirmar('Apagar todos os resultados?', 'Todas as provas realizadas neste navegador serão excluídas.', 'Apagar', true)) { store.del(LS.tent); store.del(LS.sess); aviso.textContent = 'Resultados apagados.'; } } }, 'Apagar resultados deste dispositivo'))),
    h('div', { class: 'acoes' }, h('button', { class: 'btn', type: 'button', onclick: () => {
      const maxQ = Math.max(1, banco().length), minQ = Math.min(5, maxQ);
      cfg.nQuestoes = clamp(Math.round(parseInt(nq.value, 10) || maxQ), minQ, maxQ);
      cfg.tempoMin = clamp(Math.round(parseInt(tm.value, 10) || 0), 0, 600);
      const npEl = $('#novopin'), np = npEl ? npEl.value : '';
      if (np) { if (np.length < 4) { aviso.textContent = 'PIN muito curto.'; return; } store.set(LS.pin, np); }
      salvar(); telaAdmin('config');
    } }, 'Salvar configuração'), aviso));
}

function adminResultados(corpo) {
  const lista = getTentativas().slice().reverse(), cfg = getCfg();
  const setLib = (ids, v) => { const all = getTentativas(); all.forEach(a => { if (ids.includes(a.id)) a.liberada = v; }); store.set(LS.tent, all); telaAdmin('res'); };
  const iso = t => { const d = new Date(t); return isFinite(d) ? d.toISOString() : ''; };
  const csv = () => {
    const linhas = [['candidato', 'inicio', 'fim', 'acertos', 'total', 'percentual', 'liberada'].join(';')];
    lista.forEach(a => linhas.push([a.nome, iso(a.inicio), iso(a.fim), a.acertos, a.total, pct(a.acertos, a.total), a.liberada ? 'sim' : 'não'].map(x => '"' + String(x).replace(/"/g, '""') + '"').join(';')));
    baixar('resultados-nexus.csv', '﻿' + linhas.join('\n'), 'text/csv');
  };
  corpo.replaceChildren(h('section', { class: 'card' }, h('h2', null, 'Provas realizadas (' + lista.length + ')'),
    cfg.correcao.modo === 'bloqueada' ? h('p', { class: 'mut' }, 'Modo atual: a correção só aparece para o candidato depois que você liberar cada prova.') : h('p', { class: 'mut' }, 'Modo atual: correção imediata (a liberação individual não tem efeito).'),
    lista.length ? h('div', { style: 'overflow:auto' }, h('table', { class: 't' }, h('thead', null, h('tr', null, ['Candidato', 'Encerrada', 'Acertos', '%', 'Correção', ''].map(t => h('th', null, t)))),
      h('tbody', null, lista.map(a => h('tr', null, h('td', null, a.nome), h('td', null, fmtData(a.fim)), h('td', null, (Number(a.acertos) || 0) + '/' + (Number(a.total) || 0)), h('td', null, num(pct(Number(a.acertos) || 0, Number(a.total) || 0)) + '%'),
        h('td', null, a.liberada ? 'liberada' : 'bloqueada'),
        h('td', { style: 'white-space:nowrap' },
          h('button', { class: 'btn sec peq', type: 'button', onclick: () => setLib([a.id], !a.liberada) }, a.liberada ? 'Bloquear' : 'Liberar'), ' ',
          h('button', { class: 'btn sec peq', type: 'button', onclick: () => telaResultadoAdmin(a.id) }, 'Ver'), ' ',
          h('button', { class: 'btn sec peq', type: 'button', onclick: async () => { if (await confirmar('Excluir esta prova?', a.nome + ' — ' + fmtData(a.fim), 'Excluir', true)) { store.set(LS.tent, getTentativas().filter(x => x.id !== a.id)); telaAdmin('res'); } } }, 'Excluir'))))))) : h('p', null, 'Nenhuma prova realizada ainda.'),
    h('div', { class: 'acoes' }, h('button', { class: 'btn peq', type: 'button', disabled: !lista.length, onclick: () => setLib(lista.map(a => a.id), true) }, 'Liberar todas'),
      h('button', { class: 'btn sec peq', type: 'button', disabled: !lista.length, onclick: () => setLib(lista.map(a => a.id), false) }, 'Bloquear todas'),
      h('span', { class: 'esp' }),
      h('button', { class: 'btn sec peq', type: 'button', disabled: !lista.length, onclick: csv }, 'Exportar CSV'),
      h('button', { class: 'btn sec peq', type: 'button', disabled: !lista.length, onclick: () => baixar('resultados-nexus.json', JSON.stringify(lista, null, 1)) }, 'Exportar JSON'))));
}
function telaResultadoAdmin(id) {
  // o administrador vê sempre a correção completa
  const att = getTentativas().find(a => a.id === id);
  if (!att || !Array.isArray(att.ordem)) return;
  att.respostas = att.respostas && typeof att.respostas === 'object' ? att.respostas : {};
  att.alt = att.alt && typeof att.alt === 'object' ? att.alt : {};
  const total = att.total || att.ordem.length, acertos = Number(att.acertos) || 0;
  const full = { modo: 'imediata', nota: true, alternativaCorreta: true, alternativaEscolhida: true, resolucao: true, formulas: true, explicacao: true, referencias: true };
  const partes = [h('div', { class: 'acoes' }, h('button', { class: 'btn sec', type: 'button', onclick: () => telaAdmin('res') }, '← Voltar'),
    h('span', { class: 'mut' }, `${att.nome} — ${acertos}/${total} (${num(pct(acertos, total))}%) · visão completa do administrador`))];
  att.ordem.forEach((qid, i) => { const b = blocoRevisao(att, qid, i + 1, full); if (b) partes.push(b); });
  app.replaceChildren(...partes); window.scrollTo(0, 0);
}

function adminBanco(corpo) {
  const todas = banco(), extra = getExtra();
  const cont = Object.fromEntries(NIVEIS.map(k => [k, todas.filter(q => q.nivel === k).length]));
  const cor = { intermediaria: '#0284c7', dificil: '#d97706', muito_dificil: '#dc2626' };
  const disc = {}; todas.forEach(q => { if (q.disciplina) disc[q.disciplina] = (disc[q.disciplina] || 0) + 1; });
  const filtro = h('input', { type: 'text', placeholder: 'Filtrar por id, disciplina ou assunto…', style: 'width:100%;max-width:420px' });
  const lista = h('div');
  const desenha = () => {
    const t = filtro.value.trim().toLowerCase();
    lista.replaceChildren(...todas.filter(q => !t || (q.id + ' ' + (q.disciplina || '') + ' ' + (q.assunto || '')).toLowerCase().includes(t)).map(q => h('details', null,
      h('summary', null, h('strong', null, q.id), ' · ', q.disciplina, ' · ', h('span', { class: 'badge n-' + q.nivel }, NIVEL[q.nivel] || q.nivel), ' ', h('span', { class: 'mut peq' }, q.assunto), extra.some(e => e.id === q.id) ? h('span', { class: 'badge orig', style: 'margin-left:6px' }, 'importada') : null),
      h('p', { class: 'enun', style: 'font-size:15px' }, q.enunciado), figura(q), blocoCodigo(q),
      h('ul', null, q.alternativas.map(a => h('li', null, h('strong', null, a.id + ') '), a.texto, a.id === q.correta ? h('strong', { style: 'color:var(--ok)' }, '  ✔ correta') : null))),
      h('p', { class: 'mut peq' }, 'Origem: ' + (q.origem || '—')))));
  };
  filtro.addEventListener('input', desenha); desenha();
  const msg = h('div', { role: 'status' });
  const area = h('textarea', { rows: 6, style: 'width:100%;font:13px ui-monospace,monospace', placeholder: 'Cole aqui um JSON com { "questoes": [ … ] } ou uma lista de questões' });
  const importar = texto => {
    let dados; try { dados = JSON.parse(texto); } catch (e) { msg.replaceChildren(h('div', { class: 'aviso' }, 'JSON inválido: ' + e.message)); return; }
    const arr = Array.isArray(dados) ? dados : dados && Array.isArray(dados.questoes) ? dados.questoes : null;
    if (!arr) { msg.replaceChildren(h('div', { class: 'aviso' }, 'Formato não reconhecido: esperado uma lista ou { "questoes": [...] }.')); return; }
    const ids = new Set(banco().map(q => q.id)), ok = [], rel = [];
    arr.forEach((q, i) => { const er = validarQuestao(q, ids); if (er.length) rel.push(`#${i + 1} (${q && q.id || 'sem id'}): ${er.join('; ')}`); else { ok.push(q); ids.add(q.id); } });
    if (ok.length) store.set(LS.extra, getExtra().concat(ok));
    msg.replaceChildren(h('div', { class: rel.length ? 'aviso' : 'res-box' }, `${ok.length} questão(ões) importada(s); ${rel.length} rejeitada(s).`, rel.length ? h('ul', null, rel.map(r => h('li', null, r))) : null));
    if (ok.length) setTimeout(() => telaAdmin('banco'), 1600);
  };
  const modelo = { versao: 1, questoes: [{ id: 'NOVA-01', disciplina: 'Matemática', assunto: 'Assunto da questão', nivel: 'dificil', origem: 'autoral', enunciado: 'Texto do enunciado.', imagem: null, codigo: null, formula: null,
    alternativas: [{ id: 'A', texto: '...' }, { id: 'B', texto: '...' }, { id: 'C', texto: '...' }, { id: 'D', texto: '...' }, { id: 'E', texto: '...' }], correta: 'A',
    resolucao: ['Passo 1', 'Passo 2'], formulas: ['f = m·a'], explicacao: 'Explicação técnica.', referencias: ['Autor. Título. Editora.'] }] };
  corpo.replaceChildren(
    h('section', { class: 'card' }, h('h2', null, 'Composição do banco: ' + todas.length + ' questões'),
      h('div', { class: 'dist', 'aria-label': 'Distribuição por nível' }, NIVEIS.map(k => h('span', { style: `flex:${cont[k] || 0.0001};background:${cor[k]}` }, cont[k] ? `${NIVEL[k]} ${cont[k]} (${Math.round(100 * cont[k] / (todas.length || 1))}%)` : ''))),
      h('p', { class: 'mut peq' }, 'Meta: 20% intermediárias · 50% difíceis · 30% muito difíceis. ' + Object.entries(disc).map(([k, v]) => k + ' ' + v).join(' · ') + '.')),
    h('section', { class: 'card' }, h('h2', null, 'Expandir o banco'),
      h('p', { class: 'mut' }, 'Importe novas questões em JSON (mesmo formato de data/questoes.json). Cada questão é validada: 5 alternativas distintas, gabarito, resolução e explicação são obrigatórios; ids não podem repetir. Imagens podem ser informadas em imagem.svg (SVG embutido) ou imagem.arquivo.'),
      h('input', { type: 'file', accept: '.json,application/json', 'aria-label': 'Arquivo JSON', onchange: e => { const f = e.target.files[0]; if (f) f.text().then(importar).catch(err => msg.replaceChildren(h('div', { class: 'aviso' }, 'Não foi possível ler o arquivo: ' + err.message))); } }),
      h('label', null, 'ou cole o JSON'), area,
      h('div', { class: 'acoes' }, h('button', { class: 'btn peq', type: 'button', onclick: () => importar(area.value) }, 'Importar'),
        h('button', { class: 'btn sec peq', type: 'button', onclick: () => baixar('modelo-questao.json', JSON.stringify(modelo, null, 2)) }, 'Baixar modelo'),
        h('button', { class: 'btn sec peq', type: 'button', onclick: () => baixar('banco-completo.json', JSON.stringify({ versao: 1, questoes: todas }, null, 1)) }, 'Exportar banco'),
        h('span', { class: 'esp' }),
        extra.length ? h('button', { class: 'btn perigo peq', type: 'button', onclick: async () => { if (await confirmar('Remover questões importadas?', extra.length + ' questão(ões) importada(s) serão removidas. O banco original não é alterado.', 'Remover', true)) { store.del(LS.extra); telaAdmin('banco'); } } }, 'Remover importadas (' + extra.length + ')') : null),
      msg),
    h('section', { class: 'card' }, h('h2', null, 'Questões'), filtro, lista));
}

// ───────────────────────── inicialização ─────────────────────────
$('#btn-admin').addEventListener('click', pedirPin);
carregarBanco().then(() => {
  let s = store.get(LS.sess, null);
  telaInicio();
  if (s && !sessaoValida(s)) { store.del(LS.sess); s = null; }
  if (s && s.limiteMin && s.limiteMin * 60 - (Date.now() - s.inicio) / 1000 <= 0) { sess = s; encerrar(true); }
}).catch(err => {
  app.replaceChildren(h('section', { class: 'card' }, h('h1', null, 'Não foi possível carregar o banco de questões'), h('p', null, String(err)),
    h('p', null, 'Abra o projeto por um servidor local (por exemplo, “python3 -m http.server” na pasta do projeto) ou confirme que data/questoes.json existe.')));
});
})();
