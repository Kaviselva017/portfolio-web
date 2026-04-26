// ═══════════════════════════════════════════════════════════
// KS·OS FEATURES v2.0 — All 7 Enhanced Features
// ═══════════════════════════════════════════════════════════

// ─── 1. BLUEPRINT DATA (per project) ──────────────────────
/* exported openBlueprint, closeBlueprint, closeBlueprintOverlay, runSentiment, selectRole, toggleConsole, handleConsoleInput, toggleVoice */
/* global Chart, sendAI, scene, buildings, camera */

const blueprints = [
  {
    num: "001", title: "Inventory Management System",
    cat: "Database Systems",
    desc: "A SQL-driven inventory system implementing full CRUD operations with optimized queries. The system tracks stock levels, processes orders, and maintains data integrity across all operations using relational schema design.",
    stack: "Python, SQL, DBMS, Query Optimization, Schema Design",
    github: "https://github.com/Kaviselva017",
    metrics: [{v:"CRUD",l:"Operations"},{v:"Optimized",l:"Queries"},{v:"Zero",l:"Data Loss"},{v:"SQL",l:"Powered"}],
    diagram: `<span class="node">[ USER INPUT ]</span>  <span class="arrow">──▶</span>  <span class="node">[ PYTHON BACKEND ]</span>  <span class="arrow">──▶</span>  <span class="data">[ SQL DATABASE ]</span>
                                     │                           │
                              <span class="node">[ CRUD ENGINE ]</span>          <span class="secure">[ Schema Validator ]</span>
                                     │
                         <span class="arrow">──▶</span> <span class="node">[ QUERY OPTIMIZER ]</span> <span class="arrow">──▶</span> <span class="secure">[ DATA INTEGRITY CHECK ]</span>
                                     │
                              <span class="data">[ RESULT SET ]</span>  <span class="arrow">──▶</span>  <span class="node">[ OUTPUT ]</span>`,
    playground: "none"
  },
  {
    num: "002", title: "Sentiment Analysis using ML",
    cat: "Machine Learning / NLP",
    desc: "A supervised learning pipeline for sentiment classification. Raw text is cleaned, tokenized, and feature-extracted before being classified by a trained model. Performance evaluated using accuracy and precision metrics.",
    stack: "Python, Scikit-learn, NLP, Feature Extraction, Data Preprocessing",
    github: "https://github.com/Kaviselva017",
    metrics: [{v:"Supervised",l:"Model"},{v:"NLP",l:"Pipeline"},{v:"Python",l:"Core"},{v:"Accuracy",l:"Evaluated"}],
    diagram: `<span class="data">[ RAW TEXT INPUT ]</span>  <span class="arrow">──▶</span>  <span class="node">[ TEXT CLEANER ]</span>  <span class="arrow">──▶</span>  <span class="node">[ TOKENIZER ]</span>
                                                                   │
                                                    <span class="node">[ FEATURE EXTRACTOR ]</span>
                                                                   │
                                              <span class="secure">[ SUPERVISED ML MODEL ]</span>
                                                                   │
                         <span class="secure">[ POSITIVE ]</span>  ◀── <span class="node">[ CLASSIFIER ]</span> ──▶  <span class="data">[ NEGATIVE ]</span>  ──▶  <span class="node">[ NEUTRAL ]</span>`,
    playground: "sentiment"
  },
  {
    num: "003", title: "Fisherman Safety Monitoring",
    cat: "Architecture / Coastal Safety",
    desc: "A conceptual real-time safety system for maritime environments. Integrates coastal sensor data with alert logic to detect risk zones and dispatch warnings to fishermen operating near dangerous zones.",
    stack: "Software Architecture, Alert Logic, Risk Detection, Event Systems",
    github: "https://github.com/Kaviselva017",
    metrics: [{v:"Real-time",l:"Alerts"},{v:"Coastal",l:"Coverage"},{v:"Risk",l:"Detection"},{v:"Low",l:"Latency"}],
    diagram: `<span class="data">[ COASTAL SENSOR ]</span>  <span class="arrow">──▶</span>  <span class="node">[ DATA INGESTION ]</span>  <span class="arrow">──▶</span>  <span class="node">[ RISK ENGINE ]</span>
                                                                        │
                                                         <span class="secure">[ ZONE CLASSIFIER ]</span>
                                                                        │
                                          <span class="data">[ SAFE ZONE ]</span>       <span class="node">[ DANGER ZONE ]</span>
                                                              │
                                            <span class="arrow">──▶</span>  <span class="secure">[ ALERT DISPATCHER ]</span>
                                                              │
                                     <span class="data">[ SMS ALERT ]</span>   <span class="node">[ SIREN TRIGGER ]</span>   <span class="secure">[ LOG EVENT ]</span>`,
    playground: "none"
  },
  {
    num: "004", title: "Company AI Chatbot (RBAC)",
    cat: "Secure Backend / AI",
    desc: "An enterprise AI chatbot secured with Role-Based Access Control. Each request is authenticated, the user role is resolved, and access policies determine which data can be retrieved. Built with Python and SQL at Infosys.",
    stack: "Python, SQL, RBAC, Authentication, Authorization, JWT, API Security",
    github: "https://github.com/Kaviselva017",
    metrics: [{v:"Secure",l:"RBAC"},{v:"3",l:"Role Levels"},{v:"Auth",l:"Enforced"},{v:"Python",l:"Backend"}],
    diagram: `<span class="data">[ USER REQUEST ]</span>  <span class="arrow">──▶</span>  <span class="secure">[ AUTH LAYER ]</span>  <span class="arrow">──▶</span>  <span class="node">[ ROLE RESOLVER ]</span>
                                                                     │
                              ┌──────────────────────────────────────┤
                              ▼                    ▼                  ▼
                    <span class="secure">[ ADMIN ROLE ]</span>      <span class="node">[ STAFF ROLE ]</span>      <span class="data">[ GUEST ROLE ]</span>
                    Full Access         Limited Access      Read Only
                              │                    │                  │
                              └──────────────────────────────────────┘
                                                   │
                              <span class="arrow">──▶</span> <span class="secure">[ POLICY ENGINE ]</span>  <span class="arrow">──▶</span>  <span class="node">[ AI CHATBOT ]</span>  <span class="arrow">──▶</span>  <span class="data">[ RESPONSE ]</span>`,
    playground: "rbac"
  },
  {
    num: "005", title: "AI Road Monitoring System",
    cat: "AI / Computer Vision",
    desc: "A CNN-based vision system that detects road damage in real-time. Camera frames are preprocessed, features extracted via OpenCV, and classified by a neural network into damage categories for maintenance prioritization.",
    stack: "Python, OpenCV, CNN, Computer Vision, Data Preprocessing",
    github: "https://github.com/Kaviselva017",
    metrics: [{v:"CNN",l:"Model"},{v:"Real-time",l:"Detection"},{v:"OpenCV",l:"Vision"},{v:"Python",l:"Powered"}],
    diagram: `<span class="data">[ CAMERA FEED ]</span>  <span class="arrow">──▶</span>  <span class="node">[ FRAME EXTRACTOR ]</span>  <span class="arrow">──▶</span>  <span class="node">[ PREPROCESSING ]</span>
                                                                         │
                                                             <span class="secure">[ OpenCV PIPELINE ]</span>
                                                                         │
                                                          <span class="node">[ CNN FEATURE MAP ]</span>
                                                                         │
               <span class="secure">[ POTHOLE ]</span>   <span class="data">[ CRACK ]</span>   <span class="node">[ EROSION ]</span>  ◀──  <span class="node">[ CLASSIFIER ]</span>
                                                                         │
                                               <span class="arrow">──▶</span>  <span class="secure">[ MAINTENANCE ALERT ]</span>`,
    playground: "none"
  }
];

