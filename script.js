"use strict";

/* ================= data ================= */

const CORES = [
  {id:'01',name:'Languages',glyph:'{}',load:'load 0.94',barW:'94%',items:['Python','C++','TypeScript','JavaScript','Java','SQL','Bash']},
  {id:'02',name:'Backend',glyph:'⚙',load:'load 0.91',barW:'91%',items:['Django','FastAPI','Node.js','Express','REST','GraphQL','WebSockets']},
  {id:'03',name:'Frontend',glyph:'◧',load:'load 0.88',barW:'88%',items:['Next.js','React','React Native','Tailwind','Framer Motion','Three.js']},
  {id:'04',name:'Databases',glyph:'⛁',load:'load 0.86',barW:'86%',items:['PostgreSQL','Redis','MongoDB','MySQL','SQLite']},
  {id:'05',name:'Cloud / DevOps',glyph:'☁',load:'load 0.89',barW:'89%',items:['AWS','DigitalOcean','Docker','Nginx','Linux','GitHub Actions','Cloudflare']},
  {id:'06',name:'Security',glyph:'⛨',load:'load 0.90',barW:'90%',items:['OWASP','Burp Suite','ZAP','Nmap','WireGuard','Pentesting']},
  {id:'07',name:'AI / ML',glyph:'❈',load:'load 0.85',barW:'85%',items:['TensorFlow','PyTorch','Scikit-Learn','Pandas','NumPy','OpenCV','LangChain']},
  {id:'08',name:'Systems / HPC',glyph:'⧉',load:'load 0.87',barW:'87%',items:['Parallel Computing','Distributed Systems','Perf Eng','Low Latency','Go']},
];

const PROJECTS = [
  {id:'PRJ-01',title:'Enterprise Cybersecurity Platform',mark:'SEC',metric:'./scan --deep · 0 false positives',status:'PRODUCTION',desc:'Automated web-app security platform: ML-driven vulnerability discovery, false-positive reduction, enterprise reporting and analytics.',stack:['Next.js','Django','OWASP ZAP','Burp Suite','Nmap','Scikit-Learn','PostgreSQL','Docker'],hueA:'#0e2a2a',hueB:'#06121a'},
  {id:'PRJ-02',title:'Enterprise VPN Infrastructure',mark:'VPN',metric:'wg0 · global edge · 99.9% uptime',status:'PRODUCTION',desc:'Production WireGuard VPN ecosystem: subscription management, secure auth, global server deployment and analytics.',stack:['Next.js','WireGuard','Linux','Docker','DigitalOcean','Cloudflare','PostgreSQL'],hueA:'#122036',hueB:'#0a0f1e'},
  {id:'PRJ-03',title:'Sports Analytics Platform',mark:'STA',metric:'live scoring · realtime dashboards',status:'PRODUCTION',desc:'Cloud-native player analytics, tournament management, live scoring and statistical dashboards for sports organizations.',stack:['Next.js','Django','PostgreSQL','Redis','WebSockets'],hueA:'#0e2a1c',hueB:'#06140f'},
  {id:'PRJ-04',title:'AI Productivity Suite',mark:'AI',metric:'llm pipeline · doc→doc',status:'PRODUCTION',desc:'Enterprise SaaS: intelligent document conversion, AI-assisted writing, workflow automation and cloud collaboration.',stack:['Next.js','TypeScript','AI APIs','TailwindCSS','Vercel'],hueA:'#241636',hueB:'#0d0a1e'},
  {id:'PRJ-05',title:'Enterprise Expense Management',mark:'FIN',metric:'OCR receipts · offline sync',status:'PRODUCTION',desc:'Cross-platform business tool: expense tracking, OCR receipt processing, mileage, offline sync, analytics and reporting.',stack:['React Native','Django','Google ML Kit','SQLite','PostgreSQL'],hueA:'#2a2410',hueB:'#141006'},
  {id:'PRJ-06',title:'HPC Benchmarking Research',mark:'HPC',metric:'perf/watt · concurrency sweep',status:'RESEARCH',desc:'Benchmarking distributed vulnerability-scanning systems: throughput, CPU/memory efficiency, concurrency and scalability.',stack:['Go','Python','Linux','Docker','Benchmarking'],hueA:'#0e2431',hueB:'#060f1a'},
];

