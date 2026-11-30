/* Textos do jogo, explicações científicas e fontes. */
window.SE = window.SE || {};

SE.CENARIOS_TXT = {
  lua: {
    titulo: 'Lua', icone: '🌙',
    resumo: 'Base perto do polo sul da Lua, região que a NASA quer explorar no programa Artemis.',
    historia: [
      'Bem-vinda, bem-vindo à Base Lunar Artemis Jr.! Sua equipe tem 4 astronautas.',
      'Na Lua, um ciclo de dia e noite dura cerca de 29,5 dias da Terra. Isso quer dizer umas duas semanas de Sol e umas duas semanas de escuridão.',
      'Seus painéis solares só funcionam de dia. Guarde energia na bateria antes de a noite chegar!',
      'A Lua quase não tem atmosfera e não tem campo magnético global. Por isso, a radiação do espaço chega até o chão.',
      'O oxigênio da base vem da água: uma máquina separa a água em oxigênio e hidrogênio. Cada vez que você produz oxigênio, gasta um pouco de água.'
    ],
    fases: { dia: 'Dia lunar ☀️', noite: 'Noite lunar 🌑' },
    unidade: 'Turno', passo: 'cada turno ≈ 3,7 dias da Terra'
  },
  marte: {
    titulo: 'Marte', icone: '🔴',
    resumo: 'Colônia em Marte, onde o dia (sol) dura cerca de 24,6 horas e há tempestades de poeira.',
    historia: [
      'Bem-vinda, bem-vindo à Colônia Marte Jr.! Sua equipe tem 4 astronautas.',
      'Um dia em Marte se chama "sol" e dura cerca de 24,6 horas, quase igual a um dia na Terra.',
      'Marte tem uma atmosfera fina, feita principalmente de gás carbônico (CO₂). Uma máquina pode tirar oxigênio desse ar, como o experimento MOXIE fez no jipe Perseverance.',
      'A poeira suja os painéis solares aos poucos, e às vezes vêm tempestades de poeira que escurecem o céu.',
      'Marte está muito longe: uma mensagem de rádio leva vários minutos para chegar à Terra. Por isso, a equipe precisa decidir sozinha muitas vezes.'
    ],
    fases: { dia: 'Sol ☀️', noite: 'Sol ☀️' },
    unidade: 'Sol', passo: 'cada turno = 1 sol (dia marciano)'
  }
};

SE.ACOES_TXT = {
  oxigenio: { nome: 'Produzir oxigênio', icone: '🫧', lua: '+22 oxigênio, −5 água (a máquina separa a água).', marte: '+22 oxigênio (a máquina usa o CO₂ do ar).', ciencia: 'oxigenioLua' },
  agua: { nome: 'Reciclar água', icone: '💧', lua: '+16 água recuperada.', marte: '+16 água recuperada.', ciencia: 'agua' },
  estufa: { nome: 'Cuidar da estufa', icone: '🌱', lua: '−4 água agora. Depois de 3 cuidados: +30 comida e +4 oxigênio.', marte: '−4 água agora. Depois de 3 cuidados: +30 comida e +4 oxigênio.', ciencia: 'estufa' },
  pesquisa: { nome: 'Pesquisa no laboratório', icone: '🔬', lua: '+2 ciência. Seguro, mas gasta bastante energia.', marte: '+2 ciência. Seguro, mas gasta bastante energia.', ciencia: 'ciencia' },
  eva: { nome: 'Caminhada lá fora', icone: '👩‍🚀', lua: '+4 ciência, +6 exposição à radiação.', marte: '+4 ciência, +6 exposição à radiação.', ciencia: 'radiacao' },
  manutencao: { nome: 'Manutenção', icone: '🔧', lua: 'Conserta o que estiver quebrado.', marte: 'Conserta e limpa a poeira dos painéis (lá fora: +3 exposição).', ciencia: 'poeira' },
  abrigo: { nome: 'Ir para o abrigo', icone: '🛡️', lua: 'Ninguém recebe radiação neste turno. Ninguém pode sair.', marte: 'Ninguém recebe radiação neste turno. Ninguém pode sair.', ciencia: 'abrigo' },
  contato: { nome: 'Falar com o Controle', icone: '📡', lua: 'Resposta quase na hora (≈1,3 s): +1 ciência.', marte: 'A resposta só chega no próximo turno: +1 ciência.', ciencia: 'comunicacao' }
};

