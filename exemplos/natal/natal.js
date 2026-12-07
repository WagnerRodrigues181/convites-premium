// Convite de Natal (exemplo). Usa window.CR de /js/config.js
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const plano = document.body.dataset.plano; // arte | interativo | vip
  const ANFITRIA = 'Carla';

  // Barra de exemplo: preço e botão "Quero um assim"
  if (window.CR && plano) {
    const [normal, lanc] = window.CR.PRECOS[plano];
    const preco = $('[data-preco]');
    if (preco) {
      preco.textContent = window.CR.VAGAS_LANCAMENTO > 0
        ? `R$ ${normal} · lançamento R$ ${lanc}`
        : `R$ ${normal}`;
    }
    const nomes = { arte: 'Arte', interativo: 'Interativo', vip: 'VIP' };
    $$('[data-quero]').forEach((a) => {
      a.href = window.CR.waLink(`de Natal no plano ${nomes[plano]}`);
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }

  // Neve na capa
  const neve = $('.neve');
  if (neve && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (let i = 0; i < 38; i++) {
      const f = document.createElement('i');
      const s = (Math.random() * 3.5 + 1.5).toFixed(1);
      f.style.cssText = `left:${Math.random() * 100}%;--s:${s}px;--o:${(Math.random() * .5 + .3).toFixed(2)};--d:${(Math.random() * 8 + 8).toFixed(1)}s;--dl:-${(Math.random() * 16).toFixed(1)}s;--x:${Math.round(Math.random() * 60 - 30)}px`;
      neve.appendChild(f);
    }
  }

  // Contagem regressiva
  const cd = $('[data-alvo]');
  if (cd) {
    const alvo = new Date(cd.dataset.alvo).getTime();
    const c = { d: $('[data-cd="d"]', cd), h: $('[data-cd="h"]', cd), m: $('[data-cd="m"]', cd), s: $('[data-cd="s"]', cd) };
    const p2 = (n) => String(n).padStart(2, '0');
    const tick = () => {
      const t = Math.max(0, alvo - Date.now()) / 1000;
      c.d.textContent = Math.floor(t / 86400);
      c.h.textContent = p2(Math.floor((t % 86400) / 3600));
      c.m.textContent = p2(Math.floor((t % 3600) / 60));
      c.s.textContent = p2(Math.floor(t % 60));
    };
    tick();
    setInterval(tick, 1000);
  }

  // VIP: nome do convidado vem do link (?para=Nome)
  const nomeConvidado = $('#nome');
  const aplicarNome = (nome) => {
    $$('[data-nome]').forEach((el) => { el.textContent = nome; });
    if (nomeConvidado && plano === 'vip') nomeConvidado.value = nome;
  };
  if (plano === 'vip') {
    const doLink = new URLSearchParams(location.search).get('para');
    const padrao = 'Tia Rose';
    aplicarNome((doLink || padrao).slice(0, 32));
    const teste = $('#teste-nome');
    if (teste) {
      teste.value = doLink || '';
      teste.addEventListener('input', () => aplicarNome(teste.value.trim() || padrao));
    }
  }

  // Quem leva o quê
  let levar = plano === 'vip' ? ($('[data-missao]')?.dataset.missao || '') : '';
  const escolha = $('#escolha');
  const mostrarEscolha = () => {
    if (!escolha) return;
    escolha.innerHTML = levar ? `Você vai levar: <b>${levar}</b>` : 'Escolha acima o que você vai levar (opcional).';
  };
  $$('.lista input[type=radio]').forEach((r) => r.addEventListener('change', () => {
    levar = r.value;
    $$('.lista label').forEach((l) => {
      const q = $('.quem', l);
      if (q && !l.classList.contains('ok')) q.textContent = $('input', l).checked ? 'Você 🙋' : 'disponível';
    });
    mostrarEscolha();
  }));
  mostrarEscolha();

  // Quantidade de pessoas
  const qtd = $('#qtd');
  let pessoas = 1;
  $$('[data-qtd]').forEach((b) => b.addEventListener('click', () => {
    pessoas = Math.min(12, Math.max(1, pessoas + Number(b.dataset.qtd)));
    qtd.value = pessoas;
    qtd.textContent = pessoas;
  }));

  // Pix da vaquinha (copia a chave)
  const toast = $('.toast');
  const avisar = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('on');
    setTimeout(() => toast.classList.remove('on'), 2200);
  };
  $$('[data-copiar]').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copiar); avisar('Chave Pix copiada ✓'); } catch { avisar(b.dataset.copiar); }
  }));

  // Amigo secreto (VIP)
  const amigo = $('.amigo');
  if (amigo) {
    const virar = () => amigo.classList.toggle('virado');
    amigo.addEventListener('click', virar);
    amigo.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); virar(); } });
  }

  // Confirmar presença: no exemplo, mostra a mensagem que iria para a anfitriã
  const form = $('#confirmar');
  const modal = $('#aviso');
  if (form && modal) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = nomeConvidado.value.trim();
      $('#erro').classList.toggle('on', !nome);
      if (!nome) { nomeConvidado.focus(); return; }
      const linhas = [
        `Oi, ${ANFITRIA}! 🎄 Confirmo presença na Ceia de Natal da Família Oliveira.`,
        `Nome: ${nome}`,
        `Pessoas: ${pessoas}`,
      ];
      if (levar) linhas.push(`Vou levar: ${levar}`);
      $('#msg-preview').textContent = linhas.join('\n');
      modal.showModal();
    });
    $$('[data-fechar]', modal).forEach((b) => b.addEventListener('click', () => modal.close()));
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
  }
})();
