const HSK1_VOCAB = [
  { id: 1, hanzi: '你好', pinyin: 'nǐ hǎo', meaning: 'xin chào', example: '你好！很高兴认识你。' },
  { id: 2, hanzi: '谢谢', pinyin: 'xiè xie', meaning: 'cảm ơn', example: '谢谢你的帮助。' },
  { id: 3, hanzi: '再见', pinyin: 'zài jiàn', meaning: 'tạm biệt', example: '明天见，再见！' },
  { id: 4, hanzi: '我', pinyin: 'wǒ', meaning: 'tôi', example: '我是学生。' },
  { id: 5, hanzi: '你', pinyin: 'nǐ', meaning: 'bạn', example: '你好吗？' },
  { id: 6, hanzi: '他', pinyin: 'tā', meaning: 'anh ấy', example: '他是老师。' },
  { id: 7, hanzi: '她', pinyin: 'tā', meaning: 'cô ấy', example: '她很忙。' },
  { id: 8, hanzi: '中国', pinyin: 'zhōng guó', meaning: 'Trung Quốc', example: '我想去中国。' },
  { id: 9, hanzi: '越南', pinyin: 'yuè nán', meaning: 'Việt Nam', example: '我来自越南。' },
  { id: 10, hanzi: '学生', pinyin: 'xué shēng', meaning: 'học sinh', example: '我是大学生。' },
];

const SENTENCES = [
  { hanzi: '你好吗？', pinyin: 'nǐ hǎo ma?', vi: 'Bạn khỏe không?' },
  { hanzi: '我很好。', pinyin: 'wǒ hěn hǎo.', vi: 'Tôi khỏe.' },
  { hanzi: '你叫什么名字？', pinyin: 'nǐ jiào shén me míng zi?', vi: 'Bạn tên là gì?' },
  { hanzi: '我叫安。', pinyin: 'wǒ jiào Ān.', vi: 'Tôi tên An.' },
  { hanzi: '我是越南人。', pinyin: 'wǒ shì yuè nán rén.', vi: 'Tôi là người Việt Nam.' },
  { hanzi: '很高兴认识你。', pinyin: 'hěn gāo xìng rèn shi nǐ.', vi: 'Rất vui được gặp bạn.' },
];

const DIALOGUE = [
  { role: 'male', speaker: 'Nam', hanzi: '你好！你叫什么名字？', pinyin: 'nǐ hǎo! nǐ jiào shén me míng zi?', vi: 'Xin chào! Bạn tên là gì?' },
  { role: 'female', speaker: 'Nữ', hanzi: '你好！我叫安。你呢？', pinyin: 'nǐ hǎo! wǒ jiào Ān. nǐ ne?', vi: 'Xin chào! Mình tên An. Còn bạn?' },
  { role: 'male', speaker: 'Nam', hanzi: '我叫明。', pinyin: 'wǒ jiào Míng.', vi: 'Mình tên Minh.' },
  { role: 'female', speaker: 'Nữ', hanzi: '你是中国人吗？', pinyin: 'nǐ shì zhōng guó rén ma?', vi: 'Bạn là người Trung Quốc à?' },
  { role: 'male', speaker: 'Nam', hanzi: '不是，我是越南人。', pinyin: 'bú shì, wǒ shì yuè nán rén.', vi: 'Không, mình là người Việt Nam.' },
  { role: 'female', speaker: 'Nữ', hanzi: '很高兴认识你！', pinyin: 'hěn gāo xìng rèn shi nǐ!', vi: 'Rất vui được gặp bạn!' },
];

const EXERCISES = [
  { q: '“谢谢” nghĩa là gì?', options: ['Xin chào', 'Cảm ơn', 'Tạm biệt', 'Xin lỗi'], answer: 1, explanation: '“谢谢” nghĩa là cảm ơn.' },
  { q: 'Chọn pinyin đúng cho “中国”', options: ['zhōng guó', 'zhōng gǒu', 'zōng guó', 'zhòng guó'], answer: 0, explanation: '“中国” đọc là zhōng guó.' },
  { q: '“我是学生。” nghĩa là gì?', options: ['Tôi là giáo viên', 'Tôi là học sinh', 'Tôi là người Trung Quốc', 'Tôi khỏe'], answer: 1, explanation: '“学生” là học sinh/sinh viên.' },
];