// ─── 2. BLUEPRINT MODAL ───────────────────────────────────
window.openBlueprint = function openBlueprint(idx) {
  const b = blueprints[idx];
  document.getElementById('bp-tag').textContent = `SYSTEM BLUEPRINT // ${b.num}`;
  document.getElementById('bp-title').textContent = b.title;
  document.getElementById('bp-cat').textContent = b.cat;
  document.getElementById('bp-desc').textContent = b.desc;
  document.getElementById('bp-stack').textContent = b.stack;
  document.getElementById('bp-github').href = b.github;
  document.getElementById('bp-metrics').innerHTML = b.metrics.map(m =>
    `<div class="bp-metric"><div class="bp-metric-val">${m.v}</div><div class="bp-metric-label">${m.l}</div></div>`
  ).join('');
  document.getElementById('bp-diagram').innerHTML = b.diagram;
  // Playground
  const pg = document.getElementById('bp-playground');
  if (b.playground === 'sentiment') {
    pg.innerHTML = `
      <div class="playground-title">// LIVE SENTIMENT ANALYZER</div>
      <textarea class="playground-input" id="pg-input" rows="3" placeholder="Type a sentence to analyze sentiment..."></textarea>
      <button class="playground-run" onclick="runSentiment()">▶ RUN ANALYSIS</button>
      <div class="playground-result" id="pg-result"></div>`;
  } else if (b.playground === 'rbac') {
    pg.innerHTML = `
      <div class="playground-title">// RBAC ACCESS SIMULATOR</div>
      <div class="rbac-visualizer">
        <div class="rbac-role" onclick="selectRole('admin',this)">
          <div class="rbac-role-name">ADMIN</div>
          <div class="rbac-access-item allowed">✓ View All Data</div>
          <div class="rbac-access-item allowed">✓ Modify Records</div>
          <div class="rbac-access-item allowed">✓ Delete Users</div>
          <div class="rbac-access-item allowed">✓ API Full Access</div>
        </div>
        <div class="rbac-role" onclick="selectRole('staff',this)">
          <div class="rbac-role-name">STAFF</div>
          <div class="rbac-access-item allowed">✓ View Own Data</div>
          <div class="rbac-access-item allowed">✓ Create Records</div>
          <div class="rbac-access-item denied">✗ Delete Users</div>
          <div class="rbac-access-item denied">✗ Admin Panel</div>
        </div>
        <div class="rbac-role" onclick="selectRole('guest',this)">
          <div class="rbac-role-name">GUEST</div>
          <div class="rbac-access-item allowed">✓ Public Data</div>
          <div class="rbac-access-item denied">✗ Create Records</div>
          <div class="rbac-access-item denied">✗ User Data</div>
          <div class="rbac-access-item denied">✗ API Access</div>
        </div>
      </div>
      <div class="rbac-output" id="rbac-out">← Click a role to simulate access check</div>`;
  } else {
    pg.innerHTML = '';
  }
  document.getElementById('blueprint-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

window.closeBlueprint = function closeBlueprint() {
  document.getElementById('blueprint-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

window.closeBlueprintOverlay = function closeBlueprintOverlay(e) {
  if (e.target === document.getElementById('blueprint-overlay')) window.closeBlueprint();
}

// Sentiment playground
window.runSentiment = function runSentiment() {
  const text = document.getElementById('pg-input')?.value?.trim();
  if (!text) return;
  const positive = ['good','great','excellent','amazing','love','happy','best','awesome','fantastic','wonderful','nice','positive','perfect'];
  const negative = ['bad','hate','terrible','awful','worst','sad','horrible','poor','disappointing','ugly','negative','broken'];
  const words = text.toLowerCase().split(/\s+/);
  let pos = 0, neg = 0;
  words.forEach(w => { if (positive.some(p=>w.includes(p))) pos++; if (negative.some(n=>w.includes(n))) neg++; });
  const sentiment = pos > neg ? '🟢 POSITIVE' : neg > pos ? '🔴 NEGATIVE' : '🟡 NEUTRAL';
  const confidence = Math.min(95, 55 + Math.abs(pos - neg) * 12);
  const res = document.getElementById('pg-result');
  res.style.display = 'block';
  res.innerHTML = `SENTIMENT: <span style="color:var(--cyan)">${sentiment}</span>\nCONFIDENCE: <span style="color:var(--amber)">${confidence}%</span>\nFEATURES_DETECTED: ${pos + neg} | TOKENS: ${words.length}`;
}

// RBAC playground
window.selectRole = function selectRole(role, el) {
  document.querySelectorAll('.rbac-role').forEach(r => r.classList.remove('active'));
  el.classList.add('active');
  const msgs = {
    admin: '✓ ACCESS GRANTED — Role: ADMIN\n→ Full system permissions loaded.\n→ Token scope: [read, write, delete, admin]\n→ JWT validated. Session active.',
    staff: '✓ ACCESS GRANTED — Role: STAFF\n→ Limited permissions loaded.\n→ Token scope: [read, write]\n→ Restricted: delete, admin endpoints blocked.',
    guest: '⚠ PARTIAL ACCESS — Role: GUEST\n→ Public endpoints only.\n→ Token scope: [read:public]\n→ Restricted: all write/delete/admin blocked.'
  };
  document.getElementById('rbac-out').innerHTML = `<span style="color:var(--green)">${msgs[role]}</span>`;
}

// ─── 3. DEVELOPER CONSOLE ─────────────────────────────────
let consoleOpen = false;
const consoleHistory = [];
let historyIdx = -1;

window.toggleConsole = function toggleConsole() {
  const c = document.getElementById('dev-console');
  consoleOpen = !consoleOpen;
  c.classList.toggle('open', consoleOpen);
  if (consoleOpen) setTimeout(() => document.getElementById('console-input').focus(), 100);
}

document.addEventListener('keydown', e => {
  if (e.key === '`') { e.preventDefault(); window.toggleConsole(); }
  if (e.key === 'Escape') {
    if (consoleOpen) window.toggleConsole();
    window.closeBlueprint();
  }
});

function consolePrint(text, cls='out') {
  const out = document.getElementById('console-output');
  const p = document.createElement('p');
  p.className = `console-line ${cls}`;
  p.innerHTML = text;
  out.appendChild(p);
  out.scrollTop = out.scrollHeight;
}

const COMMANDS = {
  help: () => {
    consolePrint('Available commands:', 'highlight');
    [
      'help              — Show this list',
      'whoami            — About Kaviselva',
      'skills            — List all skills',
      'projects          — List all projects',
      'project [0-4]     — Show project details',
      'contact           — Contact info',
      'internship        — Infosys internship details',
      'education         — Academic background',
      'system-check      — Run system diagnostics',
      'clear             — Clear console',
    ].forEach(l => consolePrint(l));
  },
  whoami: () => {
    consolePrint('KAVISELVA S', 'success');
    consolePrint('AI & Data Science Student | Project Intern @ Infosys');
    consolePrint('Nagapattinam, Tamil Nadu | 72082310817@hit.edu.in');
    consolePrint('Specialization: Secure Backend, RBAC, ML, SQL');
  },
  skills: () => {
    consolePrint('TECHNICAL SKILLS:', 'highlight');
    consolePrint('Python ████████████ 92%');
    consolePrint('SQL / DBMS ██████████ 88%');
    consolePrint('RBAC / Auth ██████████ 90%');
    consolePrint('Machine Learning ████████ 75%');
    consolePrint('SDLC / Agile █████████ 82%');
    consolePrint('Git / Tools █████████ 80%');
  },
  projects: () => {
    consolePrint('PROJECTS:', 'highlight');
    blueprints.forEach((b, i) => consolePrint(`[${i}] ${b.title} — ${b.cat}`));
    consolePrint('Run: project [number] for full blueprint', 'success');
  },
  contact: () => {
    consolePrint('CONTACT NODE:', 'highlight');
    consolePrint('Email: 72082310817@hit.edu.in', 'success');
    consolePrint('Phone: +91 9344474686');
    consolePrint('GitHub: github.com/Kaviselva017');
    consolePrint('Location: Nagapattinam, Tamil Nadu');
  },
  internship: () => {
    consolePrint('INFOSYS INTERNSHIP:', 'highlight');
    consolePrint('Role: Project Intern (AI Chatbot with RBAC)', 'success');
    consolePrint('Status: ONGOING');
    consolePrint('Stack: Python, SQL, RBAC, Auth, API Security');
    consolePrint('Task: Secure AI chatbot with role-based data access');
  },
  education: () => {
    consolePrint('EDUCATION:', 'highlight');
    consolePrint('B.Tech — AI & Data Science', 'success');
    consolePrint('Hindusthan Institute of Technology');
    consolePrint('Year: 2023-2027 | CGPA: 8.20 / 10');
  },
  'system-check': () => {
    consolePrint('Running diagnostics...', 'highlight');
    setTimeout(()=>consolePrint('✓ Three.js 3D Engine — ONLINE', 'success'), 200);
    setTimeout(()=>consolePrint('✓ KS·INTEL AI — ONLINE', 'success'), 400);
    setTimeout(()=>consolePrint('✓ Blueprint System — ONLINE', 'success'), 600);
    setTimeout(()=>consolePrint('✓ Radar Chart — ONLINE', 'success'), 800);

    setTimeout(()=>consolePrint('✓ Voice Interface — READY', 'success'), 1200);
    setTimeout(()=>consolePrint('ALL SYSTEMS NOMINAL', 'success'), 1400);
  },
  clear: () => { document.getElementById('console-output').innerHTML = ''; }
};

window.handleConsoleInput = function handleConsoleInput(e) {
  const input = document.getElementById('console-input');
  if (e.key === 'Enter') {
    const cmd = input.value.trim().toLowerCase();
    if (!cmd) return;
    consoleHistory.unshift(cmd);
    historyIdx = -1;
    consolePrint(`kaviselva@ks-os:~$ ${cmd}`, 'cmd');
    input.value = '';
    // Check for project [n]
    const pm = cmd.match(/^project\s+(\d)$/);
    if (pm) {
      const b = blueprints[parseInt(pm[1])];
      if (b) {
        consolePrint(`PROJECT ${b.num}: ${b.title}`, 'success');
        consolePrint(`Category: ${b.cat}`);
        consolePrint(`Stack: ${b.stack}`);
        consolePrint(`GitHub: ${b.github}`, 'highlight');
      } else consolePrint('Project not found. Use: project [0-4]', 'err');
    } else if (COMMANDS[cmd]) {
      COMMANDS[cmd]();
    } else {
      consolePrint(`Command not found: "${cmd}". Type help.`, 'err');
    }
  } else if (e.key === 'ArrowUp') {
    historyIdx = Math.min(historyIdx + 1, consoleHistory.length - 1);
    input.value = consoleHistory[historyIdx] || '';
  } else if (e.key === 'ArrowDown') {
    historyIdx = Math.max(historyIdx - 1, -1);
    input.value = historyIdx >= 0 ? consoleHistory[historyIdx] : '';
  }
}

// ─── 4. VOICE INTERFACE ───────────────────────────────────
let recognition = null;
window.toggleVoice = function toggleVoice() {
  const btn = document.getElementById('voice-btn');
  if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
    alert('Voice not supported in this browser. Try Chrome.');
    return;
  }
  if (recognition) { recognition.stop(); recognition = null; btn.classList.remove('listening'); return; }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new SR();
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  btn.classList.add('listening');
  recognition.onresult = e => {
    const transcript = e.results[0][0].transcript;
    document.getElementById('ai-input').value = transcript;
    recognition = null; btn.classList.remove('listening');
    if (typeof sendAI === 'function') sendAI();
  };
  recognition.onerror = () => { recognition = null; btn.classList.remove('listening'); };
  recognition.onend = () => { recognition = null; btn.classList.remove('listening'); };
  recognition.start();
}

// ─── 5. RADAR CHART (Chart.js) ────────────────────────────
function initRadar() {
  const canvas = document.getElementById('radarChart');
  if (!canvas || !window.Chart) return;
  const ctx = canvas.getContext('2d');
  new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['Python', 'SQL/DBMS', 'RBAC/Auth', 'Machine Learning', 'SDLC/Agile', 'Git/Tools'],
      datasets: [{
        label: 'Skill Level',
        data: [92, 88, 90, 75, 82, 80],
        backgroundColor: 'rgba(0,255,157,0.1)',
        borderColor: '#00FF9D',
        borderWidth: 2,
        pointBackgroundColor: '#00FF9D',
        pointBorderColor: '#00FF9D',
        pointRadius: 5,
        pointHoverRadius: 7,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      scales: {
        r: {
          min: 0, max: 100,
          ticks: { display: false, stepSize: 20 },
          grid: { color: 'rgba(0,255,157,0.15)' },
          angleLines: { color: 'rgba(0,255,157,0.2)' },
          pointLabels: {
            color: '#839F90',
            font: { family: 'Share Tech Mono', size: 11 }
          }
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: 'rgba(2,12,8,0.95)',
          borderColor: '#00FF9D',
          borderWidth: 1,
          titleColor: '#00FF9D',
          bodyColor: '#E8F8F0',
          callbacks: { label: c => ` ${c.raw}%` }
        }
      }
    }
  });
}

// ─── 6. TIME-OF-DAY 3D CITY LIGHTING ─────────────────────
function getTimeOfDayColors() {
  const h = new Date().getHours();
  if (h >= 5 && h < 8)   return { bg: 0x1a0808, ambient: 0xFF8C42, label: 'DAWN' };
  if (h >= 8 && h < 17)  return { bg: 0x020806, ambient: 0x00FF9C, label: 'DAY' };
  if (h >= 17 && h < 20) return { bg: 0x150808, ambient: 0xFF6B35, label: 'DUSK' };
  return { bg: 0x020408, ambient: 0x7B61FF, label: 'NIGHT' };
}


// ─── INIT ALL FEATURES ────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {


  // Radar chart (wait for Chart.js)
  const tryRadar = setInterval(() => {
    if (window.Chart) { clearInterval(tryRadar); initRadar(); }
  }, 100);

  // Update HUD with time-of-day
  const tod = getTimeOfDayColors();
  const hudStatus = document.getElementById('hud-status');
  if (hudStatus) hudStatus.textContent = `SYS:ONLINE // MODE:${tod.label} // KS.OS v2.0`;

  // Update system prompt to include all project details
  // (AI gets full context via the prompt already in SYSTEM_PROMPT)
});



