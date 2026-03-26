'use strict';

// ── STATE ──────────────────────────────────────────────────
const state = {
  currentLevel: 0,
  levelStack: ['level-0'],
  nameStack: ['OBSERVABLE UNIVERSE'],
  transitioning: false
};

// ── DATA ───────────────────────────────────────────────────
const GALAXY_DATA = {
  'level-1-milkyway': {
    title: 'MILKY WAY GALAXY',
    stats: [
      { key: 'DIAMETER', val: '105,700 LY' },
      { key: 'STARS', val: '200–400 BILLION' },
      { key: 'AGE', val: '13.61 BILLION YRS' },
      { key: 'TYPE', val: 'BARRED SPIRAL (SBbc)' },
      { key: 'DARK MATTER', val: '~85% MASS' },
      { key: 'CENTER', val: 'SGR A* (4.1M M☉)' }
    ],
    body: `The Milky Way is a barred spiral galaxy containing our Solar System. From within, it appears as a band of light arching across the night sky — roughly 105,700 light-years in diameter. Its central bar stretches ~27,000 light-years, flanked by four major spiral arms. The galaxy rotates once every 225–250 million years at our solar system's position — a period called the cosmic year. Select a region to drill deeper.`
  },
  'level-1-andromeda': {
    title: 'ANDROMEDA GALAXY (M31)',
    stats: [
      { key: 'DISTANCE', val: '2.537M LY' },
      { key: 'DIAMETER', val: '220,000 LY' },
      { key: 'STARS', val: '~1 TRILLION' },
      { key: 'COLLISION ETA', val: '4.5B YEARS' },
      { key: 'TYPE', val: 'BARRED SPIRAL (SA(s)b)' },
      { key: 'BLACK HOLE', val: '100M SOLAR MASSES' }
    ],
    body: `M31, the Andromeda Galaxy, is the largest member of the Local Group and our nearest major galactic neighbor. Visible to the naked eye as a faint smudge, it spans six full moons in angular width. On collision course with the Milky Way, it approaches at 110 km/s. The resulting merger — billions of years hence — will reshape both galaxies into a giant elliptical. Select the nucleus to investigate further.`
  },
  'level-1-triangulum': {
    title: 'TRIANGULUM GALAXY (M33)',
    stats: [
      { key: 'DISTANCE', val: '2.73M LY' },
      { key: 'DIAMETER', val: '60,000 LY' },
      { key: 'STARS', val: '~40 BILLION' },
      { key: 'TYPE', val: 'SPIRAL (SA(s)cd)' },
      { key: 'NOTABLE', val: 'NGC 604 HII REGION' },
      { key: 'VISIBILITY', val: 'NAKED EYE (DARK SKY)' }
    ],
    body: `The Triangulum Galaxy is the third-largest member of the Local Group. Unlike most galaxies, it appears to lack a central supermassive black hole — or has one far too small to detect. Its most remarkable feature is NGC 604, the largest known star-forming HII region in the Local Group. Select the core region to examine it up close.`
  },
  'level-1-lmc': {
    title: 'LARGE MAGELLANIC CLOUD',
    stats: [
      { key: 'DISTANCE', val: '158,200 LY' },
      { key: 'DIAMETER', val: '14,000 LY' },
      { key: 'STARS', val: '~30 BILLION' },
      { key: 'TYPE', val: 'IRREGULAR DWARF' },
      { key: 'SN 1987A', val: 'NEAREST SUPERNOVA (MODERN)' },
      { key: 'TARANTULA', val: 'LARGEST NEBULA (LOCAL GROUP)' }
    ],
    body: `The Large Magellanic Cloud is a satellite galaxy of the Milky Way, visible from the Southern Hemisphere as a detached piece of the Milky Way. Classified as an irregular dwarf galaxy, it hosts an intense burst of star formation — centered on the Tarantula Nebula, the most luminous nebula in the Local Group. In 1987, it was the site of Supernova 1987A — the closest observed supernova in nearly 400 years.`
  }
};

