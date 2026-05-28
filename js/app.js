// ===== 元气满满 · 核心游戏逻辑 =====

// ---------- 状态管理 ----------
const STATE_KEY = 'yuanqimanman_v1';

function defaultState() {
  return {
    heartCoinTotal: 0,
    mines: { body: 0, relationship: 0, dream: 0, mindset: 0, experience: 0 },
    quizCompleted: false,
    lastActiveDate: null,
    streak: 0,
    todayTasks: [],
    todayTasksDone: [],
    todayEvents: [],
    todayRebounds: [],
    todayCoinDelta: 0,
    luckyEggOpened: false,
    earnedBadges: [],
    totalDaysActive: 0,
    history: [],
    totalCoinsEarned: 0,
    bossRecommendations: {},
    playerName: '',
    playerAvatar: '',
    habits: [],
    habitLogs: {}
  };
}

let state = defaultState();

function loadState() {
  try {
    const saved = localStorage.getItem(STATE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      state = { ...defaultState(), ...parsed };
      // Ensure mine keys exist
      for (const key of Object.keys(MINES)) {
        if (state.mines[key] === undefined) state.mines[key] = 0;
      }
    }
  } catch (e) { console.warn('State load failed', e); }
}

function saveState() {
  try { localStorage.setItem(STATE_KEY, JSON.stringify(state)); } catch (e) { /* quota */ }
  cloudSave();
}

function resetDailyIfNewDay() {
  const today = dateKey();
  if (state.lastActiveDate !== today) {
    // Update streak
    if (state.lastActiveDate) {
      const last = new Date(state.lastActiveDate);
      const now = new Date();
      const diffDays = Math.floor((now - last) / (1000*60*60*24));
      state.streak = diffDays <= 1 ? state.streak + 1 : 1;
    } else {
      state.streak = 1;
    }
    // Reset daily
    state.todayTasks = pickDailyTasks();
    state.todayTasksDone = [];
    state.todayEvents = [];
    state.todayRebounds = [];
    state.todayCoinDelta = 0;
    state.luckyEggOpened = false;
    state.lastActiveDate = today;
    state.totalDaysActive++;

    // Update habit streaks (reset if missed yesterday)
    const yesterday = dateKey(-1);
    state.habits.forEach(habit => {
      const logs = state.habitLogs[habit.id] || {};
      if (!logs[yesterday] && habit.streak > 0) {
        habit.streak = 0;
      }
    });

    saveState();
  }
}

function dateKey(offsetDays) {
  const d = new Date();
  if (offsetDays) d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

function pickDailyTasks() {
  const shuffled = [...TASK_POOL].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 3).map(t => ({ ...t }));
}

// ---------- 音频 ----------
let audioCtx = null;

function initAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
}

function playTone(freq, duration, type = 'sine', vol = 0.2) {
  try {
    initAudio();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) { /* audio not supported */ }
}

const SFX = {
  coin() { playTone(880, 0.12, 'sine', 0.15); setTimeout(() => playTone(1320, 0.15, 'sine', 0.1), 80); },
  click() { playTone(660, 0.06, 'sine', 0.08); },
  success() { playTone(523, 0.1); setTimeout(() => playTone(659, 0.1), 100); setTimeout(() => playTone(784, 0.2), 200); },
  lucky() { playTone(523, 0.08); setTimeout(() => playTone(784, 0.08), 80); setTimeout(() => playTone(1047, 0.25), 160); },
  pop() { playTone(440, 0.05, 'sine', 0.06); },
  rebound() { playTone(392, 0.1, 'triangle', 0.12); setTimeout(() => playTone(523, 0.15, 'triangle', 0.1), 120); },
  eggCrack() { playTone(200, 0.15, 'sawtooth', 0.05); setTimeout(() => playTone(150, 0.1, 'sawtooth', 0.04), 100); }
};

// ---------- 页面路由 ----------
const $ = id => document.getElementById(id);

function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = $(pageId);
  if (el) { el.classList.add('active'); el.style.animation = 'none'; void el.offsetHeight; el.style.animation = ''; }
  window.scrollTo(0, 0);
}

// ---------- Toast ----------
function showToast(msg, duration = 2000) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 400); }, duration);
}

// ---------- Confetti ----------
function fireConfetti(count = 40) {
  const container = document.createElement('div');
  container.className = 'confetti-container';
  document.body.appendChild(container);
  const colors = ['#FF6B6B','#FFB347','#FFD700','#2ECC71','#9B59B6','#FF69B4'];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + '%';
    piece.style.top = '-10px';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = (1.5 + Math.random()) + 's';
    piece.style.animationDelay = Math.random() * 0.5 + 's';
    piece.style.width = (6 + Math.random() * 8) + 'px';
    piece.style.height = (6 + Math.random() * 8) + 'px';
    container.appendChild(piece);
  }
  setTimeout(() => container.remove(), 4000);
}

// ---------- 粒子（元晶飞入效果） ----------
function heartCoinBurst(x, y) {
  for (let i = 0; i < 12; i++) {
    const el = document.createElement('div');
    el.textContent = '💎';
    el.style.cssText = `position:fixed;left:${x}px;top:${y}px;font-size:${16+Math.random()*16}px;pointer-events:none;z-index:101;transition:all ${0.8+Math.random()*0.5}s cubic-bezier(.22,1,.36,1);`;
    document.body.appendChild(el);
    const angle = Math.random() * Math.PI * 2;
    const dist = 40 + Math.random() * 100;
    requestAnimationFrame(() => {
      el.style.transform = `translate(${Math.cos(angle)*dist}px, ${Math.sin(angle)*dist - 80}px)`;
      el.style.opacity = '0';
    });
    setTimeout(() => el.remove(), 1500);
  }
}

// ---------- 测评系统 ----------
let quizIndex = 0;
let quizScores = [];

function startQuiz() {
  if (!state.playerName) {
    showNameModal(true);
    return;
  }
  quizIndex = 0;
  quizScores = QUIZ.map(() => 0);
  showPage('page-quiz');
  renderQuizQuestion();
}