// --- ELECTRIFIED ROBO ---
let roboGroup;
function createRobo() {
  if (!scene) return;
  roboGroup = new THREE.Group();
  
  // Head
  const headGeo = new THREE.BoxGeometry(0.8, 0.8, 0.8);
  const mat = new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.8, roughness: 0.2, emissive: 0x00FF9D, emissiveIntensity: 0.2 });
  const head = new THREE.Mesh(headGeo, mat);
  head.position.y = 1.5;
  roboGroup.add(head);
  
  // Eye
  const eyeGeo = new THREE.PlaneGeometry(0.6, 0.2);
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x00FF9D });
  const eye = new THREE.Mesh(eyeGeo, eyeMat);
  eye.position.set(0, 1.5, 0.41);
  roboGroup.add(eye);
  
  // Body
  const bodyGeo = new THREE.CylinderGeometry(0.6, 0.8, 1.5, 8);
  const body = new THREE.Mesh(bodyGeo, mat);
  body.position.y = 0;
  roboGroup.add(body);
  
  // Electricity Rings
  const ringGeo = new THREE.TorusGeometry(1.2, 0.05, 8, 24);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x00F5FF, transparent: true, opacity: 0.7 });
  roboGroup.ring1 = new THREE.Mesh(ringGeo, ringMat);
  roboGroup.ring2 = new THREE.Mesh(ringGeo, ringMat);
  roboGroup.ring1.rotation.x = Math.PI/2;
  roboGroup.ring2.rotation.x = Math.PI/2;
  roboGroup.add(roboGroup.ring1);
  roboGroup.add(roboGroup.ring2);
  
  roboGroup.position.set(-6, 0, 10); // initial position
  scene.add(roboGroup);
}