SE.EVENTOS_TXT = {
  falhaO2: {
    titulo: 'O gerador de oxigênio fez um barulho estranho!', icone: '⚙️', ciencia: 'oxigenioLua',
    respostas: [
      { nome: 'Consertar agora', detalhe: '−8 energia e você perde 1 ação neste turno.' },
      { nome: 'Deixar para depois', detalhe: 'O gerador produz só metade do oxigênio até alguém fazer Manutenção.' }
    ]
  },
  vazamento: {
    titulo: 'Vazamento de água no reciclador!', icone: '💦', ciencia: 'agua',
    respostas: [
      { nome: 'Fechar o vazamento já', detalhe: '−6 energia e você perde 1 ação neste turno.' },
      { nome: 'Pôr um balde e seguir', detalhe: 'Perde 5 de água a cada turno até alguém fazer Manutenção.' }
    ]
  },
  paineis: {
    titulo: 'Poeira lunar cobriu parte dos painéis solares!', icone: '🌫️', ciencia: 'poeiraLua',
    respostas: [
      { nome: 'Sair para limpar agora', detalhe: '+5 exposição e você perde 1 ação neste turno.' },
      { nome: 'Esperar', detalhe: 'Os painéis geram metade da energia até alguém fazer Manutenção.' }
    ]
  },
  tempestade: {
    titulo: 'Tempestade de poeira chegando!', icone: '🌪️', ciencia: 'tempestade',
    respostas: [
      { nome: 'Ligar o modo economia', detalhe: 'Por 3 sóis: os painéis geram pouco, a base gasta menos energia, mas as luzes da estufa ficam desligadas.' },
      { nome: 'Manter tudo ligado', detalhe: 'Por 3 sóis: os painéis geram pouco e a base gasta energia normal.' }
    ]
  },
  estufa: {
    titulo: 'As plantas estão murchando: a bomba de água entupiu!', icone: '🥀', ciencia: 'estufa',
    respostas: [
      { nome: 'Consertar a bomba', detalhe: '−5 energia e −4 água.' },
      { nome: 'Deixar assim', detalhe: 'A estufa perde 1 etapa de crescimento.' }
    ]
  },
  solar: {
    titulo: 'Alerta de partículas solares!', icone: '☀️', ciencia: 'solar',
    respostas: [
      { nome: 'Todos para o abrigo', detalhe: 'Ninguém recebe radiação neste turno, mas você perde 1 ação e não pode sair.' },
      { nome: 'Continuar o trabalho', detalhe: '+12 exposição agora. Quem sair lá fora recebe o triplo.' }
    ]
  }
};

SE.FINAIS = {
  sucesso: { titulo: 'Missão cumprida!', icone: '🏆', texto: 'A tripulação ficou segura e a meta de ciência foi alcançada.' },
  semCiencia: { titulo: 'Tripulação segura, mas faltou ciência', icone: '🙂', texto: 'Todos sobreviveram, mas a missão não juntou ciência suficiente. Proteger a equipe gastou tempo e energia: isso também é uma escolha de engenharia.' },
  oxigenio: { titulo: 'O oxigênio acabou', icone: '🫧', texto: 'A tripulação precisou ser resgatada. Oxigênio é o recurso mais urgente: sem ele, o resto não importa.' },
  agua: { titulo: 'A água acabou', icone: '💧', texto: 'A tripulação precisou ser resgatada. A água serve para beber, para a estufa e, na Lua, para produzir oxigênio.' },
  comida: { titulo: 'A comida acabou', icone: '🥫', texto: 'A tripulação precisou ser resgatada. Plantar leva tempo: quem começa cedo colhe antes de faltar.' },
  exposicao: { titulo: 'Radiação demais', icone: '☢️', texto: 'A exposição acumulada passou do limite da missão e a equipe voltou para casa mais cedo.' }
};

