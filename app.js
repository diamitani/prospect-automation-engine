/* app.js — Prospect Automation Engine v2
   Modules: nav · particles · reveal · FAQ · counters
            wizard state machine · Kimi API · downloads
*/

/* ═══════════════════════════════════════
   CONFIG — set your Kimi API key here
   (never exposed to users)
═══════════════════════════════════════ */
const KIMI_API_KEY = 'YOUR_KIMI_API_KEY_HERE'; // ← replace with your sk-... key


/* ═══════════════════════════════════════
   NAV SCROLL
═══════════════════════════════════════ */
(function () {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
})();

/* ═══════════════════════════════════════
   HAMBURGER
═══════════════════════════════════════ */
(function () {
  const btn  = document.getElementById('hamburger-btn');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.classList.toggle('open', open);
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open'); btn.classList.remove('open');
  }));
})();

/* ═══════════════════════════════════════
   PARTICLE CANVAS
═══════════════════════════════════════ */
(function () {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];
  const COUNT = 55;
  const COLORS = ['rgba(56,189,248,', 'rgba(34,211,238,', 'rgba(167,139,250,'];
  const rand = (a, b) => Math.random() * (b - a) + a;

  function resize() { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; }
  function mkP() { return { x: rand(0, W), y: rand(0, H), r: rand(1, 2.2), vx: rand(-0.28, 0.28), vy: rand(-0.22, 0.22), color: COLORS[Math.floor(Math.random() * COLORS.length)], alpha: rand(0.12, 0.5) }; }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
        const d = Math.sqrt(dx*dx + dy*dy);
        if (d < 130) { ctx.beginPath(); ctx.strokeStyle = `rgba(56,189,248,${0.035*(1-d/130)})`; ctx.lineWidth = 0.7; ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y); ctx.stroke(); }
      }
    }
    particles.forEach(p => { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2); ctx.fillStyle = p.color + p.alpha + ')'; ctx.fill(); });
  }
  function update() { particles.forEach(p => { p.x += p.vx; p.y += p.vy; if (p.x<0) p.x=W; if (p.x>W) p.x=0; if (p.y<0) p.y=H; if (p.y>H) p.y=0; }); }
  function loop() { update(); draw(); requestAnimationFrame(loop); }
  window.addEventListener('resize', resize, { passive: true });
  resize(); particles = Array.from({ length: COUNT }, mkP); loop();
})();

/* ═══════════════════════════════════════
   SCROLL REVEAL
═══════════════════════════════════════ */
(function () {
  const els = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal'));
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => entry.target.classList.add('visible'), idx * 75);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  els.forEach(el => obs.observe(el));
})();

/* ═══════════════════════════════════════
   FAQ ACCORDION
═══════════════════════════════════════ */
(function () {
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item  = btn.closest('.faq-item');
      const panel = item.querySelector('.faq-a');
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      document.querySelectorAll('.faq-item').forEach(el => {
        el.querySelector('.faq-q').setAttribute('aria-expanded','false');
        el.querySelector('.faq-a').classList.remove('open');
      });
      if (!isOpen) { btn.setAttribute('aria-expanded','true'); panel.classList.add('open'); }
    });
  });
})();

/* ═══════════════════════════════════════
   COUNTER ANIMATION
═══════════════════════════════════════ */
(function () {
  const metrics = document.querySelectorAll('.big-num[data-target]');
  function animate(el) {
    const target = parseFloat(el.dataset.target);
    const prefix = el.dataset.prefix || '', suffix = el.dataset.suffix || '';
    const isFloat = target % 1 !== 0, dur = 1800, start = performance.now();
    function step(now) {
      const t = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1-t, 3);
      const val = target * ease;
      el.textContent = prefix + (isFloat ? val.toFixed(2) : Math.round(val)) + suffix;
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = prefix + (isFloat ? target.toFixed(2) : target) + suffix;
    }
    requestAnimationFrame(step);
  }
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { animate(e.target); obs.unobserve(e.target); } });
  }, { threshold: 0.5 });
  metrics.forEach(m => obs.observe(m));
})();

/* ═══════════════════════════════════════
   SMOOTH ANCHOR SCROLL
═══════════════════════════════════════ */
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' });
    });
  });
})();

