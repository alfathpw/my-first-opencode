/**
 * PERSONAL DASHBOARD
 * Handles: greeting, date, real-time clock, todo list, progress, daily notes.
 * Data is persisted in localStorage.
 */

(() => {
  'use strict';

  // --------------------------------------------------
  // STORAGE KEYS & STATE
  // --------------------------------------------------
  const STORAGE_KEYS = {
    tasks: 'pd_tasks',
    notes: 'pd_notes'
  };

  /** @type {Array<{id: string, text: string, completed: boolean, createdAt: number}>} */
  let tasks = [];

  // --------------------------------------------------
  // DOM HELPERS
  // --------------------------------------------------
  const $ = (id) => document.getElementById(id);

  const dom = {
    // Header / hero
    currentDate: $('currentDate'),
    greetingText: $('greetingText'),
    footerYear: $('footerYear'),

    // Clock
    clockHours: $('clockHours'),
    clockMinutes: $('clockMinutes'),
    clockSeconds: $('clockSeconds'),
    clockPeriod: $('clockPeriod'),
    clockDay: $('clockDay'),
    clockWeek: $('clockWeek'),

    // Progress
    progressPercent: $('progressPercent'),
    progressBar: $('progressBar'),
    progressFill: $('progressFill'),
    progressMessage: $('progressMessage'),
    statTotal: $('statTotal'),
    statDone: $('statDone'),
    statPending: $('statPending'),

    // Todo
    todoForm: $('todoForm'),
    todoInput: $('todoInput'),
    todoList: $('todoList'),
    todoEmpty: $('todoEmpty'),
    todoCount: $('todoCount'),

    // Notes
    notesInput: $('notesInput'),
    notesStatus: $('notesStatus'),
    notesStatusText: $('notesStatusText'),
    notesMeta: $('notesMeta'),
    clearNotesBtn: $('clearNotesBtn')
  };

  // --------------------------------------------------
  // UTILITIES
  // --------------------------------------------------
  function pad(value) {
    return String(value).padStart(2, '0');
  }

  function getGreeting(hour) {
    if (hour >= 5 && hour < 11) return 'Selamat pagi';
    if (hour >= 11 && hour < 15) return 'Selamat siang';
    if (hour >= 15 && hour < 18) return 'Selamat sore';
    return 'Selamat malam';
  }

  function getPeriodLabel(hour) {
    if (hour >= 5 && hour < 11) return 'Pagi hari, waktu yang bagus untuk memulai.';
    if (hour >= 11 && hour < 15) return 'Siang hari, tetap jaga momentum.';
    if (hour >= 15 && hour < 18) return 'Sore hari, selesaikan yang tersisa.';
    return 'Malam hari, saatnya merapikan hari ini.';
  }

  function formatLongDate(date) {
    return new Intl.DateTimeFormat('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(date);
  }

  function formatWeekday(date) {
    return new Intl.DateTimeFormat('id-ID', { weekday: 'long' }).format(date);
  }

  /**
   * ISO week number (local date based).
   */
  function getWeekNumber(date) {
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNum = d.getUTCDay() || 7; // Monday=1 ... Sunday=7
    d.setUTCDate(d.getUTCDate() + 4 - dayNum); // nearest Thursday
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
  }

  function generateId() {
    return 't_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
  }

  function safeJSONParse(value, fallback) {
    try {
      const parsed = JSON.parse(value);
      return parsed ?? fallback;
    } catch (_) {
      return fallback;
    }
  }

  function debounce(fn, delay) {
    let timer = null;
    return function debounced(...args) {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => fn.apply(this, args), delay);
    };
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  // --------------------------------------------------
  // STORAGE
  // --------------------------------------------------
  function loadTasks() {
    const raw = localStorage.getItem(STORAGE_KEYS.tasks);
    const parsed = safeJSONParse(raw, []);
    if (!Array.isArray(parsed)) return [];

    // Normalize to expected shape to be resilient against bad data.
    return parsed
      .filter((item) => item && typeof item === 'object' && typeof item.text === 'string')
      .map((item) => ({
        id: typeof item.id === 'string' ? item.id : generateId(),
        text: item.text.trim().slice(0, 120),
        completed: Boolean(item.completed),
        createdAt: typeof item.createdAt === 'number' ? item.createdAt : Date.now()
      }))
      .filter((item) => item.text.length > 0);
  }

  function saveTasks() {
    localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(tasks));
  }

  function loadNotes() {
    const raw = localStorage.getItem(STORAGE_KEYS.notes);
    if (typeof raw !== 'string') return '';
    return raw;
  }

  function saveNotes(value) {
    localStorage.setItem(STORAGE_KEYS.notes, value);
  }

  // --------------------------------------------------
  // DATE, GREETING & CLOCK
  // --------------------------------------------------
  let lastDateKey = '';

  function capitalizeFirst(str) {
    if (!str) return str;
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  function updateDateAndGreeting(now) {
    const dateKey = [now.getFullYear(), now.getMonth(), now.getDate()].join('-');
    if (dateKey === lastDateKey) return;
    lastDateKey = dateKey;

    dom.currentDate.textContent = formatLongDate(now);
    dom.clockDay.textContent = capitalizeFirst(formatWeekday(now));
    dom.clockWeek.textContent = String(getWeekNumber(now));
  }

  function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    dom.clockHours.textContent = pad(hours);
    dom.clockMinutes.textContent = pad(minutes);
    dom.clockSeconds.textContent = pad(seconds);
    dom.clockPeriod.textContent = getPeriodLabel(hours);

    // Update greeting in sync with time (in case hour boundary passes).
    dom.greetingText.textContent = getGreeting(hours);

    updateDateAndGreeting(now);
  }

  function startClock() {
    updateClock();
    // Align updates reasonably; 1s interval is sufficient for a digital clock.
    window.setInterval(updateClock, 1000);
  }

  // --------------------------------------------------
  // PROGRESS
  // --------------------------------------------------
  function getProgressMessage(percent, total) {
    if (total === 0) return 'Tambahkan tugas untuk mulai melacak progres.';
    if (percent === 0) return 'Semua tugas masih menunggu. Mulai dari yang paling kecil.';
    if (percent < 50) return 'Awal yang bagus. Teruskan langkahmu.';
    if (percent < 100) return 'Kamu sudah lebih dari setengah jalan. Sedikit lagi!';
    return 'Semua tugas selesai. Kerja yang rapi!';
  }

  function renderProgress() {
    const total = tasks.length;
    const done = tasks.filter((t) => t.completed).length;
    const pending = total - done;
    const percent = total === 0 ? 0 : Math.round((done / total) * 100);

    dom.progressPercent.textContent = percent + '%';
    dom.progressFill.style.width = percent + '%';
    dom.progressBar.setAttribute('aria-valuenow', String(percent));
    dom.progressMessage.textContent = getProgressMessage(percent, total);

    dom.statTotal.textContent = String(total);
    dom.statDone.textContent = String(done);
    dom.statPending.textContent = String(pending);

    dom.todoCount.textContent = total + ' tugas';
  }

  // --------------------------------------------------
  // TODO: RENDER
  // --------------------------------------------------
  function createTodoElement(task, options) {
    const opts = options || {};
    const li = document.createElement('li');
    li.className = 'todo-item' + (task.completed ? ' is-completed' : '') + (opts.animate ? ' is-entering' : '');
    li.dataset.id = task.id;

    // Checkbox wrapper
    const checkWrap = document.createElement('div');
    checkWrap.className = 'todo-item__check';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'todo-item__checkbox';
    checkbox.checked = task.completed;
    checkbox.dataset.action = 'toggle';
    checkbox.setAttribute('aria-label', 'Tandai selesai: ' + task.text);

    checkWrap.appendChild(checkbox);

    // Text
    const text = document.createElement('p');
    text.className = 'todo-item__text';
    text.textContent = task.text;

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'todo-item__delete';
    deleteBtn.dataset.action = 'delete';
    deleteBtn.setAttribute('aria-label', 'Hapus tugas: ' + task.text);
    deleteBtn.title = 'Hapus tugas';
    deleteBtn.innerHTML = [
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">',
      '<path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
      '</svg>'
    ].join('');

    li.appendChild(checkWrap);
    li.appendChild(text);
    li.appendChild(deleteBtn);

    return li;
  }

  function renderTasks() {
    dom.todoList.innerHTML = '';

    if (tasks.length === 0) {
      dom.todoEmpty.classList.add('is-visible');
    } else {
      dom.todoEmpty.classList.remove('is-visible');
      const fragment = document.createDocumentFragment();
      tasks.forEach((task) => {
        fragment.appendChild(createTodoElement(task));
      });
      dom.todoList.appendChild(fragment);
    }

    renderProgress();
  }

  function syncEmptyState() {
    if (tasks.length === 0) {
      dom.todoEmpty.classList.add('is-visible');
    } else {
      dom.todoEmpty.classList.remove('is-visible');
    }
  }

  // --------------------------------------------------
  // TODO: ACTIONS
  // --------------------------------------------------
  function addTask(text) {
    const trimmed = text.trim();
    if (!trimmed) return;

    const task = {
      id: generateId(),
      text: trimmed.slice(0, 120),
      completed: false,
      createdAt: Date.now()
    };

    tasks.unshift(task); // newest on top
    saveTasks();

    // Add with a small enter animation without re-rendering the whole list.
    dom.todoEmpty.classList.remove('is-visible');
    const el = createTodoElement(task, { animate: !prefersReducedMotion() });
    dom.todoList.prepend(el);
    renderProgress();
  }

  function toggleTask(id) {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    task.completed = !task.completed;
    saveTasks();

    const item = dom.todoList.querySelector('[data-id="' + CSS.escape(id) + '"]');
    if (item) {
      item.classList.toggle('is-completed', task.completed);
      const checkbox = item.querySelector('.todo-item__checkbox');
      if (checkbox) checkbox.checked = task.completed;
    }
    renderProgress();
  }

  function removeTaskElement(id) {
    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1) return;

    tasks.splice(index, 1);
    saveTasks();

    const item = dom.todoList.querySelector('[data-id="' + CSS.escape(id) + '"]');
    if (item) {
      if (prefersReducedMotion()) {
        item.remove();
        syncEmptyState();
        renderProgress();
        return;
      }
      item.classList.add('is-leaving');
      let removed = false;
      const finalize = () => {
        if (removed) return;
        removed = true;
        item.remove();
        syncEmptyState();
        renderProgress();
      };
      item.addEventListener('animationend', finalize, { once: true });
      // Fallback in case animationend doesn't fire.
      window.setTimeout(finalize, 260);
    } else {
      renderTasks();
    }
  }

  function handleTodoSubmit(event) {
    event.preventDefault();
    const value = dom.todoInput.value;
    if (!value.trim()) {
      dom.todoInput.focus();
      return;
    }
    addTask(value);
    dom.todoInput.value = '';
    dom.todoInput.focus();
  }

  function handleTodoListClick(event) {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const actionEl = target.closest('[data-action]');
    if (!actionEl) return;

    const item = actionEl.closest('.todo-item');
    if (!item) return;

    const id = item.dataset.id;
    const action = actionEl.getAttribute('data-action');

    if (action === 'delete') {
      removeTaskElement(id);
    }
  }

  function handleTodoListChange(event) {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    if (target.dataset.action !== 'toggle') return;

    const item = target.closest('.todo-item');
    if (!item) return;

    toggleTask(item.dataset.id);
  }

  // --------------------------------------------------
  // NOTES
  // --------------------------------------------------
  function setNotesStatus(state, message) {
    dom.notesStatus.classList.toggle('is-saved', state === 'saved');
    dom.notesStatus.classList.toggle('is-saving', state === 'saving');
    dom.notesStatusText.textContent = message;
  }

  function updateNotesMeta() {
    const length = dom.notesInput.value.length;
    const label = length + ' karakter';
    dom.notesMeta.textContent = label;
  }

  function persistNotes() {
    saveNotes(dom.notesInput.value);
    setNotesStatus('saved', 'Tersimpan');
  }

  const persistNotesDebounced = debounce(() => {
    persistNotes();
  }, 500);

  function handleNotesInput() {
    updateNotesMeta();
    setNotesStatus('saving', 'Menyimpan...');
    persistNotesDebounced();
  }

  function handleClearNotes() {
    const current = dom.notesInput.value;
    if (!current.trim()) {
      dom.notesInput.value = '';
      persistNotes();
      updateNotesMeta();
      dom.notesInput.focus();
      return;
    }

    const confirmed = window.confirm('Bersihkan semua catatan harian? Tindakan ini tidak bisa dibatalkan.');
    if (!confirmed) return;

    dom.notesInput.value = '';
    persistNotes();
    updateNotesMeta();
    dom.notesInput.focus();
  }

  function initNotes() {
    const stored = loadNotes();
    dom.notesInput.value = stored;
    updateNotesMeta();
    setNotesStatus('saved', stored ? 'Tersimpan' : 'Siap ditulis');
  }

  // --------------------------------------------------
  // REVEAL ANIMATION
  // --------------------------------------------------
  function initReveal() {
    const revealEls = Array.from(document.querySelectorAll('.reveal'));
    if (revealEls.length === 0) return;

    if (prefersReducedMotion()) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    // Stagger in on load for a premium entrance.
    requestAnimationFrame(() => {
      revealEls.forEach((el) => {
        el.classList.add('is-visible');
      });
    });
  }

  // --------------------------------------------------
  // INIT
  // --------------------------------------------------
  function bindEvents() {
    dom.todoForm.addEventListener('submit', handleTodoSubmit);
    dom.todoList.addEventListener('click', handleTodoListClick);
    dom.todoList.addEventListener('change', handleTodoListChange);

    dom.notesInput.addEventListener('input', handleNotesInput);
    dom.clearNotesBtn.addEventListener('click', handleClearNotes);

    // Save notes immediately when leaving the page (in case debounce pending).
    window.addEventListener('beforeunload', () => {
      if (dom.notesStatus.classList.contains('is-saving')) {
        saveNotes(dom.notesInput.value);
      }
    });
  }

  function init() {
    // Footer year
    dom.footerYear.textContent = String(new Date().getFullYear());

    // Clock & greeting
    startClock();

    // Tasks
    tasks = loadTasks();
    renderTasks();

    // Notes
    initNotes();

    // Events
    bindEvents();

    // Visual entrance
    initReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