const STORAGE_KEYS = {
  users: 'hsk_master_pro_users_v2',
  currentUser: 'hsk_master_pro_current_user_v2',
  typing: 'hsk_master_pro_typing_v2',
  flash: 'hsk_master_pro_flash_v2',
  history: 'hsk_master_pro_history_v2',
};

const state = {
  currentUser: null,
  authTab: 'login',
  flashIndex: 0,
  vocabIndex: 0,
  sentenceIndex: 0,
  exerciseIndex: 0,
  selectedExercise: null,
  selectedExerciseAnswer: null,
  dialogueTimer: null,
};

const $ = id => document.getElementById(id);
const $$ = sel => Array.from(document.querySelectorAll(sel));

function seedUsers() {
  if (localStorage.getItem(STORAGE_KEYS.users)) return;
  const now = new Date().toISOString();
  localStorage.setItem(STORAGE_KEYS.users, JSON.stringify([
    { username: 'demo', fullName: 'Demo User', password: '123456', role: 'user', createdAt: now, lastAccessAt: now, premium: false, status: 'active' },
    { username: 'admin', fullName: 'Admin HSK', password: 'admin123', role: 'admin', createdAt: now, lastAccessAt: now, premium: true, status: 'active' },
  ]));
}

function getUsers() { return JSON.parse(localStorage.getItem(STORAGE_KEYS.users) || '[]'); }
function saveUsers(users) { localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users)); }
function getStore(key, fallback) { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); }
function setStore(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
function formatDate(val) { return val ? new Date(val).toLocaleString('vi-VN') : '-'; }

function showModal(title, text) {
  $('modalTitle').textContent = title;
  $('modalText').textContent = text;
  $('modal').classList.remove('hidden');
}
function hideModal() { $('modal').classList.add('hidden'); }

function switchScreen(screenId) {
  $$('.screen').forEach(s => s.classList.remove('active'));
  $(screenId).classList.add('active');
}

function showView(id) {
  $$('.view').forEach(v => v.classList.remove('active'));
  $(id).classList.add('active');
  if (id === 'homeView') renderHistory();
}

function setAuthTab(tab) {
  state.authTab = tab;
  $$('[data-auth-tab]').forEach(btn => btn.classList.toggle('active', btn.dataset.authTab === tab));
  $('loginForm').classList.toggle('hidden', tab !== 'login');
  $('registerForm').classList.toggle('hidden', tab !== 'register');
  $('authTitle').textContent = tab === 'login' ? 'Đăng nhập' : 'Đăng ký';
}

function login(username, password) {
  const users = getUsers();
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return false;
  user.lastAccessAt = new Date().toISOString();
  saveUsers(users);
  state.currentUser = user;
  localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(user));
  renderApp();
  return true;
}

function register(fullName, username, password) {
  const users = getUsers();
  if (users.some(u => u.username === username)) return { ok: false, msg: 'Tài khoản đã tồn tại.' };
  const user = { username, fullName, password, role: 'user', premium: false, status: 'active', createdAt: new Date().toISOString(), lastAccessAt: new Date().toISOString() };
  users.push(user);
  saveUsers(users);
  localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(user));
  state.currentUser = user;
  return { ok: true };
}

function logout() {
  localStorage.removeItem(STORAGE_KEYS.currentUser);
  state.currentUser = null;
  switchScreen('authScreen');
}

function getTypingState() { return getStore(STORAGE_KEYS.typing, {}); }
function saveTypingState(obj) { setStore(STORAGE_KEYS.typing, obj); updateGlobalProgress(); }
function getFlashState() { return getStore(STORAGE_KEYS.flash, {}); }
function saveFlashState(obj) { setStore(STORAGE_KEYS.flash, obj); updateGlobalProgress(); }
function getHistory() { return getStore(STORAGE_KEYS.history, []); }
function addHistory(module, action) {
  const items = getHistory();
  items.unshift({ module, action, time: new Date().toLocaleString('vi-VN') });
  setStore(STORAGE_KEYS.history, items.slice(0, 20));
  renderHistory();
  updateGlobalProgress();
}