function renderQuizQuestion() {
  if (quizIndex >= QUIZ.length) { finishQuiz(); return; }
  const q = QUIZ[quizIndex];
  const mine = MINES[q.mine];
  const progress = ((quizIndex) / QUIZ.length * 100);

  document.getElementById('quiz-progress-fill').style.width = progress + '%';
  document.getElementById('quiz-progress-text').textContent = `${quizIndex+1}/${QUIZ.length}`;
  document.getElementById('quiz-mine-tag').textContent = `${mine.icon} ${mine.label}`;
  document.getElementById('quiz-mine-tag').style.background = mine.color + '22';
  document.getElementById('quiz-mine-tag').style.color = mine.color;
  document.getElementById('quiz-question-text').textContent = q.question;

  const container = document.getElementById('quiz-options');
  container.innerHTML = '';
  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.innerHTML = `${opt.text} <span class="score-tag">${opt.score} 元晶</span>`;
    btn.addEventListener('click', () => selectQuizOption(idx));
    btn.dataset.index = idx;
    container.appendChild(btn);
  });
}

function selectQuizOption(idx) {
  const options = document.querySelectorAll('.quiz-option');
  options.forEach((o, i) => o.classList.toggle('selected', i === idx));
  SFX.click();
  // Auto advance after brief delay
  setTimeout(() => {
    quizScores[quizIndex] = QUIZ[quizIndex].options[idx].score;
    quizIndex++;
    renderQuizQuestion();
  }, 300);
}

function finishQuiz() {
  // Calculate mine totals
  const mineTotals = { body: 0, relationship: 0, dream: 0, mindset: 0, experience: 0 };
  let total = 0;
  QUIZ.forEach((q, i) => {
    mineTotals[q.mine] += quizScores[i];
    total += quizScores[i];
  });

  state.heartCoinTotal = total;
  state.mines = mineTotals;
  state.quizCompleted = true;
  saveState();

  SFX.success();
  onQuizComplete();

  // New player: ask for name before showing results
  if (!state.playerName) {
    // Store quiz result data temporarily
    window._quizResult = { total, mineTotals };
    showNameModal(true);
  } else {
    showResult(total, mineTotals);
  }
}

function showResult(total, mineTotals) {
  showPage('page-result');
  const nameDisplay = state.playerName ? state.playerName + '，' : '';
  document.querySelector('.result-total-label').textContent = nameDisplay + '你的初始元晶资产';
  document.getElementById('result-total').textContent = total;

  const container = document.getElementById('result-mines');
  container.innerHTML = '';
  Object.keys(MINES).forEach(key => {
    const mine = MINES[key];
    const val = mineTotals[key] || 0;
    const pct = Math.min(val / 10 * 100, 100);
    const item = document.createElement('div');
    item.className = 'mine-bar-item';
    item.innerHTML = `
      <div class="mine-bar-header">
        <span>${mine.icon} ${mine.label}</span>
        <span>${val} 元晶</span>
      </div>
      <div class="mine-bar-track">
        <div class="mine-bar-fill" style="width:0%;background:${mine.color}"></div>
      </div>
      <div class="mine-bar-value">宝藏矿脉 ${pct.toFixed(0)}%</div>
    `;
    container.appendChild(item);
    // Animate bar
    setTimeout(() => {
      item.querySelector('.mine-bar-fill').style.width = pct + '%';
    }, 200 + Object.keys(MINES).indexOf(key) * 150);
  });

  fireConfetti(30);
}

// ---------- Dashboard ----------
function renderDashboard() {
  // Personalized greeting with player name
  const greetingEl = document.getElementById('dashboard-greeting');
  if (state.playerName) {
    const avatar = state.playerAvatar || '💎';
    const randomGreeting = GREETINGS[Math.floor(Math.random() * GREETINGS.length)];
    greetingEl.innerHTML = `你好，${state.playerName} ${avatar} <span class="name-edit-btn" onclick="showNameModal(false)" title="修改名字">✏️</span><br><span style="font-size:13px;color:var(--text-dim);font-weight:400">${randomGreeting}</span>`;
  } else {
    const greeting = GREETINGS[Math.floor(Math.random() * GREETINGS.length)];
    greetingEl.textContent = greeting;
  }
  document.getElementById('dashboard-coin').textContent = state.heartCoinTotal;
  document.getElementById('dashboard-streak').textContent = `🔥 连击 ${state.streak} 天`;

  // Weather
  const weather = WEATHERS[Math.floor(Math.random() * WEATHERS.length)];
  document.getElementById('dashboard-weather').textContent = weather.emoji + ' ' + weather.label;

  // Render mine bars
  const container = document.getElementById('dashboard-mines-bars');
  container.innerHTML = '';
  Object.keys(MINES).forEach(key => {
    const mine = MINES[key];
    const val = state.mines[key] || 0;
    const displayVal = Math.min(val * 10, 1000);
    const pct = Math.min(val / 10 * 100, 100);
    const item = document.createElement('div');
    item.className = 'mine-bar-item';
    item.innerHTML = `
      <div class="mine-bar-header">
        <span>${mine.icon} ${mine.label}</span>
        <span>${displayVal.toFixed(0)} / 1000</span>
      </div>
      <div class="mine-bar-track">
        <div class="mine-bar-fill" style="width:${pct}%;background:${mine.color}"></div>
      </div>
    `;
    container.appendChild(item);
  });

  // Tasks status
  const remaining = state.todayTasks.length - state.todayTasksDone.length;
  document.getElementById('dashboard-task-status').textContent =
    remaining > 0 ? `今日还剩 ${remaining} 件好事` : '今日 3 件好事已完成 ✨';

  // Habit streak summary
  const habitBest = state.habits.reduce((max, h) => Math.max(max, h.bestStreak || 0), 0);
  const habitTotal = state.habits.length;
  const habitEl = document.getElementById('dashboard-habit-status');
  const habitSub = document.getElementById('dashboard-habit-sub');
  if (habitTotal > 0) {
    habitEl.textContent = `🌱 ${habitTotal} 习惯 · 最佳连续 ${habitBest} 天`;
    habitEl.style.display = 'block';
    habitSub.textContent = `🔥 最长 ${habitBest} 天`;
  } else {
    habitEl.style.display = 'none';
    habitSub.textContent = '7 天小习惯';
  }

  // Notifications for events logged today
  const eventCount = state.todayEvents.length;
  const noticeBar = document.getElementById('dashboard-notice');
  if (eventCount > 0) {
    const reboundCount = state.todayRebounds.length;
    noticeBar.innerHTML = `📝 今日已记录 ${eventCount} 个事件，其中 ${reboundCount} 次觉察回气 ✨`;
    noticeBar.style.display = 'block';
  } else {
    noticeBar.style.display = 'none';
  }

  // Check if settlement should be available
  const canSettle = state.todayTasksDone.length > 0 || state.todayEvents.length > 0;
  document.getElementById('btn-settle').style.opacity = canSettle ? '1' : '0.5';

  // Boss warning + status
  updateBossWarning();
  updateBossStatus();
}

