// ===== Configuração do site inteiro: edite só aqui =====
window.CR = {
  WHATSAPP: '5532999996976',   // DDI + DDD + número, só dígitos
  VAGAS_LANCAMENTO: 3,         // atualize a cada cliente de lançamento fechado (3 → 0)
  TOTAL_LANCAMENTO: 3,
  MSG_BASE: 'Olá, Wagner! Vim pelo site e quero um convite',
  // [preço normal, preço de lançamento]
  PRECOS: { arte: [47, 19], interativo: [127, 49], vip: [197, 79] },
};
window.CR.waLink = (extra) => {
  const msg = extra ? `${window.CR.MSG_BASE} ${extra}.` : `${window.CR.MSG_BASE}.`;
  return `https://wa.me/${window.CR.WHATSAPP}?text=${encodeURIComponent(msg)}`;
};
