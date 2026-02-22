// DigiBot 2.0 Curriculum App — Drill-Down Logic
const $ = s => document.querySelector(s);
const modColors = ['', 'var(--amber)', 'var(--purple)', 'var(--green)', 'var(--cyan)', 'var(--rose)', '#818cf8'];
let currentView = 'framework';
let selectedModule = null;
let selectedLesson = null;

function render() {
    const bc = $('#breadcrumb');
    const ct = $('#content');
    if (currentView === 'framework') {
        bc.innerHTML = '<span class="current">📚 Framework</span>';
        ct.innerHTML = renderFramework();
    } else if (currentView === 'goals') {
        const m = selectedModule;
        bc.innerHTML = `<a onclick="goFramework()">📚 Framework</a><span>›</span><span class="current">${m.icon} Module ${m.id}: ${m.title}</span>`;
        ct.innerHTML = renderGoals(m);
    } else if (currentView === 'lesson') {
        const m = selectedModule;
        const l = selectedLesson;
        bc.innerHTML = `<a onclick="goFramework()">📚 Framework</a><span>›</span><a onclick="goGoals(${m.id})">${m.icon} Module ${m.id}</a><span>›</span><span class="current">📖 Class ${l.id}</span>`;
        ct.innerHTML = renderLesson(m, l);
    }
    ct.className = 'view';
}

function renderFramework() {
    const totalProjects = 16;
    const totalClasses = MODULES.reduce((s, m) => s + m.classes, 0);
    let html = `<div class="stats">
    <div class="stat"><div class="stat-value">6</div><div class="stat-label">Modules</div></div>
    <div class="stat"><div class="stat-value">${totalClasses}</div><div class="stat-label">Classes</div></div>
    <div class="stat"><div class="stat-value">${totalProjects}</div><div class="stat-label">Projects</div></div>
    <div class="stat"><div class="stat-value">6–14</div><div class="stat-label">Age Group</div></div>
  </div><div class="cards">`;
    MODULES.forEach(m => {
        html += `<div class="card mod${m.id}" onclick="goGoals(${m.id})">
      <span class="card-badge">Module ${m.id}</span>
      <h3>${m.icon} ${m.title}</h3>
      <p>${m.theme}</p>
      <div class="card-meta">
        <span>🕐 ${m.classes} classes</span>
        <span>👤 Age ${m.age}</span>
        <span>📘 ${m.ncert}</span>
      </div>
    </div>`;
    });
    html += '</div>';
    return html;
}

function renderGoals(m) {
    const g = m.goals;
    let html = `<button class="back-btn" onclick="goFramework()">← Back to Framework</button>`;
    // Module header
    html += `<div class="detail-section" style="border-left:3px solid ${modColors[m.id]}">
    <span class="card-badge" style="background:${modColors[m.id]}22;color:${modColors[m.id]}">Module ${m.id}</span>
    <h2>${m.icon} ${m.title}</h2>
    <p style="margin-top:8px">${g.summary}</p>
    <h4>Curriculum Pointer</h4><p>${g.pointer}</p>
    <h4>Learning Goal</h4><p>${g.goal}</p>
    <h4>Physical Outcomes (Sensor → Science)</h4>
    <div class="tbl-wrap"><table><tr><th>Component</th><th>Science Principle</th></tr>`;
    g.outcomes.forEach(o => { html += `<tr><td><strong>${o.component}</strong></td><td>${o.principle}</td></tr>`; });
    html += `</table></div>
    <h4>Kit Projects</h4><ul>`;
    g.projects.forEach(p => { html += `<li>${p}</li>`; });
    html += `</ul><h4>Policy Alignment</h4><ul>`;
    m.policy.forEach(p => { html += `<li>${p}</li>`; });
    html += `</ul><h4>Key Components</h4><p>`;
    m.components.split(' · ').forEach(c => { html += `<span class="tag">${c}</span> `; });
    html += `</p></div>`;

    // Activities overview
    html += `<div class="detail-section"><h2>📋 Activities Overview</h2>
    <div class="tbl-wrap"><table><tr><th>#</th><th>Activity</th><th>Type</th><th>Description</th></tr>`;
    m.activities.forEach(a => {
        html += `<tr><td>${a.num}</td><td><strong>${a.name}</strong></td><td><span class="tag${a.type === 'Theory' ? '' : ' tag-green'}">${a.type}</span></td><td>${a.desc}</td></tr>`;
    });
    html += `</table></div>
    <div class="quote">💡 Challenge Card: "${m.challenge}"</div></div>`;

    // Lesson plan cards
    html += `<div class="detail-section"><h2>📖 Detailed Lesson Plans</h2><p style="margin-bottom:16px;color:var(--text-muted)">Click a class to see the full lesson plan with science concepts, build steps, and outcomes.</p>`;
    m.lessons.forEach(l => {
        html += `<div class="lesson-card" onclick="goLesson(${m.id},'${l.id}')">
      <h5>Class ${l.id} — ${l.title}</h5>
      <p>${l.science.topic} · ${l.science.duration} theory + ${l.build.duration} build</p>
    </div>`;
    });
    html += '</div>';
    return html;
}

function renderLesson(m, l) {
    let html = `<button class="back-btn" onclick="goGoals(${m.id})">← Back to Module ${m.id} Goals</button>`;
    html += `<div class="detail-section" style="border-left:3px solid ${modColors[m.id]}">
    <span class="card-badge" style="background:${modColors[m.id]}22;color:${modColors[m.id]}">Module ${m.id} · Class ${l.id}</span>
    <h2>📖 ${l.title}</h2>
    <p style="margin:8px 0;color:var(--text-muted)"><strong>Pre-requisites:</strong> ${l.prereqs}</p></div>`;

    // Science Concept
    html += `<div class="detail-section">
    <h2>🔬 Science Concept <span style="font-size:14px;color:var(--text-muted);font-weight:400">(${l.science.duration})</span></h2>
    <h4>${l.science.topic}</h4>
    <div class="quote">${l.science.narration}</div>
    <h4>Key Talking Points</h4><ul>`;
    l.science.points.forEach(p => { html += `<li>${p}</li>`; });
    html += '</ul></div>';

    // Physical Build
    html += `<div class="detail-section">
    <h2>🔧 Physical Build <span style="font-size:14px;color:var(--text-muted);font-weight:400">(${l.build.duration})</span></h2>
    <h4>${l.build.title}</h4>
    <div class="tbl-wrap"><table class="step-table"><tr><th>Step</th><th>Action</th></tr>`;
    l.build.steps.forEach((s, i) => { html += `<tr><td>${i + 1}</td><td>${s}</td></tr>`; });
    html += '</table></div></div>';

    // Outcome
    html += `<div class="detail-section">
    <h2>✅ Outcome <span style="font-size:14px;color:var(--text-muted);font-weight:400">(${l.outcome.duration})</span></h2>
    <h4>What You See/Hear</h4><p>${l.outcome.result}</p>
    <h4>Science Link</h4><p>${l.outcome.scienceLink}</p>
    <h4>Discussion / Journal Prompt</h4>
    <div class="quote">${l.outcome.discussion}</div></div>`;

    return html;
}

// Navigation
function goFramework() { currentView = 'framework'; selectedModule = null; selectedLesson = null; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
function goGoals(id) { currentView = 'goals'; selectedModule = MODULES.find(m => m.id === id); selectedLesson = null; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
function goLesson(modId, lessonId) { selectedModule = MODULES.find(m => m.id === modId); selectedLesson = selectedModule.lessons.find(l => l.id === lessonId); currentView = 'lesson'; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }

// Initial render
render();
