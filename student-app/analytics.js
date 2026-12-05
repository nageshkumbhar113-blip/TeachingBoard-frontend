/* ════════════════════════════════════════
   analytics.js — Test Analytics Dashboard
   Tabs: Overview · Performance · History · Subjects · Weak Qs
   Global: ANALYTICS
════════════════════════════════════════ */

const ANALYTICS = (() => {
  const $ = id => document.getElementById(id);
  const _safeAvg = (sum, count) => count ? Math.round(sum / count) : 0;

  function _filterAttemptsForProfile(attempts, profile) {
    if (!Array.isArray(attempts)) return [];
    if (!profile) return [];

    const studentCode = String(profile.student_code || '').trim().toUpperCase();
    const studentName = String(profile.name || '').trim();
    return attempts.filter(attempt => {
      const attemptCode = String(attempt.student_code || '').trim().toUpperCase();
      if (studentCode && attemptCode) return attemptCode === studentCode;
      return studentName && String(attempt.student_name || '').trim() === studentName;
    });
  }

  function _buildAttemptStats(attempts) {
    if (!attempts.length) return { total: 0, avgPercent: 0, bestPercent: 0, totalTime: 0 };
    const total = attempts.length;
    return {
      total,
      avgPercent: Math.round(attempts.reduce((sum, attempt) => sum + (attempt.percent || 0), 0) / total),
      bestPercent: Math.max(...attempts.map(attempt => attempt.percent || 0)),
      totalTime: attempts.reduce((sum, attempt) => sum + (attempt.time_taken || 0), 0),
    };
  }

  // ════════════════════════
  // STATE
  // ════════════════════════

  let _activeTab  = 'overview';
  let _data       = { attempts: [], stats: {}, weakQs: [], allQs: [] };
  let _wtAnalytics = null;   // cached word-test analytics response

  // English medium: the app's own words in English (owner 2026-12-06)
  const _E = (mr, en) => (window.ENGINE_APP?.isEnglish?.() ? en : mr);
  const TABS = [
    { id: 'overview',    label: '📈 Overview'    },
    { id: 'maha',        label: '🏆 महा-Test'    },
    { id: 'performance', label: '🎯 Performance' },
    { id: 'history',     label: '📋 History'     },
    { id: 'subjects',    label: '📚 Subjects'    },
    { id: 'weak',        label: '⚠️ Weak Qs'    },
    { id: 'wordtests',   label: '📝 Word Tests'  },
  ];

  // ════════════════════════
  // OPEN
  // ════════════════════════

  // Me (bottom bar): the child's page — who I am + all of my analytics, महा-Test results too (owner 2026-11-16)
  async function open(opts = {}) {
    if (opts.tab && TABS.some(t => t.id === opts.tab)) _activeTab = opts.tab;
    APP.showScreen('analytics');
    APP.setBreadcrumb('Me');
    await _loadData();
    _renderShell();
    _renderTab(_activeTab);
  }

  async function _meInfo() {
    if (window.GUEST?.isActive?.()) {
      const g = await API.getGuestState().catch(() => ({}));
      return { name: g.name || 'मित्रा', sub: `🎁 Free अभ्यास · ${g.batch || ''}` };
    }
    const p = await API.getStudentProfile?.().catch(() => null);
    return { name: p?.name || p?.student_code || 'Student', sub: [p?.student_code ? `Code ${p.student_code}` : '', (p?.assigned_batches || []).join(', ')].filter(Boolean).join(' · ') };
  }

  async function _loadData() {
    // Pull attempts from server first so new-device analytics isn't empty
    if (navigator.onLine && window.API?.syncMyAttempts) {
      await API.syncMyAttempts().catch(() => {});
    }

    const [attempts, weakQs, profile] = await Promise.all([
      DB.getAllAttempts(),
      DB.getWeakQuestions(),
      DB.getSetting('student_profile', null).catch(() => null),
    ]);
    const visibleAttempts = _filterAttemptsForProfile(attempts, profile);
    // only the questions the student met (the whole bank can be 20,000+)
    const allQs = DB.getQuestionsByIds
      ? await DB.getQuestionsByIds([...weakQs.map(q => q.q_id), ...visibleAttempts.flatMap(a => (a.answers || []).map(x => x.q_id))])
      : await DB.getAllQuestions();
    // engine tests keep their questions inside the test (not in the bank): add the ones met (ENGINE_APP)
    if (window.ENGINE_APP) allQs.push(...await ENGINE_APP.questionsOf(visibleAttempts).catch(() => []));
    _data = { attempts: visibleAttempts, stats: _buildAttemptStats(visibleAttempts), weakQs, allQs, me: await _meInfo() };
  }

  // ════════════════════════
  // SHELL / TABS
  // ════════════════════════

  function _renderShell() {
    const root = $('analytics-root');
    if (!root) return;

    const me = _data.me || { name: 'Student', sub: '' };
    root.innerHTML = `
      <div class="me-head">
        <div class="me-avatar" aria-hidden="true">${_esc((me.name[0] || 'S').toUpperCase())}</div>
        <div class="me-who"><b>${_esc(me.name)}</b><small>${_esc(me.sub)}</small></div>
        <button type="button" class="me-settings" id="me-settings">⚙️ Account</button>
      </div>
      <div class="an-header">
        <h2 class="an-title">📊 ${window.ENGINE_APP?.isEnglish?.() ? 'My Analytics' : 'माझे Analytics'}</h2>
      </div>
      <nav class="an-tabs" id="an-tab-bar" role="tablist">
        ${TABS.filter(t => !(t.id === 'wordtests' && window.ENGINE_APP?.isEngineStudent?.())).map(t => `
          <button class="an-tab${_activeTab === t.id ? ' active' : ''}"
                  data-tab="${t.id}" role="tab"
                  aria-selected="${_activeTab === t.id}">${window.ENGINE_APP?.isEnglish?.() ? t.label.replace("महा-Test", "Maha-Test") : t.label}</button>
        `).join('')}
      </nav>
      <div class="an-body" id="an-tab-body"></div>
    `;

    // No in-page "← Back": the top ‹ and the phone's Back do it (two back
    // buttons on one screen confused students).
    // ⚙️ Account: Teachers, Board Mode, Tour, new phone, Switch Account (the old Me window)
    $('me-settings')?.addEventListener('click', () => APP.openProfileSettings?.());

    $('an-tab-bar').addEventListener('click', e => {
      const btn = e.target.closest('[data-tab]');
      if (!btn) return;
      _activeTab = btn.dataset.tab;
      $('an-tab-bar').querySelectorAll('.an-tab').forEach(b => {
        b.classList.toggle('active', b.dataset.tab === _activeTab);
        b.setAttribute('aria-selected', b.dataset.tab === _activeTab);
      });
      _renderTab(_activeTab);
    });
  }

  function _renderTab(tab) {
    switch (tab) {
      case 'overview':    return _renderOverview();
      case 'maha':        return _renderMaha();
      case 'performance': return _renderPerformance();
      case 'history':     return _renderHistory();
      case 'subjects':    return _renderSubjects();
      case 'weak':        return _renderWeakQs();
      case 'wordtests':   return _renderWordTestsTab();
    }
  }

  // ════════════════════════
  // TAB: OVERVIEW
  // ════════════════════════

  function _renderOverview() {
    const body = $('an-tab-body');
    if (!body) return;
    const { attempts, stats } = _data;

    if (!attempts.length) {
      body.innerHTML = _emptyState('📊', 'No test attempts yet.',
        'Take a quiz to see your analytics here.');
      return;
    }

    const totalTime = attempts.reduce((s, a) => s + (a.time_taken || 0), 0);
    const best      = attempts.length ? Math.max(...attempts.map(a => a.percent || 0)) : 0;
    const latest    = attempts[0];
    const passCount = attempts.filter(a => (a.percent || 0) >= 50).length;

    const kpis = [
      { label: 'Total Attempts', value: attempts.length,              icon: '🎯' },
      { label: 'Avg Score',      value: `${stats.avgPercent || 0}%`,  icon: '📊' },
      { label: 'Best Score',     value: `${best}%`,                   icon: '🏆' },
      { label: 'Study Time',     value: _fmtTime(totalTime),          icon: '⏱️' },
      { label: 'Passed',         value: `${passCount}/${attempts.length}`, icon: '✅' },
    ];

    // Trend: last 10 attempts, oldest → newest — bars start at 0 for CSS transition
    const trend = attempts.slice(0, 10).reverse();
    const trendHtml = trend.length >= 2 ? `
      <div class="an-trend-section">
        <p class="an-section-title">📈 Score Trend (last ${trend.length} attempts)</p>
        <div class="an-trend-chart">
          ${trend.map((a, i) => {
            const pct   = a.percent || 0;
            const level = pct >= 70 ? 'high' : pct >= 40 ? 'mid' : 'low';
            return `
              <div class="an-trend-col" title="${_esc(a.quiz_title || 'Quiz')} · ${pct}%">
                <div class="an-trend-bar-wrap">
                  <div class="an-trend-bar ${level}" style="height:0%" data-pct="${pct}"></div>
                </div>
                <div class="an-trend-label">${i + 1}</div>
              </div>`;
          }).join('')}
        </div>
      </div>
    ` : '';

    const latestHtml = latest ? `
      <div class="an-latest">
        <p class="an-section-title">🕒 Latest Attempt</p>
        <div class="an-latest-card">
          <div class="an-latest-quiz">${_esc(latest.quiz_title || 'Quiz')}</div>
          <div class="an-latest-meta">
            ${latest.subject ? `<span>${_esc(latest.subject)}</span>` : ''}
            ${latest.mode    ? `<span class="an-mode-badge an-mode-${latest.mode}">${latest.mode}</span>` : ''}
            <span>${_fmtDate(latest.date)}</span>
          </div>
          <div class="an-latest-score">
            <span class="an-score-big">${latest.percent || 0}%</span>
            <span class="an-score-detail">${latest.score ?? 0} / ${latest.max_score ?? 0} pts</span>
          </div>
          <div class="an-latest-breakdown">
            <span class="an-stat-chip correct">✓ ${latest.correct  ?? 0}</span>
            <span class="an-stat-chip wrong">✗ ${latest.wrong    ?? 0}</span>
            <span class="an-stat-chip skip">→ ${latest.skipped   ?? 0}</span>
            <span class="an-stat-chip time">⏱ ${_fmtTime(latest.time_taken)}</span>
          </div>
        </div>
      </div>
    ` : '';

    body.innerHTML = `
      <div class="an-kpi-grid">
        ${kpis.map(k => `
          <div class="an-kpi-card">
            <div class="an-kpi-icon">${k.icon}</div>
            <div class="an-kpi-value">${k.value}</div>
            <div class="an-kpi-label">${k.label}</div>
          </div>
        `).join('')}
      </div>
      ${trendHtml}
      ${latestHtml}
    `;

    // Animate bars after paint
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        body.querySelectorAll('.an-trend-bar').forEach(b => {
          b.style.height = b.dataset.pct + '%';
        });
      });
    });
  }

  // ════════════════════════
  // TAB: महा-Test — every महा-Test I gave: marks, rank, subject-wise; a tap opens the full result
  // ════════════════════════

  async function _renderMaha() {
    const body = $('an-tab-body');
    if (!body) return;
    const KEY = 'weekly_history_cache';
    let rows = await DB.getSetting(KEY, null).catch(() => null);
    if (!Array.isArray(rows)) { rows = null; body.innerHTML = `<p class="an-empty-sub" style="text-align:center;padding:24px">⏳ ${_E('महा-Test results आणत आहे…', 'Loading Maha-Test results…')}</p>`; }
    else _paintMaha(body, rows);
    if (navigator.onLine && API.weeklyHistory) {
      try { rows = await API.weeklyHistory(); DB.setSetting(KEY, rows).catch(() => {}); }
      catch { if (!rows) rows = []; }
    } else if (!rows) rows = [];
    if (_activeTab === 'maha' && $('an-tab-body') === body) _paintMaha(body, rows);
  }

  function _paintMaha(body, rows) {
    if (!rows.length) {
      body.innerHTML = _emptyState('🏆', _E('अजून महा-Test दिला नाही.', 'No Maha-Test given yet.'), _E('दर रविवारी महा-Test — Home वर वरती 🏆 card मधून Register करा.', 'Maha-Test every Sunday — register from the 🏆 card on Home.'));
      return;
    }
    const done = rows.filter(r => r.total);
    const avg = done.length ? Math.round(done.reduce((s, r) => s + (r.score / r.total) * 100, 0) / done.length) : 0;
    const ranks = rows.map(r => r.rank).filter(Boolean);
    const best = ranks.length ? Math.min(...ranks) : null;
    const medal = n => n === 1 ? '🥇' : n === 2 ? '🥈' : n === 3 ? '🥉' : n <= 10 ? '🏅' : '🎯';
    body.innerHTML = `
      <div class="an-kpi-grid">
        <div class="an-kpi-card"><div class="an-kpi-icon">🏆</div><div class="an-kpi-value">${rows.length}</div><div class="an-kpi-label">${_E('महा-Test दिले', 'Maha-Tests given')}</div></div>
        <div class="an-kpi-card"><div class="an-kpi-icon">📊</div><div class="an-kpi-value">${avg}%</div><div class="an-kpi-label">${_E('सरासरी', 'Average')}</div></div>
        <div class="an-kpi-card"><div class="an-kpi-icon">${best ? medal(best) : '🎯'}</div><div class="an-kpi-value">${best ? '#' + best : '—'}</div><div class="an-kpi-label">${_E('सर्वोत्तम क्रमांक', 'Best rank')}</div></div>
      </div>
      <div class="mt-hist">${rows.map(r => {
        const pct = r.total ? Math.round((r.score / r.total) * 100) : 0;
        return `<button type="button" class="mt-row" data-ev="${_esc(r.event_id)}" ${r.results && r.can_open ? '' : 'data-wait="1"'}>
          <span class="mt-row-top"><b>${_esc(_E(r.title || 'महा-Test', String(r.title || 'Maha-Test').replace(/महा-Test/g, 'Maha-Test')))} · ${_esc(r.subject || '')}</b><small>${_fmtDate(r.starts_at)}</small></span>
          <span class="mt-row-mid">
            <span class="mt-rank">${r.rank ? `${medal(r.rank)} #${r.rank}<small>${r.participants ? ` / ${r.participants}` : ''}</small>` : (r.results ? '—' : _E('⏳ Rank लवकरच', '⏳ Rank soon'))}</span>
            <span class="mt-score"><b>${r.score}/${r.total}</b><small>${pct}% · ✅ ${r.correct ?? 0} · ❌ ${r.wrong ?? 0}</small></span>
          </span>
          ${(r.by_subject || []).length > 1 ? `<span class="mt-subs">${r.by_subject.map(x => `<span class="an-stat-chip">${_esc(x.subject)} ${x.score}/${x.total}</span>`).join('')}</span>` : ''}
          <span class="mt-open">${r.results && r.can_open ? _E('👆 पूर्ण result, उत्तरं आणि 📸 photo', '👆 Full result, answers and 📸 photo') : r.results ? '' : _E('🏆 Rank list ' + _fmtDate(r.reveal_at) + ' ला', '🏆 Rank list on ' + _fmtDate(r.reveal_at))}</span>
        </button>`;
      }).join('')}</div>`;
    body.querySelectorAll('.mt-row').forEach(b => b.addEventListener('click', () => {
      if (b.dataset.wait) return;
      if (!navigator.onLine) { APP.toast?.(_E('Result बघण्यासाठी Internet सुरू करा', 'Turn on the Internet to see the result'), 'info'); return; }
      window.WEEKLY?.showResult({ event_id: b.dataset.ev });
    }));
  }

  // ════════════════════════
  // TAB: PERFORMANCE
  // ════════════════════════

  function _renderPerformance() {
    const body = $('an-tab-body');
    if (!body) return;
    const { attempts, allQs } = _data;

    if (!attempts.length) {
      body.innerHTML = _emptyState('🎯', 'No attempts yet.',
        'Complete some quizzes to see performance breakdown.');
      return;
    }

    const qMap = new Map(allQs.map(q => [q.q_id, q]));

    // Aggregate per-question answer data
    const byDiff = {
      easy:   { correct: 0, total: 0 },
      medium: { correct: 0, total: 0 },
      hard:   { correct: 0, total: 0 },
    };
    const byType = {
      mcq: { correct: 0, total: 0 },
      tf:  { correct: 0, total: 0 },
      fib: { correct: 0, total: 0 },
    };
    let totalAnswered = 0;
    let totalTimeMs   = 0;

    attempts.forEach(a => {
      (a.answers || []).forEach(ans => {
        if (ans.given === null) return;   // skipped — exclude from type/diff stats
        const q = qMap.get(ans.q_id);
        totalAnswered++;
        totalTimeMs += ans.time_ms || 0;

        const diff = q?.difficulty || 'medium';
        if (byDiff[diff]) {
          byDiff[diff].total++;
          if (ans.correct) byDiff[diff].correct++;
        }

        const type = q?.type || 'mcq';
        if (byType[type]) {
          byType[type].total++;
          if (ans.correct) byType[type].correct++;
        }
      });
    });

    const passCount    = attempts.filter(a => (a.percent || 0) >= 50).length;
    const passRate     = attempts.length ? Math.round((passCount / attempts.length) * 100) : 0;
    const avgTimeSec   = totalAnswered > 0
      ? Math.round(totalTimeMs / totalAnswered / 1000)
      : 0;

    // Summary stats row
    const summaryHtml = `
      <div class="an-perf-summary">
        <div class="an-perf-stat-card">
          <div class="an-perf-stat-val ${passRate >= 70 ? 'high' : passRate >= 40 ? 'mid' : 'low'}">${passRate}%</div>
          <div class="an-perf-stat-lbl">Pass Rate</div>
          <div class="an-perf-stat-sub">${passCount} / ${attempts.length} passed (≥50%)</div>
        </div>
        <div class="an-perf-stat-card">
          <div class="an-perf-stat-val">${_fmtTime(avgTimeSec)}</div>
          <div class="an-perf-stat-lbl">Avg per Question</div>
          <div class="an-perf-stat-sub">${totalAnswered} questions answered</div>
        </div>
      </div>
    `;

    // Bar chart helper
    const makeBarRows = (map, labelMap) => Object.entries(map)
      .filter(([, v]) => v.total > 0)
      .map(([key, { correct, total }]) => {
        const acc   = Math.round((correct / total) * 100);
        const level = acc >= 70 ? 'high' : acc >= 40 ? 'mid' : 'low';
        return `
          <div class="an-perf-bar-row">
            <div class="an-perf-bar-label">${labelMap[key] || key}</div>
            <div class="an-ch-bar-wrap">
              <div class="an-ch-bar ${level}" style="width:0%" data-pct="${acc}"></div>
            </div>
            <div class="an-perf-bar-stat">
              <span class="an-ch-avg ${level}">${acc}%</span>
              <span class="an-ch-meta">${correct}/${total}</span>
            </div>
          </div>
        `;
      }).join('') || '<p class="an-perf-none">No data yet</p>';

    const diffHtml = makeBarRows(byDiff, {
      easy: '🟢 Easy', medium: '🟡 Medium', hard: '🔴 Hard',
    });
    const typeHtml = makeBarRows(byType, {
      mcq: '🔘 MCQ', tf: '🔀 True/False', fib: '✏️ Fill in Blank',
    });

    // Quiz-level pass/fail table (last 10)
    const recentRows = attempts.slice(0, 10).map(a => {
      const passed = (a.percent || 0) >= 50;
      return `
        <div class="an-quiz-perf-row">
          <span class="an-quiz-perf-icon">${passed ? '✅' : '❌'}</span>
          <div class="an-quiz-perf-name">${_esc(a.quiz_title || 'Quiz')}</div>
          <div class="an-quiz-perf-right">
            <span class="an-hist-pct ${(a.percent || 0) >= 70 ? 'high' : (a.percent || 0) >= 40 ? 'mid' : 'low'}">${a.percent || 0}%</span>
            <span class="an-ch-meta">${_fmtDate(a.date)}</span>
          </div>
        </div>
      `;
    }).join('');

    body.innerHTML = `
      ${summaryHtml}

      <div class="an-perf-section">
        <p class="an-section-title">📊 Accuracy by Difficulty</p>
        <div class="an-perf-bars">${diffHtml}</div>
      </div>

      <div class="an-perf-section">
        <p class="an-section-title">🔘 Accuracy by Question Type</p>
        <div class="an-perf-bars">${typeHtml}</div>
      </div>

      <div class="an-perf-section">
        <p class="an-section-title">📋 Recent Quizzes (pass/fail)</p>
        <div class="an-quiz-perf-list">${recentRows}</div>
      </div>
    `;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        body.querySelectorAll('.an-ch-bar[data-pct]').forEach(b => {
          b.style.width = b.dataset.pct + '%';
        });
      });
    });
  }

  // ════════════════════════
  // TAB: HISTORY
  // ════════════════════════

  function _renderHistory() {
    const body = $('an-tab-body');
    if (!body) return;
    const { attempts } = _data;

    if (!attempts.length) {
      body.innerHTML = _emptyState('📋', 'No attempts yet.');
      return;
    }

    const rows = attempts.map((a, idx) => {
      const pct   = a.percent || 0;
      const level = pct >= 70 ? 'high' : pct >= 40 ? 'mid' : 'low';
      return `
        <div class="an-hist-row" data-idx="${idx}">
          <div class="an-hist-main">
            <div class="an-hist-title">${_esc(a.quiz_title || 'Quiz')}</div>
            <div class="an-hist-meta">
              ${a.subject ? `<span>${_esc(a.subject)}</span>` : ''}
              ${a.chapter ? `<span>${_esc(a.chapter)}</span>` : ''}
              ${a.mode ? `<span class="an-mode-badge an-mode-${_esc(a.mode)}">${_esc(a.mode)}</span>` : ''}
              <span>${_fmtDate(a.date)}</span>
            </div>
          </div>
          <div class="an-hist-score">
            <span class="an-hist-pct ${level}">${pct}%</span>
            <span class="an-hist-pts">${a.score ?? 0}/${a.max_score ?? 0}</span>
          </div>
          <div class="an-hist-chips">
            <span class="an-stat-chip correct">✓${a.correct  ?? 0}</span>
            <span class="an-stat-chip wrong">✗${a.wrong    ?? 0}</span>
            <span class="an-stat-chip skip">→${a.skipped   ?? 0}</span>
            ${a.time_taken ? `<span class="an-stat-chip time">⏱${_fmtTime(a.time_taken)}</span>` : ''}
          </div>
          <button class="an-del-btn" data-idx="${idx}" title="Delete this attempt" aria-label="Delete attempt">🗑</button>
        </div>
      `;
    }).join('');

    body.innerHTML = `
      <div class="an-hist-header">
        <span class="an-hist-count">${attempts.length} attempt${attempts.length !== 1 ? 's' : ''}</span>
      </div>
      <div class="an-hist-list" id="an-hist-list">${rows}</div>
    `;

    body.addEventListener('click', async e => {
      const btn = e.target.closest('.an-del-btn');
      if (!btn) return;
      const idx     = parseInt(btn.dataset.idx, 10);
      const attempt = _data.attempts[idx];
      if (!attempt) return;

      const confirmed = await UI.confirmAsync(_E(`"${attempt.quiz_title || 'Quiz'}" attempt delete करायचे?`, `Delete the "${attempt.quiz_title || 'Quiz'}" attempt?`));
      if (!confirmed) return;

      try {
        const db = await DB.open();
        const tx = db.transaction('test_attempts', 'readwrite');
        tx.objectStore('test_attempts').delete(attempt.attempt_id);
        await new Promise((res, rej) => {
          tx.oncomplete = res;
          tx.onerror    = () => rej(tx.error);
        });
        await API.forgetAttempt?.(attempt);   // a server copy must not come back with the next sync
        _data.attempts.splice(idx, 1);
        APP.toast('Attempt deleted', 'info');
        _renderHistory();
      } catch {
        APP.toast('Could not delete attempt', 'error');
      }
    });
  }

  // ════════════════════════
  // TAB: SUBJECTS
  // ════════════════════════

  function _renderSubjects() {
    const body = $('an-tab-body');
    if (!body) return;
    const { attempts } = _data;

    if (!attempts.length) {
      body.innerHTML = _emptyState('📚', 'No attempts yet.');
      return;
    }

    // Group by subject → chapter
    const subjectMap = {};
    attempts.forEach(a => {
      const sub = a.subject || 'Unknown';
      const ch  = a.chapter || '—';
      if (!subjectMap[sub]) subjectMap[sub] = {};
      if (!subjectMap[sub][ch]) subjectMap[sub][ch] = { total: 0, sumPct: 0, best: 0 };
      const entry = subjectMap[sub][ch];
      entry.total++;
      entry.sumPct += a.percent || 0;
      entry.best    = Math.max(entry.best, a.percent || 0);
    });

    const sectionsHtml = Object.entries(subjectMap).map(([sub, chapters]) => {
      const allAttempts = Object.values(chapters).reduce((s, c) => s + c.total,  0);
      const allPct      = Object.values(chapters).reduce((s, c) => s + c.sumPct, 0);
      const subAvg      = allAttempts ? Math.round(allPct / allAttempts) : 0;

      const chRows = Object.entries(chapters).map(([ch, { total, sumPct, best }]) => {
      const avg   = _safeAvg(sumPct, total);
        const level = avg >= 70 ? 'high' : avg >= 40 ? 'mid' : 'low';
        return `
          <div class="an-ch-row">
            <div class="an-ch-name">${_esc(ch)}</div>
            <div class="an-ch-bar-wrap">
              <div class="an-ch-bar ${level}" style="width:0%" data-pct="${avg}"></div>
            </div>
            <div class="an-ch-stats">
              <span class="an-ch-avg ${level}">${avg}%</span>
              <span class="an-ch-meta">best ${best}% · ${total} attempt${total !== 1 ? 's' : ''}</span>
            </div>
          </div>
        `;
      }).join('');

      return `
        <div class="an-sub-section">
          <div class="an-sub-header">
            <span class="an-sub-name">${_esc(sub)}</span>
            <span class="an-sub-avg">Avg: ${subAvg}%</span>
          </div>
          <div class="an-ch-list">${chRows}</div>
        </div>
      `;
    }).join('');

    body.innerHTML = `<div class="an-subjects-wrap">${sectionsHtml}</div>`;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        body.querySelectorAll('.an-ch-bar[data-pct]').forEach(b => {
          b.style.width = b.dataset.pct + '%';
        });
      });
    });
  }

  // ════════════════════════
  // TAB: WEAK QUESTIONS
  // ════════════════════════

  function _renderWeakQs() {
    const body = $('an-tab-body');
    if (!body) return;
    const { weakQs, allQs, attempts } = _data;

    // Build per-question stats from attempt history
    const qStats = {};
    attempts.forEach(a => {
      (a.answers || []).forEach(ans => {
        if (!qStats[ans.q_id]) qStats[ans.q_id] = { correct: 0, wrong: 0, skip: 0 };
        if (ans.correct)              qStats[ans.q_id].correct++;
        else if (ans.given !== null)  qStats[ans.q_id].wrong++;
        else                          qStats[ans.q_id].skip++;
      });
    });

    const qMap     = new Map(allQs.map(q => [q.q_id, q]));
    const seenIds  = new Set();
    const pool     = [];

    weakQs.forEach(q => {
      if (!seenIds.has(q.q_id)) { pool.push(q); seenIds.add(q.q_id); }
    });

    Object.entries(qStats).forEach(([qid, st]) => {
      if (st.wrong > 0 && !seenIds.has(qid) && qMap.get(qid)) {
        pool.push(qMap.get(qid));
        seenIds.add(qid);
      }
    });

    pool.sort((a, b) => {
      const wa = (qStats[a.q_id]?.wrong || 0) + (a.wrong_count || 0);
      const wb = (qStats[b.q_id]?.wrong || 0) + (b.wrong_count || 0);
      return wb - wa;
    });

    if (!pool.length) {
      body.innerHTML = _emptyState('🎉', 'No weak questions found!',
        'Keep it up — take more tests to track accuracy per question.');
      return;
    }

    const rows = pool.slice(0, 50).map((q, i) => {
      const st    = qStats[q.q_id] || { correct: 0, wrong: 0, skip: 0 };
      const total = st.correct + st.wrong;
      const acc   = total > 0 ? Math.round((st.correct / total) * 100) : 0;
      const level = acc >= 70 ? 'high' : acc >= 40 ? 'mid' : 'low';

      return `
        <div class="an-weak-row">
          <div class="an-weak-num">${i + 1}</div>
          <div class="an-weak-body">
            <div class="an-weak-q">${_esc((q.question || '').slice(0, 120))}${(q.question?.length || 0) > 120 ? '…' : ''}</div>
            <div class="an-weak-meta">
              ${q.subject    ? `<span>${_esc(q.subject)}</span>`                                   : ''}
              ${q.chapter    ? `<span>${_esc(q.chapter)}</span>`                                   : ''}
              <span class="qb-badge ${q.difficulty || 'medium'}">${q.difficulty || 'med'}</span>
              <span class="qb-badge">${(q.type || 'mcq').toUpperCase()}</span>
              ${q.flagged    ? `<span class="an-flagged-badge">🚩 Flagged</span>`                  : ''}
            </div>
          </div>
          <div class="an-weak-stats">
            <span class="an-acc-badge ${level}">${acc}%</span>
            <div class="an-weak-chips">
              <span class="an-stat-chip correct">✓${st.correct}</span>
              <span class="an-stat-chip wrong">✗${st.wrong}</span>
            </div>
            <button class="an-flag-btn ${q.flagged ? 'flagged' : ''}"
                    data-qid="${_esc(q.q_id)}"
                    title="${q.flagged ? 'Remove flag' : 'Flag for revision'}"
                    aria-label="${q.flagged ? 'Remove flag' : 'Flag for revision'}">
              ${q.flagged ? '🚩' : '🏴'}
            </button>
          </div>
        </div>
      `;
    }).join('');

    body.innerHTML = `
      <div class="an-weak-header">
        <span>${pool.length} weak question${pool.length !== 1 ? 's' : ''} identified</span>
      </div>
      <div class="an-weak-list" id="an-weak-list">${rows}</div>
    `;

    // Flag toggle handler
    body.querySelector('#an-weak-list')?.addEventListener('click', async e => {
      const btn = e.target.closest('.an-flag-btn');
      if (!btn) return;
      const qid = btn.dataset.qid;
      const q   = allQs.find(x => x.q_id === qid);
      if (!q) return;

      try {
        await DB.saveQuestion({ ...q, flagged: !q.flagged });
        q.flagged = !q.flagged;
        APP.toast(q.flagged ? '🚩 Flagged for revision' : 'Flag removed', 'info');
        // Update only this button in-place — avoids full list re-render
        btn.classList.toggle('flagged', q.flagged);
        btn.textContent = q.flagged ? '🚩' : '🏴';
        btn.title       = q.flagged ? 'Remove flag' : 'Flag for revision';
        btn.setAttribute('aria-label', q.flagged ? 'Remove flag' : 'Flag for revision');
        const metaRow = btn.closest('.an-weak-row')?.querySelector('.an-weak-meta');
        if (metaRow) {
          const badge = metaRow.querySelector('.an-flagged-badge');
          if (q.flagged && !badge) {
            const b = document.createElement('span');
            b.className   = 'an-flagged-badge';
            b.textContent = '🚩 Flagged';
            metaRow.appendChild(b);
          } else if (!q.flagged && badge) {
            badge.remove();
          }
        }
      } catch {
        APP.toast('Could not update question', 'error');
      }
    });
  }

  // ════════════════════════
  // TAB: WORD TESTS
  // ════════════════════════

  async function _renderWordTestsTab() {
    const body = $('an-tab-body');
    if (!body) return;

    body.innerHTML = UI.skeletonHTML(4);

    // Fetch with 15-min IDB cache
    const CACHE_KEY = 'wt_analytics_cache_v1';
    const CACHE_TTL = 15 * 60 * 1000;
    let data = _wtAnalytics;

    if (!data) {
      try {
        const cached = await DB.getSetting(CACHE_KEY, null).catch(() => null);
        if (cached && (Date.now() - cached.cached_at < CACHE_TTL)) {
          data = cached.data;
        } else {
          data = await API.fetchWordTestAnalytics();
          await DB.setSetting(CACHE_KEY, { data, cached_at: Date.now() }).catch(() => {});
        }
        _wtAnalytics = data;
      } catch (_) {
        body.innerHTML = _emptyState('📝', 'Word Test analytics load करता आले नाही.',
          'Internet connection तपासा आणि पुन्हा try करा.');
        return;
      }
    }

    const summary = data.summary || {};
    if (!summary.attempts) {
      body.innerHTML = _emptyState('📝', 'Word Tests अजून दिले नाहीत.',
        'Word Test द्या — मग इथे तुमची progress दिसेल.');
      return;
    }

    // Compute insights
    const insights = window.WORD_TEST_INSIGHTS?.compute(data) || [];

    // Summary KPIs
    const kpiHtml = `
      <div class="an-kpi-grid" style="margin-bottom:14px">
        <div class="an-kpi-card">
          <div class="an-kpi-icon">🎯</div>
          <div class="an-kpi-value">${summary.attempts}</div>
          <div class="an-kpi-label">Tests घेतले</div>
        </div>
        <div class="an-kpi-card">
          <div class="an-kpi-icon">📊</div>
          <div class="an-kpi-value">${summary.avg_percent ?? 0}%</div>
          <div class="an-kpi-label">Average Score</div>
        </div>
        <div class="an-kpi-card">
          <div class="an-kpi-icon">✅</div>
          <div class="an-kpi-value">${summary.pass_rate ?? 0}%</div>
          <div class="an-kpi-label">Pass Rate</div>
        </div>
      </div>`;

    // Recent tests table
    const recent = data.recent_tests || [];
    const recentHtml = recent.length ? `
      <div class="an-section-card" style="margin-top:14px">
        <p class="an-section-title" style="margin-bottom:10px">📋 Recent Tests</p>
        <div style="overflow-x:auto">
          <table style="width:100%;border-collapse:collapse;font-size:0.82rem">
            <thead>
              <tr style="color:var(--text2);text-align:left">
                <th style="padding:4px 6px">Test</th>
                <th style="padding:4px 6px">🎧</th>
                <th style="padding:4px 6px">📖</th>
                <th style="padding:4px 6px">✏️</th>
                <th style="padding:4px 6px">Score</th>
                <th style="padding:4px 6px">Date</th>
              </tr>
            </thead>
            <tbody>
              ${recent.map(t => {
                const pct   = t.percent ?? 0;
                const color = pct >= 60 ? '#22c55e' : pct >= 40 ? '#f97316' : '#ef4444';
                const ss    = t.sections || {};
                const _pct  = v => v !== null && v !== undefined ? v + '%' : '—';
                return `
                  <tr style="border-top:1px solid var(--c-border)">
                    <td style="padding:5px 6px;max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${_esc(t.title)}</td>
                    <td style="padding:5px 6px;color:#64748b">${_pct(ss.listening)}</td>
                    <td style="padding:5px 6px;color:#64748b">${_pct(ss.vocabulary)}</td>
                    <td style="padding:5px 6px;color:#64748b">${_pct(ss.spelling)}</td>
                    <td style="padding:5px 6px;font-weight:600;color:${color}">${pct}% ${t.passed ? '✅' : '❌'}</td>
                    <td style="padding:5px 6px;color:var(--text2)">${_fmtDate(t.submitted_at)}</td>
                  </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>` : '';

    body.innerHTML = `
      ${kpiHtml}
      <div id="wti-insights-wrap"></div>
      ${recentHtml}`;

    // Render insights card into its container
    const insightsWrap = body.querySelector('#wti-insights-wrap');
    if (insightsWrap && window.WORD_TEST_INSIGHTS) {
      WORD_TEST_INSIGHTS.renderInsightsCard(insights, insightsWrap);
    }
  }

  // ════════════════════════
  // HELPERS
  // ════════════════════════

  function _emptyState(icon, msg, sub = '') {
    return `
      <div class="an-empty">
        <div class="an-empty-icon">${icon}</div>
        <p>${_esc(msg)}</p>
        ${sub ? `<p style="opacity:.6;font-size:.85rem">${_esc(sub)}</p>` : ''}
      </div>
    `;
  }

  function _fmtTime(sec) {
    if (!sec) return '0s';
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    if (h > 0) return `${h}h ${m}m`;
    if (m > 0) return `${m}m ${s}s`;
    return `${s}s`;
  }

  function _fmtDate(iso) {
    if (!iso) return '';
    try {
      return new Date(iso).toLocaleDateString('en-IN', {
        day: '2-digit', month: 'short', year: '2-digit',
      });
    } catch { return iso.slice(0, 10); }
  }

  function _esc(val) {
    return String(val || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ════════════════════════
  // INIT
  // ════════════════════════

  function init() {
    // No persistent DOM — shell is rendered fresh on open()
  }

  // ════════════════════════
  // PUBLIC API
  // ════════════════════════

  return { init, open };
})();

window.ANALYTICS = ANALYTICS;
