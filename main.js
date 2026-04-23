// ===================================================
// DSA Lab End-Term Prep — Main JS
// GLA University | B.Tech 2nd Year | 2025-26
// ===================================================

// ---------- TAB NAVIGATION ----------
function showTab(name, el) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + name).classList.add('active');
  if (el) el.classList.add('active');
  else {
    document.querySelectorAll('.tab-btn').forEach(b => {
      if (b.getAttribute('data-tab') === name) b.classList.add('active');
    });
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---------- LESSON SIDEBAR ----------
const tabPrefixMap = {
  arr: 'array',
  str: 'string',
  ll:  'linkedlist',
  st:  'stack',
  tr:  'tree',
};

function showLesson(prefix, id, el) {
  const tabName = tabPrefixMap[prefix] || prefix;
  const tabEl = document.getElementById('tab-' + tabName);
  tabEl.querySelectorAll('.lesson-panel').forEach(p => p.classList.remove('active'));
  tabEl.querySelectorAll('.sidebar-item').forEach(s => s.classList.remove('active'));
  document.getElementById(prefix + '-' + id).classList.add('active');
  el.classList.add('active');
}

// ---------- CODE COPY ----------
function copyCode(btn) {
  const code = btn.closest('.code-block').querySelector('pre').innerText;
  navigator.clipboard.writeText(code).then(() => {
    btn.textContent = 'Copied!';
    setTimeout(() => btn.textContent = 'Copy', 1500);
  });
}

// ---------- QUIZ LOGIC ----------
let quizScore = 0;
let quizAnswered = 0;
const totalQuestions = document.querySelectorAll ? 0 : 0; // will count on DOMContentLoaded

function answer(el, type) {
  const opts = el.parentElement.querySelectorAll('.quiz-opt');
  const explain = el.parentElement.nextElementSibling;
  if (el.classList.contains('correct') || el.classList.contains('wrong')) return;

  opts.forEach(o => {
    if (o.classList.contains('correct') || o === el) { } else o.style.opacity = '0.4';
  });

  if (type === 'correct') {
    el.classList.add('correct');
    quizScore++;
  } else {
    el.classList.add('wrong');
    opts.forEach(o => {
      if (!o.classList.contains('wrong')) o.classList.add('reveal');
    });
  }
  quizAnswered++;
  explain.style.display = 'block';
  updateQuizScore();
}

function updateQuizScore() {
  const sd = document.getElementById('score-display');
  if (sd) sd.textContent = quizScore + ' / ' + quizAnswered + ' correct';
}

function resetQuiz() {
  quizScore = 0;
  quizAnswered = 0;
  document.querySelectorAll('.quiz-opt').forEach(o => {
    o.classList.remove('correct', 'wrong', 'reveal');
    o.style.opacity = '1';
  });
  document.querySelectorAll('.quiz-explain').forEach(e => e.style.display = 'none');
  updateQuizScore();
}

// ---------- CHECKLIST PROGRESS ----------
function updateChecklist() {
  const boxes = document.querySelectorAll('.checklist input[type=checkbox]');
  const checked = document.querySelectorAll('.checklist input[type=checkbox]:checked');
  const pct = boxes.length ? Math.round((checked.length / boxes.length) * 100) : 0;
  const bar = document.getElementById('checklist-bar');
  const label = document.getElementById('checklist-label');
  if (bar) bar.style.width = pct + '%';
  if (label) label.textContent = checked.length + '/' + boxes.length + ' topics ready (' + pct + '%)';
  // Save to localStorage
  const state = {};
  boxes.forEach(b => { state[b.id] = b.checked; });
  try { localStorage.setItem('dsa_checklist', JSON.stringify(state)); } catch(e) {}
}

function loadChecklist() {
  try {
    const state = JSON.parse(localStorage.getItem('dsa_checklist') || '{}');
    Object.keys(state).forEach(id => {
      const el = document.getElementById(id);
      if (el) el.checked = state[id];
    });
  } catch(e) {}
  updateChecklist();
}

// ---------- INIT ----------
document.addEventListener('DOMContentLoaded', () => {
  // Activate first tab
  const firstTab = document.querySelector('.tab-btn');
  if (firstTab) firstTab.classList.add('active');

  // Wire nav tab buttons
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      showTab(this.getAttribute('data-tab'), this);
    });
  });

  // Checklist
  document.querySelectorAll('.checklist input[type=checkbox]').forEach(cb => {
    cb.addEventListener('change', updateChecklist);
  });
  loadChecklist();

  // Quiz score init
  updateQuizScore();
});