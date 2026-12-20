/* ==========================================================================
   ÂM THANH VUI NHỘN & ĐỌC GIỌNG NÓI TIẾNG VIỆT CHO HỌC SINH LỚP 1
   ========================================================================== */

window.KidAudio = (function () {
  let soundEnabled = true;
  let audioCtx = null;

  function getCtx() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playTone(freq, duration, type = 'sine', delay = 0, gainVal = 0.14) {
    if (!soundEnabled) return;
    try {
      const ctx = getCtx();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch (e) {
      // Bỏ qua nếu trình duyệt chặn tự phát âm thanh
    }
  }

  function playPop() {
    playTone(580, 0.08, 'sine', 0, 0.12);
  }

  function playCorrect() {
    playTone(523.25, 0.12, 'triangle', 0, 0.16);
    playTone(659.25, 0.12, 'triangle', 0.1, 0.16);
    playTone(783.99, 0.22, 'triangle', 0.2, 0.18);
  }

  function playWrong() {
    playTone(320, 0.15, 'sine', 0, 0.13);
    playTone(250, 0.22, 'sine', 0.14, 0.13);
  }

  function playFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      playTone(n, 0.2, 'triangle', idx * 0.11, 0.18);
    });
  }

  function speakVietnamese(text) {
    if (!soundEnabled) return;
    if (!('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const clean = String(text)
        .replace(/___/g, ' ô trống ')
        .replace(/\.\.\./g, ' chấm chấm ')
        .replace(/\s+/g, ' ')
        .trim();
      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = 'vi-VN';
      utter.rate = 0.92; // Đọc chậm rãi rõ chữ cho bé lớp 1
      utter.pitch = 1.08;
      const voices = window.speechSynthesis.getVoices() || [];
      const viVoice = voices.find(v => v.lang && v.lang.toLowerCase().includes('vi'));
      if (viVoice) utter.voice = viVoice;
      window.speechSynthesis.speak(utter);
    } catch (e) {
      // Bỏ qua lỗi TTS
    }
  }

  function toggleSound() {
    soundEnabled = !soundEnabled;
    if (!soundEnabled && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    return soundEnabled;
  }

  function isEnabled() {
    return soundEnabled;
  }

  return {
    playPop,
    playCorrect,
    playWrong,
    playFanfare,
    speak: speakVietnamese,
    toggleSound,
    isEnabled
  };
})();
