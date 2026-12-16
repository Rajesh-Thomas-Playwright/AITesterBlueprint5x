const { useState, useEffect } = React;
const html = htm.bind(React.createElement);

// Settings live in this browser's localStorage and are sent with each request (the server stores nothing).
const KEY = 'tpgSettings';
const loadLocal = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const saveLocal = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); return true; } catch { return false; } };

const api = async (url, body) => {
  try {
    const r = await fetch(url, body === undefined ? {} : {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...body, settings: loadLocal() }),
    });
    const data = await r.json().catch(() => ({}));
    return r.ok ? data : { error: data.error || `Request failed (HTTP ${r.status}).` };
  } catch { return { error: 'Cannot reach the backend server.' }; }
};

function Main() {
  const [id, setId] = useState('');
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true); setRes(null);
    setRes(await api('/api/generate', { issueId: id }));
    setBusy(false);
  };

  return html`<main>
    <div class="box plan">
      ${busy ? html`<span class="muted">Fetching Jira issue and generating test plan…</span>`
        : res?.error ? html`<span class="err">${res.error}</span>`
        : res?.plan ? html`<div><div class="muted">Source: <a href=${res.source.url} target="_blank">${res.source.key}</a></div><hr/>${res.plan}</div>`
        : html`<span class="muted">Enter a Jira issue ID below to generate a test plan.</span>`}
    </div>
    <form class="box row" onSubmit=${submit}>
      <input value=${id} onInput=${(e) => setId(e.target.value)} placeholder="Jira issue ID, e.g. QA-123" />
      <button class="p" disabled=${busy || !id.trim()}>${busy ? 'Working…' : 'Generate'}</button>
    </form>
  </main>`;
}

function Settings() {
  const [s, setS] = useState(null);
  const [msg, setMsg] = useState({});
  useEffect(() => { api('/api/settings').then((d) => setS({ ...d, ...loadLocal() })); }, []);
  if (!s) return html`<main>Loading…</main>`;

  const set = (k) => (e) => setS({ ...s, [k]: e.target.value });
  const note = (k, r) => setMsg({ ...msg, [k]: r.error ? { t: r.error, c: 'err' } : { t: r.message || 'Saved.', c: 'ok' } });
  const save = async () => saveLocal(s) ? { ok: true } : { error: 'Browser storage is unavailable.' };
  const test = (k, url, body) => async () => {
    const saved = await save();
    if (saved.error) return note(k, saved);
    setMsg({ ...msg, [k]: { t: 'Testing…', c: 'muted' } });
    note(k, await api(url, body));
  };
  const field = (k, label, type = 'text', ph = '') => html`<label>${label}</label>
    <input type=${type} value=${s[k]} onInput=${set(k)} placeholder=${ph} />`;
  const m = (k) => msg[k] && html`<span class=${msg[k].c}> ${msg[k].t}</span>`;

  return html`<main>
    <div class="box">
      <h3>JIRA Connection</h3>
      ${field('jiraUrl', 'Base URL')}
      ${field('jiraEmail', 'Email')}
      ${field('jiraToken', 'API Token', 'password', (s.jiraTokenSet || s.jiraToken) ? '•••••• (saved)' : '')}
      <button class="p" onClick=${test('jira', '/api/test/jira', {})}>Test Connection</button>${m('jira')}
    </div>
    <div class="box">
      <h3>LLM Configuration</h3>
      <label>Active provider</label>
      <select value=${s.provider} onChange=${set('provider')}>
        <option value="ollama">Ollama (local)</option><option value="groq">Groq</option>
      </select>
      <h4>1. Ollama Connection</h4>
      ${field('ollamaUrl', 'Ollama URL')}
      ${field('ollamaModel', 'Model', 'text', 'e.g. llama3.1')}
      <button class="p" onClick=${test('ollama', '/api/test/llm', { provider: 'ollama' })}>Test Local LLM</button>${m('ollama')}
      <h4>2. <a href="https://groq.com" target="_blank">Groq.com</a> (API Key)</h4>
      ${field('groqKey', 'API Key', 'password', (s.groqKeySet || s.groqKey) ? '•••••• (saved)' : '')}
      ${field('groqModel', 'Model')}
      <button class="p" onClick=${test('groq', '/api/test/llm', { provider: 'groq' })}>Test Groq.com</button>${m('groq')}
    </div>
    <button class="p" onClick=${async () => note('save', await save())}>Save Settings</button>${m('save')}
  </main>`;
}

function App() {
  const [page, setPage] = useState('main');
  return html`<div>
    <nav>
      <button class=${page === 'main' ? 'on' : ''} onClick=${() => setPage('main')}>Main page</button>
      <button class=${page === 'settings' ? 'on' : ''} onClick=${() => setPage('settings')}>Settings</button>
    </nav>
    ${page === 'main' ? html`<${Main} />` : html`<${Settings} />`}
  </div>`;
}

ReactDOM.createRoot(document.getElementById('root')).render(html`<${App} />`);
