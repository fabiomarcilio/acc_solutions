// ===================== MARCAS (imagens reais via Google Favicon Service) =====================
const BRANDS = [
  { name: 'NVIDIA', domain: 'nvidia.com', sub: 'GeForce · RTX' },
  { name: 'Intel', domain: 'intel.com', sub: 'Processadores' },
  { name: 'AMD', domain: 'amd.com', sub: 'Ryzen · Radeon' },
  { name: 'Apple', domain: 'apple.com', sub: 'MacBook · iMac' },
  { name: 'ASUS', domain: 'asus.com', sub: 'ROG · ZenBook' },
  { name: 'Dell', domain: 'dell.com', sub: 'Tecnologia' },
  { name: 'Samsung', domain: 'samsung.com', sub: 'Galaxy · Odyssey' },
  { name: 'Lenovo', domain: 'lenovo.com', sub: 'ThinkPad · IdeaPad' },
  { name: 'HP', domain: 'hp.com', sub: 'Hewlett-Packard' },
  { name: 'Acer', domain: 'acer.com', sub: 'Predator · Aspire' },
  { name: 'Microsoft', domain: 'microsoft.com', sub: 'Surface · Windows' },
  { name: 'MSI', domain: 'msi.com', sub: 'Gaming · Creator' },
  { name: 'Toshiba', domain: 'toshiba.com', sub: 'Dynabook' },
  { name: 'Cisco', domain: 'cisco.com', sub: 'Networking' },
  { name: 'Seagate', domain: 'seagate.com', sub: 'Storage' },
  { name: 'WD', domain: 'wdc.com', sub: 'Western Digital' },
  { name: 'Razer', domain: 'razer.com', sub: 'Periféricos Gamer' },
  { name: 'Logitech', domain: 'logitech.com', sub: 'Acessórios' },
  { name: 'Kingston', domain: 'kingston.com', sub: 'Memórias' },
  { name: 'Gigabyte', domain: 'gigabyte.com', sub: 'Placas · GPUs' },
  { name: 'Corsair', domain: 'corsair.com', sub: 'Hardware Gamer' },
  { name: 'TP-Link', domain: 'tp-link.com', sub: 'Redes Wi-Fi' },
  { name: 'Philips', domain: 'philips.com', sub: 'Monitores' },
  { name: 'EVGA', domain: 'evga.com', sub: 'GPUs · Fontes' }
];
const faviconURL = d => `https://www.google.com/s2/favicons?domain=${d}&sz=128`;

// ===================== MOSAICO =====================
const mosaic = document.getElementById('mosaic');
BRANDS.forEach((b, i) => {
  const tile = document.createElement('div');
  tile.className = 'mosaic-tile';
  tile.style.setProperty('--d', (i * 0.07) + 's');
  tile.innerHTML = `
    <img src="${faviconURL(b.domain)}" alt="${b.name}" onerror="this.parentElement.classList.add('img-failed')">
    <span class="tile-fallback">${b.name}</span>
    <span class="tile-name">${b.name}</span>`;
  mosaic.appendChild(tile);
});

// ===================== SEQUÊNCIA =====================
const mainLogoStage = document.getElementById('mainLogoStage');
const progressContainer = document.getElementById('progressContainer');
const preloader = document.getElementById('preloader');

function convergeMosaic() {
  const tiles = document.querySelectorAll('.mosaic-tile');
  const cx = window.innerWidth / 2, cy = window.innerHeight / 2;
  tiles.forEach((tile, i) => {
    const r = tile.getBoundingClientRect();
    const dx = cx - (r.left + r.width / 2);
    const dy = cy - (r.top + r.height / 2);
    tile.style.animation = 'none';
    void tile.offsetWidth;
    tile.style.opacity = '1';
    tile.style.transition = `transform 1s cubic-bezier(.55,-.15,.85,.5) ${i * 0.022}s, opacity .8s ease ${0.35 + i * 0.022}s`;
    tile.style.transform = `translate(${dx}px, ${dy}px) rotate(${(i % 2 ? 1 : -1) * 540}deg) scale(0)`;
    tile.style.opacity = '0';
  });
}
setTimeout(convergeMosaic, 2700);
setTimeout(() => {
  mosaic.style.display = 'none';
  mainLogoStage.classList.add('visible');
  progressContainer.classList.add('visible');
  startProgress();
}, 3900);