const TERMINAL_STATS = {
  'level-2-core': [
    { key: 'MASS', val: '4.1M M☉' }, { key: 'DISTANCE TO EARTH', val: '26,000 LY' },
    { key: 'EVENT HORIZON', val: '~12.4M KM' }, { key: 'FLARE FREQUENCY', val: 'DAILY X-RAY FLARES' },
    { key: 'CONFIRMED', val: 'EHT IMAGE 2022' }, { key: 'ORBIT PERIOD (S2)', val: '16.05 YEARS' }
  ],
  'level-2-orion': [
    { key: 'ARM LENGTH', val: '~10,000 LY' }, { key: 'ARM WIDTH', val: '~3,500 LY' },
    { key: 'DIST TO CORE', val: '26,000 LY' }, { key: 'ORBITAL SPEED', val: '220 KM/S' },
    { key: 'COSMIC YEAR', val: '225–250M YEARS' }, { key: 'NEIGHBOR ARMS', val: 'PERSEUS / SAGITTARIUS' }
  ],
  'level-2-nebula': [
    { key: 'DISTANCE', val: '7,500 LY' }, { key: 'SPAN', val: '300 LY' },
    { key: 'ETA CARINAE MASS', val: '100 M☉' }, { key: 'LUMINOSITY', val: '5M × SOLAR' },
    { key: 'IMAGED BY JWST', val: '2022' }, { key: 'ARM', val: 'CARINA–SAGITTARIUS' }
  ],
  'level-2-andromeda-core': [
    { key: 'BLACK HOLE MASS', val: '100M M☉' }, { key: 'NUCLEUS TYPE', val: 'DOUBLE (P1 + P2)' },
    { key: 'APPROACH SPEED', val: '110 KM/S' }, { key: 'MERGER ETA', val: '~4.5B YEARS' },
    { key: 'DISTANCE', val: '2.537M LY' }, { key: 'GALAXY TYPE', val: 'SA(s)b SPIRAL' }
  ],
  'level-2-triangulum-core': [
    { key: 'NGC 604 SPAN', val: '1,500 LY' }, { key: 'HOT STARS', val: '200+ O-TYPE' },
    { key: 'TEMPERATURE', val: '40,000–50,000 K' }, { key: 'DISTANCE', val: '2.73M LY' },
    { key: 'REGION TYPE', val: 'HII IONIZED GAS' }, { key: 'IMAGED BY', val: 'HUBBLE / JWST' }
  ],
  'level-2-tarantula': [
    { key: 'DISTANCE', val: '158,000 LY' }, { key: 'SPAN', val: '1,000 LY' },
    { key: 'CLUSTER', val: 'R136 (O-STARS)' }, { key: 'STAR TEMP', val: '~50,000 K' },
    { key: 'SN 1987A', val: 'INSIDE THIS REGION' }, { key: 'IMAGED BY JWST', val: '2022' }
  ]
};

// ── DOM ────────────────────────────────────────────────────
const reticle     = document.getElementById('reticle');
const hudCoords   = document.getElementById('hud-coords');
const hudZoom     = document.getElementById('hud-zoom-level');
const hudStatus   = document.getElementById('hud-status');
const hudDepth    = document.getElementById('hud-depth');
const infoPanel   = document.getElementById('info-panel');
const panelTitle  = document.getElementById('panel-title');
const panelBody   = document.getElementById('panel-body');
const backBtn     = document.getElementById('back-btn');
const tapLayer    = document.getElementById('tap-effects-layer');
const termDisplay = document.getElementById('terminal-display');
const termTitle   = document.getElementById('term-title');
const termBody    = document.getElementById('term-body');
const termStats   = document.getElementById('term-stats');
const termBackBtn = document.getElementById('term-back-btn');
const crumb1      = document.getElementById('crumb-1');
const crumb2      = document.getElementById('crumb-2');
const crumb3      = document.getElementById('crumb-3');
const crumbSep1   = document.getElementById('crumb-sep-1');
const crumbSep2   = document.getElementById('crumb-sep-2');
const zoomOverlay = document.getElementById('zoom-overlay');