// Ensure robo is created after scene exists
setTimeout(createRobo, 3000);

// Animate robo on scroll
window.addEventListener('scroll', () => {
    if (!roboGroup) return;
    const scrollY = window.scrollY;
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    const scrollPct = scrollY / maxScroll;
    
    // Move robo along Z and X axes based on scroll
    gsap.to(roboGroup.position, {
        z: 10 - scrollPct * 30,
        x: -6 + scrollPct * 12,
        y: Math.sin(scrollPct * Math.PI * 10) * 1.5 + 2,
        duration: 0.5,
        ease: "power1.out"
    });
    
    // Rotate head
    gsap.to(roboGroup.rotation, {
        y: scrollPct * Math.PI * 4,
        duration: 0.5
    });
});

// Update robo animation in loop
let roboTime = 0;
function animateRobo() {
    requestAnimationFrame(animateRobo);
    if(roboGroup) {
        roboTime += 0.05;
        roboGroup.ring1.position.y = Math.sin(roboTime) * 1.2;
        roboGroup.ring1.rotation.y = roboTime;
        roboGroup.ring2.position.y = Math.cos(roboTime) * 1.2;
        roboGroup.ring2.rotation.x = Math.PI/2 + Math.sin(roboTime*0.5)*0.2;
        
        // Flicker eye
        roboGroup.children[1].material.opacity = 0.5 + Math.random()*0.5;
    }
}
animateRobo();