function renderHistory() {
  const items = getHistory();
  $('historyCount').textContent = items.length;
  $('historyList').innerHTML = items.length ? items.map(item => `
    <div class="history-item"><strong>${item.module}</strong> — ${item.action}<br><span class="muted">${item.time}</span></div>
  `).join('') : '<div class="muted">Chưa có hoạt động nào.</div>';
}

function updateGlobalProgress() {
  const typing = Object.values(getTypingState()).filter(v => v.status === 'correct').length / HSK1_VOCAB.length;
  const flash = Object.keys(getFlashState()).length / HSK1_VOCAB.length;
  const historyCount = Math.min(getHistory().length / 10, 1);
  const percent = Math.round(((typing + flash + historyCount) / 3) * 100);
  $('globalProgressBar').style.width = `${percent}%`;
  $('globalProgressText').textContent = `${percent}% hoàn thành`;
}

function renderLevels() {
  const levels = [
    { code: 'HSK1', title: 'HSK1', free: true },
    { code: 'HSK2', title: 'HSK2', free: false },
    { code: 'HSK3', title: 'HSK3', free: false },
    { code: 'HSK4', title: 'HSK4', free: false },
    { code: 'HSK5', title: 'HSK5', free: false },
    { code: 'HSK6', title: 'HSK6', free: false },
    { code: 'HSK7', title: 'HSK7', free: false },
    { code: 'HSK8', title: 'HSK8', free: false },
    { code: 'HSK9', title: 'HSK9', free: false },
    { code: 'HSKK', title: 'HSKK', free: false },
  ];
  $('levelList').innerHTML = levels.map(level => `
    <button class="level-btn ${level.free ? 'active' : 'locked'}" data-level="${level.code}">
      <strong>${level.title}</strong>
      <small>${level.free ? 'Miễn phí' : 'Premium required'}</small>
    </button>`).join('');
  $$('.level-btn').forEach(btn => btn.addEventListener('click', () => {
    if (btn.dataset.level !== 'HSK1') {
      showModal('Nội dung Premium', 'HSK2 đến HSK9 đang khóa Premium trong bản build thử này.');
      return;
    }
    showView('homeView');
  }));
}

function updateTypingProgress() {
  const stateMap = getTypingState();
  const correct = Object.values(stateMap).filter(v => v.status === 'correct').length;
  const percent = Math.round((correct / HSK1_VOCAB.length) * 100);
  $('typingProgressBar').style.width = `${percent}%`;
  $('typingProgressText').textContent = `${percent}% hoàn thành`;
}

function updateTypingRow(itemId) {
  const row = document.querySelector(`tr[data-row-id="${itemId}"]`);
  const current = getTypingState()[itemId] || { status: 'empty', typedText: '' };
  const label = current.status === 'correct' ? 'Đúng rồi' : current.status === 'wrong' ? 'Học lại đi' : 'Đoán xem';
  const color = current.status === 'correct' ? 'green' : current.status === 'wrong' ? 'red' : 'yellow';
  row.querySelector('.status-badge').textContent = label;
  const light = row.querySelector('.light');
  light.className = `light ${color}`;
}