// ── MOUSE ──────────────────────────────────────────────────
document.addEventListener('mousemove', e => {
  reticle.style.left = e.clientX + 'px';
  reticle.style.top  = e.clientY + 'px';
});

// ── CANVAS HELPERS ─────────────────────────────────────────
function initStarfield(canvasId, starCount, withNebula = false) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const stars = Array.from({ length: starCount }, () => ({
    x: Math.random(), y: Math.random(),
    r: Math.random() * 1.8 + 0.2,
    a: Math.random() * 0.6 + 0.3,
    tw: Math.random() * Math.PI * 2,
    sp: Math.random() * 0.008 + 0.002
  }));
  let frame = 0;

  function draw() {
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);
    const bg = ctx.createRadialGradient(W*.5,H*.5,0,W*.5,H*.5,W*.8);
    bg.addColorStop(0,'rgba(4,12,28,1)'); bg.addColorStop(1,'rgba(0,2,8,1)');
    ctx.fillStyle = bg; ctx.fillRect(0,0,W,H);

    if (withNebula) {
      const blobs = [
        {cx:.5,cy:.5,rx:.25,ry:.15,c:'60,100,200',a:.12},
        {cx:.35,cy:.4,rx:.18,ry:.12,c:'100,60,200',a:.09},
        {cx:.65,cy:.6,rx:.2,ry:.14,c:'60,100,200',a:.07},
        {cx:.55,cy:.35,rx:.12,ry:.1,c:'100,60,200',a:.1},
      ];
      blobs.forEach(b => {
        const g = ctx.createRadialGradient(b.cx*W,b.cy*H,0,b.cx*W,b.cy*H,b.rx*W);
        g.addColorStop(0,`rgba(${b.c},${b.a})`); g.addColorStop(1,`rgba(${b.c},0)`);
        ctx.fillStyle = g; ctx.beginPath();
        ctx.ellipse(b.cx*W,b.cy*H,b.rx*W,b.ry*H,0,0,Math.PI*2); ctx.fill();
      });
      const band = ctx.createLinearGradient(0,H*.25,W,H*.75);
      band.addColorStop(0,'rgba(100,140,200,0)'); band.addColorStop(.5,'rgba(180,200,255,0.10)'); band.addColorStop(1,'rgba(100,140,200,0)');
      ctx.fillStyle = band; ctx.fillRect(0,0,W,H);
    }

    for (const s of stars) {
      const t = Math.sin(s.tw + frame * s.sp);
      const alpha = s.a * (0.7 + 0.3 * t);
      const sx = s.x * W, sy = s.y * H;
      const g = ctx.createRadialGradient(sx,sy,0,sx,sy,s.r*2.5);
      g.addColorStop(0,`rgba(255,255,255,${alpha})`); g.addColorStop(1,'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx,sy,s.r*2.5,0,Math.PI*2); ctx.fill();
    }
  }

  function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  window.addEventListener('resize', resize); resize();
  (function loop() { frame++; draw(); requestAnimationFrame(loop); })();
}

