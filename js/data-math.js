/* ==========================================================================
   DỮ LIỆU MÔN TOÁN LỚP 1: BÀI HỌC TƯƠNG TÁC & KHO 500 BỘ ĐỀ CHUẨN GDPT 2018
   ========================================================================== */

window.MathData = (function () {
  const NUMBER_WORDS_0_20 = [
    'Không', 'Một', 'Hai', 'Ba', 'Bốn', 'Năm', 'Sáu', 'Bảy', 'Tám', 'Chín', 'Mười',
    'Mười một', 'Mười hai', 'Mười ba', 'Mười bốn', 'Mười lăm',
    'Mười sáu', 'Mười bảy', 'Mười tám', 'Mười chín', 'Hai mươi'
  ];

  function numberToVietnamese(n) {
    if (n <= 20) return NUMBER_WORDS_0_20[n];
    if (n === 100) return 'Một trăm';
    const tens = Math.floor(n / 10);
    const ones = n % 10;
    const tensWord = NUMBER_WORDS_0_20[tens] + ' mươi';
    if (ones === 0) return tensWord;
    if (ones === 1) return tensWord + ' mốt';
    if (ones === 4) return tensWord + ' tư';
    if (ones === 5) return tensWord + ' lăm';
    return tensWord + ' ' + NUMBER_WORDS_0_20[ones].toLowerCase();
  }

  const COUNT_ITEMS = [
    { emoji: '🍎', name: 'quả táo' },
    { emoji: '🍓', name: 'quả dâu' },
    { emoji: '⭐', name: 'ngôi sao' },
    { emoji: '🐟', name: 'con cá' },
    { emoji: '🌸', name: 'bông hoa' },
    { emoji: '🐥', name: 'chú gà con' },
    { emoji: '🎈', name: 'quả bóng bay' },
    { emoji: '🍬', name: 'viên kẹo' },
    { emoji: '✏️', name: 'cây bút chì' },
    { emoji: '🍊', name: 'quả cam' }
  ];

  const SHAPES = [
    { key: 'square', name: 'Hình vuông', color: '#2563eb', desc: 'Có 4 cạnh dài bằng nhau và 4 góc vuông.', realObj: 'Chiếc khăn tay, viên gạch hoa' },
    { key: 'circle', name: 'Hình tròn', color: '#ea580c', desc: 'Đường bao cong tròn khép kín, không có góc.', realObj: 'Mặt đồng hồ tròn, chiếc đĩa, bánh xe' },
    { key: 'triangle', name: 'Hình tam giác', color: '#16a34a', desc: 'Có 3 cạnh thẳng và 3 góc.', realObj: 'Cờ lưu niệm, biển báo giao thông' },
    { key: 'rectangle', name: 'Hình chữ nhật', color: '#9333ea', desc: 'Có 2 cạnh dài bằng nhau và 2 cạnh ngắn bằng nhau.', realObj: 'Quyển vở, mặt bàn học, cánh cửa' },
    { key: 'cube', name: 'Khối lập phương', color: '#0284c7', desc: 'Khối 3 chiều có 6 mặt đều là hình vuông bằng nhau.', realObj: 'Con xúc xắc, khối Rubik vuông' },
    { key: 'box3d', name: 'Khối hộp chữ nhật', color: '#d97706', desc: 'Khối 3 chiều có 6 mặt là hình chữ nhật.', realObj: 'Hộp sữa giấy, hộp bút, viên gạch' }
  ];

  const DAYS_OF_WEEK = [
    'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật'
  ];

  const EXAM_LEVELS = [
    { id: 1, range: [1, 100], title: 'Cấp độ 1 (Đề 1 - 100)', subtitle: 'Đếm số, so sánh & Cộng trừ trong phạm vi 10' },
    { id: 2, range: [101, 200], title: 'Cấp độ 2 (Đề 101 - 200)', subtitle: 'Hình học cơ bản & Phép tính phạm vi 20' },
    { id: 3, range: [201, 300], title: 'Cấp độ 3 (Đề 201 - 300)', subtitle: 'Số đến 100: Chục - Đơn vị & Cộng trừ tròn chục' },
    { id: 4, range: [301, 400], title: 'Cấp độ 4 (Đề 301 - 400)', subtitle: 'Cộng trừ không nhớ đến 100, Đồng hồ & Đo độ dài' },
    { id: 5, range: [401, 500], title: 'Cấp độ 5 (Đề 401 - 500)', subtitle: 'Đề tổng hợp học kỳ & Thử thách tư duy Lớp 1' }
  ];

  // Tạo 4 đáp án số không trùng lặp quanh đáp án đúng
  function makeNumericOptions(rng, correct, minVal = 0, maxVal = 100, unit = '') {
    const set = new Set([correct]);
    const deltas = [-3, -2, -1, 1, 2, 3, 4, 10, -10];
    let guard = 0;
    while (set.size < 4 && guard < 60) {
      guard++;
      const d = KidVisuals.pick(rng, deltas);
      const cand = correct + d;
      if (cand >= minVal && cand <= maxVal) {
        set.add(cand);
      } else {
        set.add(KidVisuals.randInt(rng, minVal, Math.max(minVal + 5, Math.min(maxVal, correct + 6))));
      }
    }
    const arr = KidVisuals.shuffle(rng, Array.from(set)).map(v => (unit ? `${v} ${unit}` : String(v)));
    const answerStr = unit ? `${correct} ${unit}` : String(correct);
    return { options: arr, answer: answerStr };
  }

  // Các mẫu câu hỏi sinh đề Toán
  function genCountQuestion(rng, maxCount) {
    const item = KidVisuals.pick(rng, COUNT_ITEMS);
    const count = KidVisuals.randInt(rng, Math.max(1, maxCount - 8), maxCount);
    const { options, answer } = makeNumericOptions(rng, count, 0, Math.max(10, maxCount + 2), item.name);
    return {
      type: 'choice',
      prompt: `Đếm xem trong hình có bao nhiêu ${item.name}?`,
      speakText: `Đếm xem trong hình có bao nhiêu ${item.name}?`,
      visualHtml: KidVisuals.renderTenFrames(count, item.emoji, false),
      options,
      answer,
      explanation: `Đếm lần lượt từng hình ta có tất cả ${count} ${item.name}.`
    };
  }

  function genVisualAddSub10(rng, isAdd) {
    const item = KidVisuals.pick(rng, COUNT_ITEMS);
    let a, b, ans, op;
    if (isAdd) {
      a = KidVisuals.randInt(rng, 1, 6);
      b = KidVisuals.randInt(rng, 1, 10 - a);
      ans = a + b;
      op = '+';
    } else {
      a = KidVisuals.randInt(rng, 3, 10);
      b = KidVisuals.randInt(rng, 1, a - 1);
      ans = a - b;
      op = '-';
    }
    return {
      type: 'numpad',
      prompt: `Tính kết quả phép tính trực quan sau: ${a} ${op} ${b} = ?`,
      speakText: `Tính kết quả phép tính: ${a} ${op === '+' ? 'cộng' : 'trừ'} ${b} bằng bao nhiêu?`,
      visualHtml: KidVisuals.renderOperationVisual(a, b, op, item.emoji),
      answer: String(ans),
      explanation: `${a} ${op} ${b} = ${ans}.`
    };
  }

  function genMissingOperand(rng, maxSum) {
    const isAdd = rng() > 0.45;
    if (isAdd) {
      const total = KidVisuals.randInt(rng, 4, maxSum);
      const known = KidVisuals.randInt(rng, 1, total - 1);
      const missing = total - known;
      const firstMissing = rng() > 0.5;
      const eqText = firstMissing ? `[ ? ] + ${known} = ${total}` : `${known} + [ ? ] = ${total}`;
      const { options, answer } = makeNumericOptions(rng, missing, 0, maxSum);
      return {
        type: 'choice',
        prompt: `Số thích hợp điền vào ô trống là: ${eqText}`,
        speakText: `Số nào điền vào ô trống để ${firstMissing ? 'ô trống cộng ' + known : known + ' cộng ô trống'} bằng ${total}?`,
        visualHtml: `<div class="big-equation-display">${eqText.replace('[ ? ]', '<span style="color:#ea580c">?</span>')}</div>`,
        options,
        answer,
        explanation: `Vì ${known} + ${missing} = ${total} nên số cần điền là ${missing}.`
      };
    } else {
      const a = KidVisuals.randInt(rng, 5, maxSum);
      const b = KidVisuals.randInt(rng, 1, a - 1);
      const diff = a - b;
      const eqText = `${a} - [ ? ] = ${diff}`;
      const { options, answer } = makeNumericOptions(rng, b, 0, maxSum);
      return {
        type: 'choice',
        prompt: `Tìm số thích hợp điền vào dấu chấm hỏi: ${eqText}`,
        speakText: `${a} trừ mấy bằng ${diff}?`,
        visualHtml: `<div class="big-equation-display">${a} - <span style="color:#ea580c">?</span> = ${diff}</div>`,
        options,
        answer,
        explanation: `Vì ${a} - ${b} = ${diff} nên số cần điền là ${b}.`
      };
    }
  }

  function genCompareSign(rng, level) {
    let leftLabel, rightLabel, leftVal, rightVal, visualHtml;
    if (level === 1) {
      leftVal = KidVisuals.randInt(rng, 1, 10);
      rightVal = rng() < 0.25 ? leftVal : KidVisuals.randInt(rng, 1, 10);
      leftLabel = String(leftVal);
      rightLabel = String(rightVal);
      const item = KidVisuals.pick(rng, COUNT_ITEMS);
      visualHtml = `
        <div style="display:flex;align-items:center;justify-content:center;gap:22px;flex-wrap:wrap">
          <div style="text-align:center">
            <div style="font-size:2rem;font-weight:900;color:#1d4ed8">${leftVal}</div>
            <div>${item.emoji.repeat(leftVal)}</div>
          </div>
          <div style="width:58px;height:58px;border-radius:14px;border:3px dashed #f59e0b;display:grid;place-items:center;font-size:1.8rem;font-weight:900;color:#ea580c">?</div>
          <div style="text-align:center">
            <div style="font-size:2rem;font-weight:900;color:#c2410c">${rightVal}</div>
            <div>${item.emoji.repeat(rightVal)}</div>
          </div>
        </div>`;
    } else if (level <= 3) {
      const a = KidVisuals.randInt(rng, 5, 12);
      const b = KidVisuals.randInt(rng, 1, 7);
      leftVal = a + b;
      rightVal = rng() < 0.28 ? leftVal : leftVal + KidVisuals.pick(rng, [-3, -2, -1, 1, 2, 3]);
      rightVal = Math.max(1, rightVal);
      leftLabel = `${a} + ${b}`;
      rightLabel = String(rightVal);
      visualHtml = `<div class="big-equation-display">${leftLabel} <span style="color:#ea580c;padding:0 12px">[ ? ]</span> ${rightLabel}</div>`;
    } else {
      leftVal = KidVisuals.randInt(rng, 15, 95);
      rightVal = rng() < 0.22 ? leftVal : KidVisuals.randInt(rng, 15, 95);
      leftLabel = String(leftVal);
      rightLabel = String(rightVal);
      visualHtml = `<div class="big-equation-display">${leftLabel} <span style="color:#ea580c;padding:0 12px">[ ? ]</span> ${rightLabel}</div>`;
    }

    const ans = leftVal > rightVal ? '>' : leftVal < rightVal ? '<' : '=';
    return {
      type: 'sign',
      prompt: `Chọn dấu thích hợp ( > , < , = ) để điền vào ô trống:`,
      speakText: `Chọn dấu lớn hơn, bé hơn hoặc bằng để so sánh ${leftLabel} và ${rightLabel}.`,
      visualHtml,
      answer: ans,
      explanation: `Ta có ${leftLabel} = ${leftVal}, so sánh với ${rightVal} thì ${leftVal} ${ans} ${rightVal}.`
    };
  }

  function genOrderNumbers(rng, minN, maxN) {
    const asc = rng() > 0.4;
    const set = new Set();
    while (set.size < 4) {
      set.add(KidVisuals.randInt(rng, minN, maxN));
    }
    const sorted = Array.from(set).sort((a, b) => (asc ? a - b : b - a)).map(String);
    const tokens = KidVisuals.shuffle(rng, sorted);
    // Đảm bảo xáo trộn không trùng ngay thứ tự đích
    if (tokens.join(',') === sorted.join(',')) {
      const t = tokens[0];
      tokens[0] = tokens[1];
      tokens[1] = t;
    }
    return {
      type: 'order',
      prompt: `Bấm chọn các số để sắp xếp theo thứ tự ${asc ? 'TỪ BÉ ĐẾN LỚN' : 'TỪ LỚN ĐẾN BÉ'}:`,
      speakText: `Bấm chọn các thẻ số để sắp xếp theo thứ tự ${asc ? 'từ bé đến lớn' : 'từ lớn đến bé'}.`,
      visualHtml: '',
      tokens,
      answerTokens: sorted,
      joinWith: ' ; ',
      explanation: `Thứ tự ${asc ? 'từ bé đến lớn' : 'từ lớn đến bé'} đúng là: ${sorted.join(' ; ')}.`
    };
  }

  function genShapeQuestion(rng) {
    const target = KidVisuals.pick(rng, SHAPES);
    const others = KidVisuals.shuffle(rng, SHAPES.filter(s => s.key !== target.key)).slice(0, 3);
    const options = KidVisuals.shuffle(rng, [target.name, ...others.map(o => o.name)]);
    const askRealObj = rng() > 0.65;
    if (askRealObj) {
      return {
        type: 'choice',
        prompt: `Đồ vật "${target.realObj.split(',')[0]}" có dạng hình gì?`,
        speakText: `Đồ vật ${target.realObj.split(',')[0]} có dạng hình gì?`,
        visualHtml: KidVisuals.renderShapeSVG(target.key, target.color, 130),
        options,
        answer: target.name,
        explanation: `${target.realObj.split(',')[0]} có dạng ${target.name} (${target.desc})`
      };
    }
    return {
      type: 'choice',
      prompt: `Hình bên dưới là hình gì?`,
      speakText: `Hình bên dưới là hình gì?`,
      visualHtml: KidVisuals.renderShapeSVG(target.key, target.color, 140),
      options,
      answer: target.name,
      explanation: `Đây là ${target.name}. ${target.desc}`
    };
  }

  function genBase10Question(rng) {
    const tens = KidVisuals.randInt(rng, 1, 9);
    const ones = KidVisuals.randInt(rng, 0, 9);
    const val = tens * 10 + ones;
    const askMode = rng();
    if (askMode < 0.55) {
      return {
        type: 'numpad',
        prompt: `Hình dưới đây biểu diễn số bao nhiêu? (Gồm thanh chục và ô đơn vị)`,
        speakText: `Hình dưới đây gồm các thanh chục và ô đơn vị biểu diễn số bao nhiêu?`,
        visualHtml: KidVisuals.renderBase10SVG(val),
        answer: String(val),
        explanation: `Có ${tens} thanh chục (${tens * 10}) và ${ones} đơn vị, ghép lại là số ${val} (${numberToVietnamese(val)}).`
      };
    } else {
      const { options, answer } = makeNumericOptions(rng, val, 10, 99);
      return {
        type: 'choice',
        prompt: `Số gồm ${tens} chục và ${ones} đơn vị được viết là:`,
        speakText: `Số gồm ${tens} chục và ${ones} đơn vị được viết là số nào?`,
        visualHtml: `<div style="font-size:1.5rem;font-weight:900;color:#1d4ed8">${tens} chục + ${ones} đơn vị = ?</div>`,
        options,
        answer,
        explanation: `Số gồm ${tens} chục và ${ones} đơn vị viết là ${val}, đọc là "${numberToVietnamese(val)}".`
      };
    }
  }

  function genNoCarryTwoDigit(rng) {
    const isAdd = rng() > 0.45;
    if (isAdd) {
      const t1 = KidVisuals.randInt(rng, 1, 7);
      const u1 = KidVisuals.randInt(rng, 0, 7);
      const t2 = KidVisuals.randInt(rng, 1, 9 - t1);
      const u2 = KidVisuals.randInt(rng, 0, 9 - u1);
      const a = t1 * 10 + u1;
      const b = t2 * 10 + u2;
      const ans = a + b;
      return {
        type: 'numpad',
        prompt: `Đặt tính rồi tính nhẩm (cộng không nhớ): ${a} + ${b} = ?`,
        speakText: `Tính ${a} cộng ${b} bằng bao nhiêu?`,
        visualHtml: `<div class="big-equation-display">${a} + ${b} = <span style="color:#ea580c">?</span></div>`,
        answer: String(ans),
        explanation: `Hàng đơn vị: ${u1} + ${u2} = ${u1 + u2}. Hàng chục: ${t1} + ${t2} = ${t1 + t2}. Kết quả: ${ans}.`
      };
    } else {
      const t1 = KidVisuals.randInt(rng, 3, 9);
      const u1 = KidVisuals.randInt(rng, 2, 9);
      const t2 = KidVisuals.randInt(rng, 1, t1 - 1);
      const u2 = KidVisuals.randInt(rng, 0, u1);
      const a = t1 * 10 + u1;
      const b = t2 * 10 + u2;
      const ans = a - b;
      return {
        type: 'numpad',
        prompt: `Tính kết quả phép trừ không nhớ: ${a} - ${b} = ?`,
        speakText: `Tính ${a} trừ ${b} bằng bao nhiêu?`,
        visualHtml: `<div class="big-equation-display">${a} - ${b} = <span style="color:#ea580c">?</span></div>`,
        answer: String(ans),
        explanation: `Hàng đơn vị: ${u1} - ${u2} = ${u1 - u2}. Hàng chục: ${t1} - ${t2} = ${t1 - t2}. Kết quả: ${ans}.`
      };
    }
  }

  function genClockQuestion(rng) {
    const hour = KidVisuals.randInt(rng, 1, 12);
    const set = new Set([hour]);
    while (set.size < 4) {
      set.add(KidVisuals.randInt(rng, 1, 12));
    }
    const options = KidVisuals.shuffle(rng, Array.from(set)).map(h => `${h} giờ`);
    return {
      type: 'choice',
      prompt: `Đồng hồ dưới đây chỉ mấy giờ?`,
      speakText: `Đồng hồ dưới đây chỉ mấy giờ?`,
      visualHtml: KidVisuals.renderClockSVG(hour, 175),
      options,
      answer: `${hour} giờ`,
      explanation: `Kim dài (kim phút) chỉ đúng số 12, kim ngắn (kim giờ) chỉ số ${hour} nên đồng hồ chỉ ${hour} giờ.`
    };
  }

  function genRulerQuestion(rng) {
    const objs = [
      { name: 'Bút chì', color: '#f59e0b' },
      { name: 'Cục tẩy', color: '#ec4899' },
      { name: 'Băng giấy', color: '#3b82f6' },
      { name: 'Bút sáp', color: '#10b981' }
    ];
    const obj = KidVisuals.pick(rng, objs);
    const cm = KidVisuals.randInt(rng, 3, 9);
    const { options, answer } = makeNumericOptions(rng, cm, 1, 10, 'cm');
    return {
      type: 'choice',
      prompt: `Quan sát thước kẻ và cho biết "${obj.name}" dài bao nhiêu xăng-ti-mét (cm)?`,
      speakText: `Quan sát thước kẻ và cho biết ${obj.name} dài bao nhiêu xăng ti mét?`,
      visualHtml: KidVisuals.renderRulerSVG(cm, obj.name, obj.color),
      options,
      answer,
      explanation: `Một đầu đặt ở vạch số 0, đầu kia thẳng vạch số ${cm} nên ${obj.name} dài ${cm} cm.`
    };
  }

  function genDayOfWeekQuestion(rng) {
    const idx = KidVisuals.randInt(rng, 0, 5);
    const askTomorrow = rng() > 0.45;
    const today = DAYS_OF_WEEK[idx];
    const target = askTomorrow ? DAYS_OF_WEEK[idx + 1] : DAYS_OF_WEEK[(idx + 6) % 7];
    const others = KidVisuals.shuffle(rng, DAYS_OF_WEEK.filter(d => d !== target)).slice(0, 3);
    const options = KidVisuals.shuffle(rng, [target, ...others]);
    const questionText = askTomorrow
      ? `Nếu hôm nay là ${today} thì ngày mai là thứ mấy?`
      : `Nếu hôm nay là ${today} thì hôm qua là ngày nào?`;
    return {
      type: 'choice',
      prompt: questionText,
      speakText: questionText,
      visualHtml: `<div style="font-size:1.5rem;font-weight:900;color:#1e40af;background:#dbeafe;padding:12px 24px;border-radius:16px">📅 Hôm nay: ${today}</div>`,
      options,
      answer: target,
      explanation: ` Hôm nay là ${today} thì ${askTomorrow ? 'ngày mai' : 'hôm qua'} là ${target}.`
    };
  }

  function genWordProblem(rng, level) {
    const names = ['Lan', 'Minh', 'An', 'Hà', 'Nam', 'Bình', 'Mai', 'Khôi'];
    const n1 = KidVisuals.pick(rng, names);
    const item = KidVisuals.pick(rng, COUNT_ITEMS);
    const isAdd = rng() > 0.45;

    let a, b, ans;
    if (level <= 1) {
      if (isAdd) {
        a = KidVisuals.randInt(rng, 2, 6);
        b = KidVisuals.randInt(rng, 1, 10 - a);
        ans = a + b;
      } else {
        a = KidVisuals.randInt(rng, 5, 10);
        b = KidVisuals.randInt(rng, 1, a - 2);
        ans = a - b;
      }
    } else if (level === 2) {
      if (isAdd) {
        a = KidVisuals.randInt(rng, 6, 12);
        b = KidVisuals.randInt(rng, 3, 20 - a);
        ans = a + b;
      } else {
        a = KidVisuals.randInt(rng, 11, 19);
        b = KidVisuals.randInt(rng, 2, 8);
        ans = a - b;
      }
    } else {
      if (isAdd) {
        a = KidVisuals.randInt(rng, 1, 5) * 10 + KidVisuals.randInt(rng, 1, 4);
        b = KidVisuals.randInt(rng, 1, 3) * 10 + KidVisuals.randInt(rng, 1, 5);
        ans = a + b;
      } else {
        a = KidVisuals.randInt(rng, 4, 8) * 10 + KidVisuals.randInt(rng, 5, 9);
        b = KidVisuals.randInt(rng, 1, 3) * 10 + KidVisuals.randInt(rng, 1, 4);
        ans = a - b;
      }
    }

    const story = isAdd
      ? `Bạn ${n1} có ${a} ${item.name}, mẹ cho ${n1} thêm ${b} ${item.name} nữa. Hỏi bạn ${n1} có tất cả bao nhiêu ${item.name}?`
      : `Trên bàn có ${a} ${item.name}, bạn ${n1} đã lấy đi ${b} ${item.name}. Hỏi trên bàn còn lại bao nhiêu ${item.name}?`;

    const { options, answer } = makeNumericOptions(rng, ans, 0, 99, item.name);
    return {
      type: 'choice',
      prompt: story,
      speakText: story,
      visualHtml: `<div style="font-size:2.2rem">${item.emoji} × ${a} ${isAdd ? '➕' : '➖'} ${item.emoji} × ${b}</div>`,
      options,
      answer,
      explanation: `Phép tính đúng: ${a} ${isAdd ? '+' : '-'} ${b} = ${ans} (${item.name}).`
    };
  }

  function genMatchingMath(rng, maxRange) {
    const usedAnswers = new Set();
    const pairs = [];
    let safety = 0;
    while (pairs.length < 4 && safety < 80) {
      safety++;
      const isAdd = rng() > 0.45;
      let a, b, res, expr;
      if (maxRange <= 10) {
        if (isAdd) {
          a = KidVisuals.randInt(rng, 1, 7);
          b = KidVisuals.randInt(rng, 1, 10 - a);
          res = a + b;
          expr = `${a} + ${b}`;
        } else {
          a = KidVisuals.randInt(rng, 3, 10);
          b = KidVisuals.randInt(rng, 1, a - 1);
          res = a - b;
          expr = `${a} - ${b}`;
        }
      } else if (maxRange <= 20) {
        if (isAdd) {
          a = KidVisuals.randInt(rng, 5, 13);
          b = KidVisuals.randInt(rng, 2, 20 - a);
          res = a + b;
          expr = `${a} + ${b}`;
        } else {
          a = KidVisuals.randInt(rng, 11, 20);
          b = KidVisuals.randInt(rng, 2, 9);
          res = a - b;
          expr = `${a} - ${b}`;
        }
      } else {
        a = KidVisuals.randInt(rng, 2, 7) * 10;
        b = KidVisuals.randInt(rng, 1, 2) * 10;
        res = isAdd ? a + b : a - b;
        expr = isAdd ? `${a} + ${b}` : `${a} - ${b}`;
      }
      if (!usedAnswers.has(res)) {
        usedAnswers.add(res);
        pairs.push({ left: expr, right: String(res) });
      }
    }
    return {
      type: 'match',
      prompt: 'Bấm nối mỗi phép tính ở cột bên trái với kết quả đúng ở cột bên phải:',
      speakText: 'Bấm nối mỗi phép tính ở cột bên trái với kết quả đúng ở cột bên phải.',
      pairs,
      rightShuffled: KidVisuals.shuffle(rng, pairs.map(p => p.right)),
      explanation: pairs.map(p => `${p.left} = ${p.right}`).join(' ; ')
    };
  }

  function genNeighborNumber(rng, maxNum) {
    const num = KidVisuals.randInt(rng, 2, maxNum - 1);
    const askAfter = rng() > 0.5;
    const ans = askAfter ? num + 1 : num - 1;
    const { options, answer } = makeNumericOptions(rng, ans, 0, maxNum);
    const label = askAfter ? 'Số liền sau' : 'Số liền trước';
    return {
      type: 'choice',
      prompt: `${label} của số ${num} là số nào?`,
      speakText: `${label} của số ${num} là số nào?`,
      visualHtml: `<div class="big-equation-display">${askAfter ? `${num} ➔ <span style="color:#ea580c">?</span>` : `<span style="color:#ea580c">?</span> ➔ ${num}`}</div>`,
      options,
      answer,
      explanation: `${label} của ${num} là ${num} ${askAfter ? '+ 1' : '- 1'} = ${ans}.`
    };
  }

  // Sinh trọn bộ Đề Toán số examId (1..500), mỗi đề 10 câu đa dạng tương tác
  function getExam(examId) {
    const id = Math.max(1, Math.min(500, Number(examId) || 1));
    const rng = KidVisuals.createPRNG(100000 + id * 7919);
    const levelIndex = Math.min(5, Math.ceil(id / 100));
    const levelMeta = EXAM_LEVELS[levelIndex - 1];
    const questions = [];

    if (levelIndex === 1) {
      // Cấp độ 1 (Đề 1-100): Phạm vi 10
      questions.push(genCountQuestion(rng, 10));
      questions.push(genVisualAddSub10(rng, true));
      questions.push(genVisualAddSub10(rng, false));
      questions.push(genCompareSign(rng, 1));
      questions.push(genMissingOperand(rng, 10));
      questions.push(genOrderNumbers(rng, 0, 10));
      questions.push(genNeighborNumber(rng, 10));
      questions.push(genMatchingMath(rng, 10));
      questions.push(genWordProblem(rng, 1));
      questions.push(genCountQuestion(rng, 9));
    } else if (levelIndex === 2) {
      // Cấp độ 2 (Đề 101-200): Hình học & Phạm vi 20
      questions.push(genCountQuestion(rng, 20));
      questions.push(genShapeQuestion(rng));
      questions.push(genMissingOperand(rng, 20));
      questions.push(genCompareSign(rng, 2));
      questions.push(genShapeQuestion(rng));
      questions.push(genOrderNumbers(rng, 5, 20));
      questions.push(genNeighborNumber(rng, 20));
      questions.push(genMatchingMath(rng, 20));
      questions.push(genWordProblem(rng, 2));
      questions.push(genVisualAddSub10(rng, id % 2 === 0));
    } else if (levelIndex === 3) {
      // Cấp độ 3 (Đề 201-300): Các số đến 100, Chục & Đơn vị
      questions.push(genBase10Question(rng));
      questions.push(genNeighborNumber(rng, 99));
      questions.push(genCompareSign(rng, 4));
      questions.push(genOrderNumbers(rng, 10, 99));
      questions.push(genBase10Question(rng));
      questions.push(genMatchingMath(rng, 90));
      questions.push(genNoCarryTwoDigit(rng));
      questions.push(genShapeQuestion(rng));
      questions.push(genWordProblem(rng, 3));
      questions.push(genMissingOperand(rng, 20));
    } else if (levelIndex === 4) {
      // Cấp độ 4 (Đề 301-400): Cộng trừ không nhớ 100, Đồng hồ, Đo cm, Ngày thứ
      questions.push(genClockQuestion(rng));
      questions.push(genRulerQuestion(rng));
      questions.push(genNoCarryTwoDigit(rng));
      questions.push(genDayOfWeekQuestion(rng));
      questions.push(genNoCarryTwoDigit(rng));
      questions.push(genCompareSign(rng, 4));
      questions.push(genClockQuestion(rng));
      questions.push(genOrderNumbers(rng, 15, 98));
      questions.push(genWordProblem(rng, 4));
      questions.push(genMatchingMath(rng, 90));
    } else {
      // Cấp độ 5 (Đề 401-500): Tổng hợp toàn diện Toán Lớp 1
      questions.push(genCountQuestion(rng, 18));
      questions.push(genBase10Question(rng));
      questions.push(genNoCarryTwoDigit(rng));
      questions.push(genClockQuestion(rng));
      questions.push(genRulerQuestion(rng));
      questions.push(genShapeQuestion(rng));
      questions.push(genCompareSign(rng, 4));
      questions.push(genOrderNumbers(rng, 10, 99));
      questions.push(genMatchingMath(rng, 20));
      questions.push(genWordProblem(rng, 5));
    }

    return {
      id,
      subject: 'math',
      title: `Đề Toán số ${String(id).padStart(3, '0')}`,
      levelTitle: levelMeta.title,
      levelSubtitle: levelMeta.subtitle,
      questions
    };
  }

  return {
    NUMBER_WORDS_0_20,
    numberToVietnamese,
    COUNT_ITEMS,
    SHAPES,
    DAYS_OF_WEEK,
    EXAM_LEVELS,
    getExam
  };
})();