/* ═══════════════════════════════════════════════════════
   WIZARD STATE MACHINE
═══════════════════════════════════════════════════════ */
const WIZ = {
  step: 1,
  data: { industry: '', sizes: [], titles: '', crm: '', sequencer: '', enrichment: [], volume: '', approval: '', notes: '' },
  templateJson: null
};

const PANELS = ['1', '2', '3', '4', '5', 'output', 'download'];

function showPanel(id) {
  document.querySelectorAll('.wizard-panel').forEach(p => p.classList.remove('active'));
  const el = document.getElementById(`wiz-panel-${id}`);
  if (el) el.classList.add('active');
}

function wizBack() {
  if (WIZ.step <= 1) return; // already at first step
  WIZ.step--;
  showPanel(WIZ.step.toString());
}
window.wizBack = wizBack;

/* Chip single-select helper */
function bindChipGroup(groupId, onSelect) {
  const group = document.getElementById(groupId);
  if (!group) return;
  group.querySelectorAll('.wiz-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      group.querySelectorAll('.wiz-chip').forEach(c => c.classList.remove('selected'));
      chip.classList.add('selected');
      if (onSelect) onSelect(chip.dataset.val);
    });
  });
}

/* Card single-select helper */
function bindCardGroup(groupId, dataKey) {
  const group = document.getElementById(groupId);
  if (!group) return;
  group.querySelectorAll('.wiz-option-card').forEach(card => {
    card.addEventListener('click', () => {
      group.querySelectorAll('.wiz-option-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      WIZ.data[dataKey] = card.dataset.val;
    });
  });
}

/* Card multi-select helper */
function bindCardGroupMulti(groupId, dataKey) {
  const group = document.getElementById(groupId);
  if (!group) return;
  group.querySelectorAll('.wiz-option-card').forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('selected');
      const vals = Array.from(group.querySelectorAll('.wiz-option-card.selected')).map(c => c.dataset.val);
      WIZ.data[dataKey] = vals;
    });
  });
}

// ── INIT bindings ──
document.addEventListener('DOMContentLoaded', () => {
  // Wizard starts at step 1 immediately
  showPanel('1');

  // Step 1
  bindChipGroup('icp-size-group', val => { WIZ.data.sizes = [val]; });
  document.getElementById('wiz-step1-next').addEventListener('click', () => {
    WIZ.data.industry = document.getElementById('icp-industry').value.trim();
    WIZ.data.titles   = document.getElementById('icp-titles').value.trim();
    if (!WIZ.data.industry) { alert('Please describe your target industry.'); return; }
    WIZ.step = 2; showPanel('2');
  });

  // Step 2
  bindCardGroup('crm-group', 'crm');
  document.getElementById('wiz-step2-next').addEventListener('click', () => {
    if (!WIZ.data.crm) { alert('Please select your CRM.'); return; }
    WIZ.step = 3; showPanel('3');
  });

  // Step 3
  bindCardGroup('seq-group', 'sequencer');
  document.getElementById('wiz-step3-next').addEventListener('click', () => {
    if (!WIZ.data.sequencer) { alert('Please select your email sequencer.'); return; }
    WIZ.step = 4; showPanel('4');
  });

  // Step 4 (multi-select)
  bindCardGroupMulti('enrich-group', 'enrichment');
  document.getElementById('wiz-step4-next').addEventListener('click', () => {
    if (!WIZ.data.enrichment.length) { alert('Please select at least one enrichment option (or "None Yet").'); return; }
    WIZ.step = 5; showPanel('5');
  });

  // Step 5
  bindChipGroup('volume-group', val => { WIZ.data.volume = val; });
  bindChipGroup('approval-group', val => { WIZ.data.approval = val; });
  document.getElementById('wiz-generate').addEventListener('click', runGenerate);

  // load template JSON in background
  loadTemplate();
});

/* ── Load template JSON ── */
async function loadTemplate() {
  if (WIZ.templateJson) return WIZ.templateJson;
  try {
    const res = await fetch('prospect-automation-engine-master.n8n.json');
    WIZ.templateJson = await res.text();
  } catch (e) {
    WIZ.templateJson = JSON.stringify({ error: 'Could not load template — ensure prospect-automation-engine-master.n8n.json is in the same directory.', message: e.message }, null, 2);
  }
  return WIZ.templateJson;
}

