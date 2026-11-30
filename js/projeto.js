/* Conteúdo da análise do projeto (partes 1 a 14 do prompt). */
window.SE = window.SE || {};

SE.PROJETO = {
  nome: 'Base Segura: Academia de Jovens Astronautas',
  frase30: 'Base Segura é um simulador no navegador em que crianças de 7 a 12 anos comandam uma base na Lua ou em Marte. A cada turno elas escolhem só duas tarefas, e cada escolha tem custo: guardar energia para a noite lunar, plantar agora para comer depois, ir ao abrigo quando um alerta solar real do NASA DONKI aparece. No fim, um relatório mostra quais decisões salvaram — ou complicaram — a missão.',

  dificuldades: [
    { t: 'Consequências sem medo', d: 'Mostrar que decisões têm custo e risco (inclusive falhar a missão) sem assustar crianças de 7 anos. Resposta: falha vira "resgate da tripulação" e sempre vem com explicação e "tente de novo".' },
    { t: 'Ciência certa e simples ao mesmo tempo', d: 'Os números reais (doses de radiação, consumo de oxigênio) são complexos e variam. Resposta: o jogo usa uma escala didática de 0 a 100 e diz em cada explicação o que é fato documentado e o que é simplificação.' },
    { t: 'Dados reais que não enganem', d: 'Um evento solar visto perto da Terra não é uma dose conhecida na Lua ou em Marte. Resposta: o DONKI só dispara o alerta; o jogo explica a limitação toda vez.' }
  ],

  resumo: 'O desafio "Crie um Simulador de Treinamento de Missões para Jovens Astronautas" (NASA Space Apps Challenge 2026) pede um jogo em que crianças de 7 a 12 anos administrem uma base na Lua ou em Marte com recursos limitados, riscos ambientais e necessidades humanas. O problema central: as ferramentas educativas atuais ou eliminam as consequências das decisões, ou usam explicações técnicas difíceis demais. A solução precisa ensinar que engenharia é escolher entre benefícios, custos e riscos que aparecem ao longo do tempo.',

  propostas: [
    { id: 1, nome: 'Academia de Sobrevivência Lunar', slogan: 'Guarde o Sol para atravessar a noite.', conceito: 'Manter uma base no polo sul da Lua durante um ciclo de dia e noite, com oxigênio, energia e proteção contra radiação ligados entre si.', problema: 'Crianças não percebem que energia de hoje é sobrevivência amanhã.', publico: '7–12 anos, sala de aula ou em casa.', objetivo: 'Relacionar energia solar, bateria, oxigênio feito da água e radiação.', inicio: 'Escolhe a missão, ouve a astronauta Lia e vê o painel da base.', missao: 'Sobreviver 8 turnos (≈ 29,5 dias da Terra) e juntar ciência.', decisoes: 'Duas tarefas por turno: produzir oxigênio, reciclar água, cuidar da estufa, pesquisar, sair, consertar, abrigar, falar com a Terra.', recursos: 'Energia, oxigênio, água, comida, exposição, ciência.', interacao: 'Oxigênio gasta água; tudo gasta energia; sair dá ciência e soma exposição.', eventos: 'Falha no gerador, vazamento, poeira nos painéis, praga na estufa, alerta solar.', futuro: 'Bateria vazia na noite = apagão; estufa iniciada cedo = comida no fim.', fim: 'Sucesso, "segura mas sem ciência" ou resgate (oxigênio, água, comida ou radiação).', repetir: 'Mesma semente para repetir o cenário e comparar estratégias.', diferencial: 'A noite lunar real (≈ 2 semanas) vira a principal mecânica.', criativo: 'O "relógio da noite": a base escurece e o aquecimento consome mais.', cienciaReal: 'Ciclo lunar, eletrólise da água, ausência de atmosfera e campo magnético.', curiosidade: 'Ver a base apagar à noite e perceber o porquê.', atrativo: 'Partida de 3 minutos com começo, meio e fim.', complexidade: 'Baixa', tecnologias: 'HTML, CSS, JavaScript', apis: 'Nenhuma obrigatória', ia: 'Não', tempo: '12–16 h', dificuldadesTec: 'Equilibrar números para não haver estratégia única.', simplificar: 'Turnos em vez de tempo real; escala 0–100.', notas: [4, 5, 4, 5, 4, 5, 3, 4, 5, 4] },
    { id: 2, nome: 'Desafio da Colônia Marciana', slogan: 'Plante hoje, respire amanhã.', conceito: 'Gerenciar uma colônia em Marte com estufa, painéis solares, poeira e tempestades.', problema: 'Planejamento de longo prazo é abstrato para crianças.', publico: '9–12 anos.', objetivo: 'Entender investimento: gastar agora para ganhar depois.', inicio: 'Pouso e montagem dos módulos.', missao: 'Chegar ao sol 30 com a colônia autossuficiente.', decisoes: 'Construir, plantar, limpar painéis, racionar.', recursos: 'Energia, oxigênio (do CO₂), água, comida, poeira.', interacao: 'Poeira reduz energia; menos energia, menos estufa.', eventos: 'Tempestade de poeira, falha de equipamento, colheita ruim.', futuro: 'Construções erradas cedo travam o fim do jogo.', fim: 'Colônia autossuficiente ou evacuação.', repetir: 'Mapas diferentes.', diferencial: 'Construção de base + economia de recursos.', criativo: 'Tempestade que cobre a tela aos poucos.', cienciaReal: 'MOXIE, tempestades (Opportunity 2018), sol de 24,6 h.', curiosidade: 'Construir a própria colônia.', atrativo: 'Visual da tempestade.', complexidade: 'Média', tecnologias: 'Phaser ou Canvas, JavaScript', apis: 'Opcional', ia: 'Não', tempo: '24–30 h', dificuldadesTec: 'Sistema de construção e mapa.', simplificar: 'Módulos fixos em vez de construção livre.', notas: [4, 4, 4, 3, 5, 4, 3, 3, 4, 5] },
    { id: 3, nome: 'Controle de Missão Júnior', slogan: 'O Sol mandou um alerta. E agora?', conceito: 'O jogador está no centro de controle e decide como proteger astronautas usando eventos solares reais do DONKI.', problema: 'Clima espacial é invisível e desconhecido para crianças.', publico: '9–12 anos.', objetivo: 'Interpretar alertas e agir com antecedência.', inicio: 'Escolhe uma data real de atividade solar.', missao: 'Manter a tripulação segura durante a semana escolhida.', decisoes: 'Mandar ao abrigo, adiar caminhada, continuar trabalho.', recursos: 'Exposição, tempo de trabalho, ciência.', interacao: 'Proteger demais atrasa a missão; arriscar soma exposição.', eventos: 'SEP reais, falhas de comunicação.', futuro: 'Exposição acumulada limita as próximas saídas.', fim: 'Semana concluída com ou sem metas.', repetir: 'Outras datas reais.', diferencial: 'Dados reais e atuais da NASA.', criativo: 'Linha do tempo do Sol com eventos de verdade.', cienciaReal: 'DONKI SEP (GOES, SOHO, STEREO).', curiosidade: '"Isso aconteceu de verdade?"', atrativo: 'Puxar dados ao vivo na frente dos avaliadores.', complexidade: 'Média', tecnologias: 'JavaScript, fetch, JSON', apis: 'api.nasa.gov DONKI', ia: 'Não', tempo: '16–20 h', dificuldadesTec: 'Limite de pedidos da DEMO_KEY; API fora do ar.', simplificar: 'Cópia local dos eventos.', notas: [4, 4, 4, 4, 3, 4, 5, 4, 5, 4] },
    { id: 4, nome: 'Alerta Solar!', slogan: 'Corra para o abrigo!', conceito: 'Jogo rápido de reação a emergências solares com dados do DONKI.', problema: 'Diferença entre risco imediato e exposição acumulada.', publico: '7–10 anos.', objetivo: 'Reconhecer alertas e saber o que fazer.', inicio: 'Astronautas trabalhando lá fora.', missao: 'Trazer todos para dentro a tempo.', decisoes: 'Quem volta primeiro, qual tarefa abandonar.', recursos: 'Tempo, exposição.', interacao: 'Tarefa abandonada atrasa a missão.', eventos: 'Alertas solares reais.', futuro: 'Exposição acumulada.', fim: 'Fim do dia.', repetir: 'Novas rodadas.', diferencial: 'Muito rápido de aprender.', criativo: 'Sirene visual sem som assustador.', cienciaReal: 'DONKI SEP.', curiosidade: 'Ação.', atrativo: 'Partida de 1 minuto.', complexidade: 'Baixa', tecnologias: 'JavaScript', apis: 'DONKI', ia: 'Não', tempo: '10 h', dificuldadesTec: 'Evitar recompensar só velocidade.', simplificar: '—', notas: [3, 3, 3, 5, 4, 2, 4, 3, 4, 2] },
    { id: 5, nome: 'Trilha dos Cadetes', slogan: 'Uma missão de cada vez.', conceito: 'Sequência de missões curtas que liberam novos sistemas aos poucos.', problema: 'Muita informação de uma vez afasta iniciantes.', publico: '7–12 anos.', objetivo: 'Aprender um sistema por missão.', inicio: 'Missão 1 só com oxigênio.', missao: '6 missões progressivas.', decisoes: 'Crescem a cada fase.', recursos: 'Liberados aos poucos.', interacao: 'Cada fase junta um recurso novo.', eventos: 'Um tipo novo por fase.', futuro: 'Medalhas liberam desafios opcionais.', fim: 'Formatura de cadete.', repetir: 'Rejogar fases.', diferencial: 'Curva de aprendizado bem desenhada.', criativo: 'Carteirinha de cadete.', cienciaReal: 'Mistura dos temas.', curiosidade: 'Progressão.', atrativo: 'Mostra evolução.', complexidade: 'Média', tecnologias: 'JavaScript', apis: 'Opcional', ia: 'Não', tempo: '30 h+', dificuldadesTec: 'Muito conteúdo para 48 h.', simplificar: '3 fases.', notas: [3, 5, 4, 3, 4, 4, 2, 4, 3, 5] },
    { id: 6, nome: 'Horta Além da Terra', slogan: 'Alface lunar, quem diria?', conceito: 'Simulador de estufa espacial: luz, água, energia e tempo de crescimento.', problema: 'Produzir comida longe da Terra.', publico: '8–12 anos.', objetivo: 'Entender necessidades das plantas.', inicio: 'Escolhe sementes.', missao: 'Alimentar a tripulação por 30 dias.', decisoes: 'Quanta luz, água e espaço.', recursos: 'Luz/energia, água, comida.', interacao: 'Mais luz = mais energia gasta.', eventos: 'Praga, falha de LED.', futuro: 'Colheitas demoram.', fim: 'Estoque de comida.', repetir: 'Outras plantas.', diferencial: 'Foco em biologia.', criativo: 'Plantas crescendo na tela.', cienciaReal: 'Veggie, OSDR.', curiosidade: 'Plantar.', atrativo: 'Visual bonito.', complexidade: 'Baixa', tecnologias: 'JavaScript', apis: 'Não', ia: 'Não', tempo: '14 h', dificuldadesTec: 'Não confundir resultados da Estação com Lua/Marte.', simplificar: 'Uma planta.', notas: [4, 4, 4, 4, 4, 3, 3, 4, 3, 3] },
    { id: 7, nome: 'Diário da Comandante', slogan: 'Cada escolha muda a história.', conceito: 'Narrativa ramificada em que as decisões mudam o rumo da missão.', problema: 'Crianças lembram histórias melhor que tabelas.', publico: '8–12 anos.', objetivo: 'Ligar decisões a consequências na história.', inicio: 'Carta da comandante.', missao: 'Chegar ao fim do diário.', decisoes: 'Escolhas em cada capítulo.', recursos: 'Poucos, escondidos na narrativa.', interacao: 'Fraca entre recursos.', eventos: 'Escritos à mão.', futuro: 'Ramos da história.', fim: '4 finais.', repetir: 'Outros finais.', diferencial: 'Emoção.', criativo: 'Ilustrações.', cienciaReal: 'Baixa.', curiosidade: 'História.', atrativo: 'Leitura.', complexidade: 'Baixa', tecnologias: 'HTML', apis: 'Não', ia: 'Opcional', tempo: '12 h', dificuldadesTec: 'Escrever muito texto.', simplificar: 'Menos ramos.', notas: [4, 3, 2, 4, 3, 2, 1, 3, 3, 3] },
    { id: 8, nome: 'Tripulação em Equipe', slogan: 'Ninguém sobrevive sozinho.', conceito: 'Jogo cooperativo em que cada criança cuida de um sistema (energia, vida, ciência).', problema: 'Cooperação é essencial no espaço.', publico: 'Grupos de 3–4 crianças.', objetivo: 'Negociar recursos.', inicio: 'Cada um escolhe um papel.', missao: 'Sobreviver juntos.', decisoes: 'Quem recebe energia.', recursos: 'Compartilhados.', interacao: 'Forte, entre jogadores.', eventos: 'Emergências que pedem acordo.', futuro: 'Brigas atrasam.', fim: 'Equipe.', repetir: 'Trocar papéis.', diferencial: 'Social.', criativo: 'Papéis.', cienciaReal: 'Média.', curiosidade: 'Jogar com amigos.', atrativo: 'Difícil de mostrar.', complexidade: 'Alta', tecnologias: 'WebSockets, Node.js', apis: 'Não', ia: 'Não', tempo: '36 h+', dificuldadesTec: 'Sincronizar jogadores.', simplificar: 'Mesmo computador, turnos.', notas: [5, 4, 3, 2, 5, 4, 2, 3, 2, 4] },
    { id: 9, nome: 'Exploradores de Crateras', slogan: 'Até onde dá para ir?', conceito: 'Explorar um mapa lunar com um jipe, gerenciando bateria e radiação.', problema: 'Exploração exige planejamento de volta.', publico: '9–12 anos.', objetivo: 'Planejar rotas.', inicio: 'Jipe carregado.', missao: 'Coletar amostras e voltar.', decisoes: 'Rota, paradas.', recursos: 'Bateria, exposição.', interacao: 'Média.', eventos: 'Sombra permanente, pedras.', futuro: 'Bateria baixa longe da base.', fim: 'Volta ou resgate.', repetir: 'Mapas.', diferencial: 'Mapa.', criativo: 'Crateras de sombra eterna.', cienciaReal: 'Polo sul lunar.', curiosidade: 'Explorar.', atrativo: 'Visual.', complexidade: 'Média', tecnologias: 'Canvas', apis: 'Opcional (mapas LRO)', ia: 'Não', tempo: '24 h', dificuldadesTec: 'Mapa e movimentação.', simplificar: 'Grade simples.', notas: [4, 3, 3, 3, 4, 3, 3, 3, 4, 4] },
    { id: 10, nome: 'Lia, a Astronauta Assistente', slogan: 'Pergunte à Lia.', conceito: 'Simulador com assistente de IA generativa que explica conceitos e conversa com a criança.', problema: 'Dúvidas na hora.', publico: '9–12 anos.', objetivo: 'Explicações sob demanda.', inicio: 'Conversa.', missao: 'Igual à 1.', decisoes: 'Igual à 1.', recursos: 'Igual à 1.', interacao: 'Igual à 1.', eventos: 'Igual à 1.', futuro: 'Igual à 1.', fim: 'Igual à 1.', repetir: 'Igual à 1.', diferencial: 'Conversa livre.', criativo: 'Personagem.', cienciaReal: 'Risco de erro da IA.', curiosidade: 'Falar com uma IA.', atrativo: 'Alto, mas arriscado.', complexidade: 'Alta', tecnologias: 'Backend + modelo de linguagem', apis: 'API de IA paga', ia: 'Sim', tempo: '30 h+', dificuldadesTec: 'Privacidade infantil, custo, erros científicos.', simplificar: 'Dicas fixas por regra (o que este protótipo faz).', notas: [4, 3, 2, 2, 4, 3, 2, 3, 4, 4] }
  ],

  criterios: [
    { nome: 'Criatividade', peso: 10 },
    { nome: 'Qualidade educativa', peso: 15 },
    { nome: 'Precisão científica', peso: 12 },
    { nome: 'Facilidade de implementação', peso: 12 },
    { nome: 'Potencial de engajamento', peso: 10 },
    { nome: 'Qualidade das decisões de engenharia', peso: 12 },
    { nome: 'Integração com dados da NASA', peso: 8 },
    { nome: 'Acessibilidade', peso: 7 },
    { nome: 'Potencial de demonstração', peso: 9 },
    { nome: 'Possibilidade de expansão', peso: 5 }
  ],

  justificativas: {
    1: 'Mecânica simples e muito ligada à ciência real (noite lunar); cabe em 48 h; dados da NASA entram como fontes, não como API.',
    2: 'Ótima interação entre recursos, mas construção de base pesa no prazo.',
    3: 'Melhor uso de dados reais; sozinho tem poucas decisões de engenharia.',
    4: 'Fácil, mas tende a recompensar velocidade — o prompt pede para evitar.',
    5: 'Excelente pedagogia, porém conteúdo demais para um hackathon.',
    6: 'Bom foco em biologia, mas só um sistema.',
    7: 'Envolvente, mas fraca em ciência e em recursos.',
    8: 'Muito engajante, mas multijogador é arriscado em 48 h e difícil de demonstrar.',
    9: 'Divertido; mapa e movimentação consomem tempo.',
    10: 'IA generativa traz custo, riscos de erro e de privacidade para crianças.'
  },

  top3: [
    { id: 1, fortes: 'Três recursos interdependentes, noite lunar como mecânica, simples de construir.', limites: 'Integração com dados é indireta.', riscos: 'Ficar repetitivo — resolvido com eventos e penalidade por repetição.' },
    { id: 3, fortes: 'Eventos solares reais do DONKI.', limites: 'Dados são de perto da Terra.', riscos: 'API fora do ar ou limite da DEMO_KEY — resolvido com cópia local.' },
    { id: 2, fortes: 'Tempestade de poeira, oxigênio do CO₂ e atraso de rádio diferenciam Marte da Lua.', limites: 'Construção livre não cabe em 48 h.', riscos: 'Confundir fenômenos de Marte com os da Lua — resolvido com textos separados por cenário.' }
  ],

  recomendacao: 'A proposta final junta o núcleo da Academia de Sobrevivência Lunar (maior nota) com dois elementos das outras finalistas: Marte como segundo cenário (proposta 2, só com módulos fixos) e o modo "Desafio do Sol real" com eventos do DONKI (proposta 3). Assim mantemos a facilidade de implementação da proposta 1 e ganhamos integração com dados reais e comparação Lua × Marte, sem escolher a proposta mais complexa nem depender de IA generativa. A astronauta Lia existe, mas dá dicas fixas por regras — funciona sem internet e sem coletar dados.',

  mvp: {
    essenciais: ['Uma missão jogável na Lua (8 turnos)', 'Três recursos principais: energia, suporte à vida (oxigênio, água, comida) e proteção contra radiação', '8 decisões diferentes por turno (duas por vez)', '6 tipos de eventos com 2 respostas cada', 'Consequências visíveis (barras, base que escurece, resumo do turno)', 'Fontes da NASA citadas em cada explicação', 'Sucesso, falha e "segura sem ciência"', 'Relatório de aprendizado no fim'],
    desejaveis: ['Cenário de Marte com atraso de rádio e tempestade', 'Eventos reais do DONKI', 'Teste rápido antes e depois', 'Conquistas educativas', 'Comparação entre partidas', 'Leitura em voz alta e alto contraste'],
    futuras: ['Missões progressivas com novos sistemas', 'Modo cooperativo na mesma tela', 'Dados de radiação do RAD/Curiosity para comparar Lua e Marte', 'Fichas de experimentos do OSDR', 'Versão em inglês e espanhol', 'Painel para professores'],
    escopo: 'Regra de ouro: nada entra antes de o essencial estar jogável do começo ao fim. Cada ideia nova vai para "futuras" até o turno 36 h estar fechado.'
  },

  cronograma: [
    { h: '0–4 h', etapa: 'Planejamento', itens: 'Definir proposta, mecânica de 2 ações por turno, fontes da NASA e lista do MVP.', entrega: 'Documento de 1 página e esboço das telas.' },
    { h: '4–10 h', etapa: 'Desenvolvimento', itens: 'Motor da simulação (regras puras em JavaScript) e testes automáticos.', entrega: 'Partida jogável no terminal/testes.' },
    { h: '10–20 h', etapa: 'Desenvolvimento', itens: 'Interface: telas, painel da base, cartas de decisão, alertas.', entrega: 'Missão lunar jogável no navegador.' },
    { h: '20–26 h', etapa: 'Desenvolvimento', itens: 'Cenário de Marte e integração DONKI com cópia local.', entrega: 'Dois cenários + modo desafio.' },
    { h: '26–28 h', etapa: 'Pausa', itens: 'Dormir. Sério.', entrega: '—' },
    { h: '28–36 h', etapa: 'Testes', itens: 'Simular milhares de partidas para achar estratégias únicas; teste com 2–3 crianças; revisão científica dos textos.', entrega: 'Regras equilibradas e textos revisados.' },
    { h: '36–42 h', etapa: 'Apresentação', itens: 'Relatório de aprendizado, acessibilidade, documentação das fontes, publicação no GitHub Pages.', entrega: 'Site público.' },
    { h: '42–46 h', etapa: 'Apresentação', itens: 'Pitch, roteiro da demonstração e gravação do vídeo.', entrega: 'Vídeo e slides.' },
    { h: '46–48 h', etapa: 'Margem', itens: 'Imprevistos e envio.', entrega: 'Projeto enviado.' }
  ],

  objetivos: [
    'Explicar por que a base lunar precisa guardar energia antes da noite (pergunta 1 do teste).',
    'Identificar que a estufa é um investimento: custo agora, benefício depois (pergunta 2 e colheita no relatório).',
    'Diferenciar risco imediato (alerta solar) de exposição acumulada (pergunta 3 e uso do abrigo nos alertas).',
    'Explicar por que o atraso de rádio exige autonomia em Marte (pergunta 4).',
    'Relacionar oxigênio e água na Lua (pergunta 5).',
    'Testar pelo menos duas estratégias diferentes e comparar os resultados (histórico de partidas).'
  ],

  indicadores: [
    { nome: 'Percentual que conclui uma missão', como: 'Contar finais "sucesso" e "segura sem ciência" sobre partidas iniciadas (histórico local do navegador em cada teste).' },
    { nome: 'Identificar consequências', como: 'No relatório, a criança escolhe qual decisão mais ajudou; comparar com a decisão calculada pelo jogo.' },
    { nome: 'Evolução do conhecimento', como: 'Teste rápido de 5 perguntas antes e depois da missão.' },
    { nome: 'Estratégias experimentadas', como: 'Número de combinações de ações diferentes no histórico.' },
    { nome: 'Clareza da interface', como: 'Observar se a criança encontra "Confirmar turno" sem ajuda; anotar dúvidas.' },
    { nome: 'Facilidade de compreensão', como: 'Pedir que a criança explique com as próprias palavras um alerta.' },
    { nome: 'Interesse em repetir', como: 'Contar quem aperta "Jogar de novo" sem ser pedido.' }
  ],

  pitch: [
    { t: 'Problema (20 s)', d: 'Crianças raramente experimentam os desafios reais de viver fora da Terra, e os jogos educativos ou tiram as consequências, ou complicam demais.' },
    { t: 'Público (10 s)', d: 'Crianças de 7 a 12 anos, em sala de aula ou em casa, num computador ou tablet.' },
    { t: 'Solução (20 s)', d: 'Base Segura: um simulador no navegador em que a criança comanda uma base na Lua ou em Marte.' },
    { t: 'Funcionamento (30 s)', d: 'Cada turno, só duas tarefas. Tudo custa energia. Na Lua a noite dura duas semanas; em Marte a poeira apaga os painéis e o rádio demora.' },
    { t: 'Uma decisão importante (30 s)', d: 'Turno 4, último dia antes da noite lunar: fazer pesquisa e ganhar ciência, ou encher a bateria e produzir oxigênio? Mostrar as duas escolhas ao vivo.' },
    { t: 'Dados da NASA (20 s)', d: 'No modo desafio, eventos de partículas solares reais do DONKI viram alertas. O jogo explica que esses eventos foram medidos perto da Terra.' },
    { t: 'Diferencial educativo (20 s)', d: 'Não existe estratégia única: testamos milhares de partidas simuladas e nenhuma dupla fixa de ações vence a missão completa.' },
    { t: 'Tecnologias (10 s)', d: 'HTML, CSS e JavaScript puro, publicado de graça no GitHub Pages, funciona sem login e sem servidor.' },
    { t: 'Resultados esperados (10 s)', d: 'Medir com o teste rápido antes e depois — ainda sem resultados com crianças.' },
    { t: 'Futuro (10 s)', d: 'Missões progressivas, dados de radiação do Curiosity, modo cooperativo e versão em inglês.' }
  ],

  riscos: [
    { r: 'Números do jogo confundidos com medições reais', m: 'Aviso "parâmetro didático" em todas as telas de explicação.' },
    { r: 'API DONKI fora do ar ou limite da DEMO_KEY', m: 'Cópia local de eventos reais (maio a agosto de 2024).' },
    { r: 'Endpoint /DONKI/FLR (erupções) devolvia erro 404 em 30/11/2026', m: 'Usamos só /DONKI/SEP, que funcionava.' },
    { r: 'Crianças menores com dificuldade de leitura', m: 'Ícones, frases curtas e botão "Ouvir" com a voz do navegador.' },
    { r: 'Equilíbrio do jogo', m: 'Testes automáticos que simulam centenas de partidas.' },
    { r: 'Não testado ainda com crianças', m: 'Planejar sessão com 3–5 crianças e o roteiro de indicadores acima.' }
  ],

  checklist: [
    { item: 'Missão lunar jogável', s: 'feito' },
    { item: 'Missão marciana jogável', s: 'feito' },
    { item: '10 telas do prompt (inicial → relatório)', s: 'feito' },
    { item: 'Modo desafio com DONKI (ao vivo + cópia local)', s: 'feito' },
    { item: 'Explicações com fontes e aviso de simplificação', s: 'feito' },
    { item: 'Testes automáticos do motor e do equilíbrio', s: 'feito' },
    { item: 'Acessibilidade: teclado, contraste, texto maior, menos movimento, ouvir', s: 'feito' },
    { item: 'Publicação no GitHub Pages', s: 'planejado' },
    { item: 'Teste com crianças', s: 'planejado' },
    { item: 'Vídeo de demonstração', s: 'planejado' },
    { item: 'Dados do RAD/Curiosity', s: 'futuro' },
    { item: 'Missões progressivas e cooperativo', s: 'futuro' },
    { item: 'Versão em inglês', s: 'futuro' }
  ]
};

SE.pontuacao = function (p) {
  return Math.round(SE.PROJETO.criterios.reduce(function (s, c, i) { return s + p.notas[i] * c.peso; }, 0) / 5);
};
