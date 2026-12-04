# Base Segura: Academia de Jovens Astronautas

**Jogue agora:** https://monica1602.github.io/Simulador-Espacial/

**Apresentação em slides:** [PDF](apresentacao/Base-Segura-apresentacao.pdf) (abre no navegador) · [PowerPoint](apresentacao/Base-Segura-apresentacao.pptx) (editável)

**Vídeo narrado (2 min 56 s):** [assistir no navegador](https://cdn.jsdelivr.net/gh/monica1602/Simulador-Espacial@main/apresentacao/Base-Segura-video.mp4) · [arquivo MP4](apresentacao/Base-Segura-video.mp4)

Simulador web educativo criado para o desafio **"Crie um Simulador de Treinamento de Missões para Jovens Astronautas"** do NASA Space Apps Challenge 2026. Crianças de **7 a 12 anos** comandam uma base na **Lua** ou em **Marte** e descobrem, jogando, que toda decisão de engenharia tem **benefícios, custos, riscos e consequências que aparecem depois**.

> Frase do projeto: "Duas tarefas por turno, uma base para manter viva. Cada escolha tem um custo, e a ciência real da NASA explica por quê."

![Tela inicial](docs/tela-inicio.png)

---

## Sumário

1. [Para quem é e o que ensina](#1-para-quem-é-e-o-que-ensina)
2. [Como jogar](#2-como-jogar)
3. [Regras do jogo](#3-regras-do-jogo)
4. [Lua × Marte](#4-lua--marte)
5. [Tarefas (decisões)](#5-tarefas-decisões)
6. [Alertas e emergências](#6-alertas-e-emergências)
7. [Finais e conquistas](#7-finais-e-conquistas)
8. [Dados reais da NASA (DONKI)](#8-dados-reais-da-nasa-donki)
9. [O que é fato e o que é simplificação](#9-o-que-é-fato-e-o-que-é-simplificação)
10. [Fontes científicas](#10-fontes-científicas)
11. [Acessibilidade](#11-acessibilidade)
12. [Páginas do site](#12-páginas-do-site)
13. [Estrutura do código](#13-estrutura-do-código)
14. [Rodar no computador](#14-rodar-no-computador)
15. [Testes](#15-testes)
16. [Publicar no GitHub Pages](#16-publicar-no-github-pages)
17. [Como modificar o jogo](#17-como-modificar-o-jogo)
18. [Privacidade](#18-privacidade)
19. [Limitações e próximos passos](#19-limitações-e-próximos-passos)
20. [Créditos e atribuição](#20-créditos-e-atribuição)

---

## 1. Para quem é e o que ensina

| | |
| --- | --- |
| **Público** | Crianças de 7 a 12 anos, em casa ou na escola (computador ou tablet) |
| **Duração** | 5 a 15 minutos por partida |
| **Precisa de** | Só um navegador. Sem login, sem instalação, sem anúncios |
| **Idioma** | Português brasileiro |

Ao terminar uma missão, a criança deve conseguir:

- explicar por que uma base no espaço precisa **produzir, reciclar e guardar** oxigênio, água, comida e energia;
- dizer por que a **noite lunar** é um problema para energia solar e por que **tempestades de poeira** atrapalham em Marte;
- entender que a **radiação se acumula** a cada saída e que um abrigo protege;
- perceber que uma decisão boa agora pode trazer um custo depois (e o contrário);
- comparar duas estratégias jogando o **mesmo cenário** de novo.

## 2. Como jogar

1. Abra o site e clique em **Começar missão**.
2. Escolha o modo:
   - **Treinamento**: 4 turnos, meta de 4 pontos de ciência, com dicas da astronauta Lia.
   - **Missão completa**: 8 turnos, meta de 10. Na Lua, é um ciclo inteiro de dia e noite.
   - **Desafio do Sol real**: 8 turnos, meta de 12, sem dicas. Os alertas solares vêm de datas reais do NASA DONKI.
3. Escolha **Lua** (recomendado para começar) ou **Marte**. No desafio, escolha também o período solar.
4. Leia a introdução (ou clique em **Ouvir**). Se quiser, faça o **teste rápido** antes de jogar.
5. A cada turno:
   - se aparecer um **alerta**, escolha uma das duas respostas;
   - escolha **até 2 tarefas** (ou passe o turno sem tarefas);
   - clique em **Confirmar turno** e veja o **resumo**: o que subiu, o que desceu e uma explicação científica.
6. No final, veja o resultado, as conquistas, os momentos importantes e o **relatório de aprendizado**.
7. Use **Repetir o mesmo cenário** para testar outra estratégia com os mesmos eventos.

![Painel da base](docs/tela-painel.png)

## 3. Regras do jogo

Todos os recursos vão de **0 a 100**.

| Recurso | O que acontece a cada turno |
| --- | --- |
| ⚡ Energia (bateria) | Os painéis carregam; a base consome 8 (12 na noite lunar); cada tarefa custa energia. Acima de 100 se perde |
| 🫧 Oxigênio | A tripulação respira **10** |
| 💧 Água | A tripulação usa **8** |
| 🥫 Comida | A tripulação come **8** |
| ☢️ Exposição à radiação | Soma **3** (Lua) ou **2** (Marte) por turno, **0** no abrigo. Quanto menos, melhor |
| 🔬 Ciência | Sobe com pesquisa, caminhadas e contato com a Terra |

**A missão falha** se oxigênio, água ou comida chegarem a 0, ou se a exposição chegar a 100.
**A missão é cumprida** se a tripulação sobreviver a todos os turnos e alcançar a meta de ciência.
Se sobreviver sem a meta, o final é **"Tripulação segura, mas faltou ciência"**.

Regras que deixam as escolhas difíceis:

- Só **2 tarefas por turno**; alguns alertas tomam uma delas.
- Se a bateria não cobrir o consumo, há **apagão**: energia vai a 0 e o oxigênio cai mais 10.
- Repetir **pesquisa** ou **caminhada** no turno seguinte rende **metade** (a equipe cansa).
- A **estufa** precisa de 3 cuidados para colher, e murcha se ficar 2 turnos sem cuidado.
- Tarefas sem energia suficiente ficam bloqueadas, com o motivo escrito na carta.

## 4. Lua × Marte

| | 🌕 Lua (Base Lunar Artemis Jr.) | 🔴 Marte (Colônia Marte Jr.) |
| --- | --- | --- |
| Cada turno representa | ≈ 3,7 dias da Terra | 1 sol (≈ 24,6 h) |
| Energia solar | 32 de dia; **0 na noite lunar** (2ª metade da missão) | 22, mas cai com a **poeira** acumulada nos painéis |
| Consumo da base | 8, ou **12 na noite** (aquecimento) | 8 |
| Produzir oxigênio | Gasta **5 de água** (eletrólise) | Usa o **CO₂ do ar** (como o MOXIE) |
| Comunicação | Resposta quase imediata (≈ 1,3 s) | A resposta só chega **no próximo sol** |
| Emergência típica | Poeira nos painéis | **Tempestade de poeira** por 3 sóis |
| Recursos iniciais | ⚡80 🫧70 💧70 🥫60 | ⚡80 🫧70 💧60 🥫60 |

## 5. Tarefas (decisões)

| Tarefa | ⚡ | Lua | Marte |
| --- | --- | --- | --- |
| 🫧 Produzir oxigênio | −15 | +22 oxigênio, −5 água | +22 oxigênio |
| 💧 Reciclar água | −10 | +16 água | +16 água |
| 🌱 Cuidar da estufa | −10 | −4 água; após 3 cuidados: +30 comida, +4 oxigênio | igual |
| 🔬 Pesquisa no laboratório | −12 | +2 ciência, sem risco | igual |
| 🧑‍🚀 Caminhada lá fora | −5 | +4 ciência, +6 exposição | igual |
| 🔧 Manutenção | −6 | Conserta o que estiver quebrado | Conserta e limpa a poeira (+3 exposição, lá fora) |
| 🛡️ Ir para o abrigo | −3 | Ninguém recebe radiação; ninguém pode sair | igual |
| 📡 Falar com o Controle | −4 | +1 ciência na hora | +1 ciência no próximo sol |

## 6. Alertas e emergências

A partir do turno 2, pode aparecer um alerta (35% de chance no treino, 50% nos outros modos). Cada um tem **duas respostas**: resolver agora (custa algo já) ou deixar para depois (custa mais tarde).

| Alerta | Onde | Resolver agora | Deixar para depois |
| --- | --- | --- | --- |
| Gerador de oxigênio com barulho | Lua e Marte | −8 energia e perde 1 tarefa | Gerador produz metade até a Manutenção |
| Vazamento de água | Lua e Marte | −6 energia e perde 1 tarefa | −5 água por turno até a Manutenção |
| Poeira nos painéis | Lua | +5 exposição e perde 1 tarefa | Painéis geram metade até a Manutenção |
| Tempestade de poeira | Marte | Modo economia por 3 sóis (base gasta menos, estufa desligada) | Tudo ligado, gastando energia normal |
| Bomba da estufa entupida | Lua e Marte | −5 energia e −4 água | Estufa perde 1 etapa |
| Alerta de partículas solares | Lua e Marte | Todos ao abrigo: sem radiação, perde 1 tarefa | +12 exposição; quem sair recebe o triplo |

![Alerta solar](docs/tela-alerta.png)

## 7. Finais e conquistas

**Finais:** Missão cumprida! · Tripulação segura, mas faltou ciência · O oxigênio acabou · A água acabou · A comida acabou · Radiação demais.
Nas falhas, a tripulação é "resgatada" e o jogo explica o que aconteceu, sem tom assustador.

**Conquistas:**

| Conquista | Como ganhar |
| --- | --- |
| Agricultor espacial | Colher alimentos na estufa |
| Protetor da tripulação | Ir ao abrigo em todos os alertas solares |
| Cientista | Alcançar a meta de ciência |
| Engenheiro equilibrado | Nunca deixar oxigênio, água ou comida abaixo de 20 |
| Guardião da noite lunar | Atravessar a noite lunar sem apagão |
| Paciência marciana | Usar o rádio em Marte sabendo que a resposta demora |
| Dose baixa | Terminar com exposição abaixo de 50 |

O **relatório de aprendizado** mostra o que aconteceu na partida, as tarefas mais usadas, o resultado do teste rápido (antes × depois, 5 perguntas) e uma tabela para comparar as últimas partidas.

## 8. Dados reais da NASA (DONKI)

O modo **Desafio do Sol real** usa eventos de **partículas solares (SEP)** do banco **DONKI**, da NASA/CCMC.

- **Ao vivo:** consulta `https://api.nasa.gov/DONKI/SEP` com a chave pública `DEMO_KEY`, buscando as últimas semanas.
- **Cópia local:** `data/donki-sep.js` guarda **23 eventos observados** (maio a agosto de 2024, incluindo a grande tempestade solar de maio de 2024). Previsões de modelos (`MODEL: ...`) foram retiradas: só entram medições de instrumentos.
- Se a API não responder (sem internet, limite da `DEMO_KEY`), o jogo usa a cópia local e avisa na tela.
- Cada alerta real mostra o instrumento, a data (UTC) e um link para o registro no DONKI.

**Limitação importante:** esses eventos foram medidos perto da Terra ou por sondas. O jogo **não sabe a dose** que chegaria à Lua ou a Marte; o evento só dispara um alerta de treino, e isso é explicado na tela.

O endpoint `DONKI/FLR` (explosões solares) respondia com erro 404 quando o projeto foi feito (30/11/2026), por isso só SEP é usado.

## 9. O que é fato e o que é simplificação

Cada explicação do jogo tem duas etiquetas: **Fato** (com fonte da NASA) e **No jogo** (regra didática).

| Regra do jogo | Base |
| --- | --- |
| Metade da missão lunar é noite, sem energia solar | **Fato:** o ciclo de fases da Lua dura ≈ 29,5 dias |
| Noite lunar exige aquecimento | **Fato:** perto do equador a noite chega a ≈ −133 °C |
| Oxigênio na Lua gasta água; em Marte vem do ar | **Fato:** eletrólise na Estação Espacial; o MOXIE produziu 122 g de oxigênio do CO₂ marciano |
| Reciclar água é essencial | **Fato:** a Estação Espacial recupera ≈ 98% da água |
| Plantas crescem com luz LED | **Fato:** experimento Veggie |
| Tempestade de poeira derruba a energia | **Fato:** a Opportunity parou de responder após a tempestade de 2018 |
| A radiação se acumula e o abrigo protege | **Fato** (ideia geral) · **Didático** (os valores) |
| Resposta de Marte só no próximo sol | **Didático:** o atraso real é de minutos, não de um dia |
| Todas as quantidades (10, 16, 22, 32…) | **Didático:** escolhidas para equilibrar o jogo, **não são medições** |

## 10. Fontes científicas

| Fonte | Uso no jogo |
| --- | --- |
| [DONKI (NASA CCMC)](https://ccmc.gsfc.nasa.gov/tools/DONKI/) | Alertas solares reais |
| [NASA OSDR](https://osdr.nasa.gov/bio/repo/) | Base para explicações sobre plantas e efeitos do espaço |
| [Growing Plants in Space (Veggie)](https://www.nasa.gov/exploration-research-and-technology/growing-plants-in-space/) | Estufa |
| [MOXIE completa a missão em Marte](https://www.nasa.gov/missions/mars-2020-perseverance/perseverance-rover/nasas-oxygen-generating-experiment-moxie-completes-mars-mission/) | Oxigênio em Marte |
| [98% de recuperação de água na Estação Espacial](https://www.nasa.gov/missions/station/iss-research/nasa-achieves-water-recovery-milestone-on-international-space-station/) | Reciclagem de água e eletrólise |
| [Moon Facts](https://science.nasa.gov/moon/facts/) | Ambiente lunar |
| [Weather on the Moon](https://science.nasa.gov/moon/weather-on-the-moon/) | Noite fria e radiação no solo |
| [Moon Phases](https://science.nasa.gov/moon/moon-phases/) | Ciclo dia/noite |
| [Mars Facts](https://science.nasa.gov/mars/facts/) | Dia de 24,6 h, poeira, sem campo magnético global |
| [Curiosity: instrumentos (RAD)](https://science.nasa.gov/mission/msl-curiosity/science-instruments/) | Radiação medida em Marte |
| [Opportunity](https://science.nasa.gov/mission/mer-opportunity/) | Tempestade de 2018 |
| [InSight](https://science.nasa.gov/mission/insight/) | Poeira nos painéis |
| [Artemis](https://www.nasa.gov/humans-in-space/artemis/) e [Artemis I](https://www.nasa.gov/mission/artemis-i/) | Base lunar; sensores de radiação na Orion |
| [Space Radiation (NASA HRP)](https://www.nasa.gov/directorates/esdmd/hhp/space-radiation/) | Exposição acumulada |
| [Space Weather (NASA)](https://science.nasa.gov/heliophysics/focus-areas/space-weather/) e [Solar Radiation Storm (NOAA)](https://www.swpc.noaa.gov/phenomena/solar-radiation-storm) | Alertas solares |
| [Basics of Space Flight: Telecommunications](https://science.nasa.gov/learn/basics-of-space-flight/chapter10-1/) | Atraso de comunicação |

A página **Fontes NASA** do site mostra, para cada fonte, instituição, formato, frequência de atualização, autenticação, limitações e atribuição.

## 11. Acessibilidade

- **A+** aumenta o texto; **◐** liga o alto contraste; **⏸** reduz animações. As escolhas ficam salvas no navegador.
- Botão **🔊 Ouvir** lê textos em voz alta (síntese de voz do navegador, em pt-BR).
- Tudo funciona pelo **teclado** (Tab, Enter, Espaço, Esc) e tem foco visível.
- Barras de recurso usam **cor + texto** ("OK", "Atenção", "Perigo"), não só cor.
- Botões grandes (mínimo de 44 px), bons para tablet.
- Respeita a preferência do sistema de reduzir movimento.
- Estrutura com títulos, `aria-live`, `aria-pressed` e `role="progressbar"` para leitores de tela.

## 12. Páginas do site

| Página | Conteúdo |
| --- | --- |
| **Início** | Apresentação, três sistemas da base, últimas partidas |
| **Jogar** | Seleção de modo e local, introdução, teste rápido, painel, alertas, resumo, resultado, relatório |
| **O projeto** | As 14 partes pedidas no desafio: resumo, 10 propostas, matriz ponderada, top 3, MVP, cronograma de 48 h, modelo matemático (com exemplo de 5 turnos calculado pelo próprio motor), arquitetura, testes, pitch, riscos e checklist |
| **Fontes NASA** | Tabela completa das fontes e lista dos 23 eventos DONKI da cópia local |

## 13. Estrutura do código

HTML, CSS e JavaScript puro, sem frameworks, sem build e sem servidor.

```
index.html            Telas, diálogos e navegação (rotas por #hash)
css/style.css         Visual, responsividade, alto contraste, impressão
js/motor.js           Regras da simulação, sem acesso à página (roda no Node e no navegador)
js/dados.js           Textos das telas, explicações científicas, fontes, quiz, finais, conquistas
js/projeto.js         Conteúdo da página "O projeto" (propostas, notas, cronograma, pitch...)
js/cena.js            Desenho da base em SVG (dia/noite, poeira, estufa, alerta)
js/donki.js           Consulta ao DONKI e cópia local
js/app.js             Interface: liga o motor às telas
data/donki-sep.js     23 eventos SEP observados (cópia do DONKI)
img/icone.svg         Ícone do site
tests/motor.test.mjs  Testes automáticos do motor
docs/                 Imagens deste README
.nojekyll             Faz o GitHub Pages servir os arquivos sem processar
```

Principais funções de `js/motor.js`:

| Função | O que faz |
| --- | --- |
| `novoJogo({ cenario, modo, semente, eventosSolares })` | Cria o estado inicial |
| `responderEvento(estado, indice)` | Aplica a resposta 0 ou 1 ao alerta do turno |
| `jogarTurno(estado, tarefas)` | Executa o turno e devolve o registro (antes, depois, diferença, notas) |
| `bloqueio(estado, tarefa, outras)` | Diz por que uma tarefa não pode ser escolhida (ou `null`) |
| `acoesPermitidas`, `geracao`, `consumoBase`, `faseDia` | Valores do turno atual |
| `conquistas(estado)` | Lista as conquistas ganhas |
| `agendarSolares(eventos, inicio, passoDias, turnos)` | Transforma datas do DONKI em turnos do jogo |

A **semente** torna cada partida reproduzível: a mesma semente gera os mesmos alertas, mesmo com outra estratégia.

## 14. Rodar no computador

Opção 1: abra o arquivo `index.html` no navegador.

Opção 2 (recomendada, igual ao site publicado):

```bash
git clone https://github.com/monica1602/Simulador-Espacial.git
cd Simulador-Espacial
python3 -m http.server 8000
# abra http://localhost:8000
```

## 15. Testes

Precisa do [Node.js](https://nodejs.org/) 18 ou mais novo:

```bash
node --test tests/*.test.mjs
```

São 17 testes, incluindo:

- consumo, limites de 0 a 100, apagão e bateria cheia;
- diferenças entre Lua e Marte (noite, água no oxigênio, atraso do rádio);
- estufa, abrigo, alerta solar e tarefas repetidas;
- tarefas inválidas, repetidas ou sem energia;
- agendamento dos eventos do DONKI;
- reprodução do cenário pela semente;
- **equilíbrio:** nenhuma dupla fixa de tarefas vence a Missão completa (100 partidas por dupla), e uma estratégia variada vence na maioria das partidas.

Esses testes verificam o motor do jogo. **Ainda não houve testes com crianças.** Os indicadores planejados para isso estão na página "O projeto", parte 11.

## 16. Publicar no GitHub Pages

O site já está publicado em https://monica1602.github.io/Simulador-Espacial/. Para publicar uma cópia (fork):

1. No GitHub, abra **Settings → Pages**.
2. Em **Source**, escolha **Deploy from a branch**.
3. Escolha a branch `main` e a pasta `/ (root)`, e clique em **Save**.
4. Espere 1 a 2 minutos e abra o endereço mostrado na página.

Cada merge na `main` atualiza o site automaticamente.

## 17. Como modificar o jogo

| Quero mudar... | Onde |
| --- | --- |
| Quantidades (custos, consumo, energia, recursos iniciais) | `CENARIOS`, `ACOES`, `CONSUMO_TRIPULACAO` em `js/motor.js` |
| Número de turnos, meta de ciência, chance de alertas | `MODOS` em `js/motor.js` |
| Efeito das respostas aos alertas | `EVENTOS` em `js/motor.js` |
| Textos, nomes, explicações, perguntas do teste | `js/dados.js` |
| Dicas da astronauta Lia | função `dica` em `js/app.js` |
| Cores e tamanhos | variáveis no início de `css/style.css` |
| Eventos solares da cópia local | `data/donki-sep.js` |

Depois de mudar números, rode os testes: o teste de equilíbrio avisa se o jogo ficou fácil ou impossível demais.

## 18. Privacidade

- Sem login, sem cadastro, sem anúncios, sem cookies de rastreamento.
- Preferências e histórico das últimas 20 partidas ficam só no `localStorage` do navegador.
- O único acesso externo é a consulta opcional à API pública da NASA no modo ao vivo. Nenhum dado do jogador é enviado.

## 19. Limitações e próximos passos

**Limitações:**

- Números didáticos, não medições reais.
- Os eventos SEP não dizem a dose real na Lua ou em Marte.
- A `DEMO_KEY` tem limite baixo de consultas por hora (o jogo usa a cópia local quando passa do limite).
- A leitura em voz depende do navegador ter voz em português.
- Ainda sem testes com o público-alvo.

**Próximos passos:**

- Testar com crianças e professores e medir os indicadores da página "O projeto".
- Modo para turmas, com relatório para o professor.
- Mais eventos e missões (crateras, rover, tripulação com papéis).
- Fichas de experimentos reais da NASA OSDR.
- Versão em inglês e espanhol.

## 20. Créditos e atribuição

- Projeto educativo para o **NASA Space Apps Challenge 2026**. **Não é um produto oficial da NASA.**
- Dados de clima espacial: **NASA CCMC – DONKI** (Space Weather Database Of Notifications, Knowledge, Information).
- Informações científicas: páginas públicas da NASA e da NOAA listadas na [seção 10](#10-fontes-científicas).
- Ilustrações em SVG feitas para este projeto.