/* ═══════════════════════════════════════
   KIMI / MOONSHOT AI GENERATION
═══════════════════════════════════════ */
async function runGenerate() {
  const notes = document.getElementById('wiz-notes').value.trim();
  WIZ.data.notes = notes;
  if (!WIZ.data.volume) { alert('Please select a daily volume target.'); return; }
  if (!WIZ.data.approval) { alert('Please select an approval setting.'); return; }

  showLoadingOverlay();

  try {
    await loadTemplate();
    await advanceLoadStep(1, 400);

    const systemPrompt = buildSystemPrompt();
    const userPrompt   = buildUserPrompt();

    await advanceLoadStep(2, 800);

    let buildPrompt = '';
    let customJson = '';

    try {
      const response = await callKimiAPI(systemPrompt, userPrompt);
      const parsed = parseKimiResponse(response);
      buildPrompt = parsed.buildPrompt;
      customJson  = parsed.workflowJson || WIZ.templateJson;
    } catch (apiErr) {
      console.error('Kimi API error:', apiErr);
      buildPrompt = generateFallbackPrompt();
      customJson  = WIZ.templateJson;
    }

    await advanceLoadStep(3, 600);
    await advanceLoadStep(4, 400);

    hideLoadingOverlay();
    showOutput(buildPrompt, customJson);

  } catch (err) {
    hideLoadingOverlay();
    alert('Generation failed: ' + err.message + '\n\nFalling back to template download.');
    showPanel('download');
  }
}

function buildSystemPrompt() {
  return `You are an expert n8n workflow architect and B2B outbound automation engineer. 
Given a user's ICP and tech stack, you generate:
1. A detailed "Build Prompt" they can paste into any AI assistant to customize their n8n workflow further.
2. A brief customized n8n workflow JSON comment block (/* ... */) that describes the node configurations specific to their stack.

Always output in this exact format:
---BUILD_PROMPT_START---
[Your complete build prompt here. 400-600 words. Include specific ICP criteria, exact tool names, n8n node names to configure, environment variable names to set, and step-by-step setup order.]
---BUILD_PROMPT_END---
---WORKFLOW_NOTES_START---
[JSON comment block with 5-10 key customization notes for their specific stack, each on a new line starting with //]
---WORKFLOW_NOTES_END---`;
}

function buildUserPrompt() {
  const d = WIZ.data;
  return `Generate a customized build prompt and workflow notes for this user's Prospect Automation Engine setup:

ICP:
- Industry: ${d.industry || 'Not specified'}
- Company Size: ${d.sizes.join(', ') || 'Not specified'}
- Target Titles: ${d.titles || 'Not specified'}

Tech Stack:
- CRM: ${d.crm}
- Email Sequencer: ${d.sequencer}
- Enrichment Tools: ${d.enrichment.join(', ')}

Settings:
- Daily Prospect Volume: ${d.volume} new enrollments/day
- Human Approval Gate: ${d.approval}

Additional Notes: ${d.notes || 'None'}

Generate a comprehensive build prompt and workflow customization notes tailored to this exact stack.`;
}