// --- PROJECT TO 3D BUILDING ZOOM ---
// Override openBlueprint
window.openBlueprint = function(idx) {
    const b = blueprints[idx];
    
    // Find building corresponding to index
    if (buildings && buildings.length > idx) {
        const targetBuilding = buildings[idx];
        
        // Zoom camera to building
        const targetPos = new THREE.Vector3(
            targetBuilding.position.x,
            targetBuilding.position.y + 2,
            targetBuilding.position.z + 5
        );
        
        gsap.to(camera.position, {
            x: targetPos.x,
            y: targetPos.y,
            z: targetPos.z,
            duration: 1.5,
            ease: "power3.inOut"
        });
        
        gsap.to(camera.rotation, {
            x: 0,
            y: 0,
            z: 0,
            duration: 1.5,
            ease: "power3.inOut"
        });
    }

    // Populate data
    document.getElementById('bp-tag').textContent = `SYSTEM BLUEPRINT // ${b.num}`;
    document.getElementById('bp-title').textContent = b.title;
    document.getElementById('bp-cat').textContent = b.cat;
    document.getElementById('bp-desc').textContent = b.desc;
    document.getElementById('bp-stack').textContent = b.stack;
    document.getElementById('bp-github').href = b.github;
    document.getElementById('bp-metrics').innerHTML = b.metrics.map(m =>
        `<div class="bp-metric"><div class="bp-metric-val">${m.v}</div><div class="bp-metric-label">${m.l}</div></div>`
    ).join('');
    document.getElementById('bp-diagram').innerHTML = b.diagram;
    
    // Add cool transition to modal
    const overlay = document.getElementById('blueprint-overlay');
    overlay.style.opacity = '0';
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    
    gsap.to(overlay, {
        opacity: 1,
        duration: 0.8,
        delay: 1.0, // wait for camera zoom
        ease: "power2.out"
    });
};