// ---------- 任务系统 ----------
function renderTasks() {
  const dateDisplay = new Date().toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'long' });
  document.getElementById('tasks-date').textContent = dateDisplay + ' · 今日3件好事';

  if (state.todayTasks.length === 0) {
    state.todayTasks = pickDailyTasks();
    saveState();
  }

  const container = document.getElementById('tasks-list');
  container.innerHTML = '';
  state.todayTasks.forEach((task, idx) => {
    const done = state.todayTasksDone.includes(task.id);
    const mineStr = Object.entries(task.mines)
      .sort((a,b) => b[1]-a[1])
      .map(([k,v]) => `${MINES[k].icon}+${v}`)
      .join(' ');
    const div = document.createElement('div');
    div.className = `task-item ${done ? 'done' : ''}`;
    div.innerHTML = `
      <div class="task-check ${done ? 'checked' : ''}" data-id="${task.id}"></div>
      <div class="task-content">
        <div class="task-text">${task.text}</div>
        <div class="task-reward">💎 +${task.reward} · ${mineStr}</div>
      </div>
    `;
    const check = div.querySelector('.task-check');
    check.addEventListener('click', () => toggleTask(task.id));
    container.appendChild(div);
  });

  const completeBtn = document.getElementById('btn-tasks-complete');
  completeBtn.textContent = state.todayTasksDone.length >= 3 ? '✅ 今日已完成！' : `已完成 ${state.todayTasksDone.length}/3`;
}

function toggleTask(taskId) {
  const task = state.todayTasks.find(t => t.id === taskId);
  if (!task) return;
  const idx = state.todayTasksDone.indexOf(taskId);
  if (idx >= 0) {
    state.todayTasksDone.splice(idx, 1);
    state.heartCoinTotal -= task.reward;
    state.todayCoinDelta -= task.reward;
    state.totalCoinsEarned -= task.reward;
    Object.entries(task.mines).forEach(([k, v]) => {
      if (state.mines[k] !== undefined) state.mines[k] -= v / 10;
    });
  } else {
    state.todayTasksDone.push(taskId);
    state.heartCoinTotal += task.reward;
    state.todayCoinDelta += task.reward;
    state.totalCoinsEarned += task.reward;
    Object.entries(task.mines).forEach(([k, v]) => {
      if (state.mines[k] !== undefined) state.mines[k] += v / 10;
    });
    SFX.coin();
    showToast(`💎 +${task.reward} 元晶`);

    // Boss damage
    bossTaskAttack(task);
  }
  saveState();
  renderTasks();

  // Update complete btn
  const completeBtn = document.getElementById('btn-tasks-complete');
  completeBtn.textContent = state.todayTasksDone.length >= 3 ? '✅ 今日已完成！' : `已完成 ${state.todayTasksDone.length}/3`;
}

