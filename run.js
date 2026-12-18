// utilitários para testar de verdade os códigos mostrados nas questões
const cp = require('child_process'), fs = require('fs'), path = require('path'), os = require('os');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'nexus-run-'));

function executar(cmd, args, opts) {
  const r = cp.spawnSync(cmd, args, Object.assign({ encoding: 'utf8' }, opts));
  if (r.error) throw new Error(cmd + ' não pôde ser executado: ' + r.error.message);
  return r;
}

function runNode(code) {
  const f = path.join(tmp, 'x' + Math.random().toString(36).slice(2) + '.js');
  fs.writeFileSync(f, code);
  try {
    const r = executar('node', [f], { timeout: 10000 });
    if (r.status !== 0) throw new Error('node falhou:\n' + (r.stderr || r.stdout || 'status ' + r.status));
    return r.stdout;
  } finally { try { fs.unlinkSync(f); } catch (e) { /* ignora */ } }
}

function runCpp(code, std = 'c++17') {
  const id = Math.random().toString(36).slice(2);
  const src = path.join(tmp, id + '.cpp');
  const exe = path.join(tmp, id + (process.platform === 'win32' ? '.exe' : ''));
  fs.writeFileSync(src, code);
  try {
    const c = executar('g++', ['-std=' + std, '-O0', '-Wall', '-o', exe, src], { timeout: 60000 });
    if (c.status !== 0) throw new Error('g++ falhou:\n' + (c.stderr || c.stdout || 'status ' + c.status));
    const r = executar(exe, [], { timeout: 10000 });
    if (r.status !== 0) throw new Error('execução falhou:\n' + (r.stderr || 'status ' + r.status));
    return r.stdout;
  } finally {
    [src, exe].forEach(f => { try { fs.unlinkSync(f); } catch (e) { /* ignora */ } });
  }
}

// executa uma página HTML no Chromium e devolve as linhas de console.log + árvore de acessibilidade
function runBrowser(html, wantAria = false) {
  const id = Math.random().toString(36).slice(2);
  const f = path.join(tmp, id + '.html'), s = path.join(tmp, id + '.runner.js');
  const url = require('url').pathToFileURL(f).href;
  fs.writeFileSync(f, html);
  fs.writeFileSync(s, `
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage(); const logs = [];
  p.on('console', m => logs.push(m.text())); p.on('pageerror', e => logs.push('ERRO: ' + e.message));
  await p.goto(${JSON.stringify(url)});
  const aria = ${wantAria} ? await p.locator('body').ariaSnapshot() : '';
  console.log(JSON.stringify({ logs, aria })); await b.close();
})();`);
  try {
    const env = Object.assign({}, process.env);
    const extra = process.env.NEXUS_NODE_PATH || '/opt/npm-tools/node_modules';
    if (!env.NODE_PATH && fs.existsSync(extra)) env.NODE_PATH = extra;
    const r = executar('node', [s], { timeout: 60000, env });
    if (r.status !== 0) throw new Error('browser falhou:\n' + (r.stderr || r.stdout || 'status ' + r.status));
    return JSON.parse(r.stdout);
  } finally {
    [f, s].forEach(x => { try { fs.unlinkSync(x); } catch (e) { /* ignora */ } });
  }
}

module.exports = { runNode, runCpp, runBrowser, tmp };