function renderTyping() {
  const stateMap = getTypingState();
  const showHanzi = $('toggleHanzi').checked;
  const showPinyin = $('togglePinyin').checked;
  $('typingBody').innerHTML = HSK1_VOCAB.map((item, index) => {
    const current = stateMap[item.id] || { status: 'empty', typedText: '' };
    const label = current.status === 'correct' ? 'Đúng rồi' : current.status === 'wrong' ? 'Học lại đi' : 'Đoán xem';
    const color = current.status === 'correct' ? 'green' : current.status === 'wrong' ? 'red' : 'yellow';
    return `
      <tr data-row-id="${item.id}">
        <td>${index + 1}</td>
        <td class="hanzi-cell">${showHanzi ? item.hanzi : '***'}</td>
        <td>${showPinyin ? item.pinyin : '***'}</td>
        <td><input class="typing-input" data-typing-id="${item.id}" value="${current.typedText || ''}" placeholder="Nhập Hán tự" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"></td>
        <td class="status-badge">${label}</td>
        <td><span class="light ${color}"></span></td>
      </tr>`;
  }).join('');

  let lastLogged = {};
  $$('[data-typing-id]').forEach(input => {
    input.addEventListener('input', () => {
      const id = Number(input.dataset.typingId);
      const item = HSK1_VOCAB.find(v => v.id === id);
      const map = getTypingState();
      const value = input.value.trim();
      let status = 'empty';
      if (value) status = value === item.hanzi ? 'correct' : 'wrong';
      map[id] = { typedText: value, status };
      saveTypingState(map);
      updateTypingRow(id);
      updateTypingProgress();
      if (status === 'correct' && !lastLogged[id]) {
        addHistory('Luyện gõ', `Gõ đúng từ “${item.hanzi}”`);
        lastLogged[id] = true;
      }
      if (status !== 'correct') {
        lastLogged[id] = false;
      }
    });
  });

  updateTypingProgress();
}

function renderFlashcard() {
  const item = HSK1_VOCAB[state.flashIndex];
  $('flashHanzi').textContent = item.hanzi;
  $('flashPinyin').textContent = item.pinyin;
  $('flashMeaning').textContent = item.meaning;
  $('flashExample').textContent = item.example;
}

function speak(text) {
  if (!('speechSynthesis' in window)) {
    showModal('Trình duyệt không hỗ trợ audio', 'Thiết bị hiện tại không hỗ trợ speechSynthesis.');
    return;
  }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'zh-CN';
  u.rate = 0.82;
  window.speechSynthesis.speak(u);
}

function renderReaction(type) {
  if (type === 'vocab') {
    const item = HSK1_VOCAB[state.vocabIndex];
    $('vocabMeaning').textContent = item.meaning;
    $('vocabHanzi').textContent = item.hanzi;
    $('vocabPinyin').textContent = item.pinyin;
    $('vocabCountdown').textContent = '3';
    $('vocabAnswer').classList.add('hidden');
  } else {
    const item = SENTENCES[state.sentenceIndex];
    $('sentenceMeaning').textContent = item.vi;
    $('sentenceHanzi').textContent = item.hanzi;
    $('sentencePinyin').textContent = item.pinyin;
    $('sentenceCountdown').textContent = '3';
    $('sentenceAnswer').classList.add('hidden');
  }
}

function startReaction(type) {
  let countdown = 3;
  const countEl = type === 'vocab' ? $('vocabCountdown') : $('sentenceCountdown');
  const answerEl = type === 'vocab' ? $('vocabAnswer') : $('sentenceAnswer');
  renderReaction(type);
  const timer = setInterval(() => {
    countdown -= 1;
    countEl.textContent = String(Math.max(countdown, 0));
    if (countdown <= 0) {
      clearInterval(timer);
      answerEl.classList.remove('hidden');
      if (type === 'vocab') {
        const item = HSK1_VOCAB[state.vocabIndex];
        speak(item.hanzi);
        addHistory('Phản xạ từ vựng', `Xem đáp án từ “${item.hanzi}”`);
      } else {
        const item = SENTENCES[state.sentenceIndex];
        speak(item.hanzi);
        addHistory('Phản xạ câu', `Xem đáp án câu “${item.hanzi}”`);
      }
    }
  }, 1000);
}

function renderDialogue() {
  $('dialogueList').innerHTML = DIALOGUE.map((line, idx) => {
    const highlight = line.hanzi.replace(/你好|越南人|中国人/g, '<span class="highlight-word">$&</span>');
    return `
      <div class="dialogue-line ${line.role}">
        <div class="dialogue-bubble" data-dialogue-index="${idx}">
          <div class="dialogue-speaker">${line.speaker}</div>
          <div class="sentence-hanzi">${highlight}</div>
          <div>${line.pinyin}</div>
          <div class="muted" style="margin-top:8px">${line.vi}</div>
        </div>
      </div>`;
  }).join('');

  $$('[data-dialogue-index]').forEach(node => node.addEventListener('click', () => {
    const line = DIALOGUE[Number(node.dataset.dialogueIndex)];
    speak(line.hanzi);
    addHistory('Hội thoại', `Nghe câu “${line.hanzi}”`);
  }));
}