// ---------- 事件系统 ----------
function renderEvents() {
  const container = document.getElementById('events-list');
  container.innerHTML = '';
  EVENTS.forEach(evt => {
    const btn = document.createElement('button');
    const isSelected = state.todayEvents.includes(evt.id);
    btn.className = `event-btn ${isSelected ? 'selected' : ''}`;
    btn.textContent = evt.text;
    btn.addEventListener('click', () => toggleEvent(evt.id));
    container.appendChild(btn);
  });

  // Show rebounds
  const reboundContainer = document.getElementById('rebounds-list');
  reboundContainer.innerHTML = '';
  state.todayEvents.forEach(eId => {
    const evt = EVENTS.find(e => e.id === eId);
    if (!evt) return;
    const rebound = REBOUND[evt.text];
    if (!rebound) return;
    const hasRebounded = state.todayRebounds.includes(eId);
    const div = document.createElement('div');
    div.className = 'rebound-card';
    div.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <span style="font-weight:600">${evt.text}</span>
        <span style="color:var(--primary);font-size:13px">${evt.penalty} 元晶</span>
      </div>
      ${hasRebounded
        ? `<div class="rebound-reward">✨ 已觉察回气 +<span style="color:var(--green)">${rebound.reward}</span> 元晶</div>`
        : `<div class="rebound-text">👀 「我看见自己了」→ ${rebound.text}</div>
           <button class="btn btn-sm btn-outline mt-8" onclick="doRebound('${eId}')">✅ 我已看见自己</button>`
      }
    `;
    reboundContainer.appendChild(div);
  });

  // Update settle hint
  const note = document.getElementById('events-note');
  if (state.todayEvents.length > 0) {
    note.textContent = `已记录 ${state.todayEvents.length} 个事件。看见就是回气的开始。`;
    note.style.display = 'block';
  } else {
    note.style.display = 'none';
  }
}

function toggleEvent(eId) {
  const evt = EVENTS.find(e => e.id === eId);
  if (!evt) return;
  const idx = state.todayEvents.indexOf(eId);
  if (idx >= 0) {
    // Deselect: reverse penalty, remove rebound too
    state.todayEvents.splice(idx, 1);
    state.heartCoinTotal -= evt.penalty; // penalty is negative, so this adds back
    state.todayCoinDelta -= evt.penalty;
    const rebIdx = state.todayRebounds.indexOf(eId);
    if (rebIdx >= 0) {
      const rebound = REBOUND[evt.text];
      if (rebound) {
        state.heartCoinTotal -= rebound.reward;
        state.todayCoinDelta -= rebound.reward;
        Object.entries(rebound.mines).forEach(([k, v]) => {
          if (state.mines[k] !== undefined) state.mines[k] -= v / 10;
        });
      }
      state.todayRebounds.splice(rebIdx, 1);
    }
  } else {
    state.todayEvents.push(eId);
    state.heartCoinTotal += evt.penalty;
    state.todayCoinDelta += evt.penalty;
    SFX.pop();
    showToast(`${evt.penalty < 0 ? '' : '+'}${evt.penalty} 元晶`);
  }
  saveState();
  renderEvents();
}

function doRebound(eId) {
  if (state.todayRebounds.includes(eId)) return;
  const evt = EVENTS.find(e => e.id === eId);
  if (!evt) return;
  const rebound = REBOUND[evt.text];
  if (!rebound) return;

  state.todayRebounds.push(eId);
  state.heartCoinTotal += rebound.reward;
  state.todayCoinDelta += rebound.reward;
  state.totalCoinsEarned += rebound.reward;
  Object.entries(rebound.mines).forEach(([k, v]) => {
    if (state.mines[k] !== undefined) state.mines[k] += v / 10;
  });
  saveState();
  renderEvents();

  SFX.rebound();
  fireConfetti(15);
  showToast(`✨ 觉察回气 +${rebound.reward} 元晶`);

  // Boss damage from rebound
  bossReboundAttack(evt.text);
}

// ---------- 结算系统 ----------
function renderSettlement() {
  const delta = state.todayCoinDelta;
  const el = document.getElementById('settlement-delta');
  el.textContent = (delta > 0 ? '+' : '') + delta;
  el.className = 'settlement-delta ' + (delta > 0 ? 'positive' : delta < 0 ? 'negative' : 'zero');

  // Quote
  const quote = SETTLEMENT_QUOTES.find(q => delta >= q.min && delta <= q.max) || SETTLEMENT_QUOTES[SETTLEMENT_QUOTES.length-1];
  document.getElementById('settlement-quote').textContent = quote.text;

  // Boss drain
  const drainResult = bossSettleDrain();

  // Details
  document.getElementById('settle-tasks').textContent = `${state.todayTasksDone.length}/3 件`;
  document.getElementById('settle-events').textContent = `${state.todayEvents.length} 个 (觉察 ${state.todayRebounds.length} 次)`;
  const bossRow = document.getElementById('settle-boss');
  if (drainResult && drainResult.drain > 0) {
    bossRow.style.display = 'flex';
    bossRow.querySelector('.value').textContent = `-${drainResult.drain} 元晶`;
    bossRow.querySelector('.value').style.color = '#E74C3C';
  } else {
    bossRow.style.display = 'none';
  }
  document.getElementById('settle-total').textContent = state.heartCoinTotal + ' 元晶';

  // Animate coin
  const coinEl = document.getElementById('settlement-coin-display');
  coinEl.style.animation = 'none';
  void coinEl.offsetHeight;
  coinEl.style.animation = 'heartBeat 1s ease-in-out 3';

  if (delta > 0) {
    SFX.success();
    fireConfetti(25);
  }

  // Mine updates
  const container = document.getElementById('settlement-mines');
  container.innerHTML = '';
  Object.keys(MINES).forEach(key => {
    const mine = MINES[key];
    const val = state.mines[key] || 0;
    const displayVal = Math.min(val * 10, 1000);
    const pct = Math.min(val / 10 * 100, 100);
    const item = document.createElement('div');
    item.className = 'mine-bar-item';
    item.innerHTML = `
      <div class="mine-bar-header">
        <span>${mine.icon} ${mine.label}</span>
        <span>${displayVal.toFixed(0)}</span>
      </div>
      <div class="mine-bar-track">
        <div class="mine-bar-fill" style="width:${pct}%;background:${mine.color}"></div>
      </div>
    `;
    container.appendChild(item);
  });
}

// ---------- 好运彩蛋 ----------
const luckyDraw = () => LUCKY_POOL[Math.floor(Math.random() * LUCKY_POOL.length)];

function renderLucky() {
  const opened = state.luckyEggOpened;
  const egg = document.getElementById('lucky-egg');
  const reward = document.getElementById('lucky-reward');
  const title = document.getElementById('lucky-title');
  const sub = document.getElementById('lucky-sub');

  if (opened) {
    title.textContent = '🎉 今日好运已开启';
    sub.textContent = '明天再来，会有新的好事等你';
    document.getElementById('btn-lucky-share').style.display = 'block';
  } else {
    const canOpen = state.todayTasksDone.length >= 3 || state.todayCoinDelta > 0;
    if (canOpen) {
      title.textContent = '🥚 你的好运彩蛋已就绪';
      sub.textContent = '点击打开，看看今天的好运是什么';
    } else {
      title.textContent = '🥚 先做完任务再来开彩蛋哦';
      sub.textContent = '完成今日 3 件好事，好运自然来';
    }
    reward.classList.remove('show');
    egg.classList.remove('open');
    document.getElementById('btn-lucky-share').style.display = 'none';
  }
}

let currentLuckyReward = null;

function openLuckyEgg() {
  if (state.luckyEggOpened) return;
  const canOpen = state.todayTasksDone.length >= 3 || state.todayCoinDelta > 0;
  if (!canOpen) { showToast('先做完今日任务再来吧 🌟'); return; }

  SFX.eggCrack();
  const egg = document.getElementById('lucky-egg');
  egg.classList.add('open');

  setTimeout(() => {
    currentLuckyReward = luckyDraw();
    state.luckyEggOpened = true;
    saveState();

    const reward = document.getElementById('lucky-reward');
    document.getElementById('lucky-reward-emoji').textContent = currentLuckyReward.emoji;
    document.getElementById('lucky-reward-text').textContent = currentLuckyReward.text;
    document.getElementById('lucky-reward-sub').textContent = `来自你的今日好运 · 第 ${state.streak} 天连击`;
    reward.classList.add('show');

    document.getElementById('lucky-title').textContent = '🎊 好运降临！';
    document.getElementById('btn-lucky-share').style.display = 'block';

    // Bonus coins for opening
    const bonus = 5;
    state.heartCoinTotal += bonus;
    state.todayCoinDelta += bonus;
    saveState();

    SFX.lucky();
    fireConfetti(40);
    showToast(`💎 好运Bonus +${bonus} 元晶`);
  }, 800);
}

// ---------- 元气锦囊 ----------
function renderBlindBox() {
  const key = dateKey();
  if (!state.blindboxOpened) state.blindboxOpened = {};
  if (!state.drawnCardIndices) state.drawnCardIndices = [];
  const todayOpened = state.blindboxOpened[key] || 0;

  // Build available pool (cards not yet drawn)
  let available = ENERGY_CARDS.map((c, i) => i).filter(i => !state.drawnCardIndices.includes(i));
  if (available.length === 0) available = ENERGY_CARDS.map((c, i) => i); // reset

  document.getElementById('blindbox-title').textContent = todayOpened > 0 ? '🎴 再来一抽' : '🎴 元气锦囊';
  document.getElementById('blindbox-sub').textContent = todayOpened > 0
    ? '消耗 20 元晶再抽一张'
    : '每天免费抽一次，给自己充个电 ✨';

  const countEl = document.getElementById('blindbox-count');
  if (todayOpened === 0) {
    countEl.textContent = '今日免费 1 次';
  } else {
    const cost = state.heartCoinTotal >= 20 ? '消耗 20 元晶再抽' : '元晶不足';
    countEl.textContent = cost;
  }

  const box = document.getElementById('blindbox-box');
  const card = document.getElementById('blindbox-card');
  if (box) box.style.display = 'block';
  if (card) card.style.display = 'none';
}

function openBlindBox() {
  const key = dateKey();
  if (!state.blindboxOpened) state.blindboxOpened = {};
  if (!state.drawnCardIndices) state.drawnCardIndices = [];
  const todayOpened = state.blindboxOpened[key] || 0;

  // First draw = free, subsequent = 20 元晶
  if (todayOpened >= 1) {
    if (state.heartCoinTotal < 20) {
      showToast('💎 元晶不足，需要 20 元晶');
      return;
    }
    state.heartCoinTotal -= 20;
    state.todayCoinDelta -= 20;
    saveState();
  }

  state.blindboxOpened[key] = (state.blindboxOpened[key] || 0) + 1;
  saveState();

  SFX.eggCrack();

  // Shake animation
  const shake = document.getElementById('blindbox-box-shake');
  if (shake) {
    shake.style.animation = 'none';
    void shake.offsetHeight;
    shake.style.animation = 'boxShake 0.6s ease';
  }

  setTimeout(() => {
    // Build available pool (no repeats)
    let available = ENERGY_CARDS.map((c, i) => i).filter(i => !state.drawnCardIndices.includes(i));
    if (available.length === 0) {
      state.drawnCardIndices = [];
      available = ENERGY_CARDS.map((c, i) => i);
    }

    const drawIdx = available[Math.floor(Math.random() * available.length)];
    state.drawnCardIndices.push(drawIdx);
    const card = ENERGY_CARDS[drawIdx];
    const mine = MINES[card.mine];
    saveState();

    // Show card
    document.getElementById('blindbox-title').textContent = '🎊 今日能量卡';
    document.getElementById('blindbox-sub').textContent = '这份能量今天属于你 ✨';
    document.getElementById('blindbox-box').style.display = 'none';

    const cardEl = document.getElementById('blindbox-card');
    document.getElementById('card-mine-icon').textContent = mine ? mine.icon : card.emoji;
    document.getElementById('card-mine-name').textContent = mine ? mine.label : '元气';
    document.getElementById('card-text').textContent = card.text;
    document.getElementById('blindcard-collected-info').textContent = '';

    cardEl.style.display = 'block';
    setTimeout(() => {
      const inner = document.getElementById('blindcard-inner');
      if (inner) inner.classList.add('flipped');
    }, 100);

    // Bonus
    const bonus = 3;
    state.heartCoinTotal += bonus;
    state.todayCoinDelta += bonus;
    saveState();
    showToast(`💎 锦囊Bonus +${bonus} 元晶`);

    SFX.lucky();
  }, 700);
}

// ---------- 分享系统 ----------
function renderShareCard() {
  const delta = state.todayCoinDelta;
  const template = SHARE_TEXTS[Math.floor(Math.random() * SHARE_TEXTS.length)];
  const msg = template.replace('{delta}', delta);

  document.getElementById('share-coin').textContent = state.heartCoinTotal;
  document.getElementById('share-streak').textContent = state.streak;
  document.getElementById('share-task-count').textContent = state.todayTasksDone.length;
  document.getElementById('share-message').textContent = msg;
  document.getElementById('share-date').textContent = new Date().toLocaleDateString('zh-CN');
}

async function shareAsImage() {
  const card = document.getElementById('share-card-content');
  try {
    // Use html2canvas if available, otherwise fallback
    const canvas = await html2canvas(card, {
      backgroundColor: '#FFFFFF',
      scale: 2,
      useCORS: true,
      logging: false
    });
    const link = document.createElement('a');
    link.download = `元气满满_${dateKey()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast('📸 分享卡已保存！');
  } catch (e) {
    // Fallback: copy text
    const text = document.getElementById('share-message').textContent;
    try {
      await navigator.clipboard.writeText(text + ' —— 元气满满');
      showToast('📋 文字已复制，快去分享吧！');
    } catch (e2) {
      showToast('长按选中文字分享吧 ✨');
    }
  }
}

// ---------- 元晶点击特效 ----------
function onCoinClick(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  heartCoinBurst(rect.left + rect.width/2, rect.top + rect.height/2);
  SFX.coin();
}

// ---------- 导航 ----------
function goTo(page) {
  SFX.click();
  showPage(page);

  // Update player name display on all pages
  var nameDisplay = state.playerName ? (state.playerAvatar || '💎') + ' ' + state.playerName : '';
  document.querySelectorAll('.page-user-name').forEach(function(el) {
    if (nameDisplay) {
      el.textContent = nameDisplay;
      el.style.display = 'inline';
    } else {
      el.style.display = 'none';
    }
  });

  switch (page) {
    case 'page-dashboard': renderDashboard(); break;
    case 'page-tasks': renderTasks(); break;
    case 'page-events': renderEvents(); break;
    case 'page-settlement': renderSettlement(); break;
    case 'page-lucky': renderLucky(); break;
    case 'page-blindbox': renderBlindBox(); break;
    case 'page-share': renderShareCard(); break;
    case 'page-boss': if (typeof renderBossPage === 'function') renderBossPage(); break;
    case 'page-habits': renderHabits(); break;
  }
}

// ---------- 浮动爱心 ----------
function initFloatingHearts() {
  const container = document.getElementById('floating-hearts');
  if (!container) return;
  const hearts = ['💎','✨','🕊️','🌸','🌙'];
  for (let i = 0; i < 15; i++) {
    const el = document.createElement('div');
    el.className = 'floating-heart';
    el.textContent = hearts[i % hearts.length];
    el.style.left = (5 + Math.random() * 90) + '%';
    el.style.top = (5 + Math.random() * 90) + '%';
    el.style.fontSize = (14 + Math.random() * 18) + 'px';
    el.style.animationDuration = (6 + Math.random() * 10) + 's';
    el.style.animationDelay = (Math.random() * 5) + 's';
    container.appendChild(el);
  }
}

// ---------- Boss 集成辅助函数 ----------
function bossTaskAttack(task) {
  if (typeof getActiveBoss !== 'function') return;
  const active = getActiveBoss(state);
  if (!active) return;
  const dmg = typeof calcTaskDamage === 'function' ? calcTaskDamage(task, active.id) : 6;
  const result = typeof applyBossDamage === 'function' ? applyBossDamage(dmg, active.id) : null;
  if (result && result.defeated) {
    setTimeout(() => showBossVictory(active.id), 800);
  }
}

function bossReboundAttack(eventText) {
  if (typeof getActiveBoss !== 'function') return;
  const active = getActiveBoss(state);
  if (!active) return;
  const dmg = typeof calcReboundDamage === 'function' ? calcReboundDamage(eventText, active.id) : 4;
  const result = typeof applyBossDamage === 'function' ? applyBossDamage(dmg, active.id) : null;
  if (result && result.defeated) {
    setTimeout(() => showBossVictory(active.id), 800);
  }
}

function bossSettleDrain() {
  if (typeof processBossDaily !== 'function') return null;
  return processBossDaily(state);
}

function bossCheckSpawn() {
  if (typeof checkBossSpawn !== 'function') return;
  checkBossSpawn(state);
}

function bossEnsureState() {
  if (typeof ensureBossState !== 'function') return;
  ensureBossState();
}

function updateBossStatus() {
  const el = document.getElementById('dashboard-boss-status');
  if (!el) return;
  if (typeof getActiveBoss !== 'function') return;
  const active = getActiveBoss(state);
  const rec = getRecommendedBoss(state);
  if (active) el.textContent = `⚔️ ${active.def.emoji} 战斗中`;
  else if (rec) el.textContent = `🔥 ${rec.def.emoji} 可挑战`;
  else el.textContent = '选择你的战场';
}

function updateBossWarning() {
  const warning = document.getElementById('dashboard-boss-warning');
  const text = document.getElementById('boss-warning-text');
  if (!warning || !text) return;
  if (typeof getActiveBoss !== 'function') { warning.style.display = 'none'; return; }

  // Priority: active boss > recommended boss
  const active = getActiveBoss(state);
  const rec = getRecommendedBoss(state);

  if (active) {
    text.innerHTML = `⚔️ ${active.def.emoji} ${active.def.name} HP ${Math.max(0, active.state.hp)}/${active.state.maxHp} · 正在消耗你的心力！`;
    warning.style.display = 'flex';
  } else if (rec) {
    text.innerHTML = `🔥 ${rec.def.emoji} ${rec.def.name} 正在靠近……检测到你的状态适合挑战它`;
    warning.style.display = 'flex';
  } else {
    warning.style.display = 'none';
  }
}

// ---------- 云存档 ----------
function cloudSave() {
  if (!state.playerName) return;
  state._savedAt = new Date().toISOString();
  const data = JSON.parse(JSON.stringify(state));
  fetch('/yuanqi/api/save', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ name: state.playerName, data, savedAt: state._savedAt })
  }).catch(function(){});
}

