/* ==========================================================================
   THƯ VIỆN HÌNH ẢNH TRỰC QUAN & BỘ SINH NGẪU NHIÊN CỐ ĐỊNH SEED CHO 1000 BỘ ĐỀ
   ========================================================================== */

window.KidVisuals = (function () {
  // Bộ sinh số giả ngẫu nhiên cố định theo seed (Mulberry32)
  // Đảm bảo Đề số 1..500 luôn cố định nội dung mỗi lần học sinh mở lại!
  function createPRNG(seedNum) {
    let a = (seedNum >>> 0) + 0x6D2B79F5;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function randInt(rng, min, max) {
    return Math.floor(rng() * (max - min + 1)) + min;
  }

  function pick(rng, arr) {
    return arr[Math.floor(rng() * arr.length)];
  }

  function shuffle(rng, arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  // Khung 10 (Ten-frame) trực quan chuẩn Toán Lớp 1
  function renderTenFrames(count, emoji = '🍎', interactiveSpeak = false) {
    const framesNeeded = Math.max(1, Math.ceil(count / 10));
    let html = '<div class="ten-frame-wrap" style="justify-content:center">';
    let remaining = count;
    let indexCounter = 1;
    for (let f = 0; f < framesNeeded; f++) {
      html += '<div class="ten-frame">';
      for (let c = 0; c < 10; c++) {
        if (remaining > 0) {
          const n = indexCounter++;
          const clickAttr = interactiveSpeak
            ? `onclick="KidAudio.playPop(); KidAudio.speak('${n}')"`
            : '';
          html += `<div class="ten-cell filled" title="${n}" ${clickAttr}>${emoji}</div>`;
          remaining--;
        } else {
          html += '<div class="ten-cell"></div>';
        }
      }
      html += '</div>';
    }
    html += '</div>';
    return html;
  }

  // Minh họa phép Cộng / phép Trừ bằng đồ vật trực quan
  function renderOperationVisual(a, b, op, emoji = '🍓') {
    if (op === '+') {
      let left = '';
      for (let i = 0; i < a; i++) left += `<span class="cluster-emoji">${emoji}</span>`;
      if (a === 0) left = '<span style="color:#94a3b8;font-weight:800">0</span>';

      let right = '';
      for (let i = 0; i < b; i++) right += `<span class="cluster-emoji">${emoji}</span>`;
      if (b === 0) right = '<span style="color:#94a3b8;font-weight:800">0</span>';

      return `
        <div class="visual-groups-row">
          <div class="item-cluster">${left}</div>
          <span style="font-size:2.2rem;font-weight:900;color:#2563eb">+</span>
          <div class="item-cluster second">${right}</div>
        </div>
      `;
    } else {
      // Phép trừ: hiển thị a đồ vật, gạch chéo b đồ vật cuối
      let items = '';
      for (let i = 0; i < a; i++) {
        const crossed = i >= a - b ? 'crossed' : '';
        items += `<span class="cluster-emoji ${crossed}">${emoji}</span>`;
      }
      if (a === 0) items = '<span style="color:#94a3b8;font-weight:800">0</span>';
      return `
        <div class="visual-groups-row">
          <div class="item-cluster" style="max-width:440px">${items}</div>
        </div>
        <div style="font-size:0.95rem;font-weight:800;color:#64748b">
          Có <b>${a}</b> hình, bớt đi <b>${b}</b> hình
        </div>
      `;
    }
  }

  // Minh họa Thanh Chục & Khối Đơn Vị (Số có 2 chữ số Lớp 1)
  function renderBase10SVG(num) {
    const tens = Math.floor(num / 10);
    const ones = num % 10;

    let rodsHtml = '';
    for (let t = 0; t < tens; t++) {
      let cells = '';
      for (let k = 0; k < 10; k++) {
        cells += `<rect x="2" y="${2 + k * 12}" width="20" height="11" rx="2" fill="#3b82f6" stroke="#1e40af" stroke-width="1.2"/>`;
      }
      rodsHtml += `<svg width="24" height="126" viewBox="0 0 24 126" aria-label="1 chục">${cells}</svg>`;
    }

    let onesHtml = '';
    for (let u = 0; u < ones; u++) {
      onesHtml += `
        <svg width="24" height="24" viewBox="0 0 24 24" aria-label="1 đơn vị">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#fb923c" stroke="#c2410c" stroke-width="1.5"/>
        </svg>`;
    }

    return `
      <div style="display:flex;align-items:flex-end;justify-content:center;gap:22px;flex-wrap:wrap;padding:8px">
        ${tens > 0 ? `<div style="display:flex;gap:6px;align-items:flex-end;background:#eff6ff;padding:10px 14px;border-radius:14px;border:2px solid #bfdbfe">${rodsHtml}</div>` : ''}
        ${ones > 0 ? `<div style="display:grid;grid-template-columns:repeat(5,24px);gap:5px;background:#fff7ed;padding:10px 14px;border-radius:14px;border:2px solid #fed7aa">${onesHtml}</div>` : ''}
      </div>
      <div style="font-size:0.95rem;font-weight:800;color:#475569">
        Thanh xanh = 1 chục (10) • Ô cam = 1 đơn vị
      </div>
    `;
  }

  // Đồng hồ kim tròn xem giờ đúng (1 giờ - 12 giờ) chuẩn Toán Lớp 1
  function renderClockSVG(hour, size = 170) {
    const h = ((hour - 1) % 12) + 1;
    const hourAngle = (h % 12) * 30 - 90;
    const rad = (hourAngle * Math.PI) / 180;
    const hx = 100 + Math.cos(rad) * 42;
    const hy = 100 + Math.sin(rad) * 42;

    let numbersSvg = '';
    for (let n = 1; n <= 12; n++) {
      const a = ((n * 30 - 90) * Math.PI) / 180;
      const nx = 100 + Math.cos(a) * 68;
      const ny = 100 + Math.sin(a) * 68 + 6;
      numbersSvg += `<text x="${nx.toFixed(1)}" y="${ny.toFixed(1)}" text-anchor="middle" font-size="18" font-weight="900" fill="#1e293b">${n}</text>`;
    }

    let ticksSvg = '';
    for (let t = 0; t < 12; t++) {
      const a = ((t * 30) * Math.PI) / 180;
      const x1 = 100 + Math.cos(a) * 82;
      const y1 = 100 + Math.sin(a) * 82;
      const x2 = 100 + Math.cos(a) * 88;
      const y2 = 100 + Math.sin(a) * 88;
      ticksSvg += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/>`;
    }

    return `
      <svg width="${size}" height="${size}" viewBox="0 0 200 200" role="img" aria-label="Đồng hồ chỉ ${h} giờ">
        <circle cx="100" cy="100" r="93" fill="#ffffff" stroke="#3b82f6" stroke-width="8"/>
        <circle cx="100" cy="100" r="86" fill="none" stroke="#dbeafe" stroke-width="3"/>
        ${ticksSvg}
        ${numbersSvg}
        <!-- Kim phút dài màu xanh chỉ số 12 -->
        <line x1="100" y1="100" x2="100" y2="38" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/>
        <!-- Kim giờ ngắn màu đỏ chỉ giờ -->
        <line x1="100" y1="100" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#dc2626" stroke-width="7.5" stroke-linecap="round"/>
        <circle cx="100" cy="100" r="6.5" fill="#1e293b"/>
      </svg>
    `;
  }

  // Hình học phẳng & hình khối Lớp 1
  function renderShapeSVG(shapeKey, color = '#3b82f6', size = 140) {
    switch (shapeKey) {
      case 'square':
        return `
          <svg width="${size}" height="${size}" viewBox="0 0 140 140">
            <rect x="22" y="22" width="96" height="96" rx="6" fill="${color}" fill-opacity="0.22" stroke="${color}" stroke-width="6"/>
          </svg>`;
      case 'circle':
        return `
          <svg width="${size}" height="${size}" viewBox="0 0 140 140">
            <circle cx="70" cy="70" r="50" fill="${color}" fill-opacity="0.22" stroke="${color}" stroke-width="6"/>
          </svg>`;
      case 'triangle':
        return `
          <svg width="${size}" height="${size}" viewBox="0 0 140 140">
            <polygon points="70,18 124,118 16,118" stroke-linejoin="round" fill="${color}" fill-opacity="0.22" stroke="${color}" stroke-width="6"/>
          </svg>`;
      case 'rectangle':
        return `
          <svg width="${size + 36}" height="${size}" viewBox="0 0 180 140">
            <rect x="16" y="34" width="148" height="72" rx="6" fill="${color}" fill-opacity="0.22" stroke="${color}" stroke-width="6"/>
          </svg>`;
      case 'cube':
        return `
          <svg width="${size}" height="${size}" viewBox="0 0 150 150">
            <polygon points="30,52 95,52 95,117 30,117" fill="${color}" fill-opacity="0.3" stroke="${color}" stroke-width="4.5" stroke-linejoin="round"/>
            <polygon points="30,52 56,28 121,28 95,52" fill="${color}" fill-opacity="0.16" stroke="${color}" stroke-width="4.5" stroke-linejoin="round"/>
            <polygon points="95,52 121,28 121,93 95,117" fill="${color}" fill-opacity="0.45" stroke="${color}" stroke-width="4.5" stroke-linejoin="round"/>
          </svg>`;
      case 'box3d':
        return `
          <svg width="${size + 36}" height="${size}" viewBox="0 0 190 150">
            <polygon points="20,56 128,56 128,116 20,116" fill="${color}" fill-opacity="0.3" stroke="${color}" stroke-width="4.5" stroke-linejoin="round"/>
            <polygon points="20,56 50,30 158,30 128,56" fill="${color}" fill-opacity="0.16" stroke="${color}" stroke-width="4.5" stroke-linejoin="round"/>
            <polygon points="128,56 158,30 158,90 128,116" fill="${color}" fill-opacity="0.45" stroke="${color}" stroke-width="4.5" stroke-linejoin="round"/>
          </svg>`;
      default:
        return '';
    }
  }

  // Thước đo độ dài xăng-ti-mét (cm) trực quan
  function renderRulerSVG(cmLen, objectLabel = 'Bút chì', objectColor = '#f59e0b') {
    const maxCm = 10;
    const startX = 28;
    const step = 34;
    const objWidth = cmLen * step;

    let ticks = '';
    for (let i = 0; i <= maxCm; i++) {
      const x = startX + i * step;
      ticks += `
        <line x1="${x}" y1="74" x2="${x}" y2="92" stroke="#334155" stroke-width="2.2"/>
        <text x="${x}" y="112" text-anchor="middle" font-size="15" font-weight="900" fill="#1e293b">${i}</text>
      `;
      if (i < maxCm) {
        const halfX = x + step / 2;
        ticks += `<line x1="${halfX}" y1="74" x2="${halfX}" y2="83" stroke="#64748b" stroke-width="1.5"/>`;
      }
    }

    return `
      <svg width="410" height="132" viewBox="0 0 410 132" style="max-width:100%;height:auto">
        <!-- Vật cần đo đặt từ vạch số 0 -->
        <rect x="${startX}" y="26" width="${objWidth}" height="28" rx="8" fill="${objectColor}" stroke="#b45309" stroke-width="2.5"/>
        <text x="${startX + objWidth / 2}" y="45" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">${objectLabel}</text>
        <line x1="${startX}" y1="54" x2="${startX}" y2="74" stroke="#ef4444" stroke-width="2" stroke-dasharray="4 3"/>
        <line x1="${startX + objWidth}" y1="54" x2="${startX + objWidth}" y2="74" stroke="#ef4444" stroke-width="2" stroke-dasharray="4 3"/>
        <!-- Thước kẻ -->
        <rect x="12" y="74" width="386" height="48" rx="8" fill="#fef9c3" stroke="#eab308" stroke-width="2.5"/>
        ${ticks}
        <text x="385" y="112" text-anchor="end" font-size="12" font-weight="900" fill="#854d0e">cm</text>
      </svg>
    `;
  }

  return {
    createPRNG,
    randInt,
    pick,
    shuffle,
    renderTenFrames,
    renderOperationVisual,
    renderBase10SVG,
    renderClockSVG,
    renderShapeSVG,
    renderRulerSVG
  };
})();