function autoplayDialogue() {
  window.speechSynthesis.cancel();
  clearTimeout(state.dialogueTimer);
  let idx = 0;
  const playNext = () => {
    if (idx >= DIALOGUE.length) return;
    speak(DIALOGUE[idx].hanzi);
    addHistory('Hội thoại', `Tự động phát “${DIALOGUE[idx].hanzi}”`);
    idx += 1;
    state.dialogueTimer = setTimeout(playNext, 2600);
  };
  playNext();
}

function pickExercise() {
  state.selectedExercise = EXERCISES[state.exerciseIndex % EXERCISES.length];
  state.selectedExerciseAnswer = null;
  $('exerciseQuestion').textContent = state.selectedExercise.q;
  $('exerciseOptions').innerHTML = state.selectedExercise.options.map((opt, i) => `
    <button class="exercise-option" data-option="${i}">${String.fromCharCode(65 + i)}. ${opt}</button>`).join('');
  $('exerciseResult').textContent = '';
  $$('.exercise-option').forEach(btn => btn.addEventListener('click', () => {
    $$('.exercise-option').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    state.selectedExerciseAnswer = Number(btn.dataset.option);
  }));
}

function submitExercise() {
  if (state.selectedExerciseAnswer == null) {
    showModal('Chưa chọn đáp án', 'Bạn hãy chọn một đáp án trước khi nộp bài.');
    return;
  }
  const correct = state.selectedExerciseAnswer === state.selectedExercise.answer;
  $('exerciseResult').textContent = correct
    ? `✅ Chính xác! ${state.selectedExercise.explanation}`
    : `❌ Chưa đúng. ${state.selectedExercise.explanation}`;
  addHistory('Bài tập', `${correct ? 'Làm đúng' : 'Làm sai'} câu “${state.selectedExercise.q}”`);
}

function renderAdmin() {
  const users = getUsers();
  $('adminUserTable').innerHTML = users.map(u => `
    <tr>
      <td>${u.username}</td>
      <td>${u.fullName}</td>
      <td>${u.role}</td>
      <td>${formatDate(u.createdAt)}</td>
      <td>${formatDate(u.lastAccessAt)}</td>
      <td>${u.status || 'active'}</td>
      <td>${u.premium || u.role === 'admin' ? 'Có' : 'Không'}</td>
    </tr>
  `).join('');
}

function renderApp() {
  switchScreen('appScreen');
  $('welcomeText').textContent = `Xin chào, ${state.currentUser.fullName || state.currentUser.username}`;
  $('adminBtn').classList.toggle('hidden', state.currentUser.role !== 'admin');
  renderLevels();
  renderTyping();
  renderFlashcard();
  renderReaction('vocab');
  renderReaction('sentence');
  renderDialogue();
  pickExercise();
  renderHistory();
  updateGlobalProgress();
}

function resetDemo() {
  [STORAGE_KEYS.typing, STORAGE_KEYS.flash, STORAGE_KEYS.history].forEach(k => localStorage.removeItem(k));
  state.flashIndex = 0;
  state.vocabIndex = 0;
  state.sentenceIndex = 0;
  state.exerciseIndex = 0;
  renderApp();
  addHistory('Hệ thống', 'Reset demo thành công');
}

function initSession() {
  seedUsers();
  const current = JSON.parse(localStorage.getItem(STORAGE_KEYS.currentUser) || 'null');
  if (current) {
    state.currentUser = current;
    renderApp();
  } else {
    switchScreen('authScreen');
  }
}