function syncFromCloud() {
  if (!state.playerName) return Promise.resolve();
  return fetch('/yuanqi/api/load?name=' + encodeURIComponent(state.playerName))
    .then(function(r) { return r.json(); })
    .then(function(cloudData) {
      if (!cloudData || cloudData.heartCoinTotal === undefined) return;
      var localSaved = state._savedAt || '';
      var cloudSaved = cloudData._savedAt || '';
      if (cloudSaved > localSaved) {
        var name = state.playerName;
        var avatar = state.playerAvatar;
        Object.assign(state, cloudData);
        state.playerName = name;
        state.playerAvatar = avatar;
      }
    })
    .catch(function(){});
}

// ---------- 初始化 ----------
function initApp() {
  loadState();
  resetDailyIfNewDay();

  // Cloud sync after local state ready
  syncFromCloud().then(function() {
    saveState();

    bossEnsureState();
    bossCheckSpawn();

    initFloatingHearts();

    // Sound on first interaction
    document.addEventListener('click', initAudio, { once: true });
    document.addEventListener('touchstart', initAudio, { once: true });

    // Show appropriate page
    if (state.quizCompleted) {
      var btn = document.getElementById('btn-returning');
      if (state.playerName) {
        var avatar = state.playerAvatar || '💎';
        btn.innerHTML = avatar + ' ' + state.playerName + '，进入元气阁 💗';
      } else {
        setTimeout(function() { showNameModal(true); }, 500);
      }
      btn.style.display = 'flex';
    }
  });
}

