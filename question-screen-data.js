/**
 * Conteúdo — NR 26 Sinalização de Segurança (roteiro de 3 módulos)
 * Ordem de cada módulo: capa, vídeos com as telas de consulta e a atividade no fim.
 * O vídeo de encerramento fecha o último módulo, depois da atividade.
 * Tipos: cover | video | content | quiz-intro | question | match | sort | finale
 * Layouts de content: palette | matrix | ladder | rail | tiles | flow | alerts
 * Vídeos dos módulos 1, 2 e 3 com player Panda.
 */
window.QUESTION_SCREEN_SESSION = {
  meta: {
    title: "NR 26 — Sinalização de Segurança",
    brand: "TecnoCursos",
    musicSrc: "musica/musica_foco.mp3"
  },
  modules: [
    /* ═══════════════ MÓDULO 1 ═══════════════ */
    {
      id: 1,
      title: "Sinalização e identificação dos produtos químicos",
      objective: "O que a NR 26 exige, as cores de segurança e das tubulações, a classificação pelo GHS, o rótulo, os pictogramas, o diamante de Hommel e a FDS.",
      titleUnlock: {
        title: "SINAL NO LUGAR",
        body: "Você revisou as cores, o rótulo, os pictogramas, o diamante de Hommel e a FDS.",
        icon: "✓"
      },
      screens: [
        {
          id: "nr26-m1-capa",
          type: "cover",
          image: "assets/fotos/capa-modulo1.png",
          imageAlt: "Área de produção com tubulações",
          title: "Módulo 1 — Sinalização e identificação dos produtos químicos",
          subtitle: "A NR 26, as cores, o rótulo, os pictogramas e a FDS.",
          transcript: "Início do Módulo 1. Sinalização e identificação dos produtos químicos. Neste módulo você vai ver o que a NR 26 exige, as cores de segurança e das tubulações, a classificação pelo GHS, o rótulo, os pictogramas, o diamante de Hommel e a FDS."
        },
        {
          id: "nr26-m1-v-abertura",
          type: "video",
          kicker: "Vídeo",
          title: "Abertura: a NR 26 e a sinalização por cor",
          playerId: "panda-e98cdbde-ad7b-4ab6-939e-6308cc7e8a19",
          embed: "https://player-vz-d35edf2a-8e7.tv.pandavideo.com.br/embed/?v=e98cdbde-ad7b-4ab6-939e-6308cc7e8a19",
          scene: "Corredor da fábrica com faixas, extintor e tubulações coloridas",
          brief: "As cores identificam equipamentos, áreas e tubulações. Elas não substituem as outras formas de prevenção.",
          transcript: "Vídeo Abertura: a NR 26 e a sinalização por cor. Assista ao vídeo para avançar para a próxima página."
        },
        {
          id: "nr26-m1-cores",
          type: "content",
          layout: "palette",
          kicker: "Tubulações",
          title: "Cores das tubulações",
          accent: "tubulações",
          body: "Toque cada cor. O painel mostra o que corre na tubulação.",
          items: [
            { icon: "Vm", tone: "vermelho", title: "Vermelho", text: "Rede de incêndio." },
            { icon: "Az", tone: "azul", title: "Azul", text: "Ar comprimido." },
            { icon: "Vd", tone: "verde", title: "Verde", text: "Água. Água destilada pode ser verde-claro." },
            { icon: "Am", tone: "amarelo", title: "Amarelo", text: "Gases não liquefeitos." },
            { icon: "Cl", tone: "cinza-claro", title: "Cinza-claro", text: "Vácuo." },
            { icon: "Ce", tone: "cinza-escuro", title: "Cinza-escuro", text: "Eletricidade." },
            { icon: "Pr", tone: "preto", title: "Preto", text: "Inflamáveis e combustíveis de alta viscosidade." },
            { icon: "Lj", tone: "laranja", title: "Laranja", text: "Ácidos." },
            { icon: "Li", tone: "lilas", title: "Lilás", text: "Alcalinos." },
            { icon: "Al", tone: "aluminio", title: "Alumínio", text: "Gases liquefeitos, inflamáveis e combustíveis de baixa viscosidade." },
            { icon: "Mr", tone: "marrom", title: "Marrom", text: "Esgoto e outros, a critério da empresa." },
            { icon: "Br", tone: "branco", title: "Branco", text: "Linha de dados e comunicação." }
          ],
          transcript: "Cores das tubulações. Vermelho, rede de incêndio. Azul, ar comprimido. Verde, água; água destilada pode ser verde-claro. Amarelo, gases não liquefeitos. Cinza-claro, vácuo. Cinza-escuro, eletricidade. Preto, inflamáveis e combustíveis de alta viscosidade. Laranja, ácidos. Lilás, alcalinos. Alumínio, gases liquefeitos, inflamáveis e combustíveis de baixa viscosidade. Marrom, esgoto e outros, a critério da empresa. Branco, linha de dados e comunicação."
        },
        {
          id: "nr26-m1-v-ghs",
          type: "video",
          kicker: "Vídeo",
          title: "Classificação GHS e rotulagem",
          playerId: "panda-1b7fa9e3-99b0-41cf-a625-c4133376a6e5",
          embed: "https://player-vz-d35edf2a-8e7.tv.pandavideo.com.br/embed/?v=1b7fa9e3-99b0-41cf-a625-c4133376a6e5",
          scene: "Rótulo de bombona e conferência no almoxarifado",
          brief: "Todo produto químico perigoso é classificado pelo GHS e chega às áreas com rótulo e diamante de Hommel.",
          transcript: "Vídeo Classificação GHS e rotulagem. Assista ao vídeo para avançar para a próxima página."
        },
        {
          id: "nr26-m1-v-pictos",
          type: "video",
          kicker: "Vídeo",
          title: "Pictogramas e diamante de Hommel",
          playerId: "panda-7d32fe55-2a58-47d3-84b4-a8886ba49cc6",
          embed: "https://player-vz-d35edf2a-8e7.tv.pandavideo.com.br/embed/?v=7d32fe55-2a58-47d3-84b4-a8886ba49cc6",
          scene: "Losangos vermelhos e o diamante nas quatro cores",
          brief: "O pictograma é um losango vermelho. O diamante de Hommel usa graus de 0 a 4, nas cores azul, vermelho, amarelo e branco.",
          transcript: "Vídeo Pictogramas e diamante de Hommel. Assista ao vídeo para avançar para a próxima página."
        },
        {
          id: "nr26-m1-v-fds",
          type: "video",
          kicker: "Vídeo",
          title: "Ficha com Dados de Segurança",
          playerId: "panda-7c701fba-0c9d-4668-97f2-e28e950abd6c",
          embed: "https://player-vz-d35edf2a-8e7.tv.pandavideo.com.br/embed/?v=7c701fba-0c9d-4668-97f2-e28e950abd6c",
          scene: "Pasta de FDS ao lado da área de produtos químicos",
          brief: "Todo produto perigoso tem FDS, elaborada pelo fabricante ou, na importação, pelo fornecedor. Na empresa, fica perto do produto e é revisada no máximo a cada 5 anos.",
          transcript: "Vídeo Ficha com Dados de Segurança. Assista ao vídeo para avançar para a próxima página."
        },
        {
          id: "nr26-m1-quiz",
          type: "quiz-intro",
          icon: "⏱",
          title: "Contra o Relógio · sinalização e identificação",
          body: "Três perguntas sobre rótulo e cores das tubulações. Cada uma tem <strong>15 segundos</strong>. Acerte no mínimo <strong>2</strong>.",
          count: 3,
          minCorrect: 2,
          transcript: "Contra o Relógio do módulo 1. Três perguntas sobre sinalização e identificação. Cada uma tem quinze segundos. Acerte no mínimo duas."
        },
        {
          id: "nr26-m1-q1",
          type: "question",
          time: 15,
          image: "assets/fotos/p1m1.png",
          imageAlt: "Trabalhadora ao lado de um galão com rótulo de perigo, pictogramas e frases de precaução",
          review: "Elementos do rótulo GHS",
          question: "Pelo GHS, o rótulo de produto perigoso traz identificação, pictograma, palavra de advertência, frases de perigo e de precaução e:",
          icon: "1",
          alternatives: [
            { text: "Informações complementares" },
            { text: "Informações suplementares", correct: true },
            { text: "Preço e validade" },
            { text: "Assinatura do SESMT" }
          ],
          explanation: "O sexto elemento é informações suplementares.",
          transcript: "Pergunta. Pelo GHS, o rótulo de produto perigoso traz identificação, pictograma, palavra de advertência, frases de perigo e de precaução e informações suplementares."
        },
        {
          id: "nr26-m1-q2",
          type: "question",
          time: 15,
          image: "assets/fotos/p2m1.png",
          imageAlt: "Conferência do rótulo com identificação, pictograma, palavra de advertência e frases",
          review: "Conteúdo da identificação no rótulo",
          question: "O que deve conter o rótulo dos produtos químicos?",
          icon: "2",
          alternatives: [
            { text: "Nome comercial, implicação, lote, peso bruto, peso líquido, telefone de emergência, dados da empresa" },
            { text: "Nome comercial, aplicação, lote, peso bruto, peso líquido, telefone de emergência, dados da empresa", correct: true },
            { text: "Nome comercial, aplicação, lote, peso básico, peso líquido, telefone de emergência, dados da empresa" },
            { text: "Nome comercial, aplicação, lote, peso bruto, peso líquido, telefone de urgência, dados da empresa" }
          ],
          explanation: "Nome comercial, aplicação, lote, peso bruto, peso líquido, telefone de emergência e dados da empresa.",
          transcript: "Pergunta. O rótulo traz nome comercial, aplicação, lote, peso bruto, peso líquido, telefone de emergência e dados da empresa."
        },
        {
          id: "nr26-m1-q3",
          type: "question",
          time: 15,
          image: "assets/fotos/p3m1.png",
          imageAlt: "Trabalhadora aponta a tubulação verde entre tubos azul, amarelo e vermelho",
          review: "Cor verde nas tubulações",
          question: "Nas tubulações, a cor verde identifica:",
          icon: "3",
          alternatives: [
            { text: "Água", correct: true },
            { text: "Ar comprimido" },
            { text: "Rede de incêndio" },
            { text: "Ácidos" }
          ],
          explanation: "Verde é água. Azul é ar comprimido, vermelho é rede de incêndio e laranja são ácidos.",
          transcript: "Pergunta. Nas tubulações, a cor verde identifica água."
        }
      ]
    },

    /* ═══════════════ MÓDULO 2 ═══════════════ */
    {
      id: 2,
      title: "Riscos, danos e proteção",
      objective: "O que é um produto químico, o planejamento, os riscos de acidentes, os danos e doenças, as medidas de controle, o EPC e o EPI.",
      titleUnlock: {
        title: "RISCO SOB CONTROLE",
        body: "Você ligou o agente à doença e o equipamento à proteção.",
        icon: "✓"
      },
      screens: [
        {
          id: "nr26-m2-capa",
          type: "cover",
          image: "assets/fotos/capa-modulo2.png",
          imageAlt: "Área de diluição de produtos químicos",
          title: "Módulo 2 — Riscos, danos e proteção",
          subtitle: "Planejamento, acidentes, danos à saúde, EPC e EPI.",
          transcript: "Início do Módulo 2. Riscos, danos e proteção. O que é um produto químico, o planejamento, os riscos de acidentes, os danos e doenças, as medidas de controle, o EPC e o EPI."
        },
        {
          id: "nr26-m2-v-riscos",
          type: "video",
          kicker: "Vídeo",
          title: "Produtos químicos e riscos de acidentes",
          playerId: "panda-0c79c97d-f81d-4687-8929-0283d43a7c6a",
          embed: "https://player-vz-d35edf2a-8e7.tv.pandavideo.com.br/embed/?v=0c79c97d-f81d-4687-8929-0283d43a7c6a",
          scene: "Tanques sinalizados e almoxarifado separado por tipo",
          brief: "Usar com segurança começa pelo planejamento. Os riscos de acidente são explosão, incêndio, derrame, descarte inapropriado e armazenagem irregular.",
          transcript: "Vídeo Produtos químicos e riscos de acidentes. Assista ao vídeo para avançar para a próxima página."
        },
        {
          id: "nr26-m2-v-danos",
          type: "video",
          kicker: "Vídeo",
          title: "Danos à saúde e doenças",
          playerId: "panda-10f3d52d-d541-40c8-afa8-fda5e06368e3",
          embed: "https://player-vz-d35edf2a-8e7.tv.pandavideo.com.br/embed/?v=10f3d52d-d541-40c8-afa8-fda5e06368e3",
          scene: "Quadro de danos, sem imagem de lesão",
          brief: "O contato pode causar lesão, queimadura, intoxicação e doenças específicas. A proteção nunca é opcional.",
          transcript: "Vídeo Danos à saúde e doenças. Assista ao vídeo para avançar para a próxima página."
        },
        {
          id: "nr26-m2-danos",
          type: "content",
          layout: "matrix",
          kicker: "Saúde",
          title: "Danos e doenças",
          accent: "doenças",
          body: "Toque cada linha. O agente revela o efeito que o material associa a ele.",
          items: [
            { icon: "Sa", title: "O que podem causar", text: "Lesões, queimaduras químicas, irritações, inflamações, alergias, intoxicações e morte." },
            { icon: "Pb", title: "Chumbo", text: "Saturnismo." },
            { icon: "As", title: "Amianto", text: "Asbestose." },
            { icon: "Si", title: "Sílica", text: "Silicose." },
            { icon: "Bz", title: "Benzeno", text: "Leucopenia." },
            { icon: "Ep", title: "Evidência em grupos", text: "Mais câncer em profissões expostas a químicos. Mais doenças gastrointestinais na indústria gráfica." },
            { icon: "Pe", title: "Dermatite de contato irritativa", text: "Produtos de limpeza industrial ou solventes: vermelhidão, bolhas, urticária e queimação." },
            { icon: "SQ", title: "Sensibilidade química múltipla", text: "Ligada à exposição a pesticidas, solventes de limpeza, água sanitária e tintas." },
            { icon: "Ol", title: "Pele e olhos", text: "Gasolina e solventes sem proteção lesionam a pele. Respingos atingem os olhos. Há queimaduras químicas." }
          ],
          transcript: "Produtos químicos podem causar lesões, queimaduras, irritações, inflamações, alergias, intoxicações e morte. Doenças específicas: saturnismo pelo chumbo, asbestose pelo amianto, silicose pela sílica e leucopenia pelo benzeno. Há evidência de mais câncer em profissões expostas a químicos e de mais doenças gastrointestinais na indústria gráfica. A dermatite de contato irritativa vem de produtos de limpeza industrial ou solventes. A sensibilidade química múltipla está ligada a pesticidas, solventes de limpeza, água sanitária e tintas. Gasolina e solventes sem proteção lesionam a pele. Respingos atingem os olhos."
        },
        {
          id: "nr26-m2-v-controle",
          type: "video",
          kicker: "Vídeo",
          title: "Medidas de controle e redução dos riscos",
          playerId: "panda-1cc5c478-0e8e-47b0-af7e-917631387501",
          embed: "https://player-vz-d35edf2a-8e7.tv.pandavideo.com.br/embed/?v=1cc5c478-0e8e-47b0-af7e-917631387501",
          scene: "Três caixas: eliminar, EPC e EPI",
          brief: "A prioridade é eliminar o risco. Se não der, isolar com EPC. Se o risco continuar, proteger com EPI.",
          transcript: "Vídeo Medidas de controle e redução dos riscos. Assista ao vídeo para avançar para a próxima página."
        },
        {
          id: "nr26-m2-v-epi",
          type: "video",
          kicker: "Vídeo",
          title: "EPC e EPI para produtos químicos",
          playerId: "panda-89c803d3-b33f-4c2b-b028-260f1f43288f",
          embed: "https://player-vz-d35edf2a-8e7.tv.pandavideo.com.br/embed/?v=89c803d3-b33f-4c2b-b028-260f1f43288f",
          scene: "Chuveiro de emergência e EPI completo na diluição",
          brief: "O EPC é a primeira medida de engenharia e passa por inspeção. O EPI entra junto quando o EPC não basta.",
          transcript: "Vídeo EPC e EPI para produtos químicos. Assista ao vídeo para avançar para a próxima página."
        },
        {
          id: "nr26-m2-quiz",
          type: "quiz-intro",
          icon: "⇄",
          title: "Ligue as Colunas · riscos, danos e proteção",
          body: "Duas rodadas. Ligue cada item da esquerda ao par da direita: agente e doença, equipamento e proteção.",
          count: 2,
          minCorrect: 2,
          transcript: "Ligue as Colunas do módulo 2. Duas rodadas: agente e doença, equipamento e proteção. Ligue cada item ao par certo."
        },
        {
          id: "nr26-m2-lig1",
          type: "match",
          title: "Rodada 1 · Agente e doença",
          leftTitle: "Agente",
          rightTitle: "Doença",
          pairs: [
            { ex: "Chumbo", body: "Saturnismo" },
            { ex: "Amianto", body: "Asbestose" },
            { ex: "Sílica", body: "Silicose" },
            { ex: "Benzeno", body: "Leucopenia" }
          ],
          transcript: "Rodada 1. Ligue o agente à doença. Chumbo e saturnismo. Amianto e asbestose. Sílica e silicose. Benzeno e leucopenia."
        },
        {
          id: "nr26-m2-lig3",
          type: "match",
          title: "Rodada 2 · Equipamento e proteção",
          leftTitle: "Equipamento",
          rightTitle: "Proteção",
          pairs: [
            { ex: "Respirador", body: "Vias respiratórias contra poeiras, névoas, fumos, gases e vapores" },
            { ex: "Óculos de segurança", body: "Contra partículas, poeiras e respingos" },
            { ex: "Luva nitrílica", body: "Contra furos, rasgos e agentes químicos" },
            { ex: "Bota de PVC", body: "Impermeável e resistente a químicos" },
            { ex: "EPC (proteção coletiva)", body: "Elimina, neutraliza ou sinaliza o risco" }
          ],
          transcript: "Rodada 2. Ligue o equipamento à proteção. Respirador: vias respiratórias. Óculos: partículas, poeiras e respingos. Luva nitrílica: furos, rasgos e agentes químicos. Bota de PVC: impermeável e resistente a químicos. EPC: elimina, neutraliza ou sinaliza o risco."
        }
      ]
    },

    /* ═══════════════ MÓDULO 3 ═══════════════ */
    {
      id: 3,
      title: "Armazenamento, manuseio, descarte e emergência",
      objective: "Contenção, compatibilidade, cuidados por tipo de produto, atividades com produtos químicos, descarte, plano de emergência e o encerramento.",
      titleUnlock: {
        title: "NO LUGAR CERTO",
        body: "Você decidiu o que pode e o que não pode no armazenamento, no manuseio e no descarte.",
        icon: "✓"
      },
      screens: [
        {
          id: "nr26-m3-capa",
          type: "cover",
          image: "assets/fotos/capa-modulo3.png",
          imageAlt: "Depósito de produtos químicos organizado",
          title: "Módulo 3 — Armazenamento, manuseio, descarte e emergência",
          subtitle: "Contenção, compatibilidade, descarte e plano de emergência.",
          transcript: "Início do Módulo 3. Armazenamento, manuseio, descarte e emergência. Contenção, compatibilidade, cuidados por tipo de produto, atividades, descarte e plano de emergência."
        },
        {
          id: "nr26-m3-v-armazen",
          type: "video",
          kicker: "Vídeo",
          title: "Armazenamento: contenção e compatibilidade",
          playerId: "panda-41cec4cd-e56b-4991-9e26-6a3dadde0791",
          embed: "https://player-vz-d35edf2a-8e7.tv.pandavideo.com.br/embed/?v=41cec4cd-e56b-4991-9e26-6a3dadde0791",
          scene: "Tambores sobre palete de contenção e abrigo de resíduos",
          brief: "A contenção cabe 110% do maior recipiente. Ácidos e bases não ficam no mesmo armário. Inflamáveis seguem a NR 20.",
          transcript: "Vídeo Armazenamento: contenção e compatibilidade. Assista ao vídeo para avançar para a próxima página."
        },
        {
          id: "nr26-m3-v-tipos",
          type: "video",
          kicker: "Vídeo",
          title: "Inflamáveis, tóxicos, corrosivos e oxidantes",
          playerId: "panda-0a7015b3-0a39-4870-bcf4-e43ec3f0f665",
          embed: "https://player-vz-d35edf2a-8e7.tv.pandavideo.com.br/embed/?v=0a7015b3-0a39-4870-bcf4-e43ec3f0f665",
          scene: "Caminhão aterrado na descarga e armário de oxidantes",
          brief: "Cada classe tem o seu cuidado. Nunca sugar gasolina ou thinner com a boca.",
          transcript: "Vídeo Inflamáveis, tóxicos, corrosivos e oxidantes. Assista ao vídeo para avançar para a próxima página."
        },
        {
          id: "nr26-m3-tipos",
          type: "content",
          layout: "tiles",
          kicker: "Por tipo",
          title: "Cuidados por tipo de produto",
          accent: "produto",
          body: "Toque as classes para ver. Local, separação e o jeito certo de manusear.",
          items: [
            { icon: "In", tone: "vermelho", title: "Inflamáveis", text: "Longe de materiais que queimam, de calor e de centelhas. Aterre os veículos na carga e na descarga." },
            { icon: "Tx", title: "Tóxicos", text: "Local seco e ventilado, separado de ácidos, cáusticos e oxidantes." },
            { icon: "Cx", title: "Corrosivos", text: "Vasilhames apropriados e fechados, ou a embalagem original." },
            { icon: "Ox", title: "Oxidantes", text: "Local seco e ventilado, até 38 °C, longe de combustíveis, óleos, graxas, tintas e celulósicos. Só pessoal autorizado manuseia." },
            { icon: "Ct", title: "Controlados", text: "Produtos da Polícia Federal, da Polícia Civil ou do Exército seguem as regras de uso e de controle de consumo desses órgãos." },
            { icon: "Tb", title: "Uso esporádico", text: "Inflamável de uso esporádico fica em tambor de metal fechado." },
            { icon: "200", title: "Gasolina e thinner", text: "Fracionar só de tambores originais de até 200 litros, com latas de segurança, canalização fechada ou válvula de fechamento automático, por gravidade." },
            { icon: "✕", title: "Proibido", text: "Não pressurize o tambor e não sugar a mangueira com a boca." }
          ],
          transcript: "Inflamáveis ficam longe de materiais que queimam, de calor e de centelhas, e o veículo é aterrado na carga e na descarga. Tóxicos ficam em local seco e ventilado, separados de ácidos, cáusticos e oxidantes. Corrosivos ficam em vasilhame apropriado e fechado, ou na embalagem original. Oxidantes ficam em local seco e ventilado, a no máximo trinta e oito graus, longe de combustíveis, óleos, graxas, tintas e papel, e só pessoal autorizado manuseia. Produtos controlados seguem as regras da Polícia Federal, da Polícia Civil ou do Exército. Inflamável de uso esporádico fica em tambor de metal fechado. Gasolina e thinner só se fracionam de tambores de até duzentos litros, com lata de segurança ou canalização fechada. É proibido pressurizar o tambor ou sugar a mangueira com a boca."
        },
        {
          id: "nr26-m3-v-manuseio",
          type: "video",
          kicker: "Vídeo",
          title: "Manuseio e atividades com produtos químicos",
          playerId: "panda-eeb6faa5-6d42-4c1e-8473-3de9d053f2b6",
          embed: "https://player-vz-d35edf2a-8e7.tv.pandavideo.com.br/embed/?v=eeb6faa5-6d42-4c1e-8473-3de9d053f2b6",
          scene: "Diluição com respirador, óculos, luva e avental sob a capela",
          brief: "Antes de usar, treine com a FDS. Atividade não rotineira se registra e se supervisiona.",
          transcript: "Vídeo Manuseio e atividades com produtos químicos. Assista ao vídeo para avançar para a próxima página."
        },
        {
          id: "nr26-m3-atividades",
          type: "content",
          layout: "flow",
          kicker: "Manuseio",
          title: "Atividades com produtos químicos",
          accent: "químicos",
          body: "Siga o fluxo. Rotina, tarefa fora da rotina e diluição não usam o mesmo registro.",
          items: [
            { icon: "R", title: "Atividades rotineiras", text: "Siga os procedimentos. Confira equipamentos e recursos de segurança, o volume e as matérias-primas. Registre intercorrências." },
            { icon: "N", title: "Atividades não rotineiras", text: "Registre antes e depois. Supervisão de quem conhece a tarefa. Avalie a área, informe os riscos e registre quem fará o trabalho e se sabe agir numa emergência." },
            { icon: "F", title: "Fracionamento e diluição", text: "Leia a FDS e o rótulo. Confira incompatibilidades e equipamentos. Verifique o EPC, como capela e chuveiro, e use todos os EPI indicados." },
            { icon: "In", tone: "vermelho", title: "Com inflamáveis", text: "Sem faíscas, chamas ou calor na área. Aterre as embalagens." },
            { icon: "Et", title: "Transferência", text: "Recipiente compatível, com a etiqueta de produto químico fracionado." }
          ],
          transcript: "Nas atividades rotineiras, siga os procedimentos, confira os equipamentos, o volume e as matérias-primas, e registre intercorrências. Nas não rotineiras, registre antes e depois, com supervisão de quem conhece a tarefa. Avalie a área, informe os riscos e registre quem fará o trabalho e se sabe agir numa emergência. No fracionamento e na diluição, leia a FDS e o rótulo, confira incompatibilidades e equipamentos, verifique o EPC e use todos os EPI. Com inflamáveis, elimine faíscas, chamas e calor e aterre as embalagens. Na transferência, use recipiente compatível com a etiqueta de produto químico fracionado."
        },
        {
          id: "nr26-m3-v-descarte",
          type: "video",
          kicker: "Vídeo",
          title: "Descarte e emergência",
          playerId: "panda-f4cab3c9-2016-4ddc-99b4-d5bb5a9da259",
          embed: "https://player-vz-d35edf2a-8e7.tv.pandavideo.com.br/embed/?v=f4cab3c9-2016-4ddc-99b4-d5bb5a9da259",
          scene: "IBC de resíduos e saída de emergência",
          brief: "O descarte segue a FDS. Embalagem de alimento não serve. Em risco grave, a atividade para.",
          transcript: "Vídeo Descarte e emergência. Assista ao vídeo para avançar para a próxima página."
        },
        {
          id: "nr26-m3-quiz",
          type: "quiz-intro",
          icon: "⚖",
          title: "Pode ou Não Pode · armazenamento, manuseio e descarte",
          body: "Cinco situações. Decida <strong>pode</strong> ou <strong>não pode</strong>. Acerte no mínimo <strong>4</strong>.",
          count: 5,
          minCorrect: 4,
          transcript: "Pode ou Não Pode do módulo 3. Cinco situações sobre armazenamento, manuseio e descarte. Decida se pode ou não pode. Acerte no mínimo quatro."
        },
        {
          id: "nr26-m3-pode",
          type: "sort",
          vf: true,
          time: 90,
          title: "Pode ou Não Pode",
          body: "Leia o caso e escolha. Acerte no mínimo 4 de 5.",
          minCorrect: 4,
          left: { id: "nao", label: "Não pode", icon: "✕" },
          right: { id: "pode", label: "Pode", icon: "✓" },
          items: [
            { text: "Guardar tambores sobre palete com bacia de contenção para 110% do volume.", bin: "pode", hint: "A contenção deve ter 110% do volume do maior recipiente." },
            { text: "Guardar ácidos e bases no mesmo armário.", bin: "nao", hint: "Ácidos e bases ficam em armários diferentes." },
            { text: "Usar uma garrafa de refrigerante vazia para fracionar um solvente.", bin: "nao", hint: "Embalagens de alimentos ou bebidas não podem ser usadas no fracionamento." },
            { text: "Aterrar o caminhão antes de carregar ou descarregar inflamáveis.", bin: "pode", hint: "O aterramento dos veículos é obrigatório nessas operações." },
            { text: "Fumar perto da área de armazenamento de produtos químicos.", bin: "nao", hint: "É proibido fumar ou acender fogo perto do armazenamento e do manuseio." }
          ],
          transcript: "Pode ou não pode. Contenção de cento e dez por cento pode. Ácido e base no mesmo armário não pode. Garrafa de refrigerante para fracionar não pode. Aterrar o caminhão pode. Fumar perto da área não pode."
        },
        {
          id: "nr26-m3-v-fim",
          type: "video",
          kicker: "Vídeo",
          title: "Encerramento",
          playerId: "panda-7176b096-d894-40c5-a6ab-d4fb2c91068f",
          embed: "https://player-vz-d35edf2a-8e7.tv.pandavideo.com.br/embed/?v=7176b096-d894-40c5-a6ab-d4fb2c91068f",
          scene: "O instrutor retoma a frase da abertura",
          brief: "Leia o rótulo e a FDS antes de usar. Nenhum trabalho é tão urgente que não possa ser feito com segurança.",
          transcript: "Vídeo Encerramento. Assista ao vídeo para avançar para a próxima página."
        },
        {
          id: "nr26-m3-final",
          type: "finale",
          kicker: "Conclusão",
          title: "Você concluiu a NR 26",
          body: "Leia o rótulo e a FDS antes de usar. Identifique, armazene, manuseie e descarte os produtos químicos com segurança.",
          quote: "Nenhum trabalho é tão urgente que não possa ser feito com segurança.",
          chips: ["Cores", "Rótulo e FDS", "Proteção", "Armazenamento"],
          image: "assets/fotos/capafinal.png",
          transcript: "Parabéns. Você concluiu o treinamento da NR 26. Leia o rótulo e a FDS antes de usar. Nenhum trabalho é tão urgente que não possa ser feito com segurança."
        }
      ]
    }
  ]
};