function drawGalaxyShape(canvasId, type) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function draw() {
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0,0,W,H);
    ctx.fillStyle='rgba(0,2,10,1)'; ctx.fillRect(0,0,W,H);
    const cx = W*.5, cy = H*.5, r = Math.min(W,H)*.38;

    if (type === 'milkyway') {
      // Core glow
      let g = ctx.createRadialGradient(cx,cy,0,cx,cy,r*.25);
      g.addColorStop(0,'rgba(255,255,220,0.9)'); g.addColorStop(.3,'rgba(255,200,120,0.5)'); g.addColorStop(1,'rgba(0,0,0,0)');
      ctx.fillStyle=g; ctx.beginPath(); ctx.arc(cx,cy,r*.25,0,Math.PI*2); ctx.fill();
      // Disk glow
      g = ctx.createRadialGradient(cx,cy,0,cx,cy,r);
      g.addColorStop(0,'rgba(180,200,255,0.18)'); g.addColorStop(.5,'rgba(80,120,220,0.08)'); g.addColorStop(1,'rgba(0,0,0,0)');
      ctx.fillStyle=g; ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.fill();
      // Spiral arms
      const armCols = ['rgba(0,229,255,0.3)','rgba(26,111,255,0.3)','rgba(0,229,255,0.2)','rgba(100,160,255,0.25)'];
      for (let a=0;a<4;a++) {
        const offset = (a/4)*Math.PI*2;
        ctx.beginPath();
        for (let t=0;t<Math.PI*3;t+=0.04) {
          const d=(t/(Math.PI*3))*r, ang=t+offset;
          const x=cx+Math.cos(ang)*d, y=cy+Math.sin(ang)*d*.5;
          t===0 ? ctx.moveTo(x,y) : ctx.lineTo(x,y);
        }
        ctx.strokeStyle=armCols[a]; ctx.lineWidth=3; ctx.stroke();
        // Arm stars
        for (let t=.2;t<Math.PI*3;t+=.15) {
          const d=(t/(Math.PI*3))*r;
          const ang=t+offset+(Math.random()-.5)*.3;
          const sc=(Math.random()-.5)*d*.15;
          ctx.beginPath(); ctx.arc(cx+Math.cos(ang)*(d+sc),cy+Math.sin(ang)*(d+sc)*.5,Math.random()*2+.5,0,Math.PI*2);
          ctx.fillStyle=`rgba(200,230,255,${.4+Math.random()*.5})`; ctx.fill();
        }
      }
      // Bar
      ctx.save(); ctx.translate(cx,cy); ctx.rotate(-.3);
      g=ctx.createLinearGradient(-r*.22,0,r*.22,0);
      g.addColorStop(0,'rgba(255,240,200,0)'); g.addColorStop(.5,'rgba(255,240,200,0.35)'); g.addColorStop(1,'rgba(255,240,200,0)');
      ctx.fillStyle=g; ctx.fillRect(-r*.22,-8,r*.44,16); ctx.restore();
      ctx.save(); ctx.translate(cx,cy); ctx.rotate(.1);
      ctx.fillStyle='rgba(0,0,0,0.25)'; ctx.fillRect(-r*.35,-4,r*.7,8); ctx.restore();

    } else if (type === 'andromeda') {
      let g=ctx.createRadialGradient(cx,cy,0,cx,cy,r);
      g.addColorStop(0,'rgba(255,240,180,0.95)'); g.addColorStop(.2,'rgba(255,200,100,0.6)');
      g.addColorStop(.6,'rgba(200,160,60,0.2)'); g.addColorStop(1,'rgba(0,0,0,0)');
      ctx.fillStyle=g; ctx.save(); ctx.translate(cx,cy); ctx.scale(1,.55);
      ctx.beginPath(); ctx.arc(0,0,r,0,Math.PI*2); ctx.fill(); ctx.restore();
      for (let i=0;i<2000;i++) {
        const a=Math.random()*Math.PI*2, d=Math.pow(Math.random(),1.5)*r;
        ctx.beginPath(); ctx.arc(cx+Math.cos(a)*d,cy+Math.sin(a)*d*.55,Math.random()*1.5,0,Math.PI*2);
        ctx.fillStyle=`rgba(255,240,200,${Math.random()*.6+.1})`; ctx.fill();
      }

    } else if (type === 'triangulum') {
      let g=ctx.createRadialGradient(cx,cy,0,cx,cy,r*.8);
      g.addColorStop(0,'rgba(120,255,200,0.6)'); g.addColorStop(.5,'rgba(0,85,255,0.25)'); g.addColorStop(1,'rgba(0,0,0,0)');
      ctx.fillStyle=g; ctx.beginPath(); ctx.arc(cx,cy,r*.8,0,Math.PI*2); ctx.fill();
      for (let a=0;a<3;a++) {
        const off=(a/3)*Math.PI*2;
        ctx.beginPath();
        for (let t=0;t<Math.PI*2.5;t+=.05) {
          const d=(t/(Math.PI*2.5))*r*.7, ang=t+off;
          const x=cx+Math.cos(ang)*d, y=cy+Math.sin(ang)*d*.6;
          t===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
        }
        ctx.strokeStyle='rgba(124,255,203,0.25)'; ctx.lineWidth=2.5; ctx.stroke();
      }
      for (let i=0;i<1500;i++) {
        const a=Math.random()*Math.PI*2, d=Math.pow(Math.random(),1.2)*r*.8;
        ctx.beginPath(); ctx.arc(cx+Math.cos(a)*d,cy+Math.sin(a)*d*.65,Math.random()*1.6,0,Math.PI*2);
        ctx.fillStyle=`rgba(200,255,230,${Math.random()*.6+.15})`; ctx.fill();
      }

    } else if (type === 'lmc') {
      for (let i=0;i<5;i++) {
        const bx=cx+(Math.random()-.5)*r*.6, by=cy+(Math.random()-.5)*r*.6, br=r*(.3+Math.random()*.3);
        const g=ctx.createRadialGradient(bx,by,0,bx,by,br);
        const col=i%2===0?'255,120,0':'255,60,60';
        g.addColorStop(0,`rgba(${col},0.4)`); g.addColorStop(1,`rgba(${col},0)`);
        ctx.fillStyle=g; ctx.beginPath(); ctx.arc(bx,by,br,0,Math.PI*2); ctx.fill();
      }
      const ng=ctx.createRadialGradient(cx+r*.1,cy-r*.05,0,cx+r*.1,cy-r*.05,r*.22);
      ng.addColorStop(0,'rgba(255,80,40,0.7)'); ng.addColorStop(.4,'rgba(255,120,40,0.35)'); ng.addColorStop(1,'rgba(0,0,0,0)');
      ctx.fillStyle=ng; ctx.beginPath(); ctx.arc(cx+r*.1,cy-r*.05,r*.22,0,Math.PI*2); ctx.fill();
      for (let i=0;i<1800;i++) {
        const a=Math.random()*Math.PI*2, d=Math.pow(Math.random(),.8)*r*1.1;
        ctx.beginPath(); ctx.arc(cx+Math.cos(a)*d+(Math.random()-.5)*30,cy+Math.sin(a)*d*.85+(Math.random()-.5)*30,Math.random()*1.8+.2,0,Math.PI*2);
        ctx.fillStyle=`rgba(255,220,160,${Math.random()*.7+.1})`; ctx.fill();
      }
    }
  }

  function resize() { canvas.width=window.innerWidth; canvas.height=window.innerHeight; draw(); }
  window.addEventListener('resize', resize); resize();
}

