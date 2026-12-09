/**
 * Gera question-screen-data.js a partir do ROTEIRO_NR_20 HTML (MODS, TEL, ACT).
 * Uso: node build-question-screen-data.js
 */
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const roteiroPath = path.join(__dirname, 'ROTEIRO_NR_20_-_Seguranca_em_Atividades_com_Produtos_Quimicos_57_slides.html');
const html = fs.readFileSync(roteiroPath, 'utf8');
const start = html.indexOf('var INSTR=');
const end = html.indexOf('var PEND=');
if (start < 0 || end < 0) throw new Error('Não encontrou bloco de dados no roteiro');

const ctx = vm.createContext({});
vm.runInContext(html.slice(start, end), ctx);

const MODS = ctx.MODS;
const TEL = ctx.TEL;
const ACT = ctx.ACT;

/** IDs Panda por título do vídeo no roteiro (preencher conforme publicar no Panda). */
const PANDA_BY_TITLE = {
  'Abertura: a NR 20 e o trabalho com inflamáveis': '7ff605b3-cf06-4fca-a02a-da75308412cf',
  'Normas, FDS e definição de inflamáveis e combustíveis': 'efe320c0-d434-47c8-b271-1961f9434fd1',
  'Pictogramas, rótulo e produtos controlados': '1018afea-c288-421b-8f4c-1c7a30532101',
  'Riscos e doenças causadas por produtos químicos': '85eefa79-3bcb-4b2f-8455-beb8e474874d',
  'Riscos de acidentes e redução dos riscos': '0d837ea6-cfd4-43d7-ba4e-820827928d35',
  'Medidas de controle: EPC e EPI': '6eb82fac-bc20-4e51-bf96-de1033f71918',
  'Sustentabilidade e coleta seletiva': '3f10ffcc-3bcd-46f6-b97a-1f50f38b4c9d',
  'Resíduos químicos, descarte e transporte': '32aa2895-6b0a-43c1-81d7-2e510d62316e',
  'Armazenamento e acondicionamento na loja': '1e105f63-0367-48e7-94f1-bdf6f9649be5',
  'Segurança contra incêndio: o sistema Firedetec': '19aa3acc-2311-4649-a932-1605cf6570df',
  'Armazenamento por categoria e incompatibilidade': '021f8180-6fe4-45e9-bb24-44ef9fb0e932',
  'Derramamento: EPI e kit de emergência ambiental': '76ef5c1e-9d19-48a3-8745-478861bc01ca',
  'Contenção, limpeza e descarte do derramamento': '4f18a19b-66f5-4fd0-a122-193520e487e6',
  'Plano de Ação Emergencial': '3e3340e3-0842-404d-99c2-74648b08a2a5',
  'Encerramento': 'd9a11875-7988-4411-b7c5-d8bac08f9c48'
};
const PANDA_EMBED_BASE = 'https://player-vz-d35edf2a-8e7.tv.pandavideo.com.br/embed/?v=';

/* Mesma lógica do roteiro: telas de conteúdo após o vídeo indicado */
let g0 = 0;
MODS.forEach((m) => {
  m.telas.forEach((t) => {
    if (t.k === 'video') t.g = ++g0;
  });
});
TEL.forEach((x) => {
  MODS.forEach((m) => {
    let idx = -1;
    m.telas.forEach((t, j) => {
      if (t.k === 'video' && t.g === x.ap) idx = j;
    });
    if (idx >= 0) {
      let ins = idx + 1;
      while (m.telas[ins] && m.telas[ins].k === 'conteudo') ins++;
      m.telas.splice(ins, 0, x);
    }
  });
});

const MODULE_META = [
  {
    titleUnlock: { title: 'BASE FIRME', body: 'Você revisou a NR 20, a FDS, inflamáveis, pictogramas e rótulo.', icon: '✓' },
    coverImg: 'assets/fotos/capa-modulo1.png'
  },
  {
    titleUnlock: { title: 'RISCO SOB CONTROLE', body: 'Você ligou agente à doença, risco à causa e prioridade ao controle.', icon: '✓' },
    coverImg: 'assets/fotos/capa-modulo2.png'
  },
  {
    titleUnlock: { title: 'NO LUGAR CERTO', body: 'Você decidiu o que pode e o que não pode no armazenamento e no manuseio.', icon: '✓' },
    coverImg: 'assets/fotos/capa-modulo3.png'
  },
  {
    titleUnlock: { title: 'RESÍDUO CERTO', body: 'Você classificou coleta seletiva e resíduos químicos nos destinos corretos.', icon: '✓' },
    coverImg: 'assets/fotos/capa-modulo4.png'
  },
  {
    titleUnlock: { title: 'PRONTO PARA AGIR', body: 'Você montou a sequência do derramamento e da emergência de grandes proporções.', icon: '✓' },
    coverImg: 'assets/fotos/capa-modulo5.png'
  }
];