// ===================== PROGRESSO =====================
const progressFill = document.getElementById('progressFill');
const progressPercent = document.getElementById('progressPercent');
const statusMsg = document.getElementById('statusMsg');
const statusMessages = ['INICIALIZANDO SISTEMA','CARREGANDO MÓDULOS','CONECTANDO SERVIDOR','VERIFICANDO COMPONENTES','CARREGANDO INTERFACE','PREPARANDO AMBIENTE','SISTEMA PRONTO'];
let currentProgress = 0, progressStarted = false;
function startProgress() { if (progressStarted) return; progressStarted = true; updateProgress(); }
function updateProgress() {
  currentProgress = Math.min(currentProgress + Math.random() * 7 + 3, 100);
  progressFill.style.width = currentProgress + '%';
  progressPercent.textContent = Math.floor(currentProgress) + '%';
  statusMsg.textContent = statusMessages[Math.min(Math.floor(currentProgress / 15), statusMessages.length - 1)];
  if (currentProgress < 100) setTimeout(updateProgress, Math.random() * 180 + 90);
  else setTimeout(() => { preloader.classList.add('hidden'); document.body.style.overflow = 'auto'; }, 1200);
}
document.body.style.overflow = 'hidden';

// ===================== CANVAS PRELOADER =====================
const pCanvas = document.getElementById('preloader-canvas');
const pCtx = pCanvas.getContext('2d');
let pWidth, pHeight, circuitNodes = [], circuitPulses = [];
function resizePreloader() {
  pWidth = pCanvas.width = window.innerWidth;
  pHeight = pCanvas.height = window.innerHeight;
  circuitNodes = [];
  const spacing = 100;
  for (let x = 0; x < pWidth; x += spacing)
    for (let y = 0; y < pHeight; y += spacing)
      if (Math.random() > 0.4) circuitNodes.push({ x: x + Math.random() * 40, y: y + Math.random() * 40, connections: [], phase: Math.random() * Math.PI * 2 });
  circuitNodes.forEach((node, i) => {
    node.connections = circuitNodes.filter((n, j) => {
      const dist = Math.hypot(n.x - node.x, n.y - node.y);
      return dist < 200 && dist > 0 && j !== i;
    }).slice(0, 2);
  });
}
function drawPreloaderCircuits() {
  pCtx.clearRect(0, 0, pWidth, pHeight);
  const time = Date.now() * 0.001;
  circuitNodes.forEach(node => {
    node.connections.forEach(target => {
      pCtx.beginPath();
      pCtx.strokeStyle = `rgba(0,212,255,${0.12 + Math.sin(time * 2 + node.phase) * 0.08})`;
      pCtx.lineWidth = 1;
      const midX = (node.x + target.x) / 2;
      pCtx.moveTo(node.x, node.y); pCtx.lineTo(midX, node.y); pCtx.lineTo(midX, target.y); pCtx.lineTo(target.x, target.y);
      pCtx.stroke();
    });
  });
  circuitNodes.forEach(node => {
    pCtx.beginPath();
    pCtx.fillStyle = `rgba(0,212,255,${0.3 + Math.sin(time * 2 + node.phase) * 0.15})`;
    pCtx.arc(node.x, node.y, 2 * (1 + Math.sin(time * 3 + node.phase) * 0.3), 0, Math.PI * 2);
    pCtx.fill();
  });
  circuitPulses.forEach((pulse, i) => {
    pulse.progress += 0.008;
    if (pulse.progress >= 1) { circuitPulses.splice(i, 1); return; }
    const path = pulse.path, totalLen = path.length - 1;
    const seg = Math.floor(pulse.progress * totalLen), t = (pulse.progress * totalLen) - seg;
    if (seg < totalLen) {
      const p1 = path[seg], p2 = path[seg + 1];
      pCtx.beginPath();
      pCtx.fillStyle = `rgba(0,212,255,${1 - pulse.progress})`;
      pCtx.shadowColor = '#00d4ff'; pCtx.shadowBlur = 15;
      pCtx.arc(p1.x + (p2.x - p1.x) * t, p1.y + (p2.y - p1.y) * t, 2.5, 0, Math.PI * 2);
      pCtx.fill(); pCtx.shadowBlur = 0;
    }
  });
  if (Math.random() < 0.06 && circuitNodes.length) {
    const start = circuitNodes[Math.floor(Math.random() * circuitNodes.length)];
    if (start.connections.length) {
      const path = [start]; let cur = start;
      for (let i = 0; i < 5; i++) { const nx = cur.connections[Math.floor(Math.random() * cur.connections.length)]; if (nx) { path.push(nx); cur = nx; } }
      circuitPulses.push({ path, progress: 0 });
    }
  }
  requestAnimationFrame(drawPreloaderCircuits);
}
window.addEventListener('resize', resizePreloader);
resizePreloader();
drawPreloaderCircuits();