// Init all canvases
initStarfield('starfield-canvas', 1800, true);
drawGalaxyShape('milkyway-canvas',   'milkyway');
drawGalaxyShape('andromeda-canvas',  'andromeda');
drawGalaxyShape('triangulum-canvas', 'triangulum');
drawGalaxyShape('lmc-canvas',        'lmc');

// ── TAP FX ─────────────────────────────────────────────────
function spawnTapFX(x, y) {
  for (let i=0;i<3;i++) {
    const el = document.createElement('div');
    el.className = `tap-ripple r${i+1}`;
    el.style.left = x+'px'; el.style.top = y+'px';
    tapLayer.appendChild(el);
    setTimeout(() => el.remove(), 900);
  }
  [0,45,90,135,180,225,270,315].forEach(deg => {
    const l = document.createElement('div');
    l.className = 'zoom-line';
    l.style.cssText = `left:${x}px;top:${y}px;width:120px;transform:rotate(${deg}deg);transform-origin:0 50%`;
    tapLayer.appendChild(l);
    setTimeout(() => l.remove(), 600);
  });
  const flash = document.createElement('div');
  flash.className = 'zoom-flash';
  tapLayer.appendChild(flash);
  setTimeout(() => flash.remove(), 400);
}

// ── TRANSITIONS ────────────────────────────────────────────
function transitionTo(targetId, labelName, tapX, tapY) {
  if (state.transitioning) return;
  state.transitioning = true;
  spawnTapFX(tapX, tapY);
  hudStatus.textContent = `APPROACHING ${labelName} …`;
  zoomOverlay.style.opacity = '1';
  zoomOverlay.style.pointerEvents = 'all';

  setTimeout(() => {
    document.querySelectorAll('.level').forEach(l => l.classList.add('hidden'));
    const targetEl = document.getElementById(targetId);
    const isTerminal = targetEl?.classList.contains('terminal-level');

    if (isTerminal) {
      showTerminal(targetEl);
    } else {
      if (targetEl) {
        targetEl.classList.remove('hidden');
        targetEl.classList.add('level-entering');
        setTimeout(() => targetEl.classList.remove('level-entering'), 1000);
      }
      state.levelStack.push(targetId);
      state.nameStack.push(labelName);
      state.currentLevel = parseInt(targetEl?.dataset.level || '1');
      const data = GALAXY_DATA[targetId];
      if (data) showInfoPanel(data);
      updateBreadcrumb(); updateHUD(labelName);
    }

    zoomOverlay.style.opacity = '0';
    zoomOverlay.style.pointerEvents = 'none';
    backBtn.classList.remove('hidden');
    setTimeout(() => { state.transitioning = false; }, 300);
  }, 350);
}