function slug(s) {
  return String(s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48);
}

function videoScreen(t, modId, seq) {
  const first = t.b && t.b[0];
  const brief = first && first.f ? first.f.join(' ') : '';
  const scene = first && first.c ? first.c.replace(/^Cena de apoio( animada)?: /, '') : 'Corredor da loja';
  const id = `nr20-m${modId}-v-${seq}-${slug(t.t)}`;
  const pandaId = PANDA_BY_TITLE[t.t];
  const screen = {
    id,
    type: 'video',
    kicker: 'Vídeo',
    title: t.t,
    scene,
    brief: brief.slice(0, 220),
    transcript: `Vídeo ${t.t}. Assista ao vídeo para avançar para a próxima página.`
  };
  if (pandaId) {
    screen.playerId = `panda-${pandaId}`;
    screen.embed = PANDA_EMBED_BASE + pandaId;
  }
  return screen;
}

const RICH_CONTENT = require('./nr20-rich-content.js');

/** Quantidade de perguntas do Contra o Relógio por módulo (módulo 1: 3 perguntas). */
const QUIZ_LIMIT = { 1: 3 };

/** Vídeos removidos do treinamento (pelo título do vídeo no roteiro). */
const EXCLUDED_VIDEO_TITLES = [
  'Manuseio de produtos químicos'
];

/** Telas removidas do treinamento (não entram no question-screen-data.js). */
const EXCLUDED_CONTENT_TITLES = [
  'NR 20: objetivo e aplicação',
  'Riscos de acidentes',
  'Medidas de controle: EPC e EPI',
  'Armazenamento e acondicionamento',
  'Firedetec: onde e como funciona',
  'Armazenamento correto por categoria',
  'Tabela de incompatibilidade para estocagem',
  'FDS: Ficha de Dados de Segurança',
  'Pictogramas de perigo',
  'Produtos controlados',
  'Rotulagem de produtos químicos'
];

function contentScreen(t, modId, seq) {
  const id = `nr20-m${modId}-t-${seq}-${slug(t.ti)}`;
  const bullets = t.tx || [];
  const rich = RICH_CONTENT[t.ti];
  if (rich) {
    return Object.assign(
      {
        id,
        type: 'content',
        title: t.ti,
        transcript: bullets.join('. ') + '.'
      },
      rich
    );
  }
  return {
    id,
    type: 'content',
    kicker: 'Consulta',
    title: t.ti,
    body: bullets.length > 6 ? 'Toque nos pontos ou role a lista para consultar.' : 'Leia cada ponto.',
    bullets,
    transcript: bullets.join('. ') + '.'
  };
}