// ===================== SEÇÃO MARCAS =====================
const brandsGrid = document.getElementById('brandsGrid');
BRANDS.slice(0, 16).forEach(b => {
  const card = document.createElement('div');
  card.className = 'brand-card reveal';
  card.innerHTML = `
    <img src="${faviconURL(b.domain)}" alt="${b.name}" loading="lazy" onerror="this.style.display='none'">
    <div class="brand-logo">${b.name.toUpperCase()}</div>
    <div class="brand-sub">${b.sub}</div>`;
  brandsGrid.appendChild(card);
});

// ===================== CANVAS SITE =====================
const canvas = document.getElementById('circuit-bg');
const ctx = canvas.getContext('2d');
let width, height, nodes = [], pulses = [];
function resize() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  nodes = [];
  const spacing = 120;
  for (let x = 0; x < width; x += spacing)
    for (let y = 0; y < height; y += spacing)
      if (Math.random() > 0.4) nodes.push({ x: x + Math.random() * 40, y: y + Math.random() * 40, connections: [] });
  nodes.forEach((node, i) => {
    node.connections = nodes.filter((n, j) => {
      const dist = Math.hypot(n.x - node.x, n.y - node.y);
      return dist < 200 && dist > 0 && j !== i;
    }).slice(0, 3);
  });
}
function drawCircuits() {
  ctx.clearRect(0, 0, width, height);
  nodes.forEach(node => {
    node.connections.forEach(target => {
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(0,212,255,0.08)';
      ctx.lineWidth = 1;
      const midX = (node.x + target.x) / 2;
      ctx.moveTo(node.x, node.y); ctx.lineTo(midX, node.y); ctx.lineTo(midX, target.y); ctx.lineTo(target.x, target.y);
      ctx.stroke();
    });
  });
  nodes.forEach(node => {
    ctx.beginPath(); ctx.fillStyle = 'rgba(0,212,255,0.3)';
    ctx.arc(node.x, node.y, 2, 0, Math.PI * 2); ctx.fill();
  });
  pulses.forEach((pulse, i) => {
    pulse.progress += 0.008;
    if (pulse.progress >= 1) { pulses.splice(i, 1); return; }
    const path = pulse.path, totalLen = path.length - 1;
    const seg = Math.floor(pulse.progress * totalLen), t = (pulse.progress * totalLen) - seg;
    if (seg < totalLen) {
      const p1 = path[seg], p2 = path[seg + 1];
      ctx.beginPath();
      ctx.fillStyle = `rgba(0,212,255,${1 - pulse.progress})`;
      ctx.shadowColor = '#00d4ff'; ctx.shadowBlur = 15;
      ctx.arc(p1.x + (p2.x - p1.x) * t, p1.y + (p2.y - p1.y) * t, 3, 0, Math.PI * 2);
      ctx.fill(); ctx.shadowBlur = 0;
    }
  });
  if (Math.random() < 0.05 && nodes.length) {
    const start = nodes[Math.floor(Math.random() * nodes.length)];
    if (start.connections.length) {
      const path = [start]; let cur = start;
      for (let i = 0; i < 4; i++) { const nx = cur.connections[Math.floor(Math.random() * cur.connections.length)]; if (nx) { path.push(nx); cur = nx; } }
      pulses.push({ path, progress: 0 });
    }
  }
  requestAnimationFrame(drawCircuits);
}
window.addEventListener('resize', resize);
resize();
drawCircuits();

// ===================== GERAL =====================
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});
function toggleMenu() { document.getElementById('mobileMenu').classList.toggle('open'); }

const observer = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('active'); }); }, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target, target = parseInt(el.dataset.count);
      let current = 0; const step = target / 60;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = Math.floor(current) + (target === 98 ? '%' : '+');
      }, 25);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-num').forEach(el => counterObserver.observe(el));

function handleSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('formName').value.trim();
  const email = document.getElementById('formEmail').value.trim();
  const phone = document.getElementById('formPhone').value.trim();
  const service = document.getElementById('formService').value;
  const message = document.getElementById('formMessage').value.trim();
  const whatsappNumber = '5512991323749';
  const text = `*NOVO CONTATO - A.C&C Solutions*%0A%0A*Nome:* ${encodeURIComponent(name)}%0A*E-mail:* ${encodeURIComponent(email)}%0A*Telefone:* ${encodeURIComponent(phone || 'Não informado')}%0A*Serviço:* ${encodeURIComponent(service)}%0A*Mensagem:*%0A${encodeURIComponent(message)}`;
  window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank');
  const btn = e.target.querySelector('.form-submit');
  const originalHTML = btn.innerHTML;
  btn.innerHTML = '✓ Abrindo WhatsApp...';
  btn.style.background = 'linear-gradient(135deg, #00ff88, #00cc66)';
  setTimeout(() => { btn.innerHTML = originalHTML; btn.style.background = ''; e.target.reset(); }, 2500);
}
