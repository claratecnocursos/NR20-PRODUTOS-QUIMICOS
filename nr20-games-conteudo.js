/**
 * Conteúdo extra dos games da NR 20 (usado por build-question-screen-data.js).
 * Os pares, casos e sequências continuam vindo do roteiro (ACT); aqui ficam
 * só as frases novas, os ícones e as cores das lixeiras.
 * Ícones disponíveis: veja as chaves em nr20-icones.js.
 */
module.exports = {
  /* Porcentagem mínima de acertos de primeira para passar no desafio. */
  passRatio: 0.6,

  /* Módulo 1 — Encha o Tanque (Sim ou Não) */
  tanque: [
    { text: 'Líquido com ponto de fulgor de até 60 °C é classificado como inflamável.', answer: true,
      explain: 'Até 60 °C é inflamável. Acima de 60 °C e até 93 °C é combustível.' },
    { text: 'Um líquido com ponto de fulgor de 80 °C é inflamável.', answer: false,
      explain: '80 °C está entre 60 °C e 93 °C: é um líquido combustível.' },
    { text: 'Ponto de fulgor é a temperatura em que o produto ferve.', answer: false,
      explain: 'É a menor temperatura em que o produto libera vapor suficiente para formar mistura inflamável com uma fonte de calor.' },
    { text: 'A FDS, antes chamada de FISPQ, segue a norma ABNT NBR 14725.', answer: true,
      explain: 'A FDS traz as informações de segurança do produto químico e segue a NBR 14725.' },
    { text: 'O pictograma da chama sobre um círculo indica produto oxidante.', answer: true,
      explain: 'Os pictogramas são losangos vermelhos com fundo branco. Chama sobre círculo = oxidante.' },
    { text: 'O preço de venda é uma informação obrigatória do rótulo.', answer: false,
      explain: 'O rótulo traz identificação, pictogramas, frases de perigo e de precaução e telefone de emergência. Preço, não.' }
  ],

  /* Módulo 2 — rodada final: Detector de gases (complete a leitura) */
  detector: [
    { before: 'A', after: 'e os cones servem para isolar e sinalizar a área.',
      options: ['fita zebrada', 'manta absorvente', 'FDS'], answer: 0,
      explain: 'Fita zebrada e cones são EPC de isolamento e sinalização.' },
    { before: 'O', after: 'elimina, neutraliza ou sinaliza o risco.',
      options: ['EPC', 'EPI', 'rótulo'], answer: 0,
      explain: 'EPC é o equipamento de proteção coletiva.' },
    { before: 'O', after: 'evita ou diminui a lesão e é usado junto com o EPC.',
      options: ['EPI', 'PAE', 'DDS'], answer: 0,
      explain: 'EPI é o equipamento de proteção individual.' },
    { before: 'Pele vermelha, bolhas e queimação indicam dermatite de contato', after: '.',
      options: ['irritativa', 'térmica', 'auditiva'], answer: 0,
      explain: 'É causada por solventes e produtos de limpeza industrial.' },
    { before: 'Rotulagem, identificação e FDS fazem parte da', after: 'da área.',
      options: ['organização', 'ventilação', 'iluminação'], answer: 0,
      explain: 'Área organizada tem todos os produtos identificados e a FDS disponível.' },
    { before: 'Usar, guardar, higienizar e', after: 'quando o EPI estiver impróprio.',
      options: ['comunicar', 'esconder', 'emprestar'], answer: 0,
      explain: 'São os deveres do colaborador com o EPI.' }
  ],

  /* Módulo 3 — Esteira de Inspeção: ícone de cada caixa (na ordem dos casos do roteiro) */
  esteiraIcons: [
    'spray', 'spray', 'jerrycan', 'drum', 'cart', 'ext', 'gauge', 'fire',
    'thermo', 'box', 'flask', 'route', 'acid', 'tag', 'lock'
  ],

  /* Módulo 4 — Separe o Resíduo: lixeiras, bombonas e caçambas */
  bins: {
    'Lixeira azul': { id: 'azul', label: 'Azul', color: '#1f6fd1', kind: 'bin', icon: 'newspaper' },
    'Lixeira vermelha': { id: 'vermelha', label: 'Vermelha', color: '#e5322d', kind: 'bin', icon: 'bottle' },
    'Lixeira amarela': { id: 'amarela', label: 'Amarela', color: '#f2b200', kind: 'bin', icon: 'can' },
    'Lixeira verde': { id: 'verde', label: 'Verde', color: '#1f9e4a', kind: 'bin', icon: 'wine' },
    'Lixeira marrom com tampa': { id: 'marrom', label: 'Marrom com tampa', color: '#7a4a1f', kind: 'bin', icon: 'trash' },
    'Bombona de resíduos químicos (Pinturas)': { id: 'pinturas', label: 'Bombona Pinturas', color: '#2563eb', kind: 'drum', icon: 'paint' },
    'Bombona da Manutenção': { id: 'manutencao', label: 'Bombona Manutenção', color: '#475569', kind: 'drum', icon: 'oil' },
    'Bombona de cloro': { id: 'cloro', label: 'Bombona de cloro', color: '#0d9488', kind: 'drum', icon: 'poison' },
    'Caçamba': { id: 'cacamba', label: 'Caçamba', color: '#f59e0b', kind: 'dumpster', icon: 'bricks' },
    'Caçamba roll on roll off': { id: 'rollon', label: 'Caçamba roll on roll off', color: '#16a34a', kind: 'dumpster', icon: 'planks' }
  },
  itemIcons: {
    'Papel': 'newspaper', 'Plástico': 'bottle', 'Metal': 'can', 'Vidro': 'wine',
    'Resíduo não reciclável': 'trash', 'Resíduo orgânico': 'apple',
    'Resto de tinta': 'paint', 'Borra de tinta': 'bucket', 'Solvente e similares': 'flask',
    'Pano de limpeza sujo de produto químico': 'sponge', 'Manta absorvente usada no derramamento': 'bag',
    'Resíduo inflamável derivado de petróleo': 'oil', 'Resíduo de cloro': 'poison',
    'Entulho': 'bricks', 'Pedaços de cerâmica e tijolos': 'bricks',
    'Restos de paletes': 'pallet', 'Restos de chapas de madeira de cortes': 'planks'
  },
  itemHints: {
    'Pano de limpeza sujo de produto químico': 'Tudo que tem contato com químico vira resíduo químico.',
    'Manta absorvente usada no derramamento': 'Tudo que tem contato com químico vira resíduo químico.',
    'Resíduo de cloro': 'Nunca misture cloro com outro resíduo.',
    'Resíduo orgânico': 'Orgânico e não reciclável vão na marrom com tampa.'
  }
};
