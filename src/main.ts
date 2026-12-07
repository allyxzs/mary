import './style.css';

const LIGHT_SPEED_KM_S = 299_792.458;
const MIN_DISTANCE_MKM = 54.6;
const MAX_DISTANCE_MKM = 400.2;
const missions = [
  { key: 'sojourner', year: '1997', name: 'Pathfinder & Sojourner', site: 'Ares Vallis', detail: 'Pathfinder levou o pequeno Sojourner: o primeiro rover a explorar a superfície de Marte. A missão demonstrou novas técnicas de pouso e mobilidade.' },
  { key: 'twins', year: '2004', name: 'Spirit & Opportunity', site: 'Gusev Crater · Meridiani Planum', detail: 'Os rovers gêmeos investigaram terrenos que indicavam um passado com água. Opportunity percorreu mais de 45 km antes do fim da missão.' },
  { key: 'curiosity', year: '2012', name: 'Curiosity', site: 'Gale Crater', detail: 'O rover do Mars Science Laboratory estuda a geologia e o clima de Marte para entender se o planeta já teve condições favoráveis à vida microbiana.' },
  { key: 'perseverance', year: '2021', name: 'Perseverance', site: 'Jezero Crater', detail: 'A missão busca sinais de vida microbiana antiga e coleta amostras de rocha e regolito para uma possível campanha de retorno.' },
] as const;

const app = document.querySelector<HTMLDivElement>('#app')!;
app.innerHTML = `
<header class="topbar"><a class="brand" href="#top" aria-label="Mary início"><img src="/assets/mary-logo.png" alt="Marte com um pequeno rover"/><span>mary<span class="dot">.</span></span></a><nav><a href="#planner">Sala de sinais</a><a href="#missions">Missões</a><a href="#sobre">Sobre Marte</a></nav><span class="status"><i></i> MISSION CONTROL</span></header>
<main id="top"><section class="hero"><div class="hero-copy"><div class="eyebrow"><span>01</span> / CENTRO DE COMANDO MARCIANO</div><h1>Uma mensagem<br/>atravessa o <em>espaço.</em></h1><p>Marte está longe. Mary transforma essa distância em uma experiência: simule o atraso de comunicação entre a Terra e o Planeta Vermelho.</p><a class="button" href="#planner">Abrir sala de sinais <span>↘</span></a><div class="hero-stats"><div><strong>3–22 <small>min</small></strong><span>ATRASO DE IDA</span></div><div><strong>299.792 <small>km/s</small></strong><span>VELOCIDADE DA LUZ</span></div><div><strong>4 <small>missões</small></strong><span>LINHA DO TEMPO</span></div></div></div><div class="hero-scene"><div class="starfield"></div><div class="route"><span class="route-pulse"></span></div><div class="earth"><span></span></div><div class="mars"><img src="/assets/mary-logo.png" alt=""/></div><div class="scene-label earth-label"><b>TERRA</b><span>origem do sinal</span></div><div class="scene-label mars-label"><b>MARTE</b><span>destino • 0,37–2,67 UA</span></div><div class="signal-label">SINAL VIAJANDO À VELOCIDADE DA LUZ</div></div></section>
<section class="planner section" id="planner"><div class="section-heading"><div><div class="eyebrow"><span>02</span> / PLANEJADOR DE COMUNICAÇÃO</div><h2>Quanto demora<br/>um <em>“olá, Marte”?</em></h2></div><p>A distância entre os planetas muda constantemente. Ajuste-a para estimar quanto tempo um sinal de rádio leva para viajar até Marte.</p></div><div class="planner-grid"><div class="distance-card"><div class="slider-heading"><label for="distanceRange">DISTÂNCIA TERRA–MARTE</label><strong><output id="distanceOut">54,6</output> <small>milhões de km</small></strong></div><input id="distanceRange" type="range" min="54.6" max="400.2" step="0.1" value="54.6" aria-label="Distância entre a Terra e Marte em milhões de quilômetros"/><div class="range-labels"><span>Mais próximos<br/>54,6 mi km</span><span>Mais distantes<br/>400,2 mi km</span></div><div class="planet-route"><div class="route-earth"><i></i><span>Terra</span></div><div class="signal-track"><i></i><small>rádio • velocidade da luz</small></div><div class="route-mars"><i></i><span>Marte</span></div></div><div class="formula">tempo = distância ÷ velocidade da luz</div></div><div class="delay-card"><span class="card-kicker">ATRASO ESTIMADO DO SINAL</span><div class="delay-primary"><strong id="oneWay">3:02</strong><span>min:s</span></div><div class="delay-label">SÓ IDA · TERRA → MARTE</div><div class="divider"></div><div class="roundtrip"><div><span>IDA E VOLTA</span><strong id="roundTrip">6:04 <small>min:s</small></strong></div><div class="round-icon">↔</div></div><p>Uma resposta imediata ainda levaria esse tempo para chegar à Terra.</p></div></div><div class="planner-note"><span>i</span><p>Estimativa geométrica: ignora o tempo de processamento da mensagem, o roteamento por orbitadores e possíveis interrupções de comunicação.</p></div></section>
<section class="missions section" id="missions"><div class="section-heading"><div><div class="eyebrow"><span>03</span> / DIÁRIO DE EXPLORAÇÃO</div><h2>Robôs que abriram<br/>caminho em <em>Marte.</em></h2></div><p>Escolha uma missão para ver onde ela pousou e o que descobriu. Uma pequena linha do tempo da exploração robótica do planeta.</p></div><div class="mission-layout"><div class="mission-list" role="tablist" aria-label="Missões em Marte">${missions.map((m,i)=>`<button class="mission-tab ${i===0?'active':''}" role="tab" aria-selected="${i===0}" data-mission="${m.key}"><span class="mission-year">${m.year}</span><span class="mission-name">${m.name}</span><span class="tab-arrow">↗</span></button>`).join('')}</div><article class="mission-detail" role="tabpanel"><div class="mars-map"><div class="map-grid"></div><div class="map-globe"></div><div class="landing-pin"><span></span></div><span class="map-coord">MARS SURFACE<br/>MISSION ARCHIVE</span></div><div class="mission-copy"><div class="eyebrow" id="missionMeta">MISSÃO • 1997</div><h3 id="missionTitle">Pathfinder &amp; Sojourner</h3><div class="landing-site"><span>LOCAL DE POUSO</span><b id="missionSite">Ares Vallis</b></div><p id="missionDescription">Pathfinder levou o pequeno Sojourner: o primeiro rover a explorar a superfície de Marte. A missão demonstrou novas técnicas de pouso e mobilidade.</p><a href="https://science.nasa.gov/mars/mars-exploration/missions/" target="_blank" rel="noreferrer">Explorar missões da NASA ↗</a></div></article></div></section>
<section class="mars-facts" id="sobre"><div><span>01</span><b>Um dia em Marte</b><small>24 h, 39 min e 35 s</small></div><div><span>02</span><b>Um ano marciano</b><small>687 dias terrestres</small></div><div><span>03</span><b>Distância variável</b><small>54,6 a 400,2 milhões de km</small></div><div><span>04</span><b>Comunicação indireta</b><small>Rovers usam orbitadores como retransmissores</small></div></section><section class="closing"><img src="/assets/mary-logo.png" alt=""/><div><span>UMA MISSÃO DA FAMÍLIA SUNNY</span><b>Curiosidade em cada transmissão.</b></div><span class="family">☀︎ ☾ 🌍 ♀︎ ☿ ♂︎</span></section></main><footer><a class="brand footer-brand" href="#top"><img src="/assets/mary-logo.png" alt=""/><span>mary<span class="dot">.</span></span></a><span>Exploração espacial, uma pergunta de cada vez.</span><a href="https://science.nasa.gov/mars/mars-relay-network/" target="_blank" rel="noreferrer">Dados: NASA ↗</a></footer>`;