async function callKimiAPI(systemPrompt, userPrompt) {
  const endpoint = 'https://api.moonshot.cn/v1/chat/completions';
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${KIMI_API_KEY}`
    },
    body: JSON.stringify({
      model: 'moonshot-v1-8k',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user',   content: userPrompt }
      ],
      temperature: 0.7,
      max_tokens: 2000
    })
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error?.message || `API error ${res.status}`);
  }
  return await res.json();
}

function parseKimiResponse(response) {
  const content = response.choices?.[0]?.message?.content || '';

  const promptMatch   = content.match(/---BUILD_PROMPT_START---([\s\S]*?)---BUILD_PROMPT_END---/);
  const workflowMatch = content.match(/---WORKFLOW_NOTES_START---([\s\S]*?)---WORKFLOW_NOTES_END---/);

  const buildPrompt = promptMatch ? promptMatch[1].trim() : generateFallbackPrompt();
  const workflowNotes = workflowMatch ? workflowMatch[1].trim() : '';

  // Inject workflow notes into template JSON as a comment header
  let workflowJson = WIZ.templateJson;
  if (workflowNotes) {
    const commentBlock = `/*\n  CUSTOMIZATION NOTES — Generated for your stack\n\n${workflowNotes}\n*/\n`;
    workflowJson = commentBlock + workflowJson;
  }

  return { buildPrompt, workflowJson };
}

function generateFallbackPrompt() {
  const d = WIZ.data;
  return `# Prospect Automation Engine — Custom Build Prompt

## Your Stack Configuration
- **CRM:** ${d.crm}
- **Sequencer:** ${d.sequencer}
- **Enrichment:** ${d.enrichment.join(', ')}
- **ICP:** ${d.industry} companies (${d.sizes.join('/')} employees), targeting ${d.titles}
- **Volume:** ${d.volume} enrollments/day
- **Approval Gate:** ${d.approval}

## Setup Instructions

### Step 1: Import the n8n Template
Import \`prospect-automation-engine-master.n8n.json\` into your n8n instance (Workflows → Import from file).

### Step 2: Configure Credentials
Set up the following credential types in n8n:
- **${d.crm} API** → n8n Settings → Credentials → New → ${d.crm}
- **${d.sequencer} API** → New credential → ${d.sequencer}
- **${d.enrichment[0] || 'Enrichment Tool'} API** → New credential → ${d.enrichment[0] || 'Apollo.io'}
- **Claude / AWS Bedrock** → Add your Anthropic or AWS credentials

### Step 3: Set Environment Variables
Add these to your n8n environment:
\`\`\`
N8N_CRM_TYPE=${d.crm.toUpperCase().replace(/\s/g, '_')}
N8N_SEQUENCER=${d.sequencer.toUpperCase().replace(/\s/g, '_')}
ICP_INDUSTRY="${d.industry}"
ICP_TITLES="${d.titles}"
ICP_COMPANY_SIZE="${d.sizes.join(',')}"
DAILY_ENROLLMENT_LIMIT=${d.volume.split('-')[1] || '50'}
APPROVAL_GATE_ENABLED=${d.approval.startsWith('Yes') ? 'true' : 'false'}
APPROVAL_CHANNEL=${d.approval.includes('Slack') ? 'slack' : 'email'}
\`\`\`

### Step 4: Configure the ICP Filter Node
Open the "ICP Waterfall" node → set the following filters:
- Title contains any of: ${d.titles || 'VP Sales, CRO, Head of Revenue'}
- Company size range: ${d.sizes.join(', ')} employees
- Industry keyword: ${d.industry}

### Step 5: Wire the CRM Shield
Open "CRM Dedup Check" → connect to your ${d.crm} credential → set the lookup field to "Email".

### Step 6: Configure ${d.sequencer} Enrollment
Open "Sequence Push" node → select your ${d.sequencer} credential → set campaign ID and sequence template.

### Step 7: Set Volume Throttle
Open the "Rate Limiter" node → set max_per_day to your target (${d.volume}).

### Step 8: Test Run
Enable the workflow → trigger manually → check n8n execution log for first 3 prospects.

---
*Generated by Prospect Automation Engine Wizard*`;
}

/* ═══════════════════════════════════════
   OUTPUT DISPLAY
═══════════════════════════════════════ */
function showOutput(buildPrompt, workflowJson) {
  document.getElementById('generated-prompt').textContent = buildPrompt;
  document.getElementById('generated-json').textContent   = workflowJson;
  WIZ._currentPrompt = buildPrompt;
  WIZ._currentJson   = workflowJson;
  showPanel('output');
}

function switchTab(tab) {
  document.querySelectorAll('.out-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.output-pane').forEach(p => p.classList.add('hidden'));
  document.getElementById(`tab-${tab}`).classList.add('active');
  document.getElementById(`pane-${tab}`).classList.remove('hidden');
}
window.switchTab = switchTab;

function copyPrompt() {
  navigator.clipboard.writeText(WIZ._currentPrompt || '').then(() => {
    const btn = document.getElementById('copy-prompt-btn');
    btn.textContent = '✓ Copied!'; setTimeout(() => btn.textContent = '📋 Copy Prompt', 2000);
  });
}
window.copyPrompt = copyPrompt;

function copyJSON() {
  navigator.clipboard.writeText(WIZ._currentJson || '').then(() => {
    const btn = document.getElementById('copy-json-btn');
    btn.textContent = '✓ Copied!'; setTimeout(() => btn.textContent = '📋 Copy JSON', 2000);
  });
}
window.copyJSON = copyJSON;

function downloadWorkflow() {
  const content = WIZ._currentJson || WIZ.templateJson || '';
  triggerDownload(content, 'prospect-automation-engine-custom.n8n.json', 'application/json');
}
window.downloadWorkflow = downloadWorkflow;

