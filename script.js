// ── DATA ──
let tasks = [
  { id: 1, text: 'Set up responsive navbar', tag: 'dev', done: false },
  { id: 2, text: 'Design card components', tag: 'design', done: false },
  { id: 3, text: 'Media query breakpoints', tag: 'dev', done: true },
  { id: 4, text: 'Review CSS Grid layout', tag: 'review', done: false },
];
 
const projects = [
  { name: 'Dashboard UI',    pct: 78, color: '#2563eb' },
  { name: 'Mobile App',      pct: 45, color: '#3b82f6' },
  { name: 'API Integration', pct: 62, color: '#60a5fa' },
  { name: 'Landing Page',    pct: 90, color: '#93c5fd' },
];
 
let team = [
  { name: 'Saman',    role: 'Frontend Dev',  status: 'active', color: '#2563eb' },
  { name: 'Ali H.',   role: 'Backend Dev',   status: 'busy',   color: '#7c3aed' },
  { name: 'Zara K.',  role: 'UI Designer',   status: 'active', color: '#0891b2' },
  { name: 'Umar F.',  role: 'QA Engineer',   status: 'idle',   color: '#059669' },
];
 
let taskIdCounter = 5;
 
// ── GREETING ──
function setGreeting() {
  const h = new Date().getHours();
  const greet = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  document.getElementById('greeting-text').textContent = `${greet}, Saman 👋`;
  const opts = { weekday:'long', year:'numeric', month:'long', day:'numeric' };
  document.getElementById('date-text').textContent = new Date().toLocaleDateString('en-US', opts);
}
 
// ── TASKS ──
function renderTasks() {
  const list = document.getElementById('task-list');
  list.innerHTML = '';
  tasks.forEach(t => {
    const el = document.createElement('div');
    el.className = `task-item${t.done ? ' done' : ''}`;
    el.innerHTML = `
      <div class="task-check${t.done ? ' done' : ''}" onclick="toggleTask(${t.id})"></div>
      <span class="task-text">${escHtml(t.text)}</span>
      <span class="task-tag ${t.tag}">${t.tag}</span>
      <button class="task-del" onclick="deleteTask(${t.id})" title="Delete">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/></svg>
      </button>`;
    list.appendChild(el);
  });
  updateStats();
}
 
function addTask() {
  const inp = document.getElementById('task-input');
  const tag = document.getElementById('task-tag-sel').value;
  const text = inp.value.trim();
  if (!text) return;
  tasks.unshift({ id: taskIdCounter++, text, tag, done: false });
  inp.value = '';
  renderTasks();
}
 
function toggleTask(id) {
  const t = tasks.find(x => x.id === id);
  if (t) { t.done = !t.done; renderTasks(); }
}
 
function deleteTask(id) {
  tasks = tasks.filter(x => x.id !== id);
  renderTasks();
}
 
function clearDone() {
  tasks = tasks.filter(x => !x.done);
  renderTasks();
}
 
function updateStats() {
  const total = tasks.length;
  const done = tasks.filter(t => t.done).length;
  document.getElementById('tasks-count').textContent = total;
  document.getElementById('done-count').textContent = done;
  document.getElementById('task-meta').textContent = `${total} task${total !== 1 ? 's' : ''} · ${done} done`;
}
 
// ── PROJECTS ──
function renderProjects() {
  const list = document.getElementById('project-list');
  list.innerHTML = '';
  projects.forEach(p => {
    const el = document.createElement('div');
    el.className = 'project-item';
    el.innerHTML = `
      <div class="project-row">
        <span class="project-name">${p.name}</span>
        <span class="project-pct">${p.pct}%</span>
      </div>
      <div class="progress-bar">
        <div class="progress-fill" style="width:0%;background:${p.color}"></div>
      </div>
      <div class="progress-meta">
        <div class="dot" style="background:${p.color}"></div>
        <span>${p.pct >= 80 ? 'Almost done' : p.pct >= 50 ? 'In progress' : 'Early stage'}</span>
      </div>`;
    list.appendChild(el);
  });
  // animate bars
  setTimeout(() => {
    document.querySelectorAll('.progress-fill').forEach((bar, i) => {
      bar.style.width = projects[i].pct + '%';
    });
  }, 100);
}
 
// ── TEAM ──
function renderTeam() {
  const list = document.getElementById('team-list');
  list.innerHTML = '';
  team.forEach(m => {
    const el = document.createElement('div');
    el.className = 'team-item';
    el.innerHTML = `
      <div class="team-avatar" style="background:${m.color}">${m.name[0]}</div>
      <div class="team-info">
        <div class="team-name">${escHtml(m.name)}</div>
        <div class="team-role">${escHtml(m.role)}</div>
      </div>
      <span class="team-status ${m.status}">${m.status.charAt(0).toUpperCase()+m.status.slice(1)}</span>`;
    list.appendChild(el);
  });
  document.getElementById('members-count').textContent = team.length;
  document.getElementById('team-meta').textContent = `${team.length} member${team.length !== 1 ? 's' : ''}`;
}
 
// ── MODAL ──
function showAddMember() { document.getElementById('member-modal').classList.add('show'); }
function hideModal() { document.getElementById('member-modal').classList.remove('show'); }
 
const colors = ['#2563eb','#7c3aed','#0891b2','#059669','#d97706','#dc2626','#0d9488'];
 
function addMember() {
  const name   = document.getElementById('m-name').value.trim();
  const role   = document.getElementById('m-role').value.trim();
  const status = document.getElementById('m-status').value;
  if (!name || !role) return;
  team.push({ name, role, status, color: colors[team.length % colors.length] });
  document.getElementById('m-name').value = '';
  document.getElementById('m-role').value = '';
  renderTeam();
  hideModal();
}
 
document.getElementById('member-modal').addEventListener('click', e => {
  if (e.target === e.currentTarget) hideModal();
});
 
// ── SIDEBAR ──
function openSidebar()  {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('overlay').style.display = 'block';
}
function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('overlay').style.display = 'none';
}
 
function setActive(el) {
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  el.classList.add('active');
  if (window.innerWidth <= 768) closeSidebar();
}
 
// ── UTILS ──
function escHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
 
// ── INIT ──
setGreeting();
renderTasks();
renderProjects();
renderTeam();