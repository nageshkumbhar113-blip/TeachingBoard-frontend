/* ════════════════════════════════════════
   parentDashboard.js — Parent Dashboard
   Global: PARENT_DASHBOARD
════════════════════════════════════════ */

const PARENT_DASHBOARD = (() => {
  const $ = id => document.getElementById(id);

  let _children    = [];
  let _activeTab   = 'analytics'; // 'analytics' | 'fee'
  let _activeCode  = null;
  // English when every child is English medium (J12 2026-12-15) — the texts follow the class medium
  let _en = false;
  const t = (mr, en) => (_en ? en : mr);
  const _loc = () => (_en ? 'en-IN' : 'mr-IN');
  function _setLang() {
    const bs = (_children || []).map(c => (c.assigned_batches || [])[0]).filter(Boolean);
    _en = bs.length > 0 && bs.every(b => (window.DT_ENGINE?.langOf?.(b) || (/english/i.test(b) ? 'en' : 'mr')) === 'en');
    const h = document.querySelector('#pd-child-list-view > .td-hint');
    if (h) h.textContent = t('मुलांची यादी', 'Children');
  }

  // Cache-first, background-refresh, offline-clear-error — same pattern as
  // teacherDashboard.js, sharing a generic encrypted store per (key).
  async function _cacheFirst(cacheKey, fetchFn) {
    const cached = await DB.getGenericCache('parent_dashboard_cache', cacheKey).catch(() => null);
    if (cached) {
      if (navigator.onLine) {
        fetchFn().then(fresh => DB.putGenericCache('parent_dashboard_cache', cacheKey, fresh).catch(() => {})).catch(() => {});
      }
      return cached;
    }
    if (navigator.onLine) {
      const fresh = await fetchFn();
      await DB.putGenericCache('parent_dashboard_cache', cacheKey, fresh).catch(() => {});
      return fresh;
    }
    throw new Error(t('Internet नाही — हा data आधी online पाहा.', 'No internet — open this once online first.'));
  }

  // ── Init ─────────────────────────────────────────────────────────────────────

  function init() {
    $('pd-back-btn')?.addEventListener('click', _showChildList);
    $('pd-refresh-btn')?.addEventListener('click', () => {
      if (_activeCode) _openChildDetail(_activeCode);
      else loadDashboard();
    });
  }

  // ── Load ─────────────────────────────────────────────────────────────────────

  async function loadDashboard() {
    if (!$('pd-content')) return;
    _activeCode = null;
    _showChildList();

    const listEl = $('pd-child-list');
    if (listEl) listEl.innerHTML = '<p class="td-hint">Loading...</p>';

    try {
      _children = await _cacheFirst('children', () => API.fetchParentChildren());
    } catch (err) {
      if (listEl) listEl.innerHTML = `<p class="td-hint">${_esc(err.message || 'Failed to load children')}</p>`;
      return;
    }

    _setLang();
    _renderChildList();
    // 📝 Paper Pattern Practice: the child's daily marks (MAT / SAT / total / rank)
    _cacheFirst('practice', () => API.fetchParentPractice(14)).then(data => {
      const html = window.WEEKLY?.practiceReportHtml?.(data, { parent: true });
      if (html && listEl?.isConnected) { listEl.querySelector('.wk-report')?.remove(); listEl.insertAdjacentHTML('beforeend', html); }
    }).catch(() => {});
  }

  // ── Child List ───────────────────────────────────────────────────────────────

  function _showChildList() {
    _activeCode = null;
    const listEl   = $('pd-child-list-view');
    const detailEl = $('pd-child-detail-view');
    if (listEl)   listEl.classList.remove('hidden');
    if (detailEl) detailEl.classList.add('hidden');
    const titleEl = $('pd-detail-name');
    if (titleEl) titleEl.textContent = 'Parent Dashboard';
    $('pd-back-btn')?.classList.add('hidden');
  }

  function _renderChildList() {
    const listEl = $('pd-child-list');
    if (!listEl) return;

    if (!_children.length) {
      listEl.innerHTML = `<p class="td-hint">${t('कोणतेही मुले जोडलेले नाहीत.<br>Admin ला सांगा.', 'No children linked yet.<br>Please tell the Admin.')}</p>`;
      return;
    }

    listEl.innerHTML = _children.map(c => {
      const lastDate = c.last_attempt
        ? new Date(c.last_attempt).toLocaleDateString(_loc())
        : '—';
      const avg      = c.avg_score_pct ?? 0;
      const avgClass = avg >= 70 ? 'td-score-good' : avg >= 40 ? 'td-score-avg' : 'td-score-low';
      return `<div class="td-student-card" role="button" tabindex="0" data-code="${_esc(c.student_code)}">
        <div class="td-student-info">
          <span class="td-student-name">${_esc(c.name)}</span>
          <span class="td-student-code">${_esc(c.student_code)}</span>
          ${c.school_name ? `<span class="td-student-school">${_esc(c.school_name)}</span>` : ''}
        </div>
        <div class="td-student-stats">
          <span class="td-stat"><strong>${c.total_attempts}</strong><small>Tests</small></span>
          <span class="td-stat ${avgClass}"><strong>${avg}%</strong><small>Avg</small></span>
          <span class="td-stat"><small>${lastDate}</small></span>
        </div>
        <span class="td-arrow">›</span>
      </div>`;
    }).join('');

    listEl.querySelectorAll('.td-student-card').forEach(card => {
      const handler = () => _openChildDetail(card.dataset.code);
      card.addEventListener('click', handler);
      card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') handler(); });
    });
  }

  // ── Child Detail ─────────────────────────────────────────────────────────────

  async function _openChildDetail(studentCode) {
    _activeCode = studentCode;
    const child = _children.find(c => c.student_code === studentCode);

    $('pd-child-list-view')?.classList.add('hidden');
    $('pd-child-detail-view')?.classList.remove('hidden');
    $('pd-back-btn')?.classList.remove('hidden');

    const titleEl = $('pd-detail-name');
    if (titleEl) titleEl.textContent = (child?.name || studentCode) + t(' चे Dashboard', "'s Dashboard");

    // Render tab bar
    const detailEl = $('pd-child-detail-view');
    if (detailEl) {
      detailEl.innerHTML = `
        <div class="pd-tabs">
          <button class="pd-tab${_activeTab === 'analytics' ? ' active' : ''}" data-tab="analytics">📊 Analytics</button>
          <button class="pd-tab${_activeTab === 'plan'      ? ' active' : ''}" data-tab="plan">📅 Study Plan</button>
          <button class="pd-tab${_activeTab === 'fee'       ? ' active' : ''}" data-tab="fee">💰 Fee</button>
        </div>
        <div id="pd-tab-body"></div>`;

      detailEl.querySelectorAll('.pd-tab').forEach(btn => {
        btn.addEventListener('click', () => {
          _activeTab = btn.dataset.tab;
          detailEl.querySelectorAll('.pd-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === _activeTab));
          _loadTab(studentCode);
        });
      });
    }

    _loadTab(studentCode);
  }

  function _loadTab(studentCode) {
    if (_activeTab === 'analytics') _loadAnalytics(studentCode);
    else if (_activeTab === 'plan') _loadPlan(studentCode);
    else                            _loadFee(studentCode);
  }

  // ── Study Plan Tab (read-only view of the child's plan) ────────────────

  async function _loadPlan(studentCode) {
    const body = $('pd-tab-body');
    if (!body) return;
    body.innerHTML = '<p class="td-hint">Loading...</p>';
    try {
      const d = await _cacheFirst('plan:' + studentCode, () => API.fetchChildStudyPlan(studentCode));
      if (!d) { body.innerHTML = `<p class="td-hint">${t('मुलाने अजून Study Plan बनवलेला नाही.', 'No Study Plan made yet.')}</p>`; return; }
      const pr = d.progress;
      const st = (_en ? { ahead: '🚀 Ahead', on_track: '✅ On track', behind: '⚠️ Behind' } : { ahead: '🚀 पुढे आहे', on_track: '✅ वेळेवर', behind: '⚠️ मागे पडलाय' })[pr.onTrack.status] || '';
      const icon = { notes: '📓', exercise: '📄', passage: '📖', mcq: '📝' };
      body.innerHTML = `
        <div class="pd-fee-card">
          <div class="pd-fee-header"><span class="pd-fee-label">📅 ${_esc(d.examName)}</span><span class="pd-fee-badge">${pr.examCountdownDays} ${t('दिवस बाकी', 'days left')}</span></div>
          <div class="fee-progress-wrap" style="margin:8px 0 4px"><div class="fee-progress-bar" style="width:${pr.overallPercent}%"></div></div>
          <div style="font-size:0.8rem;text-align:right">${pr.overallPercent}% ${t('पूर्ण', 'done')} (${pr.completedOverall}/${pr.totalItemsOverall})</div>
          <div class="pd-fee-amounts">
            <div class="pd-fee-amt-row"><span>${t('स्थिती', 'Status')}</span><strong>${st}</strong></div>
            <div class="pd-fee-amt-row"><span>${t('अपेक्षित / प्रत्यक्ष', 'Expected / actual')}</span><strong>${pr.onTrack.expectedPercent}% / ${pr.onTrack.actualPercent}%</strong></div>
            <div class="pd-fee-amt-row"><span>🔥 Streak</span><strong>${pr.streak} ${t('दिवस', 'days')}</strong></div>
            <div class="pd-fee-amt-row"><span>${t('आजचे काम', "Today's work")}</span><strong>${pr.today.completed}/${pr.today.total}</strong></div>
          </div>
        </div>
        <h4 style="margin:12px 0 4px">${t('विषयानुसार', 'By subject')}</h4>
        ${pr.bySubject.map(s => `<div class="pd-sug-row"><span class="pd-sug-subject">${_esc(s.subjectId)}</span><span class="pd-sug-pct">${s.percent}%</span><span class="pd-sug-tag">${s.completed}/${s.totalItems}</span></div>`).join('')}
        <h4 style="margin:12px 0 4px">${t('आजचे tasks', "Today's tasks")}</h4>
        ${d.engine ? `<p class="td-hint">${t(`🧑‍🏫 Digital Teacher रोज धडा निवडतो — आज ${pr.today.completed}/${pr.today.total} tests झाल्या.`, `🧑‍🏫 The Digital Teacher picks a lesson every day — today ${pr.today.completed}/${pr.today.total} tests done.`)}</p>` : (d.today || []).length ? d.today.map(x => `<div class="pd-sug-row"><span class="pd-sug-subject">${icon[x.itemType] || '📌'} ${_esc(x.label || x.chapterName)}</span><span class="pd-sug-tag">${x.status === 'completed' ? t('✔ पूर्ण', '✔ Done') : x.status === 'skipped' ? t('वगळले', 'Skipped') : t('बाकी', 'Pending')}</span></div>`).join('') : `<p class="td-hint">${t('आज काही task नाही.', 'No task today.')}</p>`}`;
    } catch (err) {
      body.innerHTML = `<p class="td-hint" style="color:var(--error)">${_esc(err.message || 'Failed to load')}</p>`;
    }
  }

  // ── Analytics Tab ────────────────────────────────────────────────────────────

  async function _loadAnalytics(studentCode) {
    const body = $('pd-tab-body');
    if (!body) return;
    body.innerHTML = '<p class="td-hint">Loading...</p>';

    try {
      const attempts = await _cacheFirst('attempts:' + studentCode, () => API.fetchChildAttempts(studentCode));
      if (!attempts.length) {
        body.innerHTML = `<p class="td-hint">${t('कोणतेही test attempts नाहीत.', 'No tests taken yet.')}</p>`;
        return;
      }

      body.innerHTML = _buildAnalytics(attempts, _children.find(c => c.student_code === studentCode));
    } catch (err) {
      body.innerHTML = `<p class="td-hint" style="color:var(--error)">${_esc(err.message || 'Failed to load')}</p>`;
    }
  }

  // Marks, as the student and the teacher see them (negative marking and
  // multi-mark questions included); attempts from before marks were stored
  // fall back to correct answers / questions.
  const _got = a => (Number(a.max_marks) > 0 ? Number(a.marks_obtained) || 0 : Number(a.score) || 0);
  const _max = a => (Number(a.max_marks) > 0 ? Number(a.max_marks) : Number(a.total_questions) || 0);

  function _buildAnalytics(attempts, child) {
    // Overall stats — the child card's figures cover every attempt (this list
    // holds the latest 200), so the two screens always agree.
    const totalTests  = child?.total_attempts ?? attempts.length;
    const totalQ      = attempts.reduce((s, a) => s + _max(a), 0);
    const totalScore  = Math.round(attempts.reduce((s, a) => s + _got(a), 0) * 100) / 100;
    const overallPct  = child?.avg_score_pct ?? (totalQ > 0 ? Math.round((totalScore / totalQ) * 100) : 0);
    const overallCls  = overallPct >= 70 ? 'td-score-good' : overallPct >= 40 ? 'td-score-avg' : 'td-score-low';

    // Subject breakdown
    const subMap = {};
    attempts.forEach(a => {
      const key = a.subject || 'General';
      if (!subMap[key]) subMap[key] = { total: 0, correct: 0, count: 0 };
      subMap[key].total   += _max(a);
      subMap[key].correct += _got(a);
      subMap[key].count   += 1;
    });

    const subRows = Object.entries(subMap).map(([sub, d]) => {
      const pct = d.total > 0 ? Math.round((d.correct / d.total) * 100) : 0;
      const cls = pct >= 70 ? 'td-score-good' : pct >= 40 ? 'td-score-avg' : 'td-score-low';
      const tag = pct >= 70 ? '🌟 Excellent' : pct >= 40 ? '📈 Improving' : '⚠️ Needs Practice';
      return `<div class="pd-sug-row">
        <span class="pd-sug-subject">${_esc(sub)}</span>
        <span class="pd-sug-pct ${cls}">${pct}%</span>
        <span class="pd-sug-tag">${tag}</span>
      </div>`;
    }).join('');

    // Recent attempts (latest 10)
    const recentRows = attempts.slice(0, 10).map(a => {
      const pct  = _max(a) > 0 ? Math.round((_got(a) / _max(a)) * 100) : 0;
      const cls  = pct >= 70 ? 'td-score-good' : pct >= 40 ? 'td-score-avg' : 'td-score-low';
      const date = new Date(a.submitted_at).toLocaleString(_loc(), { dateStyle: 'short', timeStyle: 'short' });
      return `<div class="td-attempt-row">
        <div class="td-attempt-meta">
          <span class="td-attempt-title">${_esc(a.quiz_title || a.quiz_id)}</span>
          <span class="td-attempt-date">${_esc(date)}</span>
        </div>
        <div class="td-attempt-score ${cls}">${_got(a)}/${_max(a)} (${pct}%)</div>
      </div>`;
    }).join('');

    return `
      <div class="pd-overview-chips">
        <div class="pd-chip">
          <strong>${totalTests}</strong>
          <small>${t('Tests दिले', 'Tests taken')}</small>
        </div>
        <div class="pd-chip ${overallCls}">
          <strong>${overallPct}%</strong>
          <small>Overall Avg</small>
        </div>
        <div class="pd-chip">
          <strong>${totalScore}/${totalQ}</strong>
          <small>Total Score</small>
        </div>
      </div>

      <div class="pd-sug-card">
        <div class="pd-sug-header">📚 Subject-wise Performance</div>
        ${subRows || `<p class="td-hint" style="margin:4px 0">${t('Data नाही', 'No data')}</p>`}
      </div>

      <div class="pd-section-title">🕐 ${t('अलीकडील Tests', 'Recent tests')}</div>
      ${recentRows}`;
  }

  // ── Fee Tab ───────────────────────────────────────────────────────────────────

  async function _loadFee(studentCode) {
    const body = $('pd-tab-body');
    if (!body) return;
    body.innerHTML = '<p class="td-hint">Loading...</p>';

    try {
      const records = await _cacheFirst('fee:' + studentCode, () => API.fetchChildFee(studentCode));
      if (!records.length) {
        body.innerHTML = `<p class="td-hint">${t('कोणतीही fee entry नाही.<br>Admin / Teacher ला सांगा.', 'No fee entry yet.<br>Please tell the Admin / Teacher.')}</p>`;
        return;
      }
      body.innerHTML = records.map(_buildFeeCard).join('');
    } catch (err) {
      body.innerHTML = `<p class="td-hint" style="color:var(--error)">${_esc(err.message || 'Failed to load fee')}</p>`;
    }
  }

  function _buildFeeCard(r) {
    const remaining = r.total_amount - r.paid_amount;
    const pct       = r.total_amount > 0 ? Math.round((r.paid_amount / r.total_amount) * 100) : 0;
    const statusIcon = r.status === 'paid' ? '✅' : r.status === 'partial' ? '🟡' : '🔴';
    const statusText = r.status === 'paid' ? t('पूर्ण भरली', 'Paid in full') : r.status === 'partial' ? t('अंशतः भरली', 'Partly paid') : t('बाकी आहे', 'Due');
    const dueDate    = r.due_date ? new Date(r.due_date).toLocaleDateString(_loc()) : '—';

    const nextInstallRow = (r.status !== 'paid' && r.next_installment_amount > 0)
      ? `<div class="pd-fee-next">
           📅 ${t('पुढची Installment', 'Next installment')}: <strong>₹${r.next_installment_amount}</strong>
           ${r.next_installment_date ? ' — ' + new Date(r.next_installment_date).toLocaleDateString(_loc()) : ''}
         </div>`
      : '';

    const payHistory = r.payments?.length
      ? `<details class="fee-payment-history">
           <summary>Payment History (${r.payments.length})</summary>
           ${r.payments.map(p => {
             const d = new Date(p.paid_at).toLocaleDateString(_loc());
             return `<div class="fee-pay-hist-row">₹${p.amount} · ${_modeLabel(p.payment_mode)} — ${d}${p.note ? ' · ' + _esc(p.note) : ''}</div>`;
           }).join('')}
         </details>`
      : '';

    return `<div class="pd-fee-card">
      <div class="pd-fee-header">
        <span class="pd-fee-label">${statusIcon} ${_esc(r.label || 'Fee')}</span>
        <span class="pd-fee-badge pd-fee-${r.status}">${statusText}</span>
      </div>
      <div class="pd-fee-due">Due Date: ${dueDate}</div>

      <div class="pd-fee-amounts">
        <div class="pd-fee-amt-row">
          <span>${t('एकूण फी', 'Total fee')}</span>
          <strong>₹${r.total_amount}</strong>
        </div>
        <div class="pd-fee-amt-row">
          <span>${t('भरलेली', 'Paid')}</span>
          <strong style="color:var(--success,#22c55e)">₹${r.paid_amount}</strong>
        </div>
        <div class="pd-fee-amt-row">
          <span>${t('बाकी', 'Due')}</span>
          <strong style="color:var(--error,#ef4444)">₹${remaining}</strong>
        </div>
      </div>

      <div class="fee-progress-wrap" style="margin:8px 0 4px">
        <div class="fee-progress-bar" style="width:${pct}%"></div>
      </div>
      <div style="font-size:0.75rem;color:var(--text2);text-align:right;margin-bottom:6px">${pct}% ${t('भरली', 'paid')}</div>

      ${nextInstallRow}
      ${payHistory}
    </div>`;
  }

  function _modeLabel(mode) {
    return { cash: '💵 Cash', online: '🌐 Online', upi: '📱 UPI', cheque: '🏦 Cheque' }[mode] || mode || '—';
  }

  // ── Helpers ───────────────────────────────────────────────────────────────────

  function _esc(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  return { init, loadDashboard, children: () => _children.slice() };
})();

window.PARENT_DASHBOARD = PARENT_DASHBOARD;