const distanceSlider = document.querySelector<HTMLInputElement>('#distanceRange')!;
const distanceOut = document.querySelector<HTMLOutputElement>('#distanceOut')!;
const oneWayOut = document.querySelector<HTMLElement>('#oneWay')!;
const roundTripOut = document.querySelector<HTMLElement>('#roundTrip')!;
const fmt = (n: number, digits = 1) => n.toLocaleString('pt-BR', { minimumFractionDigits: digits, maximumFractionDigits: digits });
function formatDuration(totalSeconds: number): string { const mins = Math.floor(totalSeconds / 60); const secs = Math.round(totalSeconds % 60); return `${mins}:${String(secs).padStart(2, '0')}`; }
function updateDelay() {
  const distanceMillionKm = Number(distanceSlider.value);
  const seconds = distanceMillionKm * 1_000_000 / LIGHT_SPEED_KM_S;
  distanceOut.value = fmt(distanceMillionKm);
  oneWayOut.textContent = formatDuration(seconds);
  roundTripOut.innerHTML = `${formatDuration(seconds * 2)} <small>min:s</small>`;
  distanceSlider.style.setProperty('--range', `${(distanceMillionKm - MIN_DISTANCE_MKM) / (MAX_DISTANCE_MKM - MIN_DISTANCE_MKM) * 100}%`);
}
distanceSlider.addEventListener('input', updateDelay); updateDelay();

document.querySelectorAll<HTMLButtonElement>('.mission-tab').forEach((tab) => tab.addEventListener('click', () => {
  const mission = missions.find((item) => item.key === tab.dataset.mission); if (!mission) return;
  document.querySelectorAll('.mission-tab').forEach((item) => { item.classList.remove('active'); item.setAttribute('aria-selected', 'false'); });
  tab.classList.add('active'); tab.setAttribute('aria-selected', 'true');
  document.querySelector<HTMLElement>('#missionMeta')!.textContent = `MISSÃO • ${mission.year}`;
  document.querySelector<HTMLElement>('#missionTitle')!.textContent = mission.name;
  document.querySelector<HTMLElement>('#missionSite')!.textContent = mission.site;
  document.querySelector<HTMLElement>('#missionDescription')!.textContent = mission.detail;
}));