const RESEARCH = [
  {title:'High Performance Computing',tag:'hpc · distributed scanning',abstract:'Evaluating throughput and resource efficiency of distributed vulnerability scanners across heterogeneous compute, tuning concurrency models for maximum perf-per-watt.',stats:[{label:'Throughput gain',val:'×4.2',w:'84%'},{label:'CPU utilization',val:'91%',w:'91%'},{label:'Memory efficiency',val:'+38%',w:'68%'}]},
  {title:'Parallel Computing',tag:'concurrency · scheduling',abstract:'Modeling task-parallel workloads and scheduling strategies to minimize contention while sustaining linear-ish scaling across cores and nodes.',stats:[{label:'Scaling efficiency',val:'88%',w:'88%'},{label:'Contention drop',val:'-41%',w:'59%'},{label:'Node scale',val:'32×',w:'80%'}]},
  {title:'Performance Engineering',tag:'latency · profiling',abstract:'Profiling hot paths and I/O boundaries to drive down tail latency in low-latency systems through cache-aware and lock-free techniques.',stats:[{label:'p99 latency',val:'-57%',w:'57%'},{label:'Alloc reduction',val:'-44%',w:'44%'},{label:'Cache hit rate',val:'96%',w:'96%'}]},
  {title:'Security Research',tag:'ml · false-positive reduction',abstract:'Applying machine learning to triage scanner output, cutting false positives while preserving recall across OWASP-class vulnerability classes.',stats:[{label:'FP reduction',val:'-73%',w:'73%'},{label:'Recall retained',val:'94%',w:'94%'},{label:'Triage speed',val:'×6',w:'82%'}]},
];

const SERVICES = [
  {id:'SVC_01',name:'Enterprise Software',desc:'Scalable systems from validation to production deployment.'},
  {id:'SVC_02',name:'Custom SaaS Platforms',desc:'Multi-tenant products engineered for growth.'},
  {id:'SVC_03',name:'AI Integration & Automation',desc:'LLMs, RAG and intelligent workflow automation.'},
  {id:'SVC_04',name:'Distributed Systems',desc:'Fault-tolerant, horizontally-scalable architectures.'},
  {id:'SVC_05',name:'Cloud Infrastructure',desc:'Cloud-native deployment, IaC and observability.'},
  {id:'SVC_06',name:'DevOps & CI/CD',desc:'Automated pipelines, containers and delivery.'},
  {id:'SVC_07',name:'Cybersecurity Solutions',desc:'Assessments, pentesting and security automation.'},
  {id:'SVC_08',name:'Performance Optimization',desc:'Profiling and tuning for latency and throughput.'},
  {id:'SVC_09',name:'High Performance Computing',desc:'Parallel and low-latency compute engineering.'},
];

const INDUSTRIES = ['Healthcare','Finance','Education','Cybersecurity','Artificial Intelligence','Transportation','Logistics','Retail','Government','Sports Technology','Research','Telecommunications'];
const BUILT_WITH = ['Next.js','TypeScript','Three.js','Framer Motion','TailwindCSS','GSAP'];

const PALETTE_ITEMS = [
  {label:'Home',href:'#home',icon:'⌂',hint:'go'},
  {label:'About',href:'#about',icon:'◉',hint:'go'},
  {label:'Skills',href:'#skills',icon:'▤',hint:'go'},
  {label:'Projects',href:'#projects',icon:'◈',hint:'go'},
  {label:'Research',href:'#research',icon:'❈',hint:'go'},
  {label:'Capabilities',href:'#capabilities',icon:'⚙',hint:'go'},
  {label:'Contact',href:'#contact',icon:'✉',hint:'go'},
  {label:'GitHub — @hannan112',href:'https://github.com/hannan112',icon:'⎇',hint:'ext'},
  {label:'LinkedIn — Hannan Ali',href:'https://www.linkedin.com/in/hannan-ali-344600248',icon:'❖',hint:'ext'},
  {label:'Email Hannan',href:'mailto:i.hannanalimiza@gmail.com',icon:'@',hint:'ext'},
];

