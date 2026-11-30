# Base Segura: Academia de Jovens Astronautas

Simulador web educativo (NASA Space Apps Challenge 2026) para crianças de 7 a 12 anos. A criança administra uma base na **Lua** ou em **Marte** e aprende que cada decisão de engenharia tem benefícios, custos, riscos e consequências ao longo do tempo.

## Como jogar

Abra `index.html` no navegador, sem instalar nada. Também roda em qualquer servidor estático:

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

## O que tem

- 3 modos: Treinamento (4 turnos), Missão completa (8) e Desafio do Sol real (eventos de partículas solares do NASA DONKI).
- Lua e Marte com regras diferentes: noite lunar sem energia solar; poeira, tempestades e atraso de comunicação em Marte.
- 5 recursos (energia, oxigênio, água, comida, exposição à radiação), 8 decisões, 6 tipos de alerta.
- Explicação depois de cada turno, separando **Fato** (com fonte NASA) de **No jogo** (regra didática).
- Teste rápido antes/depois, relatório de aprendizado e comparação de partidas.
- Acessibilidade: texto maior, alto contraste, reduzir movimento, leitura em voz alta, teclado e leitor de tela.
- Página **O projeto**: as 14 partes pedidas no prompt (10 propostas, matriz ponderada, MVP, cronograma de 48 h, pitch, riscos, checklist).
- Página **Fontes NASA**: cada fonte com link, formato, autenticação, uso e limitações.

## Estrutura

| Arquivo | Conteúdo |
| --- | --- |
| `js/motor.js` | Regras da simulação, sem acesso à página (testável no Node) |
| `js/dados.js` | Textos, ciência, fontes e perguntas |
| `js/projeto.js` | Análise do desafio e documentação do projeto |
| `js/app.js`, `js/cena.js`, `js/donki.js` | Interface, desenho SVG e acesso ao DONKI |
| `data/donki-sep.js` | Cópia local de 23 eventos SEP observados (DONKI, 2024) |
| `tests/motor.test.mjs` | Testes automáticos do motor |

## Testes

```bash
node --test tests/*.test.mjs
```

## Dados e limitações

- Os números do jogo (0–100) são **parâmetros didáticos**, não medições.
- Os eventos DONKI são medidos perto da Terra ou por sondas; o jogo não calcula a dose que chegaria à Lua ou a Marte.
- O modo "ao vivo" usa `api.nasa.gov/DONKI/SEP` com a `DEMO_KEY` pública (limite de requisições baixo). Se a API falhar, o jogo usa a cópia local.
- Nenhum dado sai do navegador: preferências e histórico ficam no `localStorage`.