function downloadTemplate() {
  const content = WIZ.templateJson || '';
  triggerDownload(content, 'prospect-automation-engine-master.n8n.json', 'application/json');
}
window.downloadTemplate = downloadTemplate;

function triggerDownload(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click();
  document.body.removeChild(a); URL.revokeObjectURL(url);
}

function restartWizard() {
  WIZ.step = 1;
  WIZ.data = { industry:'', sizes:[], titles:'', crm:'', sequencer:'', enrichment:[], volume:'', approval:'', notes:'' };
  document.querySelectorAll('.wiz-chip.selected, .wiz-option-card.selected').forEach(el => el.classList.remove('selected'));
  ['icp-industry','icp-titles','wiz-notes'].forEach(id => { const el = document.getElementById(id); if(el) el.value = ''; });
  showPanel('1');
  setTimeout(() => document.getElementById('wizard').scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
}
window.restartWizard = restartWizard;

/* ═══════════════════════════════════════
   CANVAS LIGHTBOX
═══════════════════════════════════════ */
(function () {
  const frame = document.getElementById('canvas-frame');
  if (frame) frame.addEventListener('click', () => {
    document.getElementById('lightbox').classList.add('open');
    document.body.style.overflow = 'hidden';
  });
})();

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}
window.closeLightbox = closeLightbox;

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});

/* ═══════════════════════════════════════
   DOWNLOAD HELPERS
═══════════════════════════════════════ */
async function fetchAndDownload(relativePath, saveAs) {
  const btn = event.currentTarget;
  const orig = btn.textContent;
  btn.textContent = '⏳ Fetching…';
  btn.disabled = true;
  try {
    const res = await fetch(relativePath);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    triggerDownload(text, saveAs, 'text/markdown');
    btn.textContent = '✓ Downloaded!';
    setTimeout(() => { btn.textContent = orig; btn.disabled = false; }, 2500);
  } catch (err) {
    btn.textContent = '✗ Not found';
    btn.disabled = false;
    setTimeout(() => { btn.textContent = orig; }, 2000);
    console.warn('fetchAndDownload:', err.message);
  }
}
window.fetchAndDownload = fetchAndDownload;

async function downloadFile(src, saveAs, mime) {
  const btn = event.currentTarget;
  const orig = btn.textContent;
  btn.textContent = '⏳ Fetching…';
  btn.disabled = true;
  try {
    const res = await fetch(src);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    triggerDownload(text, saveAs, mime || 'application/octet-stream');
    btn.textContent = '✓ Downloaded!';
    setTimeout(() => { btn.textContent = orig; btn.disabled = false; }, 2500);
  } catch (err) {
    btn.textContent = '✗ Error';
    btn.disabled = false;
    setTimeout(() => { btn.textContent = orig; }, 2000);
  }
}
window.downloadFile = downloadFile;

/* ═══════════════════════════════════════
   LOADING OVERLAY HELPERS
═══════════════════════════════════════ */
const STEP_LABELS = [
  '✓ Analyzing your ICP',
  '✓ Building enrichment waterfall',
  '✓ Configuring CRM + sequencer',
  '✓ Writing your build prompt'
];

function showLoadingOverlay() {
  document.getElementById('gen-loading-overlay').classList.remove('hidden');
  for (let i = 1; i <= 4; i++) {
    const el = document.getElementById(`gstep-${i}`);
    el.classList.remove('done', 'active');
    el.textContent = `○ ${STEP_LABELS[i-1].replace('✓ ', '')}`;
  }
  document.getElementById('gstep-1').classList.add('active');
  document.getElementById('gstep-1').textContent = `⟳ ${STEP_LABELS[0].replace('✓ ', '')}`;
}

function hideLoadingOverlay() {
  document.getElementById('gen-loading-overlay').classList.add('hidden');
}

function advanceLoadStep(stepNum, delayMs) {
  return new Promise(resolve => {
    setTimeout(() => {
      for (let i = 1; i <= 4; i++) {
        const el = document.getElementById(`gstep-${i}`);
        if (i < stepNum) { el.classList.remove('active'); el.classList.add('done'); el.textContent = STEP_LABELS[i-1]; }
        else if (i === stepNum) { el.classList.add('active'); el.classList.remove('done'); el.textContent = `⟳ ${STEP_LABELS[i-1].replace('✓ ', '')}`; }
      }
      resolve();
    }, delayMs);
  });
}