function esc(s){ const d=document.createElement('div'); d.textContent=s; return d.innerHTML; }

/* ================= static section rendering ================= */

function renderCores(){
  const el = document.getElementById('coreGrid');
  el.innerHTML = CORES.map(c => `
    <div class="core-card" data-reveal="scale">
      <div class="core-head">
        <div class="core-glyph">${esc(c.glyph)}</div>
        <span class="core-load">${esc(c.load)}</span>
      </div>
      <div class="core-name">${esc(c.name)}</div>
      <div class="core-id">CORE_${esc(c.id)}</div>
      <div class="core-bar-track"><div class="core-bar-fill" style="width:${c.barW}"></div></div>
      <div class="core-detail">
        <div class="core-chips">${c.items.map(i => `<span class="chip">${esc(i)}</span>`).join('')}</div>
      </div>
    </div>
  `).join('');
}

function renderProjects(){
  const el = document.getElementById('projectGrid');
  el.innerHTML = PROJECTS.map(p => {
    const research = p.status === 'RESEARCH';
    return `
    <div class="project-card" data-reveal="up">
      <div class="project-inner">
        <div class="project-head">
          <span class="pid">${esc(p.id)}</span>
          <span class="project-status ${research ? 'research' : 'prod'}">${esc(p.status)}</span>
        </div>
        <div class="project-thumb" style="background:linear-gradient(135deg,${p.hueA},${p.hueB});">
          <div class="grid-bg"></div>
          <div class="mark">${esc(p.mark)}</div>
          <div class="metric">${esc(p.metric)}</div>
        </div>
        <h3>${esc(p.title)}</h3>
        <p class="desc">${esc(p.desc)}</p>
        <div class="project-stack">${p.stack.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
        <div class="project-links">
          <a href="https://github.com/hannan112" target="_blank" rel="noopener" class="source">‹/› Source</a>
          <a href="https://github.com/hannan112" target="_blank" rel="noopener" class="demo">Live Demo ↗</a>
        </div>
      </div>
    </div>
  `; }).join('');
}