// ---------- 首页玩法模块 ----------
function splashMode(page) {
  if (!state.playerName) {
    showNameModal(true);
    return;
  }
  if (!state.quizCompleted) {
    startQuiz();
  } else {
    goTo(page);
  }
}

// ---------- 测评完成回调 ----------
function onQuizComplete() {
  document.getElementById('btn-returning').style.display = 'flex';
}

// ---------- 玩家姓名 ----------
let _nameModalCallback = null;

function showNameModal(isNewPlayer) {
  const overlay = document.getElementById('name-modal-overlay');
  const title = document.getElementById('name-modal-title');
  const sub = document.getElementById('name-modal-sub');
  const input = document.getElementById('name-input');
  const confirmBtn = document.getElementById('name-confirm-btn');
  const cancelBtn = document.getElementById('name-cancel-btn');
  const hint = document.getElementById('name-input-hint');

  if (isNewPlayer) {
    title.textContent = '给自己取个名字';
    sub.textContent = '这是你在元气满满世界的身份';
    input.value = '';
    cancelBtn.style.display = 'none';
    hint.textContent = '';
  } else {
    title.textContent = '修改你的名字';
    sub.textContent = '想换一个称呼？没关系';
    input.value = state.playerName || '';
    cancelBtn.style.display = 'block';
    hint.textContent = '';
  }

  // Reset avatar selection
  document.querySelectorAll('.name-avatar-option').forEach(el => {
    el.classList.toggle('selected', el.dataset.avatar === (state.playerAvatar || '💎'));
  });

  overlay.style.display = 'flex';
  setTimeout(() => input.focus(), 300);
}