function goBack() {
  if (state.levelStack.length <= 1 || state.transitioning) return;
  state.transitioning = true;
  termDisplay.classList.add('hidden');
  zoomOverlay.style.opacity = '1';
  zoomOverlay.style.pointerEvents = 'all';

  setTimeout(() => {
    state.levelStack.pop(); state.nameStack.pop();
    const prevId = state.levelStack[state.levelStack.length-1];
    const prevName = state.nameStack[state.nameStack.length-1];
    document.querySelectorAll('.level').forEach(l => l.classList.add('hidden'));
    const prevEl = document.getElementById(prevId);
    if (prevEl) { prevEl.classList.remove('hidden'); state.currentLevel = parseInt(prevEl.dataset.level||'0'); }
    const data = GALAXY_DATA[prevId];
    if (data) showInfoPanel(data); else hideInfoPanel();
    if (state.levelStack.length <= 1) { backBtn.classList.add('hidden'); hideInfoPanel(); }
    updateBreadcrumb(); updateHUD(prevName);
    zoomOverlay.style.opacity = '0';
    zoomOverlay.style.pointerEvents = 'none';
    setTimeout(() => { state.transitioning = false; }, 300);
  }, 350);
}

// ── PANEL ──────────────────────────────────────────────────
function showInfoPanel(data) {
  panelTitle.textContent = data.title;
  panelBody.innerHTML = `<div style="margin-bottom:18px;">${data.body}</div>`
    + data.stats.map(s=>`<div class="stat-row"><span class="stat-label">${s.key}</span><span class="stat-value">${s.val}</span></div>`).join('');
  infoPanel.classList.remove('hidden');
}
function hideInfoPanel() { infoPanel.classList.add('hidden'); }

// ── TERMINAL ───────────────────────────────────────────────
function showTerminal(el) {
  const stats = TERMINAL_STATS[el.id] || [];
  termTitle.textContent = el.dataset.title;
  termBody.textContent  = el.dataset.body;
  termStats.innerHTML = stats.map(s=>`<div class="term-stat-cell"><div class="term-stat-key">${s.key}</div><div class="term-stat-val">${s.val}</div></div>`).join('');
  termDisplay.classList.remove('hidden');
  state.levelStack.push(el.id);
  state.nameStack.push(el.dataset.title);
  updateBreadcrumb();
  hudStatus.textContent = `INTEL RETRIEVED · ${el.dataset.title}`;
}