function renderResearch(){
  const el = document.getElementById('researchGrid');
  el.innerHTML = RESEARCH.map((r, i) => `
    <div class="research-card" data-reveal="up" data-idx="${i}">
      <div class="research-head">
        <div class="folder-icon"></div>
        <div>
          <div class="rtitle">${esc(r.title)}</div>
          <div class="rtag">${esc(r.tag)}</div>
        </div>
        <span class="caret">›</span>
      </div>
      <div class="research-body">
        <div class="research-body-inner">
          <p class="abstract">${esc(r.abstract)}</p>
          ${r.stats.map(s => `
            <div class="rstat" style="--w:${s.w}">
              <div class="rstat-row"><span class="lbl">${esc(s.label)}</span><span class="val">${esc(s.val)}</span></div>
              <div class="rstat-track"><div class="rstat-fill"></div></div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `).join('');

  el.querySelectorAll('.research-card').forEach(card => {
    card.addEventListener('click', () => {
      const wasOpen = card.classList.contains('open');
      el.querySelectorAll('.research-card.open').forEach(c => c.classList.remove('open'));
      if (!wasOpen) card.classList.add('open');
    });
  });
}

function renderServices(){
  document.getElementById('serviceGrid').innerHTML = SERVICES.map(s => `
    <div class="service-card" data-reveal="up">
      <div class="service-id-row"><span class="dot"></span><span class="id">${esc(s.id)}</span></div>
      <div class="name">${esc(s.name)}</div>
      <div class="desc">${esc(s.desc)}</div>
    </div>
  `).join('');
}

function renderIndustries(){
  document.getElementById('industryRow').innerHTML = INDUSTRIES.map(i => `<span class="industry-chip">${esc(i)}</span>`).join('');
}

function renderBuiltWith(){
  document.getElementById('builtRow').innerHTML = BUILT_WITH.map(b => `<span class="built-chip">${esc(b)}</span>`).join('');
}

/* ================= theme ================= */

function themePalette(t){
  return t === 'light'
    ? {pMain:'96,98,106', pAccent:'35,134,54', star:'120,124,138', link:'150,154,168'}
    : {pMain:'208,211,218', pAccent:'63,185,80', star:'150,155,168', link:'118,122,138'};
}

const state = {
  theme: (typeof localStorage !== 'undefined' && localStorage.getItem('ha-theme') === 'light') ? 'light' : 'dark',
};
state.colors = themePalette(state.theme);

function applyTheme(t, initial){
  state.theme = t;
  state.colors = themePalette(t);
  document.body.classList.toggle('theme-light', t === 'light');
  try { localStorage.setItem('ha-theme', t); } catch(e) {}
  const btn = document.getElementById('themeToggle');
  if (btn) btn.textContent = t === 'light' ? '☾' : '☀';
}

/* ================= boot terminal ================= */

const timers = [];
function setTimer(fn, ms){ const t = setTimeout(fn, ms); timers.push(t); return t; }
function setRepeat(fn, ms){ const t = setInterval(fn, ms); timers.push(t); return t; }

function runBoot(){
  const el = document.getElementById('termEl');
  if (!el) return;
  const lines = [
    {p:'>', t:' Initializing systems', c:'var(--accent)'},
    {p:'>', t:' Loading memory modules', c:'var(--accent)'},
    {p:'>', t:' Mounting AI subsystems', c:'var(--accent)'},
    {p:'>', t:' Establishing secure connection', c:'var(--accent)'},
    {p:'✓', t:' Access granted — welcome, Hannan Ali', c:'var(--accent)'},
  ];
  let li = 0;
  const typeLine = () => {
    if (li >= lines.length) { finishBoot(); return; }
    const L = lines[li];
    const row = document.createElement('div'); el.appendChild(row);
    const pre = document.createElement('span'); pre.style.color = L.c; pre.style.marginRight = '2px'; pre.textContent = L.p; row.appendChild(pre);
    const span = document.createElement('span'); span.style.color = 'var(--text-2)'; row.appendChild(span);
    const caret = document.createElement('span'); caret.textContent = '▊'; caret.style.color = 'var(--accent)'; row.appendChild(caret);
    let ci = 0;
    const tick = setInterval(() => {
      span.textContent = L.t.slice(0, ci++);
      if (ci > L.t.length) {
        clearInterval(tick);
        caret.remove();
        if (li < lines.length - 1) {
          const ok = document.createElement('span');
          ok.textContent = '  [ OK ]'; ok.style.color = 'var(--accent)'; ok.style.opacity = '.8';
          row.appendChild(ok);
        }
        li++;
        setTimer(typeLine, li === lines.length ? 520 : 230);
      }
    }, 26);
    timers.push(tick);
  };
  setTimer(typeLine, 650);
}

function finishBoot(){
  morphToName();
  const ov = document.getElementById('overlayEl');
  if (ov) { ov.style.opacity = '0'; setTimer(() => { ov.style.display = 'none'; }, 900); }
  const rev = (id, d) => setTimer(() => {
    const e = document.getElementById(id);
    if (e) { e.style.opacity = '1'; e.style.transform = 'none'; }
  }, d);
  rev('nameEl', 700); rev('subWrap', 1100); rev('scrollHint', 1500);
  setTimer(() => {
    const n = document.getElementById('navEl');
    if (n) n.style.transform = 'translate(-50%,0)';
  }, 1300);
  setTimer(startRoles, 1400);
}

function startRoles(){
  const el = document.getElementById('roleEl');
  if (!el) return;
  const roles = ['Software Architect', 'Systems Engineer', 'Security Researcher', 'HPC Enthusiast', 'Distributed Systems Builder'];
  let ri = 0, ci = 0, del = false;
  const tick = () => {
    const word = roles[ri];
    el.textContent = word.slice(0, ci);
    if (!del) {
      ci++;
      if (ci > word.length) { del = true; setTimer(tick, 1400); return; }
    } else {
      ci--;
      if (ci < 0) { del = false; ci = 0; ri = (ri + 1) % roles.length; }
    }
    setTimer(tick, del ? 38 : 70);
  };
  tick();
}

/* ================= clock ================= */

function startClock(){
  const upd = () => {
    const el = document.getElementById('timeEl');
    if (!el) return;
    const parts = new Intl.DateTimeFormat('en-GB', {hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:false, timeZone:'Asia/Karachi'}).formatToParts(new Date());
    el.textContent = parts.filter(p => p.type !== 'literal').map(p => p.value).join(':');
  };
  upd();
  setRepeat(upd, 1000);
}

/* ================= nav hide/show ================= */

function initNav(){
  let last = window.scrollY, shown = true;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const n = document.getElementById('navEl');
    if (!n) return;
    if (y < 120) { if (!shown) { n.style.transform = 'translate(-50%,0)'; shown = true; } last = y; return; }
    if (y > last + 8 && shown) { n.style.transform = 'translate(-50%,-160%)'; shown = false; }
    else if (y < last - 8 && !shown) { n.style.transform = 'translate(-50%,0)'; shown = true; }
    last = y;
  }, {passive:true});
}

/* ================= reveal on scroll ================= */

function initReveal(){
  const els = Array.from(document.querySelectorAll('[data-reveal]'));
  els.forEach((el, i) => { el.style.transitionDelay = (Math.min(i % 6, 5) * 0.05) + 's'; });
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
    });
  }, {threshold: 0.05, rootMargin: '0px 0px -10% 0px'});
  els.forEach(el => io.observe(el));
}

/* ================= pointer glow + cursor ================= */

function initPointer(){
  window.addEventListener('pointermove', (e) => {
    mouse.x = e.clientX; mouse.y = e.clientY;
    const c = document.getElementById('cursorEl');
    const l = document.getElementById('lightEl');
    if (c) c.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)';
    if (l) l.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)';
  }, {passive:true});
}

/* ================= github heat grid ================= */

function buildHeat(){
  const el = document.getElementById('heatEl');
  if (!el) return;
  for (let i = 0; i < 30 * 7; i++) {
    const v = Math.random();
    const lvl = v < 0.42 ? 0 : v < 0.66 ? 1 : v < 0.85 ? 2 : 3;
    const a = [0.05, 0.16, 0.42, 0.9][lvl];
    const d = document.createElement('div');
    d.className = 'heat-cell';
    d.style.background = 'rgba(var(--ac),' + a + ')';
    if (lvl === 3) d.style.boxShadow = '0 0 5px rgba(var(--ac),0.55)';
    el.appendChild(d);
    setTimer(() => d.classList.add('shown'), 300 + i * 4);
  }
}

/* ================= command palette ================= */

function renderPaletteResults(query){
  const q = (query || '').toLowerCase();
  const results = PALETTE_ITEMS.filter(it => it.label.toLowerCase().includes(q));
  const el = document.getElementById('paletteResults');
  el.innerHTML = results.map(p => `
    <a href="${p.href}" class="palette-item" data-close="1">
      <span class="ic">${esc(p.icon)}</span>
      <span class="lbl">${esc(p.label)}</span>
      <span class="hint">${esc(p.hint)}</span>
    </a>
  `).join('');
  el.querySelectorAll('.palette-item').forEach(a => a.addEventListener('click', closePalette));
}

function openPalette(){
  const overlay = document.getElementById('paletteOverlay');
  overlay.classList.add('open');
  const input = document.getElementById('paletteInput');
  input.value = '';
  renderPaletteResults('');
  setTimer(() => input.focus(), 40);
}

function closePalette(){
  document.getElementById('paletteOverlay').classList.remove('open');
}

function togglePalette(){
  const overlay = document.getElementById('paletteOverlay');
  if (overlay.classList.contains('open')) closePalette(); else openPalette();
}

/* ================= contact form ================= */

function initContactForm(){
  const form = document.getElementById('contactForm');
  const btn = document.getElementById('transmitBtn');
  const sentView = document.getElementById('sentView');
  const resetBtn = document.getElementById('resetBtn');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (btn.classList.contains('busy')) return;
    btn.classList.add('busy');

    const formData = new FormData(form);
    const json = JSON.stringify(Object.fromEntries(formData));

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: json
    })
    .then(async (response) => {
      let res = await response.json();
      if (response.status === 200) {
        btn.classList.remove('busy');
        form.classList.add('hide');
        sentView.classList.add('show');
      } else {
        console.log(res);
        alert(res.message || "Something went wrong.");
        btn.classList.remove('busy');
      }
    })
    .catch(error => {
      console.log(error);
      alert("Form submission failed. Please try again.");
      btn.classList.remove('busy');
    });
  });

  resetBtn.addEventListener('click', () => {
    sentView.classList.remove('show');
    form.classList.remove('hide');
    form.reset();
  });
}

/* ================= background starfield ================= */

const mouse = {x: window.innerWidth / 2, y: window.innerHeight / 2};

function initBg(){
  const cv = document.getElementById('bgCanvas');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  let w, h, dpr, stars = [];
  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    cv.width = w * dpr; cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(150, Math.round(w * h / 12000));
    stars = [];
    for (let i = 0; i < n; i++) {
      stars.push({x: Math.random() * w, y: Math.random() * h, z: Math.random() * .6 + .4, vx: (Math.random() - .5) * .12, vy: (Math.random() - .5) * .12, r: Math.random() * 1.4 + .4});
    }
  };
  resize();
  window.addEventListener('resize', resize);
  const loop = () => {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      s.x += s.vx * s.z; s.y += s.vy * s.z;
      if (s.x < 0) s.x += w; if (s.x > w) s.x -= w;
      if (s.y < 0) s.y += h; if (s.y > h) s.y -= h;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r * s.z, 0, 7);
      ctx.fillStyle = 'rgba(' + state.colors.star + ',' + (0.22 + s.z * 0.42) + ')';
      ctx.fill();
    }
    ctx.lineWidth = 1;
    for (let i = 0; i < stars.length; i++) {
      const a = stars[i];
      const dmx = a.x - mouse.x, dmy = a.y - mouse.y, dm = dmx * dmx + dmy * dmy;
      if (dm < 26000) {
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = 'rgba(' + state.colors.pAccent + ',' + (0.18 * (1 - dm / 26000)) + ')';
        ctx.stroke();
      }
      for (let j = i + 1; j < stars.length; j++) {
        const b = stars[j];
        const dx = a.x - b.x, dy = a.y - b.y, d = dx * dx + dy * dy;
        if (d < 9000) {
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = 'rgba(' + state.colors.link + ',' + (0.09 * (1 - d / 9000)) + ')';
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(loop);
  };
  loop();
}

/* ================= hero: particle globe -> name ================= */

let heroPhase = 'globe';

function initHero(){
  const cv = document.getElementById('heroCanvas');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const N = 2000;
  let w, h;
  const dirs = []; const P = [];
  const gold = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = gold * i;
    dirs.push({x: Math.cos(th) * r, y: y, z: Math.sin(th) * r});
    P.push({x: Math.random() * innerWidth, y: Math.random() * innerHeight, nx: 0, ny: 0, has: false, amb: false, vx: 0, vy: 0, violet: Math.random() < 0.16, tw: Math.random() * 6.28});
  }
  const buildName = () => {
    const off = document.createElement('canvas');
    off.width = Math.max(2, Math.round(w)); off.height = Math.max(2, Math.round(h));
    const o = off.getContext('2d');
    o.fillStyle = '#fff'; o.textAlign = 'center'; o.textBaseline = 'middle';
    const fs = Math.min(w * 0.108, 140);
    o.font = '700 ' + fs + 'px "Space Grotesk", sans-serif';
    o.fillText('HANNAN ALI', w / 2, h * 0.398);
    const img = o.getImageData(0, 0, off.width, off.height).data;
    const pts = [];
    const step = Math.max(3, Math.round(w / 430));
    for (let y = 0; y < off.height; y += step) {
      for (let x = 0; x < off.width; x += step) {
        if (img[(y * off.width + x) * 4 + 3] > 128) pts.push({x, y});
      }
    }
    for (let i = pts.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      const t = pts[i]; pts[i] = pts[j]; pts[j] = t;
    }
    let use = pts;
    if (pts.length > N) {
      const k = pts.length / N; use = [];
      for (let i = 0; i < N; i++) use.push(pts[Math.floor(i * k)]);
    }
    for (let i = 0; i < N; i++) {
      if (i < use.length) { P[i].nx = use[i].x; P[i].ny = use[i].y; P[i].has = true; }
      else { P[i].has = false; }
    }
  };
  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const rc = cv.getBoundingClientRect();
    w = rc.width; h = rc.height;
    cv.width = w * dpr; cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildName();
  };
  resize();
  window.addEventListener('resize', resize);
  let t = 0;
  const loop = () => {
    t += 0.016;
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';
    const R = Math.min(w, h) * 0.30, rot = t * 0.24, ca = Math.cos(rot), sa = Math.sin(rot), cx = w / 2, cy = h * 0.46;
    for (let i = 0; i < N; i++) {
      const p = P[i]; let tx, ty, size, alpha;
      if (heroPhase === 'name') {
        if (p.has) {
          tx = p.nx; ty = p.ny;
          p.x += (tx - p.x) * 0.11; p.y += (ty - p.y) * 0.11;
          size = 1.4 + Math.sin(t * 2 + p.tw) * 0.4; alpha = 0.82;
        } else {
          if (!p.amb) { p.amb = true; p.vx = (Math.random() - .5) * .5; p.vy = (Math.random() - .5) * .5; }
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0) p.x += w; if (p.x > w) p.x -= w;
          if (p.y < 0) p.y += h; if (p.y > h) p.y -= h;
          size = 0.7; alpha = 0.28;
        }
      } else {
        const d = dirs[i];
        const x3 = d.x * ca + d.z * sa, z3 = -d.x * sa + d.z * ca, y3 = d.y;
        const persp = 1 / (1.7 - z3 * 0.55);
        tx = cx + x3 * R * persp; ty = cy + y3 * R * persp;
        const depth = (z3 + 1) / 2;
        p.x += (tx - p.x) * 0.14; p.y += (ty - p.y) * 0.14;
        size = 0.5 + depth * 1.7; alpha = 0.2 + depth * 0.7;
      }
      const col = p.violet ? state.colors.pAccent : state.colors.pMain;
      ctx.fillStyle = 'rgba(' + col + ',' + alpha + ')';
      ctx.fillRect(p.x - size / 2, p.y - size / 2, size, size);
    }
    ctx.globalCompositeOperation = 'source-over';
    requestAnimationFrame(loop);
  };
  loop();
}

function morphToName(){ heroPhase = 'name'; }

/* ================= init ================= */

document.addEventListener('DOMContentLoaded', () => {
  applyTheme(state.theme, true);

  renderCores();
  renderProjects();
  renderResearch();
  renderServices();
  renderIndustries();
  renderBuiltWith();

  initBg();
  initHero();
  buildHeat();
  runBoot();
  startClock();
  initNav();
  initReveal();
  initPointer();
  initContactForm();

  document.getElementById('themeToggle').addEventListener('click', () => {
    applyTheme(state.theme === 'light' ? 'dark' : 'light');
  });

  document.getElementById('paletteBtn').addEventListener('click', openPalette);
  document.getElementById('paletteOverlay').addEventListener('click', (e) => {
    if (e.target.id === 'paletteOverlay') closePalette();
  });
  document.getElementById('paletteInput').addEventListener('input', (e) => {
    renderPaletteResults(e.target.value);
  });

  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); togglePalette(); }
    if (e.key === 'Escape') closePalette();
  });
});
