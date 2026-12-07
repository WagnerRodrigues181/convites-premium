// ===== Configuração: edite aqui =====
const WHATSAPP = '5532999996976'; // DDI + DDD + número, só dígitos
const VAGAS_LANCAMENTO = 3;       // atualize a cada cliente de lançamento fechado (3 → 0)
const TOTAL_LANCAMENTO = 3;
const MSG_BASE = 'Olá, Wagner! Vim pelo site e quero um convite';

// Links de WhatsApp com mensagem pronta (data-wa="complemento")
document.querySelectorAll('[data-wa]').forEach((a) => {
  const extra = a.dataset.wa.trim();
  const msg = extra ? `${MSG_BASE} ${extra}.` : `${MSG_BASE}.`;
  a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  a.target = '_blank';
  a.rel = 'noopener';
});

// Vagas de lançamento (escassez real, atualizada manualmente)
document.querySelectorAll('[data-vagas]').forEach((el) => { el.textContent = VAGAS_LANCAMENTO; });
const barra = document.querySelector('[data-vagas-bar]');
if (barra) barra.style.width = `${(VAGAS_LANCAMENTO / TOTAL_LANCAMENTO) * 100}%`;

// Demonstração: o nome digitado aparece no convite
const entrada = document.getElementById('demo-nome');
const saida = document.getElementById('demo-saida');
if (entrada && saida) {
  const padrao = saida.textContent;
  entrada.addEventListener('input', () => { saida.textContent = entrada.value.trim() || padrao; });
}

// Contagem regressiva real no convite de exemplo
const cd = document.querySelector('.countdown[data-alvo]');
if (cd) {
  const alvo = new Date(cd.dataset.alvo).getTime();
  const campos = { d: cd.querySelector('[data-cd="d"]'), h: cd.querySelector('[data-cd="h"]'), m: cd.querySelector('[data-cd="m"]'), s: cd.querySelector('[data-cd="s"]') };
  const dois = (n) => String(n).padStart(2, '0');
  const tick = () => {
    const t = Math.max(0, alvo - Date.now()) / 1000;
    campos.d.textContent = Math.floor(t / 86400);
    campos.h.textContent = dois(Math.floor((t % 86400) / 3600));
    campos.m.textContent = dois(Math.floor((t % 3600) / 60));
    campos.s.textContent = dois(Math.floor(t % 60));
  };
  tick();
  setInterval(tick, 1000);
}

// Botão flutuante: aparece quando os botões do topo saem da tela
const fab = document.querySelector('.float-wa');
const ctaTopo = document.querySelector('.hero .cta-row');
if (fab && ctaTopo && 'IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => fab.classList.toggle('show', !e.isIntersecting && e.boundingClientRect.top < 0))
    .observe(ctaTopo);
} else if (fab) {
  fab.classList.add('show');
}

// Certificados: abrem só se a pessoa quiser
const modal = document.getElementById('certificados');
if (modal) {
  const view = document.getElementById('cert-view');
  const legenda = document.getElementById('cert-legenda');
  document.querySelectorAll('[data-open-cert]').forEach((b) => b.addEventListener('click', () => modal.showModal()));
  modal.querySelector('[data-close-cert]').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
  modal.querySelectorAll('[data-cert]').forEach((btn) => btn.addEventListener('click', () => {
    view.src = `assets/certificados/${btn.dataset.cert}.webp`;
    legenda.textContent = btn.dataset.legenda;
    view.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    modal.querySelectorAll('[data-cert]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
  }));
}
