<div align="center">
  <img src="assets/mary-logo.png" alt="Marte em tons terracota com seu rover" width="175" />
  <h1>Mary — Mars Mission Planner</h1>
  <p><strong>Quanto tempo leva para uma mensagem chegar a Marte?</strong></p>
  <p>Explore o atraso dos sinais interplanetários e conheça as missões que abriram caminho no Planeta Vermelho.</p>
  <p><img src="https://img.shields.io/badge/release-v1.1.0-F09567?style=flat-square" alt="Versão 1.1.0" /> <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" /> <img src="https://img.shields.io/badge/Vite-6.x-9B5DE5?style=flat-square&logo=vite&logoColor=white" alt="Vite" /></p>
</div>

<p align="center"><img src="assets/mary-preview.png" alt="Prévia da interface do Mary" width="900" /></p>

<p align="center"><img src="assets/mary-signal.gif" alt="Sinal viajando entre Terra e Marte enquanto o atraso e a distância mudam" width="900" /></p>

> Mais um destino na família Sunny: uma sala de sinais com destino ao Planeta Vermelho.

## O que é Mary?

Mary é um planejador educativo de comunicação Terra–Marte. A distância entre os planetas muda ao longo das órbitas; por isso, um sinal de rádio pode levar de alguns minutos a mais de vinte minutos para chegar. Ajuste a distância para acompanhar o atraso de ida e o tempo mínimo de ida e volta.

## Novidades na versão 1.1.0

- **Atalhos de distância:** mais perto, um exemplo intermediário e mais longe.
- **Estimativas sincronizadas:** o atraso de ida e volta acompanha o controle de distância.
- **Linha do tempo de missões:** explore Pathfinder/Sojourner, Spirit/Opportunity, Curiosity e Perseverance.
- **README e GIF renovados:** a animação mostra a mensagem atravessando o espaço e os tempos estimados mudando.

## Como usar

1. Abra **Planejador de comunicação**.
2. Arraste o controle ou selecione um dos valores rápidos.
3. Compare o tempo de ida com o tempo mínimo de uma resposta voltar.
4. Em **Diário de exploração**, selecione uma missão para conhecer seu local de pouso e objetivo.

## Como o cálculo funciona

O tempo de propagação ideal é a distância dividida pela velocidade da luz no vácuo. O tempo de ida e volta representa uma mensagem e uma resposta imediata:

```text
tempo de ida (s) = distância (km) ÷ 299.792,458 km/s
tempo mínimo de ida e volta = 2 × tempo de ida
```

A estimativa não inclui processamento, retransmissão por orbitadores, trajetória detalhada da nave ou interrupções por conjunção solar. Em operações reais, esses fatores podem afetar a comunicação.

## Referências

| Situação ilustrativa | Distância aproximada | Atraso de ida aproximado |
| --- | ---: | ---: |
| Próxima aproximação | 54,6 milhões de km | 3 min |
| Exemplo intermediário do controle | 225 milhões de km | 12 min 31 s |
| Grande distância | 400,2 milhões de km | 22 min 15 s |

As distâncias extremas e os tempos de comunicação seguem a [NASA Mars Relay Network](https://science.nasa.gov/mars/mars-relay-network/). A linha do tempo resume páginas de [missões de exploração de Marte da NASA](https://science.nasa.gov/planetary-science/programs/mars-exploration/mission-timeline/).

## Tecnologia

Mary usa **TypeScript + Vite**: os cálculos ficam explícitos e tipados, e o resultado é uma aplicação web estática e leve. A calculadora funciona inteiramente no navegador, sem backend ou chave de API.

## Executar localmente

Requisitos: Node.js 20 ou superior.

```bash
npm install
npm run dev
```

Build e pré-visualização de produção:

```bash
npm run build
npm run preview
```

## Estrutura do projeto

```text
Mary/
├── assets/          # Logo, prévia da interface e GIF demonstrativo
├── src/
│   ├── main.ts      # Calculadora e linha do tempo
│   └── style.css    # Identidade visual responsiva
├── index.html
├── package.json
└── README.md
```

## Acessibilidade e privacidade

Os controles são nativos e rotulados, e os atalhos de distância podem ser acionados pelo teclado. As animações decorativas respeitam a preferência de movimento reduzido. O Mary não coleta nem envia dados pessoais.

---

<div align="center"><sub>Uma mensagem, uma distância, uma nova descoberta. Parte da família Sunny ☀️🌙🌍♀️☿♂️</sub></div>
