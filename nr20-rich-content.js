/**
 * Conteúdo rico e interativo para todas as telas de consulta do roteiro NR 20.
 * Usa os layouts nativos do question-screen.js:
 * tiles | flow | defs | palette | matrix | ladder | rail | alerts | devices
 */
module.exports = {
  'NR 20: objetivo e aplicação': {
    layout: 'tiles',
    kicker: 'NR 20',
    accent: 'aplicação',
    body: 'Toque em cada card para revelar o que a NR 20 cobre na loja.',
    items: [
      { icon: 'NR', title: 'O que é a NR 20', text: 'Norma do Ministério do Trabalho para segurança e saúde com inflamáveis e líquidos combustíveis.' },
      { icon: '6×', title: 'Atividades cobertas', text: 'Extração, produção, armazenamento, transferência, manuseio e manipulação de inflamáveis e combustíveis.' },
      { icon: '15', title: 'NR 15 e NR 16', text: 'A NR 20 previne e controla riscos. Para caracterizar insalubridade ou periculosidade, valem a NR 15 e a NR 16.' },
      { icon: '🛒', title: 'Na loja', text: 'Somente manuseio de produtos de livre comercialização para abastecer lineares e gôndolas: tintas, vernizes, aerossóis, colas, tíner e aguarrás.' },
      { icon: '🎯', title: 'Objetivo', text: 'Gerenciar o manuseio, a movimentação, o transporte e o descarte seguros das embalagens, mitigando riscos e orientando a equipe.' },
      { icon: '🛡', tone: 'vermelho', title: 'Regra de ouro', text: 'Nenhum trabalho é tão urgente que não possa ser feito com segurança. O risco cresce quando nos acostumamos com o perigo. Segurança é responsabilidade de todos.' }
    ]
  },

  'Procedimentos de referência e legislação': {
    layout: 'rail',
    kicker: 'Referências',
    accent: 'legislação',
    body: 'Navegue pelas paradas para ver os procedimentos internos e normas que embasam este treinamento.',
    items: [
      { icon: '1', title: 'Google Drive', text: 'OBM – Líquidos Inflamáveis e Manual de Gerenciamento de Crise.' },
      { icon: '2', title: 'Portal 3PIR (Químicos)', text: 'PR0002715 – Segurança dos Produtos Químicos e Inflamável · PR0002285 – Instrução de Trabalho Central de Cores.' },
      { icon: '3', title: 'Portal 3PIR (Resíduos)', text: 'PR0002587 – Segregação de resíduos, solicitação de coleta, venda de sucata (recicláveis) e equipamentos de separação.' },
      { icon: '4', title: 'NRs 6, 9, 11 e 12', text: 'NR 6 (EPI) · NR 9 (agentes físicos, químicos e biológicos) · NR 11 (movimentação e armazenagem) · NR 12 (máquinas e equipamentos).' },
      { icon: '5', title: 'NR 20, NR 23 e NBR', text: 'NR 20 (inflamáveis e combustíveis) · NR 23 (proteção contra incêndios) · ABNT NBR 14725:2023 (FDS e rotulagem) · Legislações de resíduos.' }
    ]
  },

  'FDS: Ficha de Dados de Segurança': {
    layout: 'flow',
    kicker: 'Documento',
    accent: 'Segurança',
    body: 'Siga os passos para entender o que é a FDS e onde consultá-la na loja.',
    items: [
      { icon: '1', title: 'Antiga FISPQ', text: 'Antes conhecida como FISPQ (Ficha de Informações de Segurança de Produtos Químicos). Hoje se chama FDS.' },
      { icon: '2', title: 'Quem elabora', text: 'Documento elaborado conforme a ABNT NBR 14725 e disponibilizado pelo fabricante do produto.' },
      { icon: '3', title: 'O que informa', text: 'Divulga os perigos da substância ou mistura e os cuidados de proteção, segurança, saúde e meio ambiente.' },
      { icon: '4', title: 'Onde consultar', text: 'Disponível eletronicamente no site da empresa: pesquise o produto na barra de busca, abra a página dele e clique no ícone para baixar a FDS.' }
    ]
  },

  'Inflamáveis e combustíveis: definições': {
    layout: 'defs',
    kicker: 'Classificação',
    title: 'Inflamáveis e combustíveis: definições',
    body: 'A NR 20 separa líquidos inflamáveis, combustíveis e gases pela temperatura do ponto de fulgor.',
    image: 'assets/fotos/ponto-de-fulgor.jpg',
    imageAlt: 'Infográfico Ponto de Fulgor: até 60 °C inflamável, 60 a 93 °C combustível, 20 °C gás inflamável e vapor mais calor igual a fogo',
    note: 'Até 60 °C, o líquido já é inflamável',
    items: [
      { tag: 'Ponto de fulgor', metric: '≤ 60', unit: '°C', title: 'Líquido inflamável', text: 'Líquido com ponto de fulgor até 60 °C. Líquido > 60 °C aquecido até seu ponto de fulgor se equipara a inflamável.' },
      { tag: 'Ponto de fulgor', metric: '60–93', unit: '°C', title: 'Líquido combustível', text: 'Líquido com ponto de fulgor acima de 60 °C e até 93 °C.' },
      { tag: 'No ar', metric: '20', unit: '°C', extra: '101,3 kPa', title: 'Gás inflamável', text: 'Gás que inflama com o ar a 20 °C e na pressão padrão de 101,3 kPa.' },
      { tag: 'Conceito-chave', metric: '🔥', title: 'Ponto de fulgor', text: 'Menor temperatura em que o produto libera vapor suficiente para formar mistura inflamável com uma fonte externa de calor.' }
    ]
  },

  'Pictogramas de perigo': {
    layout: 'devices',
    kicker: 'GHS · 9 símbolos',
    accent: 'perigo',
    body: 'Passe os cartões. Os novos pictogramas são losangos vermelhos com fundo branco (substituem os antigos quadrados laranja).',
    items: [
      { icon: '!', tone: 'amarelo', title: 'Ponto de exclamação', text: 'Nocivo à saúde ou irritante.' },
      { icon: '☠', tone: 'vermelho', title: 'Crânio com ossos cruzados', text: 'Toxicidade aguda — risco grave por inalação, ingestão ou contato.' },
      { icon: '✦', tone: 'vermelho', title: 'Perigo à saúde', text: 'Silhueta com estrela no peito: indica sério problema de saúde.' },
      { icon: '⚗', tone: 'laranja', title: 'Corrosão', text: 'Produto corrosivo para pele, olhos ou metais.' },
      { icon: '🔥', tone: 'vermelho', title: 'Chama', text: 'Produto inflamável.' },
      { icon: '⭕', tone: 'amarelo', title: 'Chama sobre círculo', text: 'Produto oxidante — intensifica incêndios.' },
      { icon: '🌳', tone: 'verde', title: 'Meio ambiente', text: 'Árvore seca e peixe: produto perigoso para o ambiente.' },
      { icon: '🛢', tone: 'azul', title: 'Cilindro de gás', text: 'Gás sob pressão.' },
      { icon: '💥', tone: 'vermelho', title: 'Explosão de bomba', text: 'Produto explosivo.' }
    ]
  },

  'Rotulagem de produtos químicos': {
    layout: 'tiles',
    kicker: 'Rótulo',
    accent: 'produtos químicos',
    body: 'Toque em cada card para ver o que conferir antes de manusear qualquer embalagem.',
    items: [
      { icon: '◈', title: 'Pictogramas', text: 'Informam o grau de perigo da substância para o homem e o ambiente e as ações preventivas para uso seguro.' },
      { icon: '🏷', title: 'Identificação', text: 'O rótulo deve trazer: identificação do produto, nome comercial, aplicação, lote, peso bruto e peso líquido.' },
      { icon: '☎', title: 'Emergência e dados', text: 'Sempre confira o telefone de emergência e os dados da empresa fabricante no rótulo.' },
      { icon: '⚠', tone: 'vermelho', title: 'Frases de precaução', text: 'Ex.: mantenha afastado de material combustível e de materiais incompatíveis.' },
      { icon: '🚫', title: 'Roupas e oxidação', text: 'Mantenha afastado do contato com roupas e combustíveis; previna contaminação com oxidáveis e aceleradores de polimerização.' }
    ]
  },

  'Produtos controlados': {
    layout: 'alerts',
    kicker: 'Fiscalização',
    accent: 'controlados',
    body: 'Toque em cada faixa para ver como funcionam os produtos controlados na empresa.',
    items: [
      { level: 'info', icon: '§', title: 'Órgãos fiscalizadores', text: 'Produtos controlados por Polícia Federal, Polícia Civil ou Exército exigem cumprimento das regras de uso e controle de consumo.' },
      { level: 'warn', icon: 'PC', title: 'Polícia Civil em alguns estados', text: 'A empresa possui produtos controlados pela Polícia Civil em alguns estados; em outros, eles são isentos desse controle.' },
      { level: 'ok', icon: '✓', title: 'Sem PF ou Exército', text: 'A empresa não tem e não comercializa produtos controlados pela Polícia Federal nem pelo Exército.' },
      { level: 'info', icon: '🧪', title: 'Exemplos na loja', text: 'Verniz, tintas à base de solventes, removedor, aguarrás, tíner, querosene, cupinicida e álcool etílico, entre outros.' }
    ]
  },

  'Riscos e danos à saúde': {
    layout: 'matrix',
    kicker: 'Saúde',
    accent: 'saúde',
    body: 'Toque em cada linha para revelar o dano associado à exposição sem proteção.',
    noHero: true,
    image: 'assets/fotos/vias-de-exposicao.jpg',
    imageAlt: 'Infográfico Vias de Exposição: 1 Olhos, 2 Inalação, 3 Ingestão e 4 Pele',
    note: 'Sem EPI, o corpo absorve o produto',
    items: [
      { icon: 'Pb', title: 'Chumbo (exemplo de outros setores)', text: 'Saturnismo.' },
      { icon: 'As', title: 'Amianto (exemplo de outros setores)', text: 'Asbestose.' },
      { icon: 'Si', title: 'Sílica (exemplo de outros setores)', text: 'Silicose.' },
      { icon: 'Bz', title: 'Benzeno (exemplo de outros setores)', text: 'Leucopenia.' },
      { icon: '⚠', title: 'Exposição curta ou longa', text: 'Pode causar doenças respiratórias crônicas, do sistema nervoso, rins, fígado e alguns tipos de câncer. Use sempre os EPI.' },
      { icon: '✋', title: 'Dermatite de contato irritativa', text: 'Inflamação da pele por limpeza industrial ou solventes: vermelhidão, bolhas, urticária e queimação. Pessoas com eczema são mais propensas.' }
    ]
  },

  'Riscos de acidentes': {
    layout: 'alerts',
    kicker: 'Prevenção',
    accent: 'acidentes',
    body: 'Toque em cada alerta para ver como esses acidentes começam e o que evitar.',
    items: [
      { level: 'danger', icon: '💥', title: 'Explosões', text: 'Misturar cloro com outro tipo de resíduo pode gerar reação química com névoa de fumaça química ou explosão.' },
      { level: 'danger', icon: '🔥', title: 'Incêndios por inflamáveis', text: 'Solventes derivados de petróleo, aguarrás e tíner entram em ignição com facilidade.' },
      { level: 'warn', icon: '⚗', title: 'Reações e incompatíveis', text: 'Perda de controle de reação (aquecimento liberando vapores) ou mistura de incompatíveis, como oxidantes com papel.' },
      { level: 'warn', icon: '💧', title: 'Derrame acidental', text: 'Ruptura de embalagem, tubulação ou tanque de estocagem, ou vazamento durante o transporte.' },
      { level: 'danger', icon: '📦', title: 'Armazenagem irregular', text: 'Ácidos junto com alcalinos, local inadequado, produto vencido junto com válido ou tanque incompatível com o produto.' }
    ]
  },

  'Redução dos riscos': {
    layout: 'tiles',
    kicker: 'Boas práticas',
    accent: 'riscos',
    body: 'Toque em cada card para revisar os pilares de prevenção na área de trabalho.',
    image: 'assets/fotos/reducao-dos-riscos.jpg',
    imageAlt: 'Infográfico Menos Risco: Pilares de prevenção na área de trabalho — Rótulo e organização, FDS disponível, DDS, CIPA e SIPAT, Treinamento',
    note: 'FDS sempre à mão antes do manuseio',
    items: [
      { icon: '🏷', title: 'Organização e rótulo', text: 'Mantenha a área organizada, com todos os produtos químicos identificados e rotulados.' },
      { icon: '📄', title: 'FDS disponível', text: 'Tenha sempre a FDS (ABNT NBR 14725) acessível para consulta antes do manuseio.' },
      { icon: '👥', title: 'CIPA e SIPAT', text: 'Campanhas educativas permanentes por meio da CIPA e da SIPAT.' },
      { icon: '💬', title: 'DDS', text: 'Diálogos de Segurança periódicos com a equipe sobre riscos do dia a dia.' },
      { icon: '⚠', title: 'Sinalização da área', text: 'Placas e demarcações indicando claramente os riscos dos produtos armazenados no local.' },
      { icon: '🎓', title: 'Treinamento', text: 'Capacitação contínua sobre os cuidados exigidos no manuseio de produtos químicos.' }
    ]
  },

  'Medidas de controle: EPC e EPI': {
    layout: 'ladder',
    kicker: 'Hierarquia',
    accent: 'EPC e EPI',
    body: 'Toque em cada degrau para ver a ordem de prioridade no controle de riscos.',
    items: [
      { icon: '1º', title: 'Eliminar o risco', text: 'Primeira prioridade: remover a fonte de perigo sempre que possível.' },
      { icon: '2º', title: 'Neutralizar ou isolar com EPC', text: 'O EPC elimina, neutraliza ou sinaliza o risco: correntes e pedestais zebrados, placas/cavaletes de Perigo, cones e fita zebrada.' },
      { icon: '3º', title: 'Proteger com EPI', text: 'O EPI evita ou diminui a lesão. É obrigatório e usado junto com o EPC quando este não elimina totalmente o risco.' },
      { icon: '🧤', title: 'EPI no manuseio e vazamentos', text: 'Calçado de segurança, óculos de segurança, máscara semifacial e luvas de látex ou nitrílicas, conforme procedimento interno.' },
      { icon: '✓', title: 'Deveres do colaborador', text: 'Usar adequadamente → guardar e conservar → higienizar → comunicar quando o EPI estiver impróprio para uso.' }
    ]
  },

  'Armazenamento e acondicionamento': {
    layout: 'tiles',
    kicker: 'Gôndolas',
    accent: 'acondicionamento',
    body: 'Toque em cada tipo de embalagem para ver como acondicionar na loja.',
    items: [
      { icon: '📋', title: 'Regra geral', text: 'Todo produto químico deve ficar identificado, na embalagem original e acondicionado com segurança conforme a FDS.' },
      { icon: '🥫', title: 'Aerossóis', text: 'Em fileiras com grade frontal de proteção, para evitar projeção em caso de vazamento ou explosão.' },
      { icon: '🛢', title: 'Latas', text: 'Sobre bacias ou prateleiras de contenção, para reter vazamentos e permitir tratamento com o kit de emergência ambiental.' },
      { icon: '🧴', tone: 'vermelho', title: 'Embalagens plásticas', text: 'Em prateleiras ou bandejas com sistema de extinção automática por sensor de temperatura (Firedetec).' }
    ]
  },

  'Como não implantar produtos inflamáveis': {
    layout: 'alerts',
    kicker: 'Atenção na loja',
    accent: 'não implantar',
    body: 'Toque em cada regra para evitar erros críticos de implantação e movimentação.',
    image: 'assets/fotos/nunca-faca.jpg',
    imageAlt: 'Infográfico Nunca Faça: Aerossol deitado, Plástico na tela cross, Inflamável fora do linear e Hidrante obstruído',
    note: 'Hidrante sempre livre',
    items: [
      { level: 'warn', icon: '▯', title: 'Último nível da tela cross', text: 'O último nível do cesto para tela cross precisa obrigatoriamente de uma barreira.' },
      { level: 'ok', icon: '║', title: 'Latas e aerossóis em pé', text: 'Inflamáveis em embalagem metálica e aerossóis ficam sempre na vertical, entre duas barreiras sólidas.' },
      { level: 'danger', icon: '✕', title: 'Plástico fora da tela cross', text: 'Inflamáveis em embalagem plástica NUNCA podem ir em tela cross nem em cross selling.' },
      { level: 'danger', icon: '✕', title: 'Não deite aerossóis', text: 'Nunca implante aerossóis deitados na gôndola.' },
      { level: 'danger', icon: '🚒', title: 'Lineares e hidrantes livres', text: 'Não deixe inflamáveis fora dos lineares (mesmo na movimentação) e nunca obstrua os hidrantes.' }
    ]
  },

  'Firedetec: onde e como funciona': {
    layout: 'rail',
    kicker: 'Incêndio',
    accent: 'Firedetec',
    body: 'Percorra as etapas para conhecer onde o Firedetec fica instalado e como atua.',
    items: [
      { icon: '1', title: 'Objetivo', text: 'Evitar incêndio por líquidos inflamáveis onde não é possível combater com sprinkler ou em lojas não aspergidas.' },
      { icon: '2', title: 'Pinturas e Jardim', text: 'Pinturas: álcool gel, solventes, tíner, aguarrás, colas, impermeabilizantes e tintas à base de solvente. Jardim: acendedor de álcool gel.' },
      { icon: '3', title: 'Ferramentas e Materiais', text: 'Ferramentas: lubrificantes, desengraxantes, óleos e acessórios de solda. Materiais: impermeabilizantes.' },
      { icon: '4', title: 'Detecção e supressão', text: 'Um tubo sensível ao calor se rompe com facilidade e aciona automaticamente o extintor de pó químico sobre a prateleira.' },
      { icon: '5', title: 'Autônomo e manutenção', text: 'Não usa energia elétrica nem tubulação e é imune a alarmes falsos. Na manutenção, confira a pressão e se a válvula está aberta.' }
    ]
  },

  'Prateleira de contenção e Firedetec por ponto de inflamação': {
    layout: 'ladder',
    kicker: 'Tabela técnica',
    accent: 'ponto de inflamação',
    body: 'Toque em cada faixa para consultar quando usar prateleira de contenção e Firedetec.',
    image: 'assets/fotos/bacia-firedetec-tabela.jpg',
    imageAlt: 'Tabela Contenção e Firedetec por ponto de inflamação: T ≤ 55 °C plástica (contenção sim, Firedetec sim); T ≤ 55 °C metálica (sim, não); 55 a 93 °C plástica (sim, sim); T > 55 °C metálica (não, não); T > 93 °C plástica (sim, não)',
    note: 'Confira a faixa antes de implantar',
    items: [
      { icon: '≤55', title: 'T ≤ 55 °C · Embalagem plástica', text: 'Contenção: SIM (até 5 L: bandeja 10% a 20% do volume total, máx. 170 L/m²). Firedetec: SIM.' },
      { icon: '≤55', title: 'T ≤ 55 °C · Embalagem metálica', text: 'Ex.: tratamento de madeira. Contenção: SIM (acima de 5 L: 50% ou 100% dos maiores recipientes). Firedetec: NÃO.' },
      { icon: '55-93', title: '55 °C < T ≤ 93 °C · Plástica', text: 'Ex.: combustível para fogão a óleo. Contenção: SIM (até 5 L: bandeja 10% a 20%, máx. 170 L/m²). Firedetec: SIM.' },
      { icon: '>55', title: 'T > 55 °C · Embalagem metálica', text: 'Ex.: tintas em latas de metal. Contenção: NÃO. Firedetec: NÃO.' },
      { icon: '>93', title: 'T > 93 °C · Embalagem plástica', text: 'Ex.: óleos lubrificantes ou 2 tempos. Contenção: SIM (50% ou 100% dos maiores recipientes). Firedetec: NÃO.' }
    ]
  },

  'Armazenamento correto por categoria': {
    layout: 'tiles',
    kicker: 'Segregação',
    accent: 'categoria',
    body: 'Toque em cada classe de produto para ver as regras de estocagem.',
    items: [
      { icon: '🔥', tone: 'vermelho', title: 'Inflamáveis', text: 'De preferência longe de materiais combustíveis (ex.: madeira). Proibido manusear perto de calor ou faíscas.' },
      { icon: '☠', title: 'Tóxicos', text: 'Local seco e ventilado, separados fisicamente de ácidos, cáusticos e oxidantes.' },
      { icon: '⚗', title: 'Corrosivos', text: 'Em vasilhames apropriados e fechados, ou na embalagem original (ex.: desentupidor líquido).' },
      { icon: '⭕', title: 'Oxidantes', text: 'Local seco e ventilado, até 38 °C, separados de combustíveis, óleos, graxas, tintas, papel e papelão.' },
      { icon: '▦', title: 'Tabela de Incompatibilidade', text: 'Todos os produtos químicos seguem obrigatoriamente a Tabela de Incompatibilidade Química.' }
    ]
  },

  'Tabela de incompatibilidade para estocagem': {
    layout: 'matrix',
    kicker: 'Compatibilidade',
    accent: 'incompatibilidade',
    body: 'Toque em cada classe para ver com quais grupos ela é compatível (C), exige 3 m (D) ou é incompatível (I).',
    items: [
      { icon: 'C·D·I', title: 'Legenda da tabela', text: 'C = Compatíveis · D = Compatíveis com distância mínima de 3 metros · I = Incompatíveis (não estocar juntos).' },
      { icon: 'In', title: 'Líquidos inflamáveis', text: 'C: líq. inflamáveis e perigosas diversas · D: sólido inflamável e tóxicas (3 m) · I: oxidantes, peróxidos, corrosivas, combustão espontânea e reativos à água.' },
      { icon: 'Sl', title: 'Sólido inflamável', text: 'C: sólido inflamável e diversas · D: líq. inflamáveis, espontânea, água e tóxicas (3 m) · I: oxidantes, peróxidos e corrosivas.' },
      { icon: 'Ox', title: 'Oxidantes', text: 'C: oxidantes, tóxicas e diversas · I: inflamáveis, combustão espontânea, água, peróxido orgânico e corrosivas.' },
      { icon: 'Po', title: 'Peróxido orgânico', text: 'C: peróxido, tóxicas e diversas · I: inflamáveis, oxidantes, corrosivas, espontânea e água.' },
      { icon: 'Tx', title: 'Substâncias tóxicas', text: 'D (3 m): inflamáveis (líq. e sólido) · C: demais grupos na tabela (conferir regra de separação física com ácidos/cáusticos/oxidantes).' },
      { icon: 'Cx', title: 'Substâncias corrosivas', text: 'C: tóxicas, corrosivas e diversas · I: inflamáveis, combustão espontânea, água, oxidantes e peróxido orgânico.' }
    ]
  },

  'Manuseio de produtos químicos': {
    layout: 'flow',
    kicker: 'Operação segura',
    accent: 'produtos químicos',
    body: 'Siga os 4 passos antes e durante qualquer atividade com produtos químicos.',
    items: [
      { icon: '1', title: 'Treinamento pela FDS', text: 'Antes de usar o produto, o colaborador deve ser treinado nos seus riscos e no uso da proteção individual com base na FDS.' },
      { icon: '2', title: 'EPI dos procedimentos', text: 'Use sempre os EPI especificados nos procedimentos internos durante a atividade e para conter vazamentos.' },
      { icon: '3', title: 'Transferência e rótulo', text: 'Ao transferir ou preparar (ex.: central de cores), use recipiente compatível e rotulado com o produto e os riscos.' },
      { icon: '4', tone: 'vermelho', title: 'Oxidantes: só autorizados', text: 'Produtos oxidantes, como cloro para tratamento de piscinas, só podem ser manuseados por pessoal autorizado.' }
    ]
  },

  'Sustentabilidade': {
    layout: 'flow',
    kicker: 'Meio ambiente',
    accent: 'Sustentabilidade',
    body: 'Toque em cada pilar numerado para explorar a rotina sustentável da loja.',
    image: 'assets/fotos/loja-sustentavel.jpg',
    imageSide: 'left',
    imageAlt: 'Infográfico Loja Sustentável: Equilíbrio com a natureza, Lixeiras separadas, Caçambas para sólidos e Bombonas para químicos',
    note: 'Separar é o primeiro passo',
    items: [
      { icon: '🌱', title: 'Equilíbrio', text: 'Buscar o equilíbrio entre os recursos naturais e a exploração pela sociedade, preservando o ambiente e a qualidade de vida.' },
      { icon: '📉', title: 'Menos custo e impacto', text: 'Práticas sustentáveis no trabalho protegem o meio ambiente e reduzem custos operacionais no médio e longo prazo.' },
      { icon: '♻', title: 'Lixeiras separadas', text: 'Destinar recicláveis e não recicláveis nos recipientes corretos reduz o impacto ambiental diário.' },
      { icon: '🧱', title: 'Caçambas para sólidos', text: 'Madeira, pedaços de cerâmica, tijolos e entulho vão para as caçambas específicas.' },
      { icon: '🛢', title: 'Bombonas e paletes', text: 'Resíduos químicos (tintas, borras de tinta, solventes e cloro) vão em bombonas sobre paletes de contenção.' }
    ]
  },

  'Coleta seletiva': {
    layout: 'palette',
    kicker: 'Cores das lixeiras',
    accent: 'seletiva',
    body: 'Toque em cada cor (sem contaminação química) para ver o destino correto do resíduo.',
    image: 'assets/fotos/coleta-seletiva.jpg',
    imageAlt: 'Infográfico Coleta Seletiva: lixeiras azul (Papel), vermelha (Plástico), amarela (Metal), verde (Vidro) e marrom (Orgânico)',
    note: 'Só resíduo sem contaminação química',
    noteIcon: '♻',
    items: [
      { icon: 'Az', tone: 'azul', title: 'Azul · Papel', text: 'Papel e papelão sem contaminação química.' },
      { icon: 'Vm', tone: 'vermelho', title: 'Vermelho · Plástico', text: 'Plásticos limpos, sem restos de produtos químicos.' },
      { icon: 'Am', tone: 'amarelo', title: 'Amarelo · Metal', text: 'Metais sem contaminação química.' },
      { icon: 'Vd', tone: 'verde', title: 'Verde · Vidro', text: 'Vidros sem contaminação química.' },
      { icon: 'Mr', tone: 'marrom', title: 'Marrom · Com tampa', text: 'Resíduos não recicláveis e orgânicos, identificados na lixeira.' },
      { icon: 'Ce', tone: 'cinza-escuro', title: 'Caçambas', text: 'Entulho vai na caçamba comum; restos de paletes e chapas de madeira vão na caçamba roll on roll off.' }
    ]
  },

  'Descarte inapropriado': {
    layout: 'flipgrid',
    kicker: 'O que não fazer',
    accent: 'inapropriado',
    body: 'Vire cada cartão para conferir o que é proibido e o destino correto na loja.',
    image: 'assets/fotos/descarte-proibido.jpg',
    imageAlt: 'Infográfico Descarte Proibido: onde um resíduo químico nunca pode ir (Lixo comum, Coleta seletiva, Ralo e pia) e Siga a FDS',
    note: 'Químico nunca vai no lixo comum',
    noteIcon: '⚠',
    items: [
      { level: 'danger', tag: 'Proibido', icon: '✕', title: 'Embalagens no lixo comum', text: 'Nunca jogue latas de tinta, frascos de cloro ou limpeza em lixeiras comuns.' },
      { level: 'warn', tag: 'Atenção', icon: '🧹', title: 'Pano contaminado', text: 'Material de limpeza com produto químico vai para bombonas ou tambores próprios.' },
      { level: 'danger', tag: 'Proibido', icon: '✕', title: 'Químicos na coleta seletiva', text: 'Nunca descarte resíduos químicos em lixeiras de coleta seletiva.' },
      { level: 'ok', tag: 'Obrigatório', icon: '📄', title: 'Siga sempre a FDS', text: 'O descarte de produtos químicos deve seguir exatamente as orientações da FDS.' }
    ]
  },

  'Transporte de resíduos': {
    layout: 'route',
    kicker: 'Logística interna',
    accent: 'resíduos',
    body: 'Acompanhe o caminho seguro dos resíduos desde a loja até a destinação final.',
    image: 'assets/fotos/caminho-residuo.jpg',
    imageAlt: 'Infográfico Caminho do Resíduo: 1 Coleta separada, 2 Carrinho e rota, 3 Depósito temporário, 4 Empresa homologada',
    note: 'Mantenha a segregação no carrinho',
    noteIcon: '☑',
    items: [
      { icon: '🗑', place: 'Loja', tag: 'Separação na origem', title: 'Coleta separada', text: 'A equipe de limpeza e conservação coleta separadamente as lixeiras e as bombonas de resíduos químicos.' },
      { icon: '🛒', place: 'Corredor de serviço', tag: 'Menor fluxo e acessos de serviço', title: 'Carrinhos e rotas', text: 'Usa carrinhos que mantêm a segregação, por rotas internas de menor fluxo, horários de menor movimento e acessos de serviço.' },
      { icon: '🏭', place: 'Depósito temporário', tag: 'Local específico da unidade', title: 'Armazenamento temporário', text: 'Os resíduos são levados ao local específico de descarte e armazenamento temporário da unidade.' },
      { icon: '🚛', place: 'Destinação final', tag: 'Pedido na Plataforma Verde', title: 'Destinação final', text: 'Empresa parceira homologada realiza a coleta, mediante pedido na Plataforma Verde feito pelo coordenador/supervisor de Gestão ou Supply.' }
    ]
  },

  'Derramamento: primeiros passos e EPI': {
    layout: 'actionsplit',
    kicker: 'Ação imediata',
    accent: 'primeiros passos',
    body: 'Toque em cada ponto para saber o que fazer — e o que evitar — num derramamento.',
    image: 'assets/fotos/derramou-aja-assim.jpg',
    imageAlt: 'Infográfico Derramou? Aja Assim: Acione a Brigada, Isole a área, Coloque os EPI e Não ligue elétricos',
    note: 'Nunca use luva de algodão',
    noteIcon: '⚠',
    items: [
      { level: 'info', icon: '1', title: 'Brigada e isolamento', text: 'Acione a Brigada de emergência e isole primeiro a área do vazamento, para evitar quedas e contato com o produto.' },
      { level: 'info', icon: '2', title: 'Siga a FDS e pegue o kit', text: 'Proceda conforme a FDS do produto, com todos os EPI necessários e o kit de emergência ambiental.' },
      { level: 'ok', icon: '🧤', title: 'EPI obrigatório', text: 'Calçado de segurança, óculos de segurança, máscara semifacial e luvas de látex ou nitrílicas.' },
      { level: 'danger', icon: '✕', title: 'NUNCA use luva de algodão', text: 'Nunca use luvas tricotadas de algodão com produtos químicos: há risco de lesão na pele das mãos.' },
      { level: 'danger', icon: '⚡', title: 'Não ligue nem desligue elétricos', text: 'Não acione aparelhos elétricos ou motores perto do incidente: risco de incêndio e explosão.' }
    ]
  },

  'Plano de Ação Emergencial': {
    layout: 'command',
    kicker: 'Grandes emergências',
    accent: 'Emergencial',
    body: 'Toque em cada etapa para conferir o protocolo quando o kit ambiental não dá conta.',
    image: 'assets/fotos/plano-emergencia.jpg',
    imageAlt: 'Infográfico Plano de Emergência: Brigada e Bombeiro, PAE e Manual de Crise, Comunique as lideranças, Investigue e corrija',
    note: 'Comunique o risco de imediato',
    noteIcon: '⚠',
    items: [
      { icon: '1', tone: 'vermelho', tag: 'Critério', title: 'Grandes proporções', text: 'Incêndios, explosões e vazamentos grandes que o kit ambiental não contém seguem o Plano de Ação Emergencial.' },
      { icon: '2', tag: 'Parada imediata', title: 'Risco grave e iminente', text: 'Em situação de risco grave e iminente com inflamáveis, o empregador interrompe a atividade e corrige a situação.' },
      { icon: '3', tag: 'Acionamento', title: 'Brigada e Bombeiro Civil', text: 'Acione imediatamente a Brigada de emergência da unidade e o Bombeiro Civil, onde houver.' },
      { icon: '4', tag: 'Protocolo', title: 'PAE e Manual de Crise', text: 'Siga o PAE da unidade e os itens 21 (vazamento de químico) e 22 (vazamento de combustível) do Manual de Gerenciamento de Crise.' },
      { icon: '5', tag: 'Lideranças', title: 'Comunicar lideranças', text: 'Avise o gerente de plantão/líder, o presidente da CIPA, o diretor da unidade e o SESMT para investigar e evitar recorrências.' },
      { icon: '6', tone: 'vermelho', tag: 'NR 20', title: 'Comunicação NR 20', text: 'Comunicar ao MTE e ao sindicato vazamento, incêndio ou explosão que cause morte ou ferimento/queimadura de 2º ou 3º grau com internação.' }
    ]
  }
};
