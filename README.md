<div align="center">
  <img src="assets/mary-logo.png" alt="Marte em tons terracota com um rover explorador" width="190" />
  <h1>Mary — Mars Mission Planner</h1>
  <p><strong>Uma mensagem atravessa o espaço. Quanto tempo ela leva para chegar a Marte?</strong></p>
  <p>Um planejador interativo de comunicação interplanetária e uma pequena viagem pela história dos rovers.</p>
  <p><img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" /> <img src="https://img.shields.io/badge/Vite-6.x-9B5DE5?style=flat-square&logo=vite&logoColor=white" alt="Vite" /> <img src="https://img.shields.io/badge/release-v1.0.0-F09567?style=flat-square" alt="Versão 1.0.0" /></p>
</div>

<p align="center"><img src="assets/mary-preview.png" alt="Prévia da interface do planejador Mary" width="920" /></p>

> Mais um mundo para explorar na família Sunny: agora, uma sala de sinais com destino ao Planeta Vermelho.

## O que é Mary?

Mary é um laboratório espacial leve que explica um desafio real das missões a Marte: a distância entre a Terra e o planeta muda, e os sinais de rádio levam minutos para atravessar esse espaço. Ajuste a distância e veja uma estimativa do tempo de ida e do tempo necessário para uma resposta voltar.

## Recursos

- **Planejador Terra–Marte:** ajuste a distância de 54,6 a 400,2 milhões de quilômetros.
- **Atraso em tempo real:** acompanhe o tempo aproximado de ida do sinal e o tempo de ida e volta.
- **Linha do tempo interativa:** selecione Pathfinder/Sojourner, Spirit/Opportunity, Curiosity ou Perseverance para conhecer local de pouso e missão.
- **Interface responsiva:** funciona em telas grandes e pequenas, sem conta ou serviços externos em tempo de execução.
- **Visualização animada:** acompanhe o sinal percorrendo a rota entre a Terra e Marte.

<p align="center"><img src="assets/mary-signal.gif" alt="Animação do sinal viajando da Terra até Marte" width="860" /></p>

## Como a estimativa é calculada

O tempo ideal de propagação é a distância dividida pela velocidade da luz no vácuo. O app calcula o tempo de ida e o dobro desse valor para representar a ida e volta:

```text
tempo de ida (s) = distância (km) ÷ 299.792,458 km/s
tempo de ida e volta = 2 × tempo de ida
```

O resultado é uma estimativa geométrica. Não inclui processamento da mensagem, retransmissão por orbitadores, trajetória detalhada da nave ou interrupções por conjunção solar. Em uma missão real, esses fatores alteram a comunicação.

## Dados e referências

| Dado de referência | Valor aproximado |
| --- | ---: |
| Distância mínima Terra–Marte | 54,6 milhões de km |
| Distância máxima Terra–Marte | 400,2 milhões de km |
| Atraso de luz em um sentido | cerca de 3 a 22,4 minutos |
| Duração de um dia marciano | 24 h, 39 min e 35 s |
| Duração de um ano marciano | 687 dias terrestres |

As distâncias e o atraso de comunicação são baseados na página [Mars Relay Network da NASA](https://science.nasa.gov/mars/mars-relay-network/). Para parâmetros orbitais, consulte a [ficha de Marte do NASA NSSDC](https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html). A linha do tempo usa referências de missões da [NASA Mars Exploration](https://science.nasa.gov/planetary-science/programs/mars-exploration/mission-timeline/).

## Tecnologia

**TypeScript + Vite** é uma boa combinação para Mary: os cálculos ficam explícitos e tipados, enquanto a interface é rápida, estática e responsiva. O simulador funciona inteiramente no navegador; não precisa de backend nem de chave de API.

## Executar localmente

Requisitos: Node.js 20 ou superior.

```bash
npm install
npm run dev
```

Para gerar e visualizar a versão otimizada:

```bash
npm run build
npm run preview
```

## Estrutura

```text
Mary/
├── assets/          # Logo, prévia da interface e GIF de demonstração
├── src/
│   ├── main.ts      # Cálculos do sinal e linha do tempo interativa
│   └── style.css    # Tema visual responsivo
├── index.html
├── package.json
└── README.md
```

## Acessibilidade e privacidade

O controle de distância usa um slider nativo com rótulo acessível; a linha do tempo informa o estado da aba selecionada. A animação respeita a preferência de movimento reduzido do sistema. Nenhum dado pessoal é coletado ou enviado.

---

<div align="center"><sub>Feito para quem olha para o céu e quer saber mais. Parte da família Sunny ☀️🌙🌍♀️☿♂️</sub></div>