function bindEvents() {
  $$('[data-auth-tab]').forEach(btn => btn.addEventListener('click', () => setAuthTab(btn.dataset.authTab)));

  $('loginForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const username = String(fd.get('username') || '').trim();
    const password = String(fd.get('password') || '').trim();
    if (!login(username, password)) showModal('Đăng nhập thất bại', 'Sai tài khoản hoặc mật khẩu.');
  });

  $('registerForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const result = register(String(fd.get('fullName') || '').trim(), String(fd.get('username') || '').trim(), String(fd.get('password') || '').trim());
    if (!result.ok) return showModal('Không thể đăng ký', result.msg);
    addHistory('Tài khoản', 'Đăng ký tài khoản mới');
    renderApp();
  });

  $('forgotBtn').addEventListener('click', () => showModal('Quên mật khẩu', 'Hệ thống không hỗ trợ tự khôi phục mật khẩu. Vui lòng liên hệ Admin để được cấp lại mật khẩu mới.'));
  $('modalClose').addEventListener('click', hideModal);
  $('logoutBtn').addEventListener('click', logout);
  $('adminBtn').addEventListener('click', () => { renderAdmin(); switchScreen('adminScreen'); });
  $('backAppBtn').addEventListener('click', () => switchScreen('appScreen'));
  $('resetDemoBtn').addEventListener('click', resetDemo);

  $$('.menu-card').forEach(btn => btn.addEventListener('click', () => showView(btn.dataset.view)));
  $$('.back-btn').forEach(btn => btn.addEventListener('click', () => showView('homeView')));

  $('toggleHanzi').addEventListener('change', renderTyping);
  $('togglePinyin').addEventListener('change', renderTyping);
  $('resetTypingBtn').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEYS.typing);
    renderTyping();
    updateGlobalProgress();
    addHistory('Luyện gõ', 'Reset ô luyện gõ');
  });

  $('prevFlashcard').addEventListener('click', () => { state.flashIndex = (state.flashIndex - 1 + HSK1_VOCAB.length) % HSK1_VOCAB.length; renderFlashcard(); });
  $('nextFlashcard').addEventListener('click', () => { state.flashIndex = (state.flashIndex + 1) % HSK1_VOCAB.length; renderFlashcard(); });
  $('markRemembered').addEventListener('click', () => {
    const map = getFlashState();
    map[HSK1_VOCAB[state.flashIndex].id] = 'remembered';
    saveFlashState(map);
    addHistory('Flashcard', `Đánh dấu đã nhớ “${HSK1_VOCAB[state.flashIndex].hanzi}”`);
    state.flashIndex = (state.flashIndex + 1) % HSK1_VOCAB.length;
    renderFlashcard();
  });
  $('markReview').addEventListener('click', () => {
    const map = getFlashState();
    map[HSK1_VOCAB[state.flashIndex].id] = 'review_later';
    saveFlashState(map);
    addHistory('Flashcard', `Đánh dấu học lại “${HSK1_VOCAB[state.flashIndex].hanzi}”`);
    state.flashIndex = (state.flashIndex + 1) % HSK1_VOCAB.length;
    renderFlashcard();
  });
  $('speakFlashcard').addEventListener('click', () => speak(HSK1_VOCAB[state.flashIndex].hanzi));

  $('startVocabReaction').addEventListener('click', () => startReaction('vocab'));
  $('nextVocabReaction').addEventListener('click', () => { state.vocabIndex = (state.vocabIndex + 1) % HSK1_VOCAB.length; renderReaction('vocab'); });
  $('speakVocabReaction').addEventListener('click', () => speak(HSK1_VOCAB[state.vocabIndex].hanzi));

  $('startSentenceReaction').addEventListener('click', () => startReaction('sentence'));
  $('nextSentenceReaction').addEventListener('click', () => { state.sentenceIndex = (state.sentenceIndex + 1) % SENTENCES.length; renderReaction('sentence'); });
  $('speakSentenceReaction').addEventListener('click', () => speak(SENTENCES[state.sentenceIndex].hanzi));

  $('autoplayDialogue').addEventListener('click', autoplayDialogue);
  $('stopDialogue').addEventListener('click', () => { window.speechSynthesis.cancel(); clearTimeout(state.dialogueTimer); });

  $('submitExercise').addEventListener('click', submitExercise);
  $('nextExercise').addEventListener('click', () => { state.exerciseIndex += 1; pickExercise(); });
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(() => {}));
  }
}

bindEvents();
initSession();
registerServiceWorker();