function typeWrite(el, text, speed, cb) {
  el.textContent = ''; el.classList.add('typing-cursor');
  let i = 0;
  const iv = setInterval(() => {
    el.textContent += text[i++];
    if (i >= text.length) { clearInterval(iv); el.classList.remove('typing-cursor'); cb && cb(); }
  }, speed);
}

// ── BREADCRUMB / HUD ───────────────────────────────────────
function updateBreadcrumb() {
  const n = state.nameStack;
  crumb1.textContent=''; crumb2.textContent=''; crumb3.textContent='';
  const sep0 = document.getElementById('crumb-sep-0');
  if (sep0) sep0.style.display='none';
  crumbSep1.style.display='none'; crumbSep2.style.display='none';
  if (n[1]) { crumb1.textContent=n[1]; if(sep0) sep0.style.display=''; crumb1.classList.add('active'); }
  if (n[2]) { crumb2.textContent=n[2]; crumbSep1.style.display=''; crumb2.classList.add('active'); }
  if (n[3]) { crumb3.textContent=n[3]; crumbSep2.style.display=''; crumb3.classList.add('active'); }
  document.querySelector('.crumb[data-level="0"]').classList.toggle('active', n.length<=1);
}

const ZOOM_LABELS  = ['1×','10×','100×','1000×'];
const DEPTH_LABELS = ['OUTER RIM','LOCAL GROUP','GALACTIC PLANE','DEEP CORE'];
function updateHUD(name) {
  hudZoom.textContent  = `ZOOM · ${ZOOM_LABELS[Math.min(state.currentLevel,3)]}`;
  hudDepth.textContent = `DEPTH · ${DEPTH_LABELS[Math.min(state.currentLevel,3)]}`;
  hudStatus.textContent = `SECTOR LOCKED · ${name}`;
}

// ── EVENTS ─────────────────────────────────────────────────
document.querySelectorAll('.sector-node').forEach(node => {
  node.addEventListener('click', () => {
    const rect = node.getBoundingClientRect();
    if (node.dataset.coords) hudCoords.textContent = node.dataset.coords;
    transitionTo(node.dataset.target, node.dataset.name, rect.left+rect.width/2, rect.top+rect.height/2);
  });
  node.addEventListener('mouseenter', () => { hudStatus.textContent = `TARGET LOCKED · ${node.dataset.name} — CLICK TO ENTER`; });
  node.addEventListener('mouseleave', () => { hudStatus.textContent = 'TAP ANY SECTOR TO INITIATE APPROACH'; });
});

backBtn.addEventListener('click', goBack);
termBackBtn.addEventListener('click', () => { termDisplay.classList.add('hidden'); goBack(); });
document.addEventListener('keydown', e => { if (e.key==='Escape') goBack(); });

document.querySelectorAll('.crumb').forEach(c => {
  c.addEventListener('click', () => {
    const target = parseInt(c.dataset.level);
    if (isNaN(target)) return;
    const steps = state.levelStack.length - 1 - target;
    for (let i=0;i<steps;i++) setTimeout(goBack, i*80);
  });
});

// ── IDLE MESSAGES ──────────────────────────────────────────
const IDLE = ['TAP ANY SECTOR TO INITIATE APPROACH','SCANNING LOCAL GROUP …','SIGNAL LOCKED · AWAITING INPUT','DEEP SPACE NAVIGATOR ONLINE','CRAFT VELOCITY: 220,000 KM/S'];
let idleIdx = 0;
setInterval(() => { if (state.levelStack.length===1) hudStatus.textContent = IDLE[idleIdx=(idleIdx+1)%IDLE.length]; }, 4000);

// ── INIT COMPLETE ───────────────────────────────────────────