SE.CONQUISTAS = {
  agricultor: { nome: 'Agricultor espacial', icone: '🌱', texto: 'Colheu alimentos na estufa.' },
  protetor: { nome: 'Protetor da tripulação', icone: '🛡️', texto: 'Levou todos ao abrigo em todos os alertas solares.' },
  cientista: { nome: 'Cientista', icone: '🔬', texto: 'Alcançou a meta de ciência.' },
  equilibrio: { nome: 'Engenheiro equilibrado', icone: '⚖️', texto: 'Nunca deixou oxigênio, água ou comida abaixo de 20.' },
  noiteLunar: { nome: 'Guardião da noite lunar', icone: '🌑', texto: 'Atravessou a noite lunar sem apagão.' },
  paciencia: { nome: 'Paciência marciana', icone: '📡', texto: 'Usou o rádio sabendo que a resposta demora.' },
  doseBaixa: { nome: 'Dose baixa', icone: '☢️', texto: 'Terminou com exposição abaixo de 50.' }
};

/* Explicações curtas. "tipo" diz se é fato documentado (com fonte) ou simplificação do jogo. */
SE.CIENCIA = {
  oxigenioLua: {
    titulo: 'De onde vem o oxigênio?',
    fato: 'Na Estação Espacial Internacional, o oxigênio é produzido separando a água em hidrogênio e oxigênio (eletrólise). Em Marte, o experimento MOXIE, do Perseverance, tirou oxigênio do gás carbônico do ar: produziu 122 gramas no total, mais ou menos o que um cachorro pequeno respira em 10 horas.',
    jogo: 'No jogo, na Lua o oxigênio gasta água; em Marte, usa o ar. As quantidades são inventadas para o jogo.',
    fontes: ['moxie', 'agua']
  },
  agua: {
    titulo: 'Água reciclada',
    fato: 'O sistema de suporte à vida da Estação Espacial consegue recuperar cerca de 98% da água, inclusive do suor e da urina dos astronautas.',
    jogo: 'No jogo, reciclar custa energia. Sem reciclar, a água acaba em poucos turnos.',
    fontes: ['agua']
  },
  estufa: {
    titulo: 'Plantas no espaço',
    fato: 'Na Estação Espacial, a horta Veggie cultiva plantas como alface sob luzes de LED. As plantas precisam de luz, água e cuidado.',
    jogo: 'No jogo, a estufa só dá comida depois de 3 cuidados. Investir agora gasta água e energia, mas garante comida depois.',
    fontes: ['veggie', 'osdr']
  },
  ciencia: {
    titulo: 'Por que fazer pesquisa?',
    fato: 'As missões vão à Lua e a Marte para aprender: estudar rochas, água congelada, clima e como o corpo humano reage ao espaço.',
    jogo: 'A meta de ciência obriga você a arriscar um pouco. Repetir a mesma tarefa no turno seguinte rende só metade: a equipe cansa.',
    fontes: ['artemis']
  },
  radiacao: {
    titulo: 'Radiação: hoje e somada',
    fato: 'A Lua quase não tem atmosfera e não tem campo magnético global, por isso a radiação do espaço chega ao solo. Marte também não tem campo magnético global hoje. O jipe Curiosity leva um instrumento (RAD) que mede a radiação na superfície de Marte.',
    jogo: 'O jogo mostra a "exposição acumulada": cada saída soma um pouco. Uma saída não faz mal na hora; o problema é somar demais ao longo da missão. Os números são do jogo, não doses reais.',
    fontes: ['luaClima', 'marteFatos', 'curiosity', 'radiacao']
  },
  abrigo: {
    titulo: 'Abrigo contra radiação',
    fato: 'Em eventos solares fortes, astronautas se protegem nas partes mais blindadas da nave ou da estação. Na missão Artemis I, o boneco "Comandante Moonikin Campos" viajou na cápsula Orion com sensores que mediram vibração, aceleração e radiação.',
    jogo: 'No abrigo ninguém recebe exposição naquele turno, mas também não dá para sair e trabalhar lá fora.',
    fontes: ['artemis1', 'radiacao']
  },
  poeira: {
    titulo: 'Poeira e painéis solares',
    fato: 'O jipe Opportunity parou de se comunicar em 2018, depois que uma tempestade de poeira cobriu Marte inteiro. A sonda InSight também encerrou a missão em 2022 com os painéis cobertos de poeira.',
    jogo: 'No jogo, os painéis de Marte perdem um pouco de energia a cada sol até alguém limpar.',
    fontes: ['opportunity', 'insight']
  },
  poeiraLua: {
    titulo: 'Poeira lunar',
    fato: 'O solo da Lua é coberto de poeira fina, chamada regolito. A Lua não tem vento, mas a poeira pode ser levantada por pessoas, veículos e foguetes.',
    jogo: 'No jogo, a poeira nos painéis corta metade da energia até a Manutenção.',
    fontes: ['luaFatos']
  },
  tempestade: {
    titulo: 'Tempestades de poeira em Marte',
    fato: 'Às vezes os ventos de Marte criam tempestades que cobrem boa parte do planeta, e a poeira pode levar meses para baixar. Menos luz chega aos painéis solares.',
    jogo: 'No jogo, a tempestade dura 3 sóis e a geração cai para cerca de um terço.',
    fontes: ['marteFatos', 'opportunity']
  },
  solar: {
    titulo: 'Eventos de partículas solares',
    fato: 'Às vezes o Sol lança partículas muito rápidas. O banco de dados DONKI, da NASA, registra esses eventos (chamados SEP) detectados por satélites como GOES, SOHO e STEREO.',
    jogo: 'Um evento visto perto da Terra NÃO é uma dose conhecida na Lua ou em Marte. Marte pode estar do outro lado do Sol. No jogo, o evento real só serve como alerta.',
    fontes: ['donki', 'climaEspacial', 'noaa']
  },
  comunicacao: {
    titulo: 'Atraso nas comunicações',
    fato: 'As ondas de rádio viajam na velocidade da luz, cerca de 300 mil km por segundo. A Lua está a uns 384 mil km: o sinal leva pouco mais de 1 segundo. Marte fica de dezenas a centenas de milhões de km, então o sinal leva vários minutos (de uns 3 até mais de 20, conforme a posição dos planetas).',
    jogo: 'No jogo, a resposta de Marte chega só no turno seguinte. É uma simplificação para mostrar que a equipe precisa ter autonomia.',
    fontes: ['comunicacao', 'marteFatos']
  },
  noite: {
    titulo: 'A noite lunar',
    fato: 'O ciclo de fases da Lua se repete a cada 29,5 dias, e o lado da Lua que está no escuro fica assim por cerca de duas semanas. Perto do equador, a temperatura cai para uns −133 °C à noite.',
    jogo: 'No jogo, a segunda metade da missão é noite: os painéis não geram nada e o aquecimento gasta mais energia.',
    fontes: ['luaFases', 'luaClima']
  }
};