window.closeBlueprint = function() {
    const overlay = document.getElementById('blueprint-overlay');
    gsap.to(overlay, {
        opacity: 0,
        duration: 0.5,
        onComplete: () => {
            overlay.classList.remove('open');
            document.body.style.overflow = '';
        }
    });
    
    // Reset camera (rough reset, assumes normal anim takes over)
    gsap.to(camera.position, {
        y: 12,
        z: 28,
        duration: 1.5,
        ease: "power3.inOut"
    });
};

window.closeBlueprintOverlay = function(e) {
    if (e.target === document.getElementById('blueprint-overlay')) window.closeBlueprint();
};

// --- AUTOTYPE ABOUT SECTION ---
const aboutTextEls = document.querySelectorAll('.about-content');
if (aboutTextEls.length > 0) {
    ScrollTrigger.create({
        trigger: '#about',
        start: 'top 70%',
        onEnter: () => {
            aboutTextEls.forEach(aboutTextEl => {
                if(!aboutTextEl.dataset.typed) {
                    aboutTextEl.dataset.typed = 'true';
                    const originalHTML = aboutTextEl.innerHTML;
                    const words = originalHTML.split(' ');
                    aboutTextEl.innerHTML = '';
                    words.forEach(w => {
                        const span = document.createElement('span');
                        span.innerHTML = w + ' ';
                        span.style.opacity = '0';
                        span.style.transition = 'opacity 0.1s ease';
                        aboutTextEl.appendChild(span);
                    });
                    
                    const spans = aboutTextEl.querySelectorAll('span');
                    let i = 0;
                    function typeWord() {
                        if (i < spans.length) {
                            spans[i].style.opacity = '1';
                            i++;
                            setTimeout(typeWord, 30);
                        }
                    }
                    typeWord();
                }
            });
        }
    });
}