function capaScreen(t, modId, meta, modDesc) {
  const subtitle = modDesc ? modDesc.split(/[.(]/)[0].trim() : '';
  return {
    id: `nr20-m${modId}-capa`,
    type: 'cover',
    image: meta.coverImg,
    imageAlt: t.ti,
    title: t.ti,
    subtitle,
    transcript: `Início do Módulo ${modId}. ${t.ti}.`
  };
}

function relogioAct(act, modId) {
  const qs = (act.qs || act[0]?.qs) ? (act.qs || act[0].qs) : [];
  const pack = Array.isArray(act[0]) ? act[0] : act;
  const allQuestions = pack.qs || qs;
  const limit = QUIZ_LIMIT[modId];
  const questions = limit ? allQuestions.slice(0, limit) : allQuestions;
  const title = pack.ti || 'Contra o Relógio';
  const screens = [];
  const minCorrect = questions.length <= 3
    ? 2
    : Math.max(2, Math.ceil(questions.length * 0.7));
  screens.push({
    id: `nr20-m${modId}-quiz`,
    type: 'quiz-intro',
    icon: '⏱',
    title,
    body: `${questions.length} perguntas. Cada uma tem <strong>15 segundos</strong>. Acerte no mínimo <strong>${minCorrect}</strong>.`,
    count: questions.length,
    minCorrect,
    transcript: `Contra o Relógio do módulo ${modId}. ${questions.length} perguntas. Acerte no mínimo ${minCorrect}.`
  });
  questions.forEach((q, i) => {
    const alts = q.op.map((text, xi) => ({ text, correct: xi === q.ok }));
    screens.push({
      id: `nr20-m${modId}-q${i + 1}`,
      type: 'question',
      time: 15,
      review: title,
      question: q.q,
      icon: String(i + 1),
      alternatives: alts,
      explanation: q.op[q.ok],
      transcript: `Pergunta. ${q.q} ${q.op[q.ok]}.`
    });
  });
  return screens;
}

/** Limite de rodadas por módulo na fase Ligue as Colunas (ex.: { 2: 2 } mantém só as 2 primeiras). */
const RODADA_LIMIT = { 2: 2 };

function ligarAct(act, modId) {
  const pack = act[0] || act;
  const allRodadas = pack.rodadas || [];
  const rodadas = RODADA_LIMIT[modId] ? allRodadas.slice(0, RODADA_LIMIT[modId]) : allRodadas;
  const screens = [];
  screens.push({
    id: `nr20-m${modId}-quiz`,
    type: 'quiz-intro',
    icon: '⇄',
    title: pack.ti || 'Ligue as Colunas',
    body: `${rodadas.length} rodadas. Ligue cada item da esquerda ao par da direita.`,
    count: rodadas.length,
    minCorrect: rodadas.length,
    transcript: `Ligue as Colunas do módulo ${modId}. ${rodadas.length} rodadas.`
  });
  rodadas.forEach((r, i) => {
    screens.push({
      id: `nr20-m${modId}-lig${i + 1}`,
      type: 'match',
      title: r.t,
      leftTitle: 'Item',
      rightTitle: 'Par',
      pairs: r.pares.map((p) => ({ ex: p[0], body: p[1] })),
      transcript: `${r.t}. ${r.pares.map((p) => p[0] + ' e ' + p[1]).join('. ')}.`
    });
  });
  return screens;
}

const GAME = require('./nr20-games-conteudo.js');

/** Limite de casos no game Pode ou Não Pode por módulo (ex.: { 3: 5 } mantém só os 5 primeiros). */
const SEMAFORO_LIMIT = { 3: 5 };

function semaforoAct(act, modId) {
  const pack = act[0] || act;
  const allCasos = pack.casos || [];
  const casos = SEMAFORO_LIMIT[modId] ? allCasos.slice(0, SEMAFORO_LIMIT[modId]) : allCasos;
  const minCorrect = Math.max(4, Math.ceil(casos.length * (GAME.passRatio || 0.7)));
  const items = casos.map((c, i) => ({
    text: c[0],
    bin: c[1] ? 'pode' : 'nao',
    hint: c[2],
    icon: (GAME.esteiraIcons && GAME.esteiraIcons[i]) || 'box'
  }));
  return [
    {
      id: `nr20-m${modId}-quiz`,
      type: 'quiz-intro',
      icon: '🏭',
      title: 'Esteira de Inspeção',
      body: `${items.length} caixas passam pelo scanner. Decida se <strong>pode</strong> ou <strong>não pode</strong>. Acerte no mínimo <strong>${minCorrect}</strong>.`,
      count: items.length,
      minCorrect,
      transcript: `Esteira de Inspeção. ${items.length} caixas. Para cada uma, escolha pode ou não pode.`
    },
    {
      id: `nr20-m${modId}-esteira`,
      type: 'game',
      game: 'esteira',
      title: 'Pode ou Não Pode?',
      body: 'Leia a caixa no scanner e decida.',
      review: 'Armazenamento, incêndio e manuseio',
      passRatio: GAME.passRatio || 0.7,
      items,
      transcript: `Esteira de Inspeção. ${items.length} caixas. Para cada uma, escolha pode ou não pode.`
    }
  ];
}

/** Limite de itens por rodada no game Lixeiras (1 por recipiente, até 5 por rodada). */
const LIXEIRAS_ITEM_LIMIT = 5;

function classificarAct(act, modId) {
  const pack = act[0] || act;
  const rodadas = pack.rodadas || [];
  const screens = [];
  const rounds = rodadas.map((r) => {
    const bins = [];
    const seenBins = {};
    const items = [];
    r.g.forEach((g) => {
      const dest = g[0];
      const cfg = (GAME.bins && GAME.bins[dest]) || { id: dest.toLowerCase().replace(/\W+/g, '-'), label: dest, color: '#1f6fd1', kind: 'bin', icon: 'trash' };
      if (!seenBins[cfg.id]) {
        seenBins[cfg.id] = true;
        bins.push(cfg);
      }
      const firstLabel = g[1] && g[1][0];
      if (firstLabel && items.length < LIXEIRAS_ITEM_LIMIT) {
        items.push({
          text: firstLabel,
          bin: cfg.id,
          icon: (GAME.itemIcons && GAME.itemIcons[firstLabel]) || cfg.icon || 'trash',
          hint: (GAME.itemHints && GAME.itemHints[firstLabel]) || ''
        });
      }
    });
    return { r, bins, items };
  });
  const totalItems = rounds.reduce((sum, x) => sum + x.items.length, 0);
  const minCorrect = Math.max(4, Math.ceil(totalItems * (GAME.passRatio || 0.7)));
  screens.push({
    id: `nr20-m${modId}-quiz`,
    type: 'quiz-intro',
    icon: '♻',
    title: 'Separe o Resíduo',
    body: `${rodadas.length} rodadas (${totalItems} resíduos). Arraste ou toque na lixeira, bombona ou caçamba correta. Acerte no mínimo <strong>${minCorrect}</strong>.`,
    count: totalItems,
    minCorrect,
    transcript: `Separe o Resíduo do módulo ${modId}. ${rodadas.length} rodadas.`
  });
  rounds.forEach(({ r, bins, items }, i) => {
    const cleanTitle = r.t.replace(/^Rodada\s*\d+\s*·\s*/i, '');
    screens.push({
      id: `nr20-m${modId}-lx${i + 1}`,
      type: 'game',
      game: 'lixeiras',
      kicker: `Rodada ${i + 1} de ${rodadas.length}`,
      title: cleanTitle,
      review: 'Coleta seletiva e resíduos químicos',
      passRatio: GAME.passRatio || 0.7,
      bins,
      items,
      transcript: `${r.t}. ${items.map((it) => it.text + ' vai para ' + (bins.find((b) => b.id === it.bin) || {}).label).join('. ')}.`
    });
  });
  return screens;
}

function seqAct(act, modId) {
  const pack = act[0] || act;
  const rodadas = pack.rodadas || [];
  const screens = [];
  const totalSteps = rodadas.reduce((sum, r) => sum + (r.passos || []).length, 0);
  const minCorrect = Math.max(3, Math.ceil(totalSteps * (GAME.passRatio || 0.7)));
  screens.push({
    id: `nr20-m${modId}-quiz`,
    type: 'quiz-intro',
    icon: '🚨',
    title: 'Painel de Emergência',
    body: `${totalSteps} passos para controlar a emergência. Toque nos cartões na ordem certa. Acerte no mínimo <strong>${minCorrect}</strong>.`,
    count: totalSteps,
    minCorrect,
    transcript: `Painel de Emergência do módulo ${modId}.`
  });
  rodadas.forEach((r, i) => {
    const steps = r.passos || [];
    screens.push({
      id: `nr20-m${modId}-painel${i + 1}`,
      type: 'game',
      game: 'painel',
      kicker: rodadas.length > 1 ? `Rodada ${i + 1} de ${rodadas.length}` : 'Painel de Emergência',
      title: r.t,
      review: 'Plano de Ação Emergencial',
      passRatio: GAME.passRatio || 0.7,
      steps,
      transcript: `${r.t}. Ordem: ${steps.join(', ')}.`
    });
  });
  return screens;
}

function buildActivity(actWrapper, modId, kind) {
  const act = actWrapper && actWrapper[0] ? actWrapper[0] : actWrapper;
  if (!act) return [];
  const k = act.k || kind;
  if (k === 'relogio') return relogioAct(actWrapper, modId);
  if (k === 'ligar') return ligarAct(actWrapper, modId);
  if (k === 'semaforo') return semaforoAct(actWrapper, modId);
  if (k === 'classificar') return classificarAct(actWrapper, modId);
  if (k === 'seq') return seqAct(actWrapper, modId);
  return [];
}

const modules = MODS.map((m, i) => {
  const modId = i + 1;
  const meta = MODULE_META[i] || MODULE_META[0];
  const rk = (t) => {
    if (t.k === 'capa') return 0;
    if (t.k === 'video' || t.k === 'conteudo') return t.t === 'Encerramento' ? 3 : 1;
    return 2;
  };
  const indexed = m.telas.map((t, x) => ({ t, x }));
  indexed.push({ t: ACT[i], x: 999, isAct: true });
  indexed.sort((a, b) => {
    if (a.isAct) return rk({ k: 'relogio' }) - rk(b.t) || 1;
    if (b.isAct) return rk(a.t) - rk({ k: 'relogio' }) || -1;
    return rk(a.t) - rk(b.t) || a.x - b.x;
  });

  const screens = [];
  let vSeq = 0;
  let tSeq = 0;
  indexed.forEach((entry) => {
    if (entry.isAct) {
      const actScreens = buildActivity(ACT[i], modId);
      screens.push(...actScreens);
      return;
    }
    const t = entry.t;
    if (t.k === 'capa') screens.push(capaScreen(t, modId, meta, m.desc));
    else if (t.k === 'video') {
      vSeq++;
      if (!EXCLUDED_VIDEO_TITLES.includes(t.t)) screens.push(videoScreen(t, modId, vSeq));
    }
    else if (t.k === 'conteudo') {
      tSeq++;
      if (!EXCLUDED_CONTENT_TITLES.includes(t.ti)) screens.push(contentScreen(t, modId, tSeq));
    }
  });

  if (modId === 5) {
    screens.push({
      id: 'nr20-m5-final',
      type: 'finale',
      kicker: 'Conclusão',
      title: 'Você concluiu a NR 20',
      body: 'Consulte a FDS, use o EPI e mantenha os inflamáveis no lugar certo.',
      quote: 'Nenhum trabalho é tão urgente que não possa ser feito com segurança.',
      chips: ['FDS', 'EPI', 'Armazenamento', 'Derramamento'],
      image: 'assets/fotos/capafinal.png',
      transcript:
        'Parabéns. Você concluiu o treinamento da NR 20. Consulte a FDS, use o EPI e mantenha os inflamáveis no lugar certo. Nenhum trabalho é tão urgente que não possa ser feito com segurança.'
    });
  }

  return {
    id: modId,
    title: m.nome,
    objective: m.desc,
    titleUnlock: meta.titleUnlock,
    screens
  };
});

const session = {
  meta: {
    title: 'NR 20 — Segurança em Atividades com Produtos Químicos',
    brand: 'TecnoCursos',
    musicSrc: 'musica/musica_foco.mp3'
  },
  modules
};

const out = `/**
 * Conteúdo — NR 20 Segurança em Atividades com Produtos Químicos (roteiro 57 slides · 5 módulos)
 * Gerado por build-question-screen-data.js a partir do ROTEIRO_NR_20 HTML.
 * Ordem: capa, vídeos, telas de consulta, atividade; módulo 5 encerra com vídeo e finale.
 */
window.QUESTION_SCREEN_SESSION = ${JSON.stringify(session, null, 2)
  .replace(/"correct": true/g, 'correct: true')
  .replace(/"correct": false/g, 'correct: false')
  .replace(/"vf": true/g, 'vf: true')
  .replace(/"(\w+)":/g, (m, key) => (key === 'correct' ? m : m))};

`;

// Fix JSON correct flags - redo with manual stringify for alternatives
function fixCorrect(obj) {
  if (Array.isArray(obj)) return obj.map(fixCorrect);
  if (obj && typeof obj === 'object') {
    const o = {};
    for (const k of Object.keys(obj)) o[k] = fixCorrect(obj[k]);
    return o;
  }
  return obj;
}

const fixed = fixCorrect(session);
let js = `/**
 * Conteúdo — NR 20 Segurança em Atividades com Produtos Químicos (roteiro 57 slides · 5 módulos)
 * Gerado por build-question-screen-data.js — regenere após alterar o roteiro.
 */
window.QUESTION_SCREEN_SESSION = `;

function stringify(val, indent) {
  const sp = ' '.repeat(indent);
  const sp2 = ' '.repeat(indent + 2);
  if (val === null) return 'null';
  if (typeof val === 'boolean' || typeof val === 'number') return String(val);
  if (typeof val === 'string') return JSON.stringify(val);
  if (Array.isArray(val)) {
    if (!val.length) return '[]';
    return `[\n${val.map((x) => sp2 + stringify(x, indent + 2)).join(',\n')}\n${sp}]`;
  }
  const keys = Object.keys(val);
  return `{\n${keys
    .map((k) => {
      const v = val[k];
      if (k === 'correct' && v === true) return `${sp2}${k}: true`;
      if (k === 'correct' && v === false) return `${sp2}${k}: false`;
      return `${sp2}${JSON.stringify(k)}: ${stringify(v, indent + 2)}`;
    })
    .join(',\n')}\n${sp}}`;
}

js += stringify(fixed, 0) + ';\n';
fs.writeFileSync(path.join(__dirname, 'question-screen-data.js'), js, 'utf8');
console.log('OK: question-screen-data.js —', modules.length, 'módulos,',
  modules.reduce((n, m) => n + m.screens.length, 0), 'telas');