/* Fontes com rastreabilidade (parte 8 do prompt). */
SE.FONTES = {
  donki: { nome: 'DONKI – Space Weather Database Of Notifications, Knowledge, Information', inst: 'NASA / Community Coordinated Modeling Center (CCMC)', link: 'https://ccmc.gsfc.nasa.gov/tools/DONKI/', tipo: 'Eventos de clima espacial: partículas solares (SEP), tempestades geomagnéticas (GST), ejeções de massa (CME).', formato: 'JSON pela API https://api.nasa.gov/DONKI/SEP?startDate=AAAA-MM-DD&endDate=AAAA-MM-DD&api_key=DEMO_KEY (intervalo máximo de 60 dias).', freq: 'Atualizado conforme os eventos acontecem.', auth: 'Chave gratuita do api.nasa.gov. A DEMO_KEY funciona com limite baixo de pedidos por hora.', uso: 'Modo "Desafio do Sol real": datas de eventos SEP observados viram alertas no jogo.', limites: 'Os eventos são detectados perto da Terra ou por sondas (GOES, SOHO, STEREO). Não indicam a dose na Lua ou em Marte. Entradas "MODEL" são previsões e foram ignoradas. Em 30/11/2026 o endpoint /DONKI/FLR da api.nasa.gov respondia 404; o /DONKI/SEP funcionava.', atrib: 'Dados: NASA CCMC DONKI.' },
  osdr: { nome: 'NASA Open Science Data Repository (OSDR)', inst: 'NASA', link: 'https://osdr.nasa.gov/bio/repo/', tipo: 'Experimentos de biologia espacial: plantas, micróbios, animais, radiação.', formato: 'Páginas de estudo e arquivos de dados para baixar.', freq: 'Novos estudos publicados ao longo do tempo.', auth: 'Não precisa para consultar.', uso: 'Base para as explicações sobre plantas e efeitos do espaço (futuro: fichas de experimentos reais).', limites: 'Cada experimento vale para suas condições; não vira regra geral de sobrevivência. Nenhum valor do OSDR foi usado diretamente nas regras.', atrib: 'NASA OSDR.' },
  veggie: { nome: 'Growing Plants in Space (Veggie)', inst: 'NASA', link: 'https://www.nasa.gov/exploration-research-and-technology/growing-plants-in-space/', tipo: 'Texto de divulgação.', formato: 'Página web.', freq: '—', auth: 'Não.', uso: 'Explicação da estufa.', limites: 'Plantas na Estação crescem em microgravidade, diferente da Lua e de Marte.', atrib: 'NASA.' },
  moxie: { nome: 'MOXIE completa a missão em Marte', inst: 'NASA / JPL', link: 'https://www.nasa.gov/missions/mars-2020-perseverance/perseverance-rover/nasas-oxygen-generating-experiment-moxie-completes-mars-mission/', tipo: 'Notícia oficial.', formato: 'Página web.', freq: '—', auth: 'Não.', uso: 'Explicação de como produzir oxigênio do CO₂ de Marte (122 g no total).', limites: 'O MOXIE foi um teste pequeno; uma base real precisaria de máquinas bem maiores.', atrib: 'NASA/JPL-Caltech.' },
  agua: { nome: 'Marco de 98% de recuperação de água na Estação Espacial', inst: 'NASA', link: 'https://www.nasa.gov/missions/station/iss-research/nasa-achieves-water-recovery-milestone-on-international-space-station/', tipo: 'Notícia oficial.', formato: 'Página web.', freq: '—', auth: 'Não.', uso: 'Explicação da reciclagem de água e do oxigênio por eletrólise.', limites: 'Valor da Estação Espacial; uma base lunar ou marciana pode ser diferente.', atrib: 'NASA.' },
  luaFatos: { nome: 'Moon Facts', inst: 'NASA Science', link: 'https://science.nasa.gov/moon/facts/', tipo: 'Fatos sobre a Lua.', formato: 'Página web.', freq: '—', auth: 'Não.', uso: 'Atmosfera muito fina, poeira, ambiente.', limites: '—', atrib: 'NASA.' },
  luaClima: { nome: 'Weather on the Moon', inst: 'NASA Science', link: 'https://science.nasa.gov/moon/weather-on-the-moon/', tipo: 'Temperaturas e radiação na Lua.', formato: 'Página web.', freq: '—', auth: 'Não.', uso: 'Noite fria (≈ −133 °C no equador) e radiação chegando ao solo.', limites: '—', atrib: 'NASA.' },
  luaFases: { nome: 'Moon Phases', inst: 'NASA Science', link: 'https://science.nasa.gov/moon/moon-phases/', tipo: 'Fases e dia/noite da Lua.', formato: 'Página web.', freq: '—', auth: 'Não.', uso: 'Ciclo de 29,5 dias: metade dia, metade noite.', limites: 'Nos polos, alguns pontos altos ficam iluminados por mais tempo; o jogo usa o caso comum.', atrib: 'NASA.' },
  marteFatos: { nome: 'Mars Facts', inst: 'NASA Science', link: 'https://science.nasa.gov/mars/facts/', tipo: 'Fatos sobre Marte.', formato: 'Página web.', freq: '—', auth: 'Não.', uso: 'Dia de 24,6 h, tempestades de poeira, sem campo magnético global.', limites: '—', atrib: 'NASA.' },
  curiosity: { nome: 'Curiosity – instrumentos científicos (RAD e REMS)', inst: 'NASA / JPL', link: 'https://science.nasa.gov/mission/msl-curiosity/science-instruments/', tipo: 'RAD mede radiação; REMS mede o clima.', formato: 'Página web; os dados ficam no Planetary Data System (PDS).', freq: 'Missão ativa.', auth: 'Não.', uso: 'Explicação de que a radiação em Marte é medida de verdade.', limites: 'Os números de RAD não foram usados no jogo (pendente de verificação para uma versão futura).', atrib: 'NASA/JPL-Caltech.' },
  opportunity: { nome: 'Opportunity', inst: 'NASA / JPL', link: 'https://science.nasa.gov/mission/mer-opportunity/', tipo: 'Página da missão.', formato: 'Página web.', freq: 'Missão encerrada.', auth: 'Não.', uso: 'Tempestade de poeira de 2018 e queda de energia.', limites: '—', atrib: 'NASA/JPL-Caltech.' },
  insight: { nome: 'InSight', inst: 'NASA / JPL', link: 'https://science.nasa.gov/mission/insight/', tipo: 'Página da missão (tinha estação meteorológica).', formato: 'Página web.', freq: 'Missão encerrada em 2022.', auth: 'Não.', uso: 'Poeira nos painéis solares.', limites: 'Os dados de clima da InSight não são atualizados desde o fim da missão.', atrib: 'NASA/JPL-Caltech.' },
  artemis: { nome: 'Artemis', inst: 'NASA', link: 'https://www.nasa.gov/humans-in-space/artemis/', tipo: 'Programa de volta à Lua.', formato: 'Página web.', freq: 'Programa ativo.', auth: 'Não.', uso: 'Contexto da base lunar.', limites: 'A base do jogo é imaginária.', atrib: 'NASA.' },
  artemis1: { nome: 'Artemis I', inst: 'NASA', link: 'https://www.nasa.gov/mission/artemis-i/', tipo: 'Página da missão.', formato: 'Página web.', freq: 'Missão concluída (2022).', auth: 'Não.', uso: 'Boneco com sensores (Moonikin Campos) mediu radiação dentro da Orion.', limites: '—', atrib: 'NASA.' },
  radiacao: { nome: 'Space Radiation (Human Research Program)', inst: 'NASA', link: 'https://www.nasa.gov/directorates/esdmd/hhp/space-radiation/', tipo: 'Explicação sobre radiação espacial e saúde.', formato: 'Página web.', freq: '—', auth: 'Não.', uso: 'Ideia de exposição acumulada.', limites: 'O jogo não calcula dose nem risco à saúde.', atrib: 'NASA.' },
  climaEspacial: { nome: 'Space Weather', inst: 'NASA Science', link: 'https://science.nasa.gov/heliophysics/focus-areas/space-weather/', tipo: 'Explicação sobre clima espacial.', formato: 'Página web.', freq: '—', auth: 'Não.', uso: 'Explicação dos alertas solares.', limites: '—', atrib: 'NASA.' },
  noaa: { nome: 'Solar Radiation Storm', inst: 'NOAA Space Weather Prediction Center (não é NASA)', link: 'https://www.swpc.noaa.gov/phenomena/solar-radiation-storm', tipo: 'Explicação de tempestades de radiação solar.', formato: 'Página web.', freq: '—', auth: 'Não.', uso: 'Contexto do alerta solar.', limites: 'Fonte complementar, não da NASA.', atrib: 'NOAA SWPC.' },
  comunicacao: { nome: 'Basics of Space Flight – Telecommunications', inst: 'NASA / JPL', link: 'https://science.nasa.gov/learn/basics-of-space-flight/chapter10-1/', tipo: 'Como funciona a comunicação com sondas.', formato: 'Página web.', freq: '—', auth: 'Não.', uso: 'Atraso de comunicação pela velocidade da luz.', limites: 'A faixa de 3 a mais de 20 minutos para Marte é um cálculo aproximado (distância ÷ velocidade da luz) e deve ser conferida antes de citar como número exato.', atrib: 'NASA/JPL-Caltech.' }
};

