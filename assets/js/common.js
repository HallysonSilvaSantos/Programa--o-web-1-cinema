// ===== Helpers de armazenamento =====
const Storage = {
  get(key) {
    try { return JSON.parse(localStorage.getItem(key) || "[]"); }
    catch { return []; }
  },
  set(key, arr) { localStorage.setItem(key, JSON.stringify(arr || [])); },
  push(key, obj) {
    const arr = Storage.get(key);
    arr.push(obj);
    Storage.set(key, arr);
    return obj;
  },
  byId(key, id) { return Storage.get(key).find(x => String(x.id) === String(id)); }
};

function genId(prefix = "") { return prefix + Date.now().toString(36) + Math.floor(Math.random()*1000).toString(36); }
function fmtMoney(n) { return Number(n || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }); }
function fmtDateTimeLocal(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  const pad = (x) => String(x).padStart(2,"0");
  return `${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function fillSelect(selectEl, items, getValue, getLabel, placeholder = "-- selecione --") {
  selectEl.innerHTML = "";
  const opt0 = document.createElement("option");
  opt0.value = ""; opt0.textContent = placeholder; selectEl.appendChild(opt0);
  items.forEach(it => { const op = document.createElement("option"); op.value = getValue(it); op.textContent = getLabel(it); selectEl.appendChild(op); });
}
function getParam(name) { const url = new URL(window.location.href); return url.searchParams.get(name); }

// ===== Tema (dark/light) com persistência =====
const Theme = {
  key: "ui-theme",
  get() {
    const saved = localStorage.getItem(this.key);
    if (saved) return saved;
    const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    return prefersLight ? "light" : "dark";
  },
  set(mode) {
    document.documentElement.setAttribute("data-theme", mode);
    localStorage.setItem(this.key, mode);
  },
  toggle() { this.set(this.get() === "dark" ? "light" : "dark"); }
};

// ====== Menu global ======
function renderMenu() {
  // Tema salvo
  Theme.set(Theme.get());

  const nav = document.createElement("div");
  nav.className = "nav";
  const path = location.pathname.split("/").pop() || "index.html";

  nav.innerHTML = `
    <div class="nav-inner">
      <a class="logo" href="index.html">🎬 <span>Cinema Web</span></a>
      <a class="link ${path==='cadastro-filmes.html'?'active':''}" href="cadastro-filmes.html">Filmes</a>
      <a class="link ${path==='cadastro-salas.html'?'active':''}" href="cadastro-salas.html">Salas</a>
      <a class="link ${path==='cadastro-sessoes.html'?'active':''}" href="cadastro-sessoes.html">Sessões</a>
      <a class="link ${path==='venda-ingressos.html'?'active':''}" href="venda-ingressos.html">Vendas</a>
      <a class="link ${path==='sessoes.html'?'active':''}" href="sessoes.html">Disponíveis</a>
      <div style="margin-left:auto;display:flex;align-items:center;gap:10px">
        <button id="themeToggle" class="theme-toggle" type="button" title="Alternar tema">
          <span class="theme-dot"></span><span id="themeLabel">${Theme.get()==='dark'?'Escuro':'Claro'}</span>
        </button>
      </div>
    </div>`;

  document.body.prepend(nav);

  // Toggle de tema
  const btn = document.getElementById("themeToggle");
  btn?.addEventListener("click", ()=>{
    Theme.toggle();
    document.getElementById("themeLabel").textContent = Theme.get()==='dark'?'Escuro':'Claro';
  });
}

document.addEventListener("DOMContentLoaded", renderMenu);