function confirmPlayerName() {
  const input = document.getElementById('name-input');
  const name = input.value.trim();
  const hint = document.getElementById('name-input-hint');
  const overlay = document.getElementById('name-modal-overlay');

  if (!name) {
    hint.textContent = '请输入你的名字';
    hint.style.color = 'var(--magenta)';
    input.focus();
    return;
  }

  const selectedAvatar = document.querySelector('.name-avatar-option.selected');
  const avatar = selectedAvatar ? selectedAvatar.dataset.avatar : '💎';

  state.playerName = name;
  state.playerAvatar = avatar;
  saveState();

  overlay.style.display = 'none';

  // Check if this is post-quiz (show result after name is set)
  if (window._quizResult) {
    const { total, mineTotals } = window._quizResult;
    window._quizResult = null;
    showResult(total, mineTotals);
  } else {
    // Rename from dashboard, refresh display
    renderDashboard();
  }
}

function cancelNameModal() {
  document.getElementById('name-modal-overlay').style.display = 'none';
}

// Avatar selection
document.addEventListener('click', function(e) {
  const opt = e.target.closest('.name-avatar-option');
  if (opt) {
    document.querySelectorAll('.name-avatar-option').forEach(el => el.classList.remove('selected'));
    opt.classList.add('selected');
  }
});

// Enter key support for name input
document.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') {
    const overlay = document.getElementById('name-modal-overlay');
    if (overlay.style.display === 'flex') {
      confirmPlayerName();
    }
  }
});