/* Perguntas do teste rápido (antes e depois). Medem a relação recurso → consequência. */
SE.QUIZ = [
  { p: 'Na Lua, por que guardar energia na bateria durante o dia?', o: ['Porque a noite lunar dura cerca de duas semanas e os painéis não geram nada', 'Porque a bateria fica mais bonita cheia', 'Porque de noite a base não gasta energia'], c: 0 },
  { p: 'Começar a estufa cedo ajuda porque…', o: ['As plantas dão comida na hora', 'Gasta água e energia agora, mas dá comida e oxigênio depois', 'Plantas não precisam de água no espaço'], c: 1 },
  { p: 'Uma caminhada lá fora durante um alerta solar…', o: ['Não muda nada', 'Diminui a radiação', 'Soma muito mais exposição à radiação'], c: 2 },
  { p: 'Por que a equipe em Marte precisa decidir sozinha muitas vezes?', o: ['Porque a mensagem de rádio leva vários minutos para ir e voltar', 'Porque Marte não tem rádio', 'Porque o Controle não gosta de responder'], c: 0 },
  { p: 'Na Lua, produzir oxigênio separando a água…', o: ['Não gasta nada', 'Gasta água e energia', 'Produz água'], c: 1 }
];

SE.ASSISTENTE = 'Lia';
