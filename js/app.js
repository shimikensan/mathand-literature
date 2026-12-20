/* ==========================================================================
   ĐIỀU KHIỂN ỨNG DỤNG BÉ VUI HỌC LỚP 1 - TOÁN & TIẾNG VIỆT (1000 BỘ ĐỀ)
   ========================================================================== */

window.KidApp = (function () {
  const STORAGE_KEY = 'be_vui_hoc_lop1_v1';

  const AVATARS = ['🐰', '🐼', '🦊', '🐱', '🦁', '🐶', '🦄', '🐸'];

  let state = {
    view: 'home', // 'home' | 'subject' | 'quiz' | 'result'
    subject: 'math', // 'math' | 'viet'
    subTab: 'learn', // 'learn' | 'exams'

    // Trạng thái Góc Học Tập Toán
    mathLessonTab: 'counting', // 'counting' | 'addsub' | 'base10' | 'geotime'
    countNum: 7,
    countEmojiIdx: 0,
    opA: 4,
    opB: 3,
    opSign: '+',
    base10Tens: 3,
    base10Ones: 5,
    clockHour: 8,
    selectedShapeIdx: 0,

    // Trạng thái Góc Học Tập Tiếng Việt
    vietLessonTab: 'alphabet', // 'alphabet' | 'builder' | 'spelling' | 'reading'
    selectedLetterIdx: 0,
    builderConsonant: 'b',
    builderVowel: 'a',
    builderToneIdx: 2, // sắc
    selectedPassageIdx: 0,

    // Trạng thái Kho 500 Bộ Đề
    examLevel: 1, // 1..5
    examSearch: '',
    examFilter: 'all', // 'all' | 'todo' | 'done'
    examMode: 'practice', // 'practice' (chấm từng câu) | 'test' (nộp bài chấm điểm)

    // Trạng thái Bài Thi Đang Làm
    activeExam: null,
    qIndex: 0,
    userAnswers: [], // lưu đáp án từng câu
    checkedQuestions: [], // boolean cho chế độ practice
    matchTempLeft: null, // index cột trái đang chọn ở câu nối cặp
    lastResult: null,

    // Hồ sơ học sinh lưu localStorage
    showProfileModal: false,
    profile: {
      name: 'Bé Chăm Ngoan',
      avatar: '🐰',
      totalStars: 0,
      mathResults: {}, // { [examId]: { score: 10, stars: 3 } }
      vietResults: {}
    }
  };

  function loadStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          state.profile = Object.assign(state.profile, parsed);
        }
      }
    } catch (e) {
      // Bỏ qua nếu trình duyệt hạn chế localStorage
    }
  }

  function saveStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.profile));
    } catch (e) {}
  }

  function recalcTotalStars() {
    let sum = 0;
    Object.values(state.profile.mathResults || {}).forEach(r => { sum += (r.stars || 0); });
    Object.values(state.profile.vietResults || {}).forEach(r => { sum += (r.stars || 0); });
    state.profile.totalStars = sum;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ==========================================================================
  // HIỆU ỨNG PHÁO HOA GIẤY (CONFETTI) KHI ĐẠT ĐIỂM CAO
  // ==========================================================================
  function fireConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#3b82f6', '#f97316', '#22c55e', '#eab308', '#ec4899', '#8b5cf6'];
    const pieces = [];
    for (let i = 0; i < 95; i++) {
      pieces.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * 180,
        w: 8 + Math.random() * 7,
        h: 10 + Math.random() * 8,
        vx: (Math.random() - 0.5) * 4,
        vy: 3 + Math.random() * 4.5,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.16,
        color: colors[i % colors.length]
      });
    }
    let frame = 0;
    function tick() {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      pieces.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        if (p.y < canvas.height + 30) alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (alive && frame < 220) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  // ==========================================================================
  // ĐIỀU HƯỚNG CHÍNH
  // ==========================================================================
  function goHome() {
    KidAudio.playPop();
    state.view = 'home';
    render();
  }

  function openSubject(subject, subTab = 'learn') {
    KidAudio.playPop();
    state.subject = subject;
    state.subTab = subTab;
    state.view = 'subject';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function getNextRecommendedExam(subject) {
    const map = subject === 'math' ? state.profile.mathResults : state.profile.vietResults;
    for (let i = 1; i <= 500; i++) {
      if (!map[i]) return i;
    }
    return 1;
  }

  function startExam(subject, examId) {
    KidAudio.playPop();
    state.subject = subject;
    const exam = subject === 'math' ? MathData.getExam(examId) : VietnameseData.getExam(examId);
    state.activeExam = exam;
    state.qIndex = 0;
    state.matchTempLeft = null;
    state.checkedQuestions = exam.questions.map(() => false);
    state.userAnswers = exam.questions.map(q => {
      if (q.type === 'order') return []; // mảng index của q.tokens đã chọn
      if (q.type === 'match') return {}; // { leftIdx: rightValue }
      return '';
    });
    state.view = 'quiz';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==========================================================================
  // KIỂM TRA ĐÁP ÁN TỪNG LOẠI CÂU HỎI
  // ==========================================================================
  function isQuestionAnswered(q, ans) {
    if (q.type === 'order') {
      return Array.isArray(ans) && ans.length === q.tokens.length;
    }
    if (q.type === 'match') {
      return ans && Object.keys(ans).length === q.pairs.length;
    }
    return ans !== '' && ans !== null && ans !== undefined;
  }

  function isQuestionCorrect(q, ans) {
    if (!isQuestionAnswered(q, ans)) return false;
    if (q.type === 'choice' || q.type === 'sign') {
      return String(ans).trim() === String(q.answer).trim();
    }
    if (q.type === 'numpad') {
      return Number(ans) === Number(q.answer);
    }
    if (q.type === 'order') {
      const built = ans.map(idx => q.tokens[idx]).join(q.joinWith);
      const target = q.answerTokens.join(q.joinWith);
      return built === target;
    }
    if (q.type === 'match') {
      return q.pairs.every((pair, idx) => ans[idx] === pair.right);
    }
    return false;
  }

  function formatUserAnswerText(q, ans) {
    if (!isQuestionAnswered(q, ans)) return 'Chưa trả lời';
    if (q.type === 'order') {
      return ans.map(idx => q.tokens[idx]).join(q.joinWith);
    }
    if (q.type === 'match') {
      return q.pairs.map((p, i) => `${p.left} ➔ ${ans[i] || '?'}`).join(' ; ');
    }
    return String(ans);
  }

  function formatCorrectAnswerText(q) {
    if (q.type === 'order') return q.answerTokens.join(q.joinWith);
    if (q.type === 'match') return q.pairs.map(p => `${p.left} ➔ ${p.right}`).join(' ; ');
    return String(q.answer);
  }

  // ==========================================================================
  // RENDER HEADER & TRANG CHỦ
  // ==========================================================================
  function renderHeader() {
    const navHome = document.getElementById('nav-home');
    const navMath = document.getElementById('nav-math');
    const navViet = document.getElementById('nav-viet');
    if (navHome) navHome.className = 'nav-pill' + (state.view === 'home' ? ' active-home' : '');
    if (navMath) navMath.className = 'nav-pill' + (state.view !== 'home' && state.subject === 'math' ? ' active-math' : '');
    if (navViet) navViet.className = 'nav-pill' + (state.view !== 'home' && state.subject === 'viet' ? ' active-viet' : '');

    const starEl = document.getElementById('header-stars');
    if (starEl) starEl.textContent = state.profile.totalStars;

    const studentEl = document.getElementById('header-student');
    if (studentEl) {
      studentEl.innerHTML = `<span>${state.profile.avatar}</span> <span>${escapeHtml(state.profile.name)}</span>`;
    }

    const soundBtn = document.getElementById('sound-toggle-btn');
    if (soundBtn) {
      soundBtn.textContent = KidAudio.isEnabled() ? '🔊' : '🔇';
      soundBtn.title = KidAudio.isEnabled() ? 'Đang bật âm thanh & giọng đọc' : 'Đang tắt âm thanh';
    }
  }

  function renderHome() {
    const mathDone = Object.keys(state.profile.mathResults || {}).length;
    const vietDone = Object.keys(state.profile.vietResults || {}).length;
    const mathPct = Math.min(100, (mathDone / 500) * 100).toFixed(1);
    const vietPct = Math.min(100, (vietDone / 500) * 100).toFixed(1);
    const nextMath = getNextRecommendedExam('math');
    const nextViet = getNextRecommendedExam('viet');

    return `
      <section class="hero-banner">
        <div class="hero-text">
          <h1>🌟 Chào ${state.profile.avatar} ${escapeHtml(state.profile.name)} đến với Lớp 1 Vui Học!</h1>
          <p>Học thật dễ hiểu bằng hình ảnh trực quan, có giọng đọc Tiếng Việt rõ ràng và thử sức cùng <b>1.000 bộ đề tương tác</b> (500 đề Toán & 500 đề Tiếng Việt).</p>
          <div class="hero-badges">
            <span class="mini-pill blue">🔢 500 Bộ Đề Toán Lớp 1</span>
            <span class="mini-pill orange">📖 500 Bộ Đề Tiếng Việt Lớp 1</span>
            <span class="mini-pill green">🔊 Có Giọng Đọc & Minh Họa Trực Quan</span>
          </div>
        </div>
        <div class="hero-summary-cards">
          <div class="kpi-box">
            <div class="kpi-num" style="color:#ca8a04">⭐ ${state.profile.totalStars}</div>
            <div class="kpi-label">Sao Thưởng</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-num" style="color:#2563eb">${mathDone}/500</div>
            <div class="kpi-label">Đề Toán Đã Làm</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-num" style="color:#ea580c">${vietDone}/500</div>
            <div class="kpi-label">Đề Tiếng Việt Đã Làm</div>
          </div>
        </div>
      </section>

      <section class="subject-grid">
        <!-- Thẻ Môn Toán -->
        <div class="subject-card math-card">
          <div>
            <div class="subject-card-head">
              <div class="subject-icon">🧮</div>
              <div>
                <h2>Môn Toán Lớp 1</h2>
                <div style="font-weight:800;color:#475569">4 Góc học trực quan • 500 Bộ đề từ cơ bản đến nâng cao</div>
              </div>
            </div>
            <ul class="subject-topic-list">
              <li>🍎 Đếm số trên Khung 10 & Phép cộng trừ trực quan</li>
              <li>🧱 Khám phá Thanh chục, Đơn vị & Các số đến 100</li>
              <li>🕒 Nhận biết Hình học phẳng, Hình khối & Xem đồng hồ</li>
              <li>🏆 500 Bộ đề tương tác: Điền số, So sánh, Sắp xếp, Nối cặp</li>
            </ul>
          </div>
          <div>
            <div class="progress-bar-wrap">
              <div class="progress-label-row">
                <span>Tiến độ 500 bộ đề Toán</span>
                <span>${mathDone} / 500 đề (${mathPct}%)</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill math-fill" style="width:${mathPct}%"></div>
              </div>
            </div>
            <div class="card-actions">
              <button class="btn-big btn-math" onclick="KidApp.openSubject('math', 'learn')">🎨 Vào Học Toán</button>
              <button class="btn-big btn-math-outline" onclick="KidApp.openSubject('math', 'exams')">📝 Kho 500 Đề Toán</button>
            </div>
            <button class="btn-big btn-soft" style="width:100%;margin-top:10px" onclick="KidApp.startExam('math', ${nextMath})">
              🚀 Làm ngay Đề Toán số ${String(nextMath).padStart(3, '0')}
            </button>
          </div>
        </div>

        <!-- Thẻ Môn Tiếng Việt -->
        <div class="subject-card viet-card">
          <div>
            <div class="subject-card-head">
              <div class="subject-icon">📚</div>
              <div>
                <h2>Môn Tiếng Việt Lớp 1</h2>
                <div style="font-weight:800;color:#475569">4 Góc học phát âm • 500 Bộ đề ghép vần, chính tả & đọc hiểu</div>
              </div>
            </div>
            <ul class="subject-topic-list">
              <li>🔤 Bảng 29 chữ cái Tiếng Việt có tranh & giọng đọc</li>
              <li>🧩 Xưởng Ghép Vần tương tác cùng 6 dấu thanh điệu</li>
              <li>✍️ Mẹo nhớ nhanh chính tả c/k, g/gh, ng/ngh, s/x, ch/tr</li>
              <li>🏆 500 Bộ đề tương tác: Nối từ, Chính tả, Xếp câu, Đọc hiểu</li>
            </ul>
          </div>
          <div>
            <div class="progress-bar-wrap">
              <div class="progress-label-row">
                <span>Tiến độ 500 bộ đề Tiếng Việt</span>
                <span>${vietDone} / 500 đề (${vietPct}%)</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill viet-fill" style="width:${vietPct}%"></div>
              </div>
            </div>
            <div class="card-actions">
              <button class="btn-big btn-viet" onclick="KidApp.openSubject('viet', 'learn')">🎨 Học Tiếng Việt</button>
              <button class="btn-big btn-viet-outline" onclick="KidApp.openSubject('viet', 'exams')">📝 Kho 500 Đề TV</button>
            </div>
            <button class="btn-big btn-soft" style="width:100%;margin-top:10px" onclick="KidApp.startExam('viet', ${nextViet})">
              🚀 Làm ngay Đề Tiếng Việt số ${String(nextViet).padStart(3, '0')}
            </button>
          </div>
        </div>
      </section>
    `;
  }

  // ==========================================================================
  // RENDER GÓC HỌC TẬP MÔN TOÁN
  // ==========================================================================
  function renderMathLearn() {
    const tabs = [
      { key: 'counting', label: '🍎 Đếm số 0 - 20' },
      { key: 'addsub', label: '➕ Cộng & Trừ trực quan' },
      { key: 'base10', label: '🧱 Chục & Đơn vị (Đến 100)' },
      { key: 'geotime', label: '🕒 Hình học & Xem đồng hồ' }
    ];

    let bodyHtml = '';

    if (state.mathLessonTab === 'counting') {
      const item = MathData.COUNT_ITEMS[state.countEmojiIdx];
      let numButtons = '';
      for (let n = 0; n <= 20; n++) {
        numButtons += `<button class="num-pill-btn ${state.countNum === n ? 'active' : ''}" onclick="KidApp.setCountNum(${n})">${n}</button>`;
      }
      let emojiPicks = MathData.COUNT_ITEMS.slice(0, 6).map((it, idx) => `
        <button class="phoneme-chip ${state.countEmojiIdx === idx ? 'selected' : ''}" style="${state.countEmojiIdx === idx ? 'background:#2563eb;border-color:#1e40af' : ''}" onclick="KidApp.setCountEmoji(${idx})">
          ${it.emoji} ${it.name}
        </button>
      `).join('');

      const word = MathData.numberToVietnamese(state.countNum);
      bodyHtml = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
          <div>
            <h3 style="font-size:1.45rem;font-weight:900;color:#1e3a8a">Đếm số trực quan trên Khung 10</h3>
            <p style="font-weight:700;color:#64748b">Bấm chọn một số bên dưới, rồi chạm vào từng hình để nghe đếm thành tiếng nhé!</p>
          </div>
          <button class="btn-speak" onclick="KidAudio.speak('Số ${state.countNum}. Có ${state.countNum} ${item.name}.')">
            🔊 Nghe đọc số ${state.countNum}
          </button>
        </div>

        <div class="number-selector-grid">${numButtons}</div>
        <div class="chip-pool" style="margin-bottom:18px">${emojiPicks}</div>

        <div class="counting-stage">
          <div class="giant-number-card">
            <div class="giant-digit">${state.countNum}</div>
            <div class="giant-word">${word}</div>
            <div style="margin-top:8px;font-weight:800;color:#64748b">${state.countNum} ${item.name}</div>
          </div>
          <div>
            ${KidVisuals.renderTenFrames(state.countNum, item.emoji, true)}
            <div style="text-align:center;margin-top:12px;font-weight:800;color:#2563eb">
              👆 Mẹo nhỏ: Mỗi khung hình chữ nhật đầy là đúng <b>10</b> (1 chục) hình!
            </div>
          </div>
        </div>
      `;
    } else if (state.mathLessonTab === 'addsub') {
      const a = state.opA;
      const b = state.opSign === '-' ? Math.min(state.opB, state.opA) : state.opB;
      const res = state.opSign === '+' ? a + b : a - b;
      const speakEq = `${a} ${state.opSign === '+' ? 'cộng' : 'trừ'} ${b} bằng ${res}`;

      bodyHtml = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px">
          <div>
            <h3 style="font-size:1.45rem;font-weight:900;color:#1e3a8a">Bàn tính Gộp vào (+) & Bớt đi (-)</h3>
            <p style="font-weight:700;color:#64748b">Thay đổi các số để quan sát đồ vật gộp thêm hoặc gạch bớt trực tiếp!</p>
          </div>
          <button class="btn-speak" onclick="KidAudio.speak('${speakEq}')">🔊 Nghe đọc phép tính</button>
        </div>

        <div class="math-playground-controls">
          <div>
            <div style="font-size:0.85rem;font-weight:800;color:#475569;margin-bottom:4px">Số thứ nhất</div>
            <div class="stepper-box">
              <button class="stepper-btn" onclick="KidApp.changeOp('a', -1)">−</button>
              <span class="stepper-val">${a}</span>
              <button class="stepper-btn" onclick="KidApp.changeOp('a', 1)">+</button>
            </div>
          </div>

          <div>
            <div style="font-size:0.85rem;font-weight:800;color:#475569;margin-bottom:4px">Phép tính</div>
            <div style="display:flex;gap:8px">
              <button class="btn-big ${state.opSign === '+' ? 'btn-math' : 'btn-soft'}" style="padding:8px 18px" onclick="KidApp.setOpSign('+')">➕ Cộng</button>
              <button class="btn-big ${state.opSign === '-' ? 'btn-viet' : 'btn-soft'}" style="padding:8px 18px" onclick="KidApp.setOpSign('-')">➖ Trừ</button>
            </div>
          </div>

          <div>
            <div style="font-size:0.85rem;font-weight:800;color:#475569;margin-bottom:4px">Số thứ hai</div>
            <div class="stepper-box">
              <button class="stepper-btn" onclick="KidApp.changeOp('b', -1)">−</button>
              <span class="stepper-val">${b}</span>
              <button class="stepper-btn" onclick="KidApp.changeOp('b', 1)">+</button>
            </div>
          </div>
        </div>

        <div class="visual-equation-stage">
          ${KidVisuals.renderOperationVisual(a, b, state.opSign, '🍓')}
          <div class="big-equation-display" style="margin-top:14px">
            ${a} ${state.opSign} ${b} = <span style="color:#16a34a">${res}</span>
          </div>
          <div style="font-weight:800;color:#475569;margin-top:6px">
            Đọc là: <b>${speakEq}</b>
          </div>
        </div>
      `;
    } else if (state.mathLessonTab === 'base10') {
      const val = state.base10Tens * 10 + state.base10Ones;
      const word = MathData.numberToVietnamese(val);

      bodyHtml = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px">
          <div>
            <h3 style="font-size:1.45rem;font-weight:900;color:#1e3a8a">Khám phá Hàng Chục & Hàng Đơn Vị (Số đến 100)</h3>
            <p style="font-weight:700;color:#64748b">Ghép các thanh chục (10) và các khối đơn vị lẻ (1) để tạo số có 2 chữ số!</p>
          </div>
          <button class="btn-speak" onclick="KidAudio.speak('Số ${val}, đọc là ${word}. Gồm ${state.base10Tens} chục và ${state.base10Ones} đơn vị.')">
            🔊 Nghe cách đọc
          </button>
        </div>

        <div class="math-playground-controls">
          <div>
            <div style="font-size:0.88rem;font-weight:800;color:#1e40af;margin-bottom:4px">Số thanh chục (0 - 9)</div>
            <div class="stepper-box">
              <button class="stepper-btn" onclick="KidApp.changeBase10('tens', -1)">−</button>
              <span class="stepper-val">${state.base10Tens}</span>
              <button class="stepper-btn" onclick="KidApp.changeBase10('tens', 1)">+</button>
            </div>
          </div>
          <div>
            <div style="font-size:0.88rem;font-weight:800;color:#c2410c;margin-bottom:4px">Số ô đơn vị (0 - 9)</div>
            <div class="stepper-box">
              <button class="stepper-btn" onclick="KidApp.changeBase10('ones', -1)">−</button>
              <span class="stepper-val">${state.base10Ones}</span>
              <button class="stepper-btn" onclick="KidApp.changeBase10('ones', 1)">+</button>
            </div>
          </div>
          <div style="margin-left:auto;background:#ffffff;padding:10px 22px;border-radius:16px;border:2.5px solid #60a5fa">
            <span style="font-size:2.2rem;font-weight:900;color:#1d4ed8">${val}</span>
            <span style="font-size:1.2rem;font-weight:900;color:#ea580c;margin-left:10px">${word}</span>
          </div>
        </div>

        <div class="question-visual-box" style="min-height:200px">
          ${val > 0 ? KidVisuals.renderBase10SVG(val) : '<div style="font-size:2rem;font-weight:900;color:#64748b">0 (Không)</div>'}
          <div style="font-size:1.15rem;font-weight:900;color:#1e293b;margin-top:8px">
            ${val} = ${state.base10Tens * 10} + ${state.base10Ones} (Gồm <b>${state.base10Tens} chục</b> và <b>${state.base10Ones} đơn vị</b>)
          </div>
        </div>
      `;
    } else {
      const sh = MathData.SHAPES[state.selectedShapeIdx];
      let hourBtns = '';
      for (let h = 1; h <= 12; h++) {
        hourBtns += `<button class="phoneme-chip ${state.clockHour === h ? 'selected' : ''}" style="${state.clockHour === h ? 'background:#2563eb;border-color:#1e40af' : ''}" onclick="KidApp.setClockHour(${h})">${h} giờ</button>`;
      }
      let shapeBtns = MathData.SHAPES.map((s, idx) => `
        <button class="phoneme-chip ${state.selectedShapeIdx === idx ? 'selected' : ''}" style="${state.selectedShapeIdx === idx ? 'background:#2563eb;border-color:#1e40af' : ''}" onclick="KidApp.setShapeIdx(${idx})">${s.name}</button>
      `).join('');

      bodyHtml = `
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:24px">
          <div style="background:#f8fbff;border:2.5px solid #bfdbfe;border-radius:22px;padding:20px;text-align:center">
            <h3 style="font-size:1.3rem;font-weight:900;color:#1e3a8a;margin-bottom:8px">🕒 Tập Xem Đồng Hồ Giờ Đúng</h3>
            <p style="font-size:0.95rem;font-weight:700;color:#64748b;margin-bottom:12px">Kim dài xanh chỉ số 12, kim ngắn đỏ chỉ giờ!</p>
            <div style="margin:12px 0">${KidVisuals.renderClockSVG(state.clockHour, 180)}</div>
            <div style="font-size:1.6rem;font-weight:900;color:#dc2626;margin-bottom:12px">${state.clockHour} giờ đúng</div>
            <div class="chip-pool" style="justify-content:center">${hourBtns}</div>
          </div>

          <div style="background:#fffaf5;border:2.5px solid #fed7aa;border-radius:22px;padding:20px;text-align:center">
            <h3 style="font-size:1.3rem;font-weight:900;color:#9a3412;margin-bottom:8px">📐 Hình Học Quanh Bé</h3>
            <div class="chip-pool" style="justify-content:center;margin-bottom:14px">${shapeBtns}</div>
            <div style="min-height:150px;display:grid;place-items:center">${KidVisuals.renderShapeSVG(sh.key, sh.color, 145)}</div>
            <div style="font-size:1.5rem;font-weight:900;color:#1e293b;margin-top:6px">${sh.name}</div>
            <p style="font-weight:700;color:#475569;margin:6px 0">${sh.desc}</p>
            <div style="background:#ffffff;padding:8px 14px;border-radius:12px;border:1.5px solid #fed7aa;font-weight:800;color:#9a3412">
              🌟 Đồ vật quen thuộc: ${sh.realObj}
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="lesson-nav-chips">
        ${tabs.map(t => `
          <button class="lesson-chip ${state.mathLessonTab === t.key ? 'active-math' : ''}" onclick="KidApp.setMathLessonTab('${t.key}')">
            ${t.label}
          </button>
        `).join('')}
      </div>
      <div class="learning-panel">${bodyHtml}</div>
    `;
  }

  // ==========================================================================
  // RENDER GÓC HỌC TẬP MÔN TIẾNG VIỆT
  // ==========================================================================
  function buildVietnameseSyllable(cons, vowel, toneIdx) {
    let actualCons = cons;
    let orthoNote = '';
    const frontVowel = /^[eêi]/.test(vowel);
    if (cons === 'c' && frontVowel) {
      actualCons = 'k';
      orthoNote = '💡 Quy tắc chính tả: Trước e, ê, i thì âm "c" viết thành chữ "k"!';
    } else if (cons === 'g' && frontVowel) {
      actualCons = 'gh';
      orthoNote = '💡 Quy tắc chính tả: Trước e, ê, i thì âm "g" viết thành chữ "gh"!';
    }
    const rimes = VietnameseData.VOWEL_TONE_TABLE[vowel] || [vowel];
    const tonedVowel = rimes[toneIdx] || vowel;
    return {
      syllable: actualCons + tonedVowel,
      actualCons,
      tonedVowel,
      orthoNote
    };
  }

  function renderVietLearn() {
    const tabs = [
      { key: 'alphabet', label: '🔤 29 Chữ cái Tiếng Việt' },
      { key: 'builder', label: '🧩 Xưởng Ghép Vần & 6 Thanh' },
      { key: 'spelling', label: '✍️ Mẹo Chính Tả Lớp 1' },
      { key: 'reading', label: '📖 Luyện Tập Đọc' }
    ];

    let bodyHtml = '';

    if (state.vietLessonTab === 'alphabet') {
      const cur = VietnameseData.ALPHABET[state.selectedLetterIdx];
      const cards = VietnameseData.ALPHABET.map((item, idx) => `
        <button class="letter-card ${state.selectedLetterIdx === idx ? 'selected' : ''}" onclick="KidApp.selectLetter(${idx})">
          <div class="letter-big">${item.upper} ${item.lower}</div>
          <div class="letter-small">${item.emoji} ${item.word}</div>
        </button>
      `).join('');

      bodyHtml = `
        <div class="letter-spotlight">
          <div class="oly-paper" style="text-align:center;min-width:190px">
            <div style="font-size:4.4rem;font-weight:900;color:#c2410c;line-height:1.1">${cur.upper} ${cur.lower}</div>
            <div style="font-weight:800;color:#475569;margin-top:4px">Đọc âm: "${cur.sound}"</div>
          </div>
          <div style="flex:1;min-width:240px">
            <div style="font-size:2.2rem;font-weight:900;color:#1e293b">${cur.emoji} ${cur.word}</div>
            <p style="font-size:1.22rem;font-weight:800;color:#334155;margin:8px 0">${cur.sentence}</p>
            <button class="btn-speak" onclick="KidAudio.speak('Chữ ${cur.sound}. ${cur.word}. ${cur.sentence}')">
              🔊 Nghe phát âm & đọc câu mẫu
            </button>
          </div>
        </div>
        <h4 style="font-size:1.1rem;font-weight:900;color:#475569">👇 Bấm vào từng chữ cái bên dưới để học và nghe phát âm:</h4>
        <div class="alphabet-grid">${cards}</div>
      `;
    } else if (state.vietLessonTab === 'builder') {
      const built = buildVietnameseSyllable(state.builderConsonant, state.builderVowel, state.builderToneIdx);
      const toneObj = VietnameseData.TONES[state.builderToneIdx];

      const consChips = VietnameseData.BUILDER_CONSONANTS.map(c => `
        <button class="phoneme-chip ${state.builderConsonant === c ? 'selected' : ''}" onclick="KidApp.setBuilder('cons', '${c}')">${c}</button>
      `).join('');

      const vowelChips = Object.keys(VietnameseData.VOWEL_TONE_TABLE).map(v => `
        <button class="phoneme-chip ${state.builderVowel === v ? 'selected' : ''}" onclick="KidApp.setBuilder('vowel', '${v}')">${v}</button>
      `).join('');

      const toneChips = VietnameseData.TONES.map((t, idx) => `
        <button class="phoneme-chip ${state.builderToneIdx === idx ? 'selected' : ''}" onclick="KidApp.setBuilder('tone', ${idx})">${t.name}</button>
      `).join('');

      bodyHtml = `
        <div style="margin-bottom:18px">
          <h3 style="font-size:1.45rem;font-weight:900;color:#9a3412">Xưởng Ghép Vần Tương Tác Của Bé</h3>
          <p style="font-weight:700;color:#64748b">Chọn Âm đầu + Vần + Thanh điệu để tạo tiếng mới trên dòng kẻ ô ly và nghe đọc!</p>
        </div>

        <div class="builder-columns">
          <div class="builder-box">
            <h4>1️⃣ Chọn Âm đầu</h4>
            <div class="chip-pool">${consChips}</div>
          </div>
          <div class="builder-box">
            <h4>2️⃣ Chọn Nguyên âm / Vần</h4>
            <div class="chip-pool">${vowelChips}</div>
          </div>
          <div class="builder-box">
            <h4>3️⃣ Chọn Thanh điệu (6 thanh)</h4>
            <div class="chip-pool">${toneChips}</div>
          </div>
        </div>

        <div class="oly-paper" style="text-align:center;padding:26px">
          <div style="font-size:1.1rem;font-weight:800;color:#64748b">
            ${built.actualCons} + ${state.builderVowel} (${toneObj.mark}) ➔
          </div>
          <div style="font-size:4.6rem;font-weight:900;color:#c2410c;line-height:1.2;margin:6px 0">
            ${built.syllable}
          </div>
          ${built.orthoNote ? `<div style="background:#fef9c3;color:#854d0e;padding:8px 16px;border-radius:12px;display:inline-block;font-weight:800;margin-bottom:12px">${built.orthoNote}</div><br/>` : ''}
          <button class="btn-speak" style="font-size:1.1rem;padding:10px 22px" onclick="KidAudio.speak('${built.syllable}')">
            🔊 Nghe đọc tiếng "${built.syllable}"
          </button>
        </div>
      `;
    } else if (state.vietLessonTab === 'spelling') {
      const rules = [
        {
          title: '1. Khi nào viết K, GH, NGH?',
          badge: 'Đi với E, Ê, I',
          color: '#eff6ff',
          border: '#93c5fd',
          examples: ['🐜 con kiến', '✂️ cái kéo', '🪑 cái ghế', '📝 ghi nhớ', '🐃 con nghé', '👂 lắng nghe']
        },
        {
          title: '2. Khi nào viết C, G, NG?',
          badge: 'Đi với A, Ă, Â, O, Ô, Ơ, U, Ư',
          color: '#fff7ed',
          border: '#fdba74',
          examples: ['🐟 con cá', '🇻🇳 lá cờ', '🐓 con gà', '🪵 bàn gỗ', '🌽 bắp ngô', '⭐ ngôi sao']
        },
        {
          title: '3. Phân biệt CH / TR và S / X',
          badge: 'Đọc chuẩn - Viết đúng',
          color: '#f0fdf4',
          border: '#86efac',
          examples: ['🕊️ con chim', '🎋 cây tre', '🌤️ bầu trời', '🏞️ dòng sông', '🌺 mùa xuân', '🐦 chim sẻ']
        }
      ];

      bodyHtml = `
        <h3 style="font-size:1.45rem;font-weight:900;color:#9a3412;margin-bottom:6px">Bí Kíp Nhớ Nhanh Chính Tả Lớp 1</h3>
        <p style="font-weight:700;color:#64748b;margin-bottom:18px">Bấm vào từng từ ví dụ bên dưới để nghe phát âm rõ ràng nhé!</p>
        <div style="display:grid;gap:16px">
          ${rules.map(r => `
            <div style="background:${r.color};border:2.5px solid ${r.border};border-radius:20px;padding:18px 22px">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px">
                <h4 style="font-size:1.22rem;font-weight:900;color:#1e293b">${r.title}</h4>
                <span class="mini-pill orange" style="background:#ffffff">${r.badge}</span>
              </div>
              <div class="chip-pool">
                ${r.examples.map(ex => {
                  const cleanWord = ex.replace(/^[^\s]+\s/, '');
                  return `<button class="phoneme-chip" onclick="KidAudio.speak('${cleanWord}')">${ex} 🔊</button>`;
                }).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } else {
      const p = VietnameseData.READING_PASSAGES[state.selectedPassageIdx];
      const passageBtns = VietnameseData.READING_PASSAGES.map((item, idx) => `
        <button class="phoneme-chip ${state.selectedPassageIdx === idx ? 'selected' : ''}" onclick="KidApp.selectPassage(${idx})">
          📖 ${item.title}
        </button>
      `).join('');

      bodyHtml = `
        <h3 style="font-size:1.45rem;font-weight:900;color:#9a3412;margin-bottom:8px">Góc Tập Đọc Diễn Cảm Lớp 1</h3>
        <p style="font-weight:700;color:#64748b;margin-bottom:14px">Chọn bài đọc bé thích, bấm nút Loa để nghe đọc mẫu rồi tự đọc to rõ ràng nhé!</p>
        <div class="chip-pool" style="margin-bottom:18px">${passageBtns}</div>
        <div class="oly-paper" style="padding:26px">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:14px">
            <h4 style="font-size:1.55rem;font-weight:900;color:#c2410c">${p.title}</h4>
            <button class="btn-speak" onclick="KidAudio.speak('${p.title}. ${p.text}')">🔊 Nghe đọc mẫu cả bài</button>
          </div>
          <p style="font-size:1.5rem;font-weight:800;line-height:1.9;color:#0f172a">${p.text}</p>
        </div>
      `;
    }

    return `
      <div class="lesson-nav-chips">
        ${tabs.map(t => `
          <button class="lesson-chip ${state.vietLessonTab === t.key ? 'active-viet' : ''}" onclick="KidApp.setVietLessonTab('${t.key}')">
            ${t.label}
          </button>
        `).join('')}
      </div>
      <div class="learning-panel">${bodyHtml}</div>
    `;
  }

  // ==========================================================================
  // RENDER KHO 500 BỘ ĐỀ (TOÁN HOẶC TIẾNG VIỆT)
  // ==========================================================================
  function renderExamExplorer() {
    const isMath = state.subject === 'math';
    const levels = isMath ? MathData.EXAM_LEVELS : VietnameseData.EXAM_LEVELS;
    const resultsMap = isMath ? state.profile.mathResults : state.profile.vietResults;
    const curLevelMeta = levels[state.examLevel - 1];

    // Lọc danh sách đề từ 1..500
    const searchTrim = state.examSearch.trim();
    let examIds = [];
    if (searchTrim !== '') {
      const num = parseInt(searchTrim, 10);
      for (let i = 1; i <= 500; i++) {
        if (String(i).includes(searchTrim) || i === num) examIds.push(i);
      }
    } else {
      const [start, end] = curLevelMeta.range;
      for (let i = start; i <= end; i++) examIds.push(i);
    }

    if (state.examFilter === 'done') {
      examIds = examIds.filter(id => Boolean(resultsMap[id]));
    } else if (state.examFilter === 'todo') {
      examIds = examIds.filter(id => !resultsMap[id]);
    }

    const activeTabCls = isMath ? 'active-math' : 'active-viet';

    return `
      <div class="exam-toolbar">
        <div class="level-tabs">
          ${levels.map(lv => `
            <button class="level-tab ${state.examSearch === '' && state.examLevel === lv.id ? activeTabCls : ''}" onclick="KidApp.selectExamLevel(${lv.id})">
              Đề ${lv.range[0]} - ${lv.range[1]}
            </button>
          `).join('')}
        </div>

        <div class="exam-search-row">
          <input
            type="text"
            class="exam-search-input"
            placeholder="🔍 Tìm số đề (1 - 500)..."
            value="${escapeHtml(state.examSearch)}"
            oninput="KidApp.onExamSearch(this.value)"
          />
          <select
            style="padding:10px 12px;border-radius:12px;border:2px solid #cbd5e1;font-weight:800;font-family:inherit"
            onchange="KidApp.setExamFilter(this.value)"
          >
            <option value="all" ${state.examFilter === 'all' ? 'selected' : ''}>Tất cả đề</option>
            <option value="todo" ${state.examFilter === 'todo' ? 'selected' : ''}>Đề chưa làm</option>
            <option value="done" ${state.examFilter === 'done' ? 'selected' : ''}>Đề đã hoàn thành</option>
          </select>
          <button class="btn-big btn-yellow" style="padding:10px 16px;font-size:0.95rem" onclick="KidApp.pickRandomExam()">
            🎲 Đề ngẫu nhiên
          </button>
        </div>
      </div>

      <div style="background:#ffffff;border:2px solid #e2e8f0;border-radius:18px;padding:14px 20px;margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
        <div>
          <div style="font-size:1.15rem;font-weight:900;color:${isMath ? '#1d4ed8' : '#c2410c'}">
            📌 ${state.examSearch ? `Kết quả tìm kiếm trong 500 bộ đề (${examIds.length} đề)` : `${curLevelMeta.title}: ${curLevelMeta.subtitle}`}
          </div>
          <div style="font-size:0.9rem;font-weight:700;color:#64748b">Mỗi bộ đề gồm 10 câu hỏi tương tác trực quan • Đã hoàn thành ${Object.keys(resultsMap).length}/500 đề</div>
        </div>
        <div style="display:flex;align-items:center;gap:8px">
          <span style="font-weight:800;font-size:0.92rem;color:#475569">Chế độ làm bài:</span>
          <div class="exam-mode-toggle">
            <button class="exam-mode-option ${state.examMode === 'practice' ? 'selected' : ''}" onclick="KidApp.setExamMode('practice')">
              🌟 Luyện từng câu
            </button>
            <button class="exam-mode-option ${state.examMode === 'test' ? 'selected' : ''}" onclick="KidApp.setExamMode('test')">
              📝 Thi chấm điểm
            </button>
          </div>
        </div>
      </div>

      ${examIds.length === 0 ? `
        <div class="learning-panel" style="text-align:center;padding:40px">
          <div style="font-size:3rem">🔎</div>
          <h3 style="margin-top:8px">Không tìm thấy bộ đề phù hợp bộ lọc</h3>
          <button class="btn-big btn-soft" style="margin-top:14px" onclick="KidApp.resetExamFilter()">Xem lại tất cả 500 đề</button>
        </div>
      ` : `
        <div class="exam-grid">
          ${examIds.map(id => {
            const r = resultsMap[id];
            const stars = r ? '⭐'.repeat(r.stars || 1) : '☆☆☆';
            return `
              <button class="exam-tile ${isMath ? '' : 'viet-tile'} ${r ? 'completed' : ''}" onclick="KidApp.startExam('${state.subject}', ${id})">
                <div class="exam-tile-num">Đề ${String(id).padStart(3, '0')}</div>
                <div class="exam-tile-stars" style="color:${r ? '#eab308' : '#cbd5e1'}">${stars}</div>
                <div class="exam-tile-score">${r ? `${r.score}/10 điểm` : 'Bắt đầu ➔'}</div>
              </button>
            `;
          }).join('')}
        </div>
      `}
    `;
  }

  function renderSubjectPage() {
    const isMath = state.subject === 'math';
    const doneCount = Object.keys(isMath ? state.profile.mathResults : state.profile.vietResults).length;

    return `
      <div class="subject-banner ${isMath ? 'math-theme' : 'viet-theme'}">
        <div style="display:flex;align-items:center;gap:14px">
          <div style="font-size:2.8rem">${isMath ? '🧮' : '📚'}</div>
          <div>
            <h1 style="font-size:1.75rem;font-weight:900;color:${isMath ? '#1e3a8a' : '#9a3412'}">
              ${isMath ? 'Môn Toán Lớp 1' : 'Môn Tiếng Việt Lớp 1'}
            </h1>
            <div style="font-weight:800;color:#475569">
              Góc học trực quan & Bộ 500 đề kiểm tra tương tác (Đã hoàn thành ${doneCount}/500 đề)
            </div>
          </div>
        </div>

        <div class="mode-switcher">
          <button class="mode-tab ${state.subTab === 'learn' ? (isMath ? 'active-math' : 'active-viet') : ''}" onclick="KidApp.setSubTab('learn')">
            🎨 Góc Học Tập
          </button>
          <button class="mode-tab ${state.subTab === 'exams' ? (isMath ? 'active-math' : 'active-viet') : ''}" onclick="KidApp.setSubTab('exams')">
            📝 Kho 500 Bộ Đề
          </button>
        </div>
      </div>

      ${state.subTab === 'learn'
        ? (isMath ? renderMathLearn() : renderVietLearn())
        : renderExamExplorer()}
    `;
  }

  // ==========================================================================
  // RENDER MÀN HÌNH LÀM BÀI ĐỀ TƯƠNG TÁC (QUIZ RUNNER)
  // ==========================================================================
  function renderQuestionInteraction(q, qIdx) {
    const ans = state.userAnswers[qIdx];
    const locked = state.examMode === 'practice' && state.checkedQuestions[qIdx];
    const letters = ['A', 'B', 'C', 'D'];

    if (q.type === 'choice') {
      return `
        <div class="options-grid">
          ${q.options.map((opt, idx) => {
            let cls = 'option-btn';
            if (locked) {
              if (opt === q.answer) cls += ' correct';
              else if (ans === opt) cls += ' wrong';
            } else if (ans === opt) {
              cls += ' selected';
            }
            return `
              <button class="${cls}" ${locked ? 'disabled' : ''} onclick="KidApp.selectOption(${idx})">
                <span class="option-letter">${letters[idx]}</span>
                <span>${escapeHtml(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    }

    if (q.type === 'sign') {
      const signs = ['<', '=', '>'];
      return `
        <div class="sign-choices">
          ${signs.map(sg => {
            let cls = 'sign-btn';
            if (ans === sg) cls += ' selected';
            return `
              <button class="${cls}" ${locked ? 'disabled' : ''} onclick="KidApp.selectSign('${sg}')">
                ${escapeHtml(sg)}
              </button>
            `;
          }).join('')}
        </div>
      `;
    }

    if (q.type === 'numpad') {
      const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
      return `
        <div style="text-align:center">
          <div class="kid-input-display">${ans !== '' ? escapeHtml(ans) : '?'}</div>
          <div class="kid-numpad">
            ${keys.map(k => `
              <button class="numpad-key" ${locked ? 'disabled' : ''} onclick="KidApp.pressNumpad('${k}')">${k}</button>
            `).join('')}
            <button class="numpad-key clear-key" ${locked ? 'disabled' : ''} onclick="KidApp.pressNumpad('DEL')">⌫ Xóa</button>
          </div>
        </div>
      `;
    }

    if (q.type === 'order') {
      const chosenIndices = Array.isArray(ans) ? ans : [];
      return `
        <div>
          <div style="font-weight:800;color:#64748b;margin-bottom:6px">👇 Dòng trả lời của bé (bấm vào thẻ đã xếp để bỏ xuống):</div>
          <div class="order-answer-zone">
            ${chosenIndices.length === 0
              ? '<span style="color:#94a3b8;font-weight:700">Bấm chọn các thẻ bên dưới theo đúng thứ tự...</span>'
              : chosenIndices.map((tokenIdx, pos) => `
                <button class="word-token placed" ${locked ? 'disabled' : ''} onclick="KidApp.removeOrderToken(${pos})">
                  ${escapeHtml(q.tokens[tokenIdx])}
                </button>
              `).join('')}
          </div>
          <div class="order-pool-zone">
            ${q.tokens.map((tok, tokenIdx) => {
              const used = chosenIndices.includes(tokenIdx);
              return `
                <button class="word-token ${used ? 'used' : ''}" ${locked || used ? 'disabled' : ''} onclick="KidApp.addOrderToken(${tokenIdx})">
                  ${escapeHtml(tok)}
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    if (q.type === 'match') {
      const pairMap = ans || {};
      return `
        <div>
          <div style="font-weight:800;color:#64748b;margin-bottom:10px;text-align:center">
            👆 Bấm chọn 1 ô bên trái rồi bấm chọn 1 ô tương ứng bên phải để nối cặp!
          </div>
          <div class="matching-board">
            <div class="match-col">
              ${q.pairs.map((p, leftIdx) => {
                const isPicked = state.matchTempLeft === leftIdx;
                const hasPair = pairMap[leftIdx] !== undefined;
                let cls = 'match-card';
                if (isPicked) cls += ' active-pick';
                else if (hasPair) cls += ` paired-${leftIdx % 4}`;
                return `
                  <button class="${cls}" ${locked ? 'disabled' : ''} onclick="KidApp.pickMatchLeft(${leftIdx})">
                    ${escapeHtml(p.left)} ${hasPair ? `➔ ${escapeHtml(pairMap[leftIdx])}` : ''}
                  </button>
                `;
              }).join('')}
            </div>
            <div class="match-col">
              ${q.rightShuffled.map((rVal, rIdx) => {
                const matchedLeftKey = Object.keys(pairMap).find(k => pairMap[k] === rVal);
                let cls = 'match-card';
                if (matchedLeftKey !== undefined) cls += ` paired-${Number(matchedLeftKey) % 4}`;
                return `
                  <button class="${cls}" ${locked ? 'disabled' : ''} onclick="KidApp.pickMatchRight(${rIdx})">
                    ${escapeHtml(rVal)}
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    }

    return '';
  }

  function renderQuizPage() {
    const exam = state.activeExam;
    if (!exam) return '';
    const qIdx = state.qIndex;
    const q = exam.questions[qIdx];
    const ans = state.userAnswers[qIdx];
    const isChecked = state.checkedQuestions[qIdx];
    const isPractice = state.examMode === 'practice';
    const isMath = exam.subject === 'math';

    const dotsHtml = exam.questions.map((item, idx) => {
      let cls = 'q-dot';
      if (idx === qIdx) cls += ' current';
      if (isPractice && state.checkedQuestions[idx]) {
        cls += isQuestionCorrect(item, state.userAnswers[idx]) ? ' correct' : ' wrong';
      } else if (isQuestionAnswered(item, state.userAnswers[idx])) {
        cls += ' answered';
      }
      return `<button class="${cls}" onclick="KidApp.jumpQuestion(${idx})">${idx + 1}</button>`;
    }).join('');

    let feedbackHtml = '';
    if (isPractice && isChecked) {
      const ok = isQuestionCorrect(q, ans);
      feedbackHtml = `
        <div class="feedback-banner ${ok ? 'good' : 'retry'}">
          <div style="font-size:2rem">${ok ? '🎉' : '💡'}</div>
          <div>
            <div>${ok ? 'Giỏi lắm! Bé trả lời chính xác rồi!' : `Chưa đúng rồi! Đáp án đúng là: ${escapeHtml(formatCorrectAnswerText(q))}`}</div>
            <div style="font-weight:700;font-size:0.98rem;margin-top:2px">${escapeHtml(q.explanation)}</div>
          </div>
        </div>
      `;
    }

    const answeredCount = exam.questions.filter((item, i) => isQuestionAnswered(item, state.userAnswers[i])).length;

    return `
      <div class="quiz-wrapper">
        <div class="quiz-topbar">
          <div>
            <button class="btn-big btn-soft" style="padding:8px 14px;font-size:0.92rem" onclick="KidApp.openSubject('${exam.subject}', 'exams')">
              ⬅ Danh sách 500 đề
            </button>
          </div>
          <div style="text-align:center">
            <div style="font-size:1.2rem;font-weight:900;color:${isMath ? '#1d4ed8' : '#c2410c'}">${escapeHtml(exam.title)}</div>
            <div style="font-size:0.85rem;font-weight:800;color:#64748b">${escapeHtml(exam.levelTitle)}</div>
          </div>
          <div class="question-dots">${dotsHtml}</div>
        </div>

        <div class="question-card" style="border-color:${isMath ? '#93c5fd' : '#fdba74'}">
          <div class="question-header">
            <div>
              <span class="mini-pill ${isMath ? 'blue' : 'orange'}" style="margin-bottom:8px">Câu ${qIdx + 1} / ${exam.questions.length}</span>
              <div class="question-prompt">${escapeHtml(q.prompt)}</div>
            </div>
            <button class="btn-speak" style="flex-shrink:0" onclick="KidApp.speakCurrentQuestion()">
              🔊 Đọc đề
            </button>
          </div>

          ${q.visualHtml ? `<div class="question-visual-box">${q.visualHtml}</div>` : ''}

          ${renderQuestionInteraction(q, qIdx)}

          ${feedbackHtml}
        </div>

        <div class="quiz-footer">
          <button class="btn-big btn-soft" ${qIdx === 0 ? 'disabled style="opacity:0.45"' : ''} onclick="KidApp.prevQuestion()">
            ⬅ Câu trước
          </button>

          <div style="display:flex;gap:12px;flex-wrap:wrap">
            ${isPractice && !isChecked ? `
              <button class="btn-big btn-yellow" onclick="KidApp.checkCurrentPractice()">
                ✅ Kiểm tra câu này
              </button>
            ` : ''}

            ${qIdx < exam.questions.length - 1 ? `
              <button class="btn-big ${isMath ? 'btn-math' : 'btn-viet'}" onclick="KidApp.nextQuestion()">
                Câu tiếp theo ➔
              </button>
            ` : ''}

            <button class="btn-big btn-green" onclick="KidApp.submitExam()">
              🏆 Nộp bài (${answeredCount}/${exam.questions.length})
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // RENDER MÀN HÌNH KẾT QUẢ & LỜI GIẢI CHI TIẾT
  // ==========================================================================
  function renderResultPage() {
    const res = state.lastResult;
    const exam = state.activeExam;
    if (!res || !exam) return '';
    const isMath = exam.subject === 'math';
    const nextId = exam.id < 500 ? exam.id + 1 : 1;

    let praise = 'Cố gắng thêm chút nữa nhé, bé làm lại sẽ giỏi hơn nhiều!';
    if (res.score === 10) praise = 'Xuất sắc điểm 10 tuyệt đối! Bé thật thông minh và chăm chỉ!';
    else if (res.score >= 8) praise = 'Giỏi quá! Bé nắm bài rất vững vàng!';
    else if (res.score >= 5) praise = 'Khá lắm! Bé xem lại lời giải các câu chưa đúng để đạt 10 điểm nhé!';

    return `
      <div class="quiz-wrapper">
        <div class="result-card">
          <div class="result-stars">${res.stars > 0 ? '⭐'.repeat(res.stars) : '🌱'}</div>
          <h2 style="font-size:1.85rem;font-weight:900;color:#1e293b">Kết quả ${escapeHtml(exam.title)}</h2>
          <div class="result-score-circle">${res.score}/10</div>
          <p style="font-size:1.22rem;font-weight:800;color:#334155;margin-bottom:20px">${praise}</p>

          <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap">
            <button class="btn-big btn-soft" onclick="KidApp.startExam('${exam.subject}', ${exam.id})">
              🔄 Làm lại đề này
            </button>
            <button class="btn-big ${isMath ? 'btn-math' : 'btn-viet'}" onclick="KidApp.startExam('${exam.subject}', ${nextId})">
              🚀 Làm tiếp Đề số ${String(nextId).padStart(3, '0')}
            </button>
            <button class="btn-big btn-green" onclick="KidApp.openSubject('${exam.subject}', 'exams')">
              📋 Về kho 500 đề
            </button>
          </div>

          <div class="review-list">
            <h3 style="font-size:1.3rem;font-weight:900;color:#0f172a;margin-top:10px">📖 Xem lại bài làm & Lời giải chi tiết:</h3>
            ${exam.questions.map((q, i) => {
              const uAns = state.userAnswers[i];
              const ok = isQuestionCorrect(q, uAns);
              return `
                <div class="review-item ${ok ? 'ok' : 'bad'}">
                  <div style="font-weight:900;font-size:1.08rem;color:#0f172a">
                    ${ok ? '✅' : '❌'} Câu ${i + 1}: ${escapeHtml(q.prompt)}
                  </div>
                  <div style="margin-top:6px;font-weight:800;color:${ok ? '#15803d' : '#b91c1c'}">
                    Bé trả lời: ${escapeHtml(formatUserAnswerText(q, uAns))}
                    ${!ok ? ` • <span style="color:#15803d">Đáp án đúng: ${escapeHtml(formatCorrectAnswerText(q))}</span>` : ''}
                  </div>
                  <div style="margin-top:4px;font-size:0.95rem;font-weight:700;color:#475569">
                    💡 Giải thích: ${escapeHtml(q.explanation)}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // MODAL ĐỔI TÊN & HÌNH ĐẠI DIỆN CỦA BÉ
  // ==========================================================================
  function renderProfileModal() {
    if (!state.showProfileModal) return '';
    return `
      <div class="modal-backdrop" onclick="if(event.target===this) KidApp.closeProfileModal()">
        <div class="modal-card">
          <h3 style="font-size:1.45rem;font-weight:900;color:#1e3a8a">🎒 Thẻ Học Sinh Lớp 1</h3>
          <p style="font-weight:700;color:#64748b;margin-top:4px">Chọn hình thú cưng và nhập tên của bé nhé!</p>
          <div class="avatar-choices">
            ${AVATARS.map(av => `
              <button class="avatar-pick ${state.profile.avatar === av ? 'selected' : ''}" onclick="KidApp.pickAvatar('${av}')">${av}</button>
            `).join('')}
          </div>
          <input
            id="profile-name-input"
            type="text"
            maxlength="28"
            value="${escapeHtml(state.profile.name)}"
            placeholder="Nhập tên của bé..."
            style="width:100%;padding:12px 16px;border-radius:14px;border:2.5px solid #93c5fd;font-size:1.1rem;font-weight:800;text-align:center;margin-bottom:16px"
          />
          <div style="display:flex;gap:10px;justify-content:center">
            <button class="btn-big btn-soft" onclick="KidApp.closeProfileModal()">Đóng</button>
            <button class="btn-big btn-math" onclick="KidApp.saveProfileModal()">Lưu thẻ học sinh</button>
          </div>
        </div>
      </div>
    `;
  }

  function render() {
    renderHeader();
    const root = document.getElementById('app-root');
    if (!root) return;

    let html = '';
    if (state.view === 'home') html = renderHome();
    else if (state.view === 'subject') html = renderSubjectPage();
    else if (state.view === 'quiz') html = renderQuizPage();
    else if (state.view === 'result') html = renderResultPage();

    root.innerHTML = html + renderProfileModal();
  }

  // ==========================================================================
  // CÁC HÀM TƯƠNG TÁC SỰ KIỆN
  // ==========================================================================
  function init() {
    loadStorage();
    recalcTotalStars();
    render();

    // Hỗ trợ bàn phím số trên máy tính khi làm câu hỏi numpad
    window.addEventListener('keydown', function (e) {
      if (state.view !== 'quiz' || !state.activeExam) return;
      const q = state.activeExam.questions[state.qIndex];
      if (!q || q.type !== 'numpad') return;
      if (state.examMode === 'practice' && state.checkedQuestions[state.qIndex]) return;
      if (e.key >= '0' && e.key <= '9') {
        pressNumpad(e.key);
      } else if (e.key === 'Backspace') {
        pressNumpad('DEL');
      }
    });
  }

  function pressNumpad(key) {
    KidAudio.playPop();
    let cur = String(state.userAnswers[state.qIndex] || '');
    if (key === 'DEL') {
      cur = cur.slice(0, -1);
    } else if (cur.length < 3) {
      cur = cur === '0' ? key : cur + key;
    }
    state.userAnswers[state.qIndex] = cur;
    render();
  }

  return {
    init,
    goHome,
    openSubject,
    startExam,
    pressNumpad,

    toggleSound() {
      const enabled = KidAudio.toggleSound();
      if (enabled) KidAudio.playPop();
      renderHeader();
    },

    openProfileModal() {
      KidAudio.playPop();
      state.showProfileModal = true;
      render();
    },
    closeProfileModal() {
      state.showProfileModal = false;
      render();
    },
    pickAvatar(av) {
      KidAudio.playPop();
      state.profile.avatar = av;
      render();
    },
    saveProfileModal() {
      const inp = document.getElementById('profile-name-input');
      if (inp && inp.value.trim()) {
        state.profile.name = inp.value.trim();
      }
      state.showProfileModal = false;
      saveStorage();
      KidAudio.playCorrect();
      render();
    },

    setSubTab(tab) {
      KidAudio.playPop();
      state.subTab = tab;
      render();
    },

    // Điều khiển Góc Học Tập Toán
    setMathLessonTab(key) {
      KidAudio.playPop();
      state.mathLessonTab = key;
      render();
    },
    setCountNum(n) {
      KidAudio.playPop();
      state.countNum = n;
      KidAudio.speak(String(n));
      render();
    },
    setCountEmoji(idx) {
      KidAudio.playPop();
      state.countEmojiIdx = idx;
      render();
    },
    setOpSign(sign) {
      KidAudio.playPop();
      state.opSign = sign;
      if (sign === '-' && state.opB > state.opA) state.opB = state.opA;
      render();
    },
    changeOp(which, delta) {
      KidAudio.playPop();
      if (which === 'a') {
        state.opA = Math.max(0, Math.min(10, state.opA + delta));
        if (state.opSign === '-' && state.opB > state.opA) state.opB = state.opA;
      } else {
        const maxB = state.opSign === '-' ? state.opA : 10;
        state.opB = Math.max(0, Math.min(maxB, state.opB + delta));
      }
      render();
    },
    changeBase10(part, delta) {
      KidAudio.playPop();
      if (part === 'tens') {
        state.base10Tens = Math.max(0, Math.min(9, state.base10Tens + delta));
      } else {
        state.base10Ones = Math.max(0, Math.min(9, state.base10Ones + delta));
      }
      render();
    },
    setClockHour(h) {
      KidAudio.playPop();
      state.clockHour = h;
      KidAudio.speak(`${h} giờ đúng`);
      render();
    },
    setShapeIdx(idx) {
      KidAudio.playPop();
      state.selectedShapeIdx = idx;
      KidAudio.speak(MathData.SHAPES[idx].name);
      render();
    },

    // Điều khiển Góc Học Tập Tiếng Việt
    setVietLessonTab(key) {
      KidAudio.playPop();
      state.vietLessonTab = key;
      render();
    },
    selectLetter(idx) {
      KidAudio.playPop();
      state.selectedLetterIdx = idx;
      const cur = VietnameseData.ALPHABET[idx];
      KidAudio.speak(`${cur.sound}. ${cur.word}`);
      render();
    },
    setBuilder(kind, val) {
      KidAudio.playPop();
      if (kind === 'cons') state.builderConsonant = val;
      else if (kind === 'vowel') state.builderVowel = val;
      else if (kind === 'tone') state.builderToneIdx = Number(val);
      const built = buildVietnameseSyllable(state.builderConsonant, state.builderVowel, state.builderToneIdx);
      KidAudio.speak(built.syllable);
      render();
    },
    selectPassage(idx) {
      KidAudio.playPop();
      state.selectedPassageIdx = idx;
      render();
    },

    // Điều khiển Kho 500 Bộ Đề
    selectExamLevel(lv) {
      KidAudio.playPop();
      state.examLevel = lv;
      state.examSearch = '';
      render();
    },
    onExamSearch(val) {
      state.examSearch = val;
      render();
      const inp = document.querySelector('.exam-search-input');
      if (inp) {
        inp.focus();
        inp.setSelectionRange(val.length, val.length);
      }
    },
    setExamFilter(f) {
      state.examFilter = f;
      render();
    },
    resetExamFilter() {
      state.examSearch = '';
      state.examFilter = 'all';
      render();
    },
    setExamMode(m) {
      KidAudio.playPop();
      state.examMode = m;
      render();
    },
    pickRandomExam() {
      const randId = Math.floor(Math.random() * 500) + 1;
      startExam(state.subject, randId);
    },

    // Điều khiển Tương Tác Làm Đề
    speakCurrentQuestion() {
      if (!state.activeExam) return;
      const q = state.activeExam.questions[state.qIndex];
      KidAudio.speak(q.speakText || q.prompt);
    },
    selectOption(optIdx) {
      KidAudio.playPop();
      const q = state.activeExam.questions[state.qIndex];
      state.userAnswers[state.qIndex] = q.options[optIdx];
      render();
    },
    selectSign(sg) {
      KidAudio.playPop();
      state.userAnswers[state.qIndex] = sg;
      render();
    },
    addOrderToken(tokenIdx) {
      KidAudio.playPop();
      const arr = Array.isArray(state.userAnswers[state.qIndex]) ? state.userAnswers[state.qIndex].slice() : [];
      if (!arr.includes(tokenIdx)) {
        arr.push(tokenIdx);
        state.userAnswers[state.qIndex] = arr;
      }
      render();
    },
    removeOrderToken(pos) {
      KidAudio.playPop();
      const arr = Array.isArray(state.userAnswers[state.qIndex]) ? state.userAnswers[state.qIndex].slice() : [];
      arr.splice(pos, 1);
      state.userAnswers[state.qIndex] = arr;
      render();
    },
    pickMatchLeft(leftIdx) {
      KidAudio.playPop();
      state.matchTempLeft = leftIdx;
      render();
    },
    pickMatchRight(rightIdx) {
      const q = state.activeExam.questions[state.qIndex];
      const rVal = q.rightShuffled[rightIdx];
      if (state.matchTempLeft === null) {
        KidAudio.playPop();
        return;
      }
      KidAudio.playPop();
      const curMap = Object.assign({}, state.userAnswers[state.qIndex] || {});
      // Nếu rVal đã gắn với dòng khác thì gỡ ra trước
      Object.keys(curMap).forEach(k => {
        if (curMap[k] === rVal) delete curMap[k];
      });
      curMap[state.matchTempLeft] = rVal;
      state.userAnswers[state.qIndex] = curMap;
      state.matchTempLeft = null;
      render();
    },
    checkCurrentPractice() {
      const q = state.activeExam.questions[state.qIndex];
      const ans = state.userAnswers[state.qIndex];
      if (!isQuestionAnswered(q, ans)) {
        KidAudio.playWrong();
        KidAudio.speak('Bé hãy chọn hoặc điền đáp án trước khi kiểm tra nhé!');
        return;
      }
      state.checkedQuestions[state.qIndex] = true;
      if (isQuestionCorrect(q, ans)) {
        KidAudio.playCorrect();
      } else {
        KidAudio.playWrong();
      }
      render();
    },
    jumpQuestion(idx) {
      KidAudio.playPop();
      state.qIndex = idx;
      state.matchTempLeft = null;
      render();
    },
    prevQuestion() {
      if (state.qIndex > 0) {
        KidAudio.playPop();
        state.qIndex--;
        state.matchTempLeft = null;
        render();
      }
    },
    nextQuestion() {
      if (state.activeExam && state.qIndex < state.activeExam.questions.length - 1) {
        KidAudio.playPop();
        state.qIndex++;
        state.matchTempLeft = null;
        render();
      }
    },
    submitExam() {
      const exam = state.activeExam;
      if (!exam) return;
      let correctCount = 0;
      exam.questions.forEach((q, idx) => {
        if (isQuestionCorrect(q, state.userAnswers[idx])) correctCount++;
      });
      const score = Math.round((correctCount / exam.questions.length) * 10);
      let stars = 0;
      if (score === 10) stars = 3;
      else if (score >= 8) stars = 2;
      else if (score >= 5) stars = 1;

      const targetMap = exam.subject === 'math' ? state.profile.mathResults : state.profile.vietResults;
      const prev = targetMap[exam.id];
      if (!prev || score >= prev.score) {
        targetMap[exam.id] = { score, stars };
      }
      recalcTotalStars();
      saveStorage();

      state.lastResult = { score, stars, correctCount };
      state.view = 'result';
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });

      if (score >= 8) {
        KidAudio.playFanfare();
        fireConfetti();
      } else {
        KidAudio.playCorrect();
      }
    }
  };
})();

window.addEventListener('DOMContentLoaded', function () {
  KidApp.init();
});