// ---------- 习惯养成 ----------
function renderHabits() {
  const container = document.getElementById('habits-list');
  container.innerHTML = '';

  // Best streak
  const best = state.habits.reduce((max, h) => Math.max(max, h.bestStreak || 0), 0);
  document.getElementById('habits-best-streak').textContent = best + ' 天';

  if (state.habits.length === 0) {
    document.getElementById('habits-empty').style.display = 'block';
    return;
  }
  document.getElementById('habits-empty').style.display = 'none';

  const today = dateKey();
  state.habits.forEach(habit => {
    const logs = state.habitLogs[habit.id] || {};
    const doneToday = !!logs[today];
    const catConfig = { body: { icon: '💪', color: '#00E5FF' }, relationship: { icon: '💞', color: '#FF0080' }, mindset: { icon: '🧠', color: '#FFD700' }, dream: { icon: '🚀', color: '#9B59B6' }, experience: { icon: '📚', color: '#2ECC71' } };
    const cat = catConfig[habit.category] || catConfig.body;
    const pct7 = Math.min((habit.streak / 7) * 100, 100);
    const pct21 = Math.min((habit.streak / 21) * 100, 100);
    const achieved7 = habit.bestStreak >= 7;
    const achieved21 = habit.bestStreak >= 21;

    const card = document.createElement('div');
    card.className = 'habit-card' + (doneToday ? ' done' : '');
    card.innerHTML = `
      <div class="habit-card-header">
        <div class="habit-card-icon">${habit.emoji || cat.icon}</div>
        <div class="habit-card-info">
          <div class="habit-card-text">${habit.text}</div>
          <div class="habit-card-streak">🔥 连续 ${habit.streak} 天 · 最佳 ${habit.bestStreak} 天</div>
        </div>
        <div class="habit-card-check${doneToday ? ' done' : ''}" onclick="toggleHabit('${habit.id}')">
          ${doneToday ? '✅' : '○'}
        </div>
      </div>
      <div class="habit-progress">
        <div class="habit-progress-row">
          <span>🎯 7 天</span>
          <div class="habit-progress-track">
            <div class="habit-progress-fill milestone-7" style="width:${pct7}%"></div>
          </div>
          <span>${Math.min(habit.streak, 7)}/7 ${achieved7 ? '🏅' : ''}</span>
        </div>
        <div class="habit-progress-row">
          <span>🏆 21 天</span>
          <div class="habit-progress-track">
            <div class="habit-progress-fill milestone-21" style="width:${pct21}%"></div>
          </div>
          <span>${Math.min(habit.streak, 21)}/21 ${achieved21 ? '🏅' : ''}</span>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

function toggleHabit(habitId) {
  const today = dateKey();
  const habit = state.habits.find(h => h.id === habitId);
  if (!habit) return;

  if (!state.habitLogs[habit.id]) state.habitLogs[habit.id] = {};
  const logs = state.habitLogs[habit.id];

  if (logs[today]) {
    // Un-check: revert
    logs[today] = false;
    habit.streak = Math.max(0, habit.streak - 1);
    state.heartCoinTotal = Math.max(0, state.heartCoinTotal - 5);
    state.todayCoinDelta -= 5;
    SFX.click();
  } else {
    // Check in
    logs[today] = true;
    habit.streak++;
    if (habit.streak > habit.bestStreak) habit.bestStreak = habit.streak;
    habit.totalDays++;
    state.heartCoinTotal += 5;
    state.todayCoinDelta += 5;

    // Mine bonus
    const mineKey = habit.category;
    if (state.mines[mineKey] !== undefined) state.mines[mineKey] += 0.5;

    // Check milestones
    if (habit.streak === 7) {
      showToast('🎉 小习惯养成！坚持 7 天，+30 元晶！');
      state.heartCoinTotal += 30;
      state.todayCoinDelta += 30;
    } else if (habit.streak === 21) {
      showToast('🏆 人生习惯养成！坚持 21 天，+100 元晶！');
      state.heartCoinTotal += 100;
      state.todayCoinDelta += 100;
    } else {
      showHabitToast(habit);
    }

    SFX.success();
  }

  saveState();
  renderHabits();
}

function showHabitToast(habit) {
  const catNames = { body: '💪', relationship: '💞', mindset: '🧠', dream: '🚀', experience: '📚' };
  const icon = catNames[habit.category] || '🌱';
  showToast(`${icon} ${habit.text} ✅ +5 元晶 · 连续 ${habit.streak} 天`);
}

function showToast(msg) {
  const el = document.createElement('div');
  el.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:rgba(0,0,0,0.85);backdrop-filter:blur(10px);color:#fff;padding:16px 24px;border-radius:16px;border:1px solid rgba(0,229,255,0.2);font-size:15px;font-weight:600;z-index:9999;text-align:center;max-width:320px;line-height:1.6;animation:fadeIn .2s ease;box-shadow:0 8px 32px rgba(0,0,0,0.5)';
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .3s'; setTimeout(() => el.remove(), 300); }, 2000);
}

// ---------- 添加习惯 ----------
let _selectedSuggestion = null;

function showAddHabitModal() {
  _selectedSuggestion = null;
  document.getElementById('habit-custom-input').value = '';

  // Render suggestion chips
  const container = document.getElementById('habit-suggestions');
  container.innerHTML = '';
  HABIT_POOL.forEach(h => {
    const chip = document.createElement('span');
    chip.className = 'habit-suggestion-chip';
    chip.dataset.text = h.text;
    chip.dataset.emoji = h.emoji;
    chip.dataset.category = h.category;
    chip.textContent = h.emoji + ' ' + h.text;
    chip.onclick = function() {
      document.querySelectorAll('.habit-suggestion-chip').forEach(c => c.classList.remove('selected'));
      this.classList.add('selected');
      _selectedSuggestion = { text: this.dataset.text, emoji: this.dataset.emoji, category: this.dataset.category };
      document.getElementById('habit-custom-input').value = this.dataset.text;
      // Select matching category
      document.querySelectorAll('.habit-cat-option').forEach(c => c.classList.toggle('selected', c.dataset.cat === this.dataset.category));
    };
    container.appendChild(chip);
  });

  document.getElementById('add-habit-modal').style.display = 'flex';
  setTimeout(() => document.getElementById('habit-custom-input').focus(), 300);
}

function closeAddHabitModal() {
  document.getElementById('add-habit-modal').style.display = 'none';
}

function confirmAddHabit() {
  const input = document.getElementById('habit-custom-input');
  const text = input.value.trim();
  if (!text) { showToast('请输入习惯名称'); return; }

  const selectedCat = document.querySelector('.habit-cat-option.selected');
  const category = selectedCat ? selectedCat.dataset.cat : 'body';
  const emoji = _selectedSuggestion ? _selectedSuggestion.emoji : '🌱';

  const habit = {
    id: 'habit_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
    text: text,
    category: category,
    emoji: emoji,
    createdAt: dateKey(),
    streak: 0,
    bestStreak: 0,
    totalDays: 0
  };

  state.habits.push(habit);
  if (!state.habitLogs[habit.id]) state.habitLogs[habit.id] = {};
  saveState();
  closeAddHabitModal();
  showToast('🌱 习惯已添加：' + text);
  renderHabits();
}

// Category selection in add habit modal
document.addEventListener('click', function(e) {
  const catOpt = e.target.closest('.habit-cat-option');
  if (catOpt) {
    document.querySelectorAll('.habit-cat-option').forEach(c => c.classList.remove('selected'));
    catOpt.classList.add('selected');
  }
});

// ---------- 全局导出 ----------
window.startQuiz = startQuiz;
window.goTo = goTo;
window.openLuckyEgg = openLuckyEgg;
window.openBlindBox = openBlindBox;
window.shareAsImage = shareAsImage;
window.doRebound = doRebound;
window.splashMode = splashMode;
window.showNameModal = showNameModal;
window.confirmPlayerName = confirmPlayerName;
window.cancelNameModal = cancelNameModal;
window.renderHabits = renderHabits;
window.toggleHabit = toggleHabit;
window.showAddHabitModal = showAddHabitModal;
window.closeAddHabitModal = closeAddHabitModal;
window.confirmAddHabit = confirmAddHabit;

// Boot on load
document.addEventListener('DOMContentLoaded', initApp);
