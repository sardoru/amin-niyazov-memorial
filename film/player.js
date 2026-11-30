(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const root = document.documentElement;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} }
  };

  // ===== Film Editions =====
  const FILMS = {
    en: {
      code: 'en',
      name: 'English',
      durShort: '22 min',
      title: 'The First Secretary',
      pageTitle: 'The First Secretary — Documentary Film (English) · Aminjan Niyazov Memorial',
      sub: 'A documentary film on the life of Aminjan Irmatovich Niyazov (1903–1973), from the Fergana Valley to the leadership of Soviet Uzbekistan and the years that followed.',
      src: 'https://wyt9qatye4avalcj.public.blob.vercel-storage.com/films/the-first-secretary-en-2026-11-13.mp4',
      poster: '/film/poster-en.jpg',
      vtt: '/film/the-first-secretary-en.vtt',
      transcript: '/film/transcript-en.json',
      srclang: 'en',
      label: 'English',
      path: '/film/en/'
    },
    ru: {
      code: 'ru',
      name: 'Русский',
      durShort: '20 мин',
      title: 'Первый секретарь',
      pageTitle: 'Первый секретарь — Документальный фильм (Русский) · Мемориал Аминджана Ниязова',
      sub: 'Документальный фильм о жизни Аминджана Ирматовича Ниязова (1903–1973) — от Ферганской долины до руководства Советским Узбекистаном и последующих лет.',
      src: 'https://wyt9qatye4avalcj.public.blob.vercel-storage.com/films/the-first-secretary-ru-2026-11-13.mp4',
      poster: '/film/poster-ru.jpg',
      vtt: '/film/the-first-secretary-ru.vtt',
      transcript: '/film/transcript-ru.json',
      srclang: 'ru',
      label: 'Русский',
      path: '/film/ru/'
    },
    uz: {
      code: 'uz',
      name: 'Oʻzbekcha',
      durShort: '23 daqiqa',
      title: 'Birinchi kotib',
      pageTitle: 'Birinchi kotib — Hujjatli film (Oʻzbekcha) · Aminjon Niyozov xotira sayti',
      sub: 'Aminjon Ermatovich Niyozovning hayoti (1903–1973) haqida hujjatli film — Fargʻona vodiysidan Sovet Oʻzbekistoniga rahbarlik qilgan yillargacha va undan keyingi davr.',
      src: 'https://wyt9qatye4avalcj.public.blob.vercel-storage.com/films/the-first-secretary-uz-2026-11-17.mp4',
      poster: '/film/poster-uz.jpg',
      vtt: '/film/the-first-secretary-uz.vtt',
      transcript: '/film/transcript-uz.json',
      srclang: 'uz',
      label: 'Oʻzbekcha',
      path: '/film/uz/'
    }
  };

  // ===== UI Strings (EN / RU / UZ) =====
  const STR = {
    en: {
      back: 'Aminjan Niyazov Memorial',
      backBio: 'Read the full biography',
      copyLink: 'Copy link',
      copyAt: 'Copy at',
      share: 'Share',
      copied: 'Link copied',
      copiedAt: 'Timestamped link copied',
      copiedChapter: 'Chapter link copied',
      chapters: 'Chapters',
      chaptersCount: n => `${n} chapters`,
      transcript: 'Transcript',
      followOn: 'Following',
      followOff: 'Follow',
      resumeFollow: 'Resume following',
      searchPlaceholder: 'Search transcript…',
      txHint: 'Click any word to jump to that moment in the film.',
      creditsNote: 'End credits & archival sources (instrumental music).',
      loading: 'Loading synchronized transcript…',
      loadError: 'Could not load transcript. Try reloading the page.',
      prevCh: 'Previous chapter',
      nextCh: 'Next chapter',
      theater: 'Theater view',
      split: 'Split view',
      play: 'Play the film',
      theme: 'Switch between light and dark theme',
      copyChapterTitle: 'Copy link to this chapter',
      dedication: 'A family memorial dedicated to Aminjan Irmatovich Niyazov (1903–1973).'
    },
    ru: {
      back: 'Мемориал А. И. Ниязова',
      backBio: 'Читать полную биографию',
      copyLink: 'Копировать ссылку',
      copyAt: 'С момента',
      share: 'Поделиться',
      copied: 'Ссылка скопирована',
      copiedAt: 'Ссылка с таймкодом скопирована',
      copiedChapter: 'Ссылка на главу скопирована',
      chapters: 'Главы',
      chaptersCount: n => `${n} глав`,
      transcript: 'Стенограмма',
      followOn: 'Следить',
      followOff: 'Следить',
      resumeFollow: 'Вернуться к текущему слову',
      searchPlaceholder: 'Поиск по тексту…',
      txHint: 'Нажмите на любое слово, чтобы перейти к этому моменту фильма.',
      creditsNote: 'Финальные титры и архивные источники (инструментальная музыка).',
      loading: 'Загрузка синхронизированной стенограммы…',
      loadError: 'Не удалось загрузить стенограмму. Попробуйте обновить страницу.',
      prevCh: 'Предыдущая глава',
      nextCh: 'Следующая глава',
      theater: 'Кинотеатр',
      split: 'С текстом рядом',
      play: 'Смотреть фильм',
      theme: 'Переключить светлую и тёмную тему',
      copyChapterTitle: 'Скопировать ссылку на эту главу',
      dedication: 'Семейный мемориал, посвящённый Аминджану Ирматовичу Ниязову (1903–1973).'
    },
    uz: {
      back: 'Aminjon Niyozov xotirasi',
      backBio: 'Toʻliq tarjimayi holni oʻqish',
      copyLink: 'Havolani nusxalash',
      copyAt: 'Shu daqiqadan',
      share: 'Ulashish',
      copied: 'Havola nusxalandi',
      copiedAt: 'Vaqt belgisili havola nusxalandi',
      copiedChapter: 'Bob havolasi nusxalandi',
      chapters: 'Boblar',
      chaptersCount: n => `${n} bob`,
      transcript: 'Matn (transkript)',
      followOn: 'Kuzatish',
      followOff: 'Kuzatish',
      resumeFollow: 'Hozirgi soʻzga qaytish',
      searchPlaceholder: 'Matndan qidirish…',
      txHint: 'Filmning aynan shu joyiga oʻtish uchun istalgan soʻzni bosing.',
      creditsNote: 'Yakuniy titrlar va arxiv manbalari (cholgʻu musiqasi).',
      loading: 'Sinxron matn yuklanmoqda…',
      loadError: 'Matnni yuklab boʻlmadi. Sahifani yangilab koʻring.',
      prevCh: 'Oldingi bob',
      nextCh: 'Keyingi bob',
      theater: 'Kino koʻrinishi',
      split: 'Yonma-yon',
      play: 'Filmni koʻrish',
      theme: 'Yorugʻ va qorongʻi mavzuni almashtirish',
      copyChapterTitle: 'Ushbu bob havolasini nusxalash',
      dedication: 'Aminjon Ermatovich Niyozov (1903–1973) xotirasiga bagʻishlangan oilaviy sayt.'
    }
  };

  // ===== Helpers =====
  function fmtTime(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    const mm = h > 0 ? String(m).padStart(2, '0') : String(m).padStart(2, '0');
    const ss = String(s).padStart(2, '0');
    return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
  }

  function parseTimestamp(raw) {
    if (!raw) return null;
    const s = String(raw).trim().toLowerCase();
    if (/^\d+(\.\d+)?$/.test(s)) return parseFloat(s);
    const hms = s.match(/^(?:(\d+):)?(\d{1,2}):(\d{1,2})$/);
    if (hms) {
      return (parseInt(hms[1] || '0', 10) * 3600) + (parseInt(hms[2], 10) * 60) + parseInt(hms[3], 10);
    }
    const units = s.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/);
    if (units && (units[1] || units[2] || units[3])) {
      return (parseInt(units[1] || '0', 10) * 3600) + (parseInt(units[2] || '0', 10) * 60) + parseInt(units[3] || '0', 10);
    }
    return null;
  }

  function normalizeSearch(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[ʻʼ'‘’`]/g, '')
      .replace(/ё/g, 'е');
  }

  function buildShareUrl(code, timestampSec) {
    const base = `${location.origin}${FILMS[code].path}`;
    if (typeof timestampSec === 'number' && timestampSec >= 1) {
      return `${base}?t=${Math.floor(timestampSec)}`;
    }
    return base;
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {}
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch {}
    ta.remove();
    return ok;
  }

  // ===== Theme =====
  const themeMeta = $('meta[name="theme-color"]');
  function setTheme(t) {
    root.setAttribute('data-theme', t);
    store.set('theme', t);
    if (themeMeta) themeMeta.setAttribute('content', t === 'light' ? '#F6F4EF' : '#0D1222');
  }
  const initTheme = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  setTheme(initTheme);
  $$('[data-theme-toggle]').forEach(b =>
    b.addEventListener('click', () => setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'))
  );

  // ===== State =====
  const state = {
    lang: 'en',
    data: null,
    words: [],           // [{ el, pEl, chIdx, s, e, norm }]
    paragraphs: [],      // [{ el, chIdx, start, end, firstWord, lastWord }]
    chapterEls: [],      // sidebar/grid chapter rows
    segEls: [],          // scrubber segments
    activeWordIdx: -1,
    pastFrontier: -1,
    activeParaEl: null,
    activeChIdx: -1,
    follow: true,
    userScrolledAway: false,
    programmaticScrollUntil: 0,
    rafId: 0,
    pendingSeek: null,
    pendingAutoplay: false,
    pendingChapterId: null,
    searchMatches: [],   // array of arrays of word indices
    searchCursor: -1,
    loadSeq: 0,
    toastTimer: 0
  };

  // ===== DOM Refs =====
  const els = {
    studio: $('#studio'),
    video: $('#filmVideo'),
    videoShell: $('#videoShell'),
    playBtn: $('#filmPlay'),
    title: $('#filmTitle'),
    sub: $('#filmSub'),
    backLink: $('#backLink'),
    backLabel: $('#backLabel'),
    footerBackLink: $('#footerBackLink'),
    footerDedication: $('#footerDedication'),
    langPills: $$('.film-lang-pill'),
    topCopyBtn: $('#topCopyBtn'),
    shareUrlInput: $('#shareUrlInput'),
    copyLinkBtn: $('#copyLinkBtn'),
    copyAtBtn: $('#copyAtBtn'),
    copyAtTime: $('#copyAtTime'),
    nativeShareBtn: $('#nativeShareBtn'),
    nowTime: $('#nowTime'),
    nowTitle: $('#nowTitle'),
    prevChBtn: $('#prevChBtn'),
    nextChBtn: $('#nextChBtn'),
    theaterBtn: $('#theaterBtn'),
    chapterTrack: $('#chapterTrack'),
    chTooltip: $('#chTooltip'),
    chaptersCard: $('#chaptersCard'),
    chaptersHeading: $('#chaptersHeading'),
    chaptersCount: $('#chaptersCount'),
    chaptersList: $('#chaptersList'),
    transcriptCol: $('#transcriptCol'),
    txHeading: $('#txHeading'),
    followBtn: $('#followBtn'),
    followLabel: $('#followLabel'),
    txSearch: $('#txSearch'),
    txSearchClear: $('#txSearchClear'),
    txSearchNav: $('#txSearchNav'),
    txSearchCount: $('#txSearchCount'),
    txSearchPrev: $('#txSearchPrev'),
    txSearchNext: $('#txSearchNext'),
    txBody: $('#txBody'),
    txResume: $('#txResume'),
    txResumeLabel: $('#txResumeLabel'),
    mobileTabs: $$('.mobile-tab'),
    toast: $('#toast'),
    toastMsg: $('#toastMsg'),
    canonical: $('link[rel="canonical"]')
  };

  if (els.video && els.playBtn) {
    els.video.controls = false;
    els.playBtn.hidden = false;
  }

  if (navigator.share && els.nativeShareBtn) {
    els.nativeShareBtn.hidden = false;
  }

  // ===== Toast =====
  function showToast(msg) {
    if (!els.toast || !els.toastMsg) return;
    els.toastMsg.textContent = msg;
    els.toast.classList.add('visible');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => els.toast.classList.remove('visible'), 2200);
  }

  function flashButton(btn) {
    if (!btn) return;
    btn.classList.add('is-copied');
    setTimeout(() => btn.classList.remove('is-copied'), 1500);
  }

  // ===== UI Language Copy Update =====
  function applyUiCopy(code) {
    const f = FILMS[code];
    const s = STR[code] || STR.en;
    root.lang = code;
    root.setAttribute('data-lang', code);
    document.title = f.pageTitle;
    if (els.canonical) els.canonical.href = `https://www.amin-niyazov.com${f.path}`;

    els.title.textContent = f.title;
    els.sub.textContent = f.sub;
    els.backLabel.textContent = s.back;
    els.backLink.href = code === 'en' ? '/' : `/?lang=${code}`;
    if (els.footerBackLink) {
      els.footerBackLink.textContent = s.backBio;
      els.footerBackLink.href = code === 'en' ? '/' : `/?lang=${code}`;
    }
    if (els.footerDedication) els.footerDedication.textContent = s.dedication;

    els.topCopyBtn.querySelector('.lbl').textContent = s.copyLink;
    els.topCopyBtn.setAttribute('aria-label', s.copyLink);
    els.copyLinkBtn.querySelector('.lbl').textContent = s.copyLink;
    els.copyAtBtn.querySelector('.lbl').textContent = s.copyAt;
    if (els.nativeShareBtn) els.nativeShareBtn.querySelector('.lbl').textContent = s.share;

    els.chaptersHeading.textContent = s.chapters;
    els.txHeading.textContent = s.transcript;
    els.txSearch.placeholder = s.searchPlaceholder;
    els.txSearch.setAttribute('aria-label', s.searchPlaceholder);
    els.txResumeLabel.textContent = s.resumeFollow;
    els.prevChBtn.setAttribute('aria-label', s.prevCh);
    els.prevChBtn.title = s.prevCh;
    els.nextChBtn.setAttribute('aria-label', s.nextCh);
    els.nextChBtn.title = s.nextCh;
    els.playBtn.setAttribute('aria-label', s.play);
    $$('[data-theme-toggle]').forEach(b => b.setAttribute('aria-label', s.theme));
    updateFollowUi();
    updateTheaterUi();

    els.mobileTabs.forEach(tab => {
      if (tab.dataset.tab === 'transcript') tab.textContent = s.transcript;
      if (tab.dataset.tab === 'chapters') tab.textContent = s.chapters;
    });

    els.langPills.forEach(pill => {
      const on = pill.dataset.lang === code;
      pill.classList.toggle('active', on);
      pill.setAttribute('aria-current', on ? 'page' : 'false');
    });

    $$('.colophon-links a[data-lang]').forEach(a => {
      a.classList.toggle('is-cur', a.dataset.lang === code);
    });

    els.shareUrlInput.value = buildShareUrl(code);
  }

  function updateFollowUi() {
    const s = STR[state.lang] || STR.en;
    const on = state.follow && !state.userScrolledAway;
    els.followBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    els.followLabel.textContent = on ? s.followOn : s.followOff;
    els.txResume.classList.toggle('visible', state.userScrolledAway && state.activeWordIdx >= 0);
  }

  function updateTheaterUi() {
    if (!els.theaterBtn) return;
    const s = STR[state.lang] || STR.en;
    const on = els.studio.classList.contains('is-theater');
    els.theaterBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    els.theaterBtn.querySelector('.lbl').textContent = on ? s.split : s.theater;
  }

  // ===== Load Film & Transcript =====
  async function loadLanguage(code, opts = {}) {
    if (!FILMS[code]) code = 'en';
    const seq = ++state.loadSeq;
    const prevChapterIdx = state.activeChIdx;
    const wasPlaying = els.video && !els.video.paused && !els.video.ended;
    const hadStarted = els.video && els.video.currentTime > 1.5;

    state.lang = code;
    state.data = null;
    state.words = [];
    state.paragraphs = [];
    state.chapterEls = [];
    state.segEls = [];
    state.activeWordIdx = -1;
    state.pastFrontier = -1;
    state.activeParaEl = null;
    state.activeChIdx = -1;
    state.userScrolledAway = false;
    clearSearch(true);

    applyUiCopy(code);

    if (opts.pushUrl) {
      const targetUrl = FILMS[code].path;
      if (location.pathname !== targetUrl || location.search) {
        history.pushState({ lang: code }, '', targetUrl);
      }
    }

    // Swap video source, poster, and VTT track
    const f = FILMS[code];
    els.video.pause();
    stopRaf();
    els.video.querySelectorAll('source,track').forEach(n => n.remove());
    const srcEl = document.createElement('source');
    srcEl.src = f.src;
    srcEl.type = 'video/mp4';
    els.video.appendChild(srcEl);
    const trEl = document.createElement('track');
    trEl.kind = 'subtitles';
    trEl.src = f.vtt;
    trEl.srclang = f.srclang;
    trEl.label = f.label;
    els.video.appendChild(trEl);
    els.video.poster = f.poster;
    els.video.load();
    els.videoShell.classList.remove('is-playing');
    els.video.controls = false;

    const s = STR[code] || STR.en;
    els.txBody.innerHTML = `<div class="tx-loading">${s.loading}</div>`;
    els.chaptersList.innerHTML = '';
    els.chapterTrack.querySelectorAll('.ch-seg').forEach(n => n.remove());

    try {
      const res = await fetch(f.transcript);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (seq !== state.loadSeq) return; // superseded by newer language switch

      state.data = data;
      renderChapters(data);
      renderTranscript(data);

      // Determine initial seek position: explicit deep link > preserve chapter when switching > 0
      let seekTo = null;
      if (typeof opts.seekTo === 'number' && !Number.isNaN(opts.seekTo)) {
        seekTo = opts.seekTo;
      } else if (opts.chapterId) {
        const ch = data.chapters.find(c => c.id === opts.chapterId);
        if (ch) seekTo = ch.start;
      } else if (opts.preserveChapter && hadStarted && prevChapterIdx > 0 && data.chapters[prevChapterIdx]) {
        seekTo = data.chapters[prevChapterIdx].start;
      }

      if (seekTo !== null && seekTo > 0) {
        const clamped = Math.min(Math.max(0, seekTo), Math.max(0, data.duration - 1));
        state.pendingSeek = clamped;
        state.pendingAutoplay = wasPlaying;
        if (els.video.readyState >= 1) {
          applyPendingSeek();
        }
        // Immediately preview UI at target timestamp even before metadata finishes
        syncUiToTime(clamped, { forceScroll: true, instantScroll: true });
      } else {
        state.pendingSeek = null;
        state.pendingAutoplay = false;
        syncUiToTime(0, { forceScroll: false });
      }
    } catch (err) {
      if (seq !== state.loadSeq) return;
      els.txBody.innerHTML = `<div class="tx-loading">${s.loadError}</div>`;
    }
  }

  function applyPendingSeek() {
    if (state.pendingSeek === null) return;
    const t = state.pendingSeek;
    const autoplay = state.pendingAutoplay;
    state.pendingSeek = null;
    state.pendingAutoplay = false;
    try {
      els.video.currentTime = t;
    } catch {}
    els.video.controls = true;
    els.videoShell.classList.add('is-playing');
    if (autoplay) {
      const p = els.video.play();
      if (p && p.catch) p.catch(() => {});
    }
  }

  // ===== Render Chapters (Scrubber + Clickable List) =====
  function renderChapters(data) {
    const s = STR[state.lang] || STR.en;
    const totalDur = Math.max(1, data.duration);
    els.chaptersCount.textContent = s.chaptersCount(data.chapters.length);

    // 1. Segmented proportional scrubber bar
    const trackFrag = document.createDocumentFragment();
    state.segEls = [];
    data.chapters.forEach((ch, idx) => {
      const dur = Math.max(1, ch.end - ch.start);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ch-seg';
      btn.style.flexGrow = String(dur / totalDur);
      btn.setAttribute('aria-label', `${fmtTime(ch.start)} — ${ch.title}`);
      const fill = document.createElement('span');
      fill.className = 'ch-seg-fill';
      btn.appendChild(fill);

      btn.addEventListener('pointermove', e => {
        const rect = btn.getBoundingClientRect();
        const trackRect = els.chapterTrack.getBoundingClientRect();
        const frac = Math.min(1, Math.max(0, (e.clientX - rect.left) / Math.max(1, rect.width)));
        const hoverSec = ch.start + frac * (ch.end - ch.start);
        els.chTooltip.innerHTML = `<b>${fmtTime(hoverSec)}</b>${escapeHtml(ch.title)}`;
        const x = Math.min(trackRect.width - 70, Math.max(70, e.clientX - trackRect.left));
        els.chTooltip.style.left = `${x}px`;
        els.chTooltip.classList.add('visible');
      });
      btn.addEventListener('pointerleave', () => els.chTooltip.classList.remove('visible'));
      btn.addEventListener('click', e => {
        const rect = btn.getBoundingClientRect();
        const frac = e.detail === 0 ? 0 : Math.min(1, Math.max(0, (e.clientX - rect.left) / Math.max(1, rect.width)));
        // If user clicks near start of segment (<18%) or via keyboard, snap cleanly to chapter start
        const target = frac < 0.18 ? ch.start : (ch.start + frac * (ch.end - ch.start));
        seekAndPlay(target, { snapTranscript: true });
      });

      state.segEls.push({ btn, fill, ch });
      trackFrag.appendChild(btn);
    });
    els.chapterTrack.appendChild(trackFrag);

    // 2. Clickable chapters list
    const listFrag = document.createDocumentFragment();
    state.chapterEls = [];
    data.chapters.forEach((ch, idx) => {
      const li = document.createElement('li');
      li.className = 'ch-item';
      li.dataset.ch = String(idx);

      const jump = document.createElement('button');
      jump.type = 'button';
      jump.className = 'ch-jump';
      jump.innerHTML = `<span class="ch-ts">${fmtTime(ch.start)}</span><span class="ch-name">${escapeHtml(ch.title)}</span>`;
      jump.addEventListener('click', () => {
        seekAndPlay(ch.start, { snapTranscript: true });
        if (window.innerWidth <= 1099) setMobileTab('transcript');
      });

      const cp = document.createElement('button');
      cp.type = 'button';
      cp.className = 'ch-copy';
      cp.setAttribute('aria-label', `${s.copyChapterTitle}: ${ch.title}`);
      cp.title = s.copyChapterTitle;
      cp.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`;
      cp.addEventListener('click', async e => {
        e.stopPropagation();
        const url = buildShareUrl(state.lang, ch.start);
        await copyText(url);
        showToast(`${s.copiedChapter} (${fmtTime(ch.start)})`);
      });

      li.appendChild(jump);
      li.appendChild(cp);
      state.chapterEls.push(li);
      listFrag.appendChild(li);
    });
    els.chaptersList.appendChild(listFrag);
  }

  // ===== Render Synchronized Word-by-Word Transcript =====
  function renderTranscript(data) {
    const s = STR[state.lang] || STR.en;
    const frag = document.createDocumentFragment();

    const hint = document.createElement('p');
    hint.className = 'tx-hint';
    hint.textContent = s.txHint;
    frag.appendChild(hint);

    // Group paragraphs by chapter index
    const byChapter = new Map();
    data.paragraphs.forEach(p => {
      if (!byChapter.has(p.chapter)) byChapter.set(p.chapter, []);
      byChapter.get(p.chapter).push(p);
    });

    let wordIndex = 0;

    data.chapters.forEach((ch, chIdx) => {
      const sec = document.createElement('section');
      sec.className = 'tx-chapter';
      sec.id = `ch-${ch.id}`;
      sec.dataset.ch = String(chIdx);

      const head = document.createElement('div');
      head.className = 'tx-ch-head';
      const chJump = document.createElement('button');
      chJump.type = 'button';
      chJump.className = 'tx-ch-jump';
      chJump.innerHTML = `<span class="tx-ch-ts">${fmtTime(ch.start)}</span><span class="tx-ch-title">${escapeHtml(ch.title)}</span>`;
      chJump.addEventListener('click', () => seekAndPlay(ch.start, { snapTranscript: true }));

      const chCopy = document.createElement('button');
      chCopy.type = 'button';
      chCopy.className = 'ch-copy';
      chCopy.setAttribute('aria-label', `${s.copyChapterTitle}: ${ch.title}`);
      chCopy.title = s.copyChapterTitle;
      chCopy.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`;
      chCopy.addEventListener('click', async () => {
        const url = buildShareUrl(state.lang, ch.start);
        await copyText(url);
        showToast(`${s.copiedChapter} (${fmtTime(ch.start)})`);
      });

      head.appendChild(chJump);
      head.appendChild(chCopy);
      sec.appendChild(head);

      const paras = byChapter.get(chIdx) || [];
      if (paras.length === 0) {
        const note = document.createElement('p');
        note.className = 'tx-credits-note';
        note.textContent = s.creditsNote;
        sec.appendChild(note);
      } else {
        paras.forEach(p => {
          const pEl = document.createElement('p');
          pEl.className = 'tx-para';
          const firstIdx = wordIndex;

          p.words.forEach((tuple, wi) => {
            const [text, start, end] = tuple;
            const span = document.createElement('span');
            span.className = 'tx-w';
            span.textContent = text;
            span.dataset.i = String(wordIndex);
            pEl.appendChild(span);
            if (wi < p.words.length - 1) {
              pEl.appendChild(document.createTextNode(' '));
            }
            state.words.push({
              el: span,
              pEl,
              chIdx,
              s: start,
              e: end,
              text,
              norm: normalizeSearch(text)
            });
            wordIndex++;
          });

          state.paragraphs.push({
            el: pEl,
            chIdx,
            start: p.start,
            end: p.end,
            firstWord: firstIdx,
            lastWord: wordIndex - 1
          });
          sec.appendChild(pEl);
        });
      }

      frag.appendChild(sec);
    });

    els.txBody.innerHTML = '';
    els.txBody.appendChild(frag);
    els.txBody.scrollTop = 0;
  }

  // Event delegation for clicking any word in the transcript
  els.txBody.addEventListener('click', e => {
    const span = e.target.closest('.tx-w');
    if (!span) return;
    const idx = parseInt(span.dataset.i, 10);
    const w = state.words[idx];
    if (!w) return;
    state.userScrolledAway = false;
    updateFollowUi();
    seekAndPlay(w.s, { snapTranscript: false });
  });

  // ===== Playback & Seeking =====
  function startFilm() {
    if (!els.video) return;
    els.video.controls = true;
    els.videoShell.classList.add('is-playing');
    const p = els.video.play();
    if (p && p.catch) p.catch(() => {});
  }

  function seekAndPlay(sec, opts = {}) {
    if (!els.video) return;
    const target = Math.max(0, sec);
    if (els.video.readyState >= 1) {
      state.pendingSeek = null;
      state.pendingAutoplay = false;
      els.video.currentTime = target;
      startFilm();
    } else {
      state.pendingSeek = target;
      state.pendingAutoplay = true;
      els.video.controls = true;
      els.videoShell.classList.add('is-playing');
      // Trigger load/play once metadata arrives
      els.video.load();
    }
    if (opts.snapTranscript) {
      state.userScrolledAway = false;
      updateFollowUi();
    }
    syncUiToTime(target, { forceScroll: Boolean(opts.snapTranscript), instantScroll: Boolean(opts.instantScroll) });
  }

  els.playBtn.addEventListener('click', startFilm);

  // ===== Word Binary Search & 60fps Sync =====
  function findWordIndex(t) {
    const words = state.words;
    const n = words.length;
    if (n === 0 || t < words[0].s - 0.1) return { active: -1, frontier: -1 };

    let lo = 0;
    let hi = n - 1;
    let idx = 0;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (words[mid].s <= t) {
        idx = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }

    const cur = words[idx];
    // Directly inside spoken word span
    if (t >= cur.s && t <= cur.e + 0.08) {
      return { active: idx, frontier: idx - 1 };
    }
    // Small inter-word breath within the same paragraph -> keep cur gently active without blinking off
    const next = words[idx + 1];
    if (next && next.pEl === cur.pEl && t < next.s && (next.s - cur.e) < 0.7) {
      return { active: idx, frontier: idx - 1 };
    }
    // Musical interlude / long pause -> no single word active, all words up to idx are past
    return { active: -1, frontier: idx };
  }

  function findChapterIndex(t) {
    if (!state.data) return -1;
    const chs = state.data.chapters;
    for (let i = chs.length - 1; i >= 0; i--) {
      if (t >= chs[i].start - 0.05) return i;
    }
    return 0;
  }

  function scrollWordIntoView(el, instant, alignRatio = 0.34) {
    if (!el || !els.txBody) return;
    const container = els.txBody;
    const cRect = container.getBoundingClientRect();
    const wRect = el.getBoundingClientRect();
    const relTop = wRect.top - cRect.top;
    const h = container.clientHeight;
    if (h <= 0) return;

    // Only scroll if word drifts outside comfortable reading band [22%, 64%] or if instant requested
    if (!instant && relTop >= h * 0.22 && relTop <= h * 0.64) return;

    const targetTop = container.scrollTop + relTop - h * alignRatio;
    state.programmaticScrollUntil = performance.now() + 650;
    container.scrollTo({
      top: Math.max(0, targetTop),
      behavior: (instant || reduceMotion) ? 'auto' : 'smooth'
    });
  }

  function syncUiToTime(t, opts = {}) {
    if (!state.data) return;
    const totalDur = state.data.duration || els.video.duration || 0;

    // 1. Live timestamp readout & "Copy at MM:SS" label
    const timeStr = fmtTime(t);
    els.nowTime.textContent = `${timeStr} / ${fmtTime(totalDur)}`;
    if (els.copyAtTime) els.copyAtTime.textContent = timeStr;

    // 2. Active chapter & segmented progress bar
    const chIdx = findChapterIndex(t);
    if (chIdx !== state.activeChIdx) {
      if (state.activeChIdx >= 0 && state.chapterEls[state.activeChIdx]) {
        state.chapterEls[state.activeChIdx].classList.remove('is-active');
      }
      state.activeChIdx = chIdx;
      if (chIdx >= 0) {
        const ch = state.data.chapters[chIdx];
        els.nowTitle.textContent = ch.title;
        if (state.chapterEls[chIdx]) {
          state.chapterEls[chIdx].classList.add('is-active');
        }
        els.prevChBtn.disabled = chIdx <= 0;
        els.nextChBtn.disabled = chIdx >= state.data.chapters.length - 1;
      }
    }

    for (let i = 0; i < state.segEls.length; i++) {
      const seg = state.segEls[i];
      if (i < chIdx) {
        seg.btn.classList.add('is-past');
        seg.btn.classList.remove('is-active');
        seg.fill.style.width = '100%';
      } else if (i === chIdx) {
        seg.btn.classList.remove('is-past');
        seg.btn.classList.add('is-active');
        const span = Math.max(0.1, seg.ch.end - seg.ch.start);
        const pct = Math.min(100, Math.max(0, ((t - seg.ch.start) / span) * 100));
        seg.fill.style.width = `${pct.toFixed(2)}%`;
      } else {
        seg.btn.classList.remove('is-past', 'is-active');
        seg.fill.style.width = '0%';
      }
    }

    // 3. Word-by-word highlight (incremental O(1) during playback)
    const { active, frontier } = findWordIndex(t);

    if (frontier !== state.pastFrontier) {
      if (frontier > state.pastFrontier) {
        const start = Math.max(0, state.pastFrontier + 1);
        for (let i = start; i <= frontier; i++) {
          state.words[i].el.classList.add('is-past');
        }
      } else {
        const start = Math.max(0, frontier + 1);
        for (let i = start; i <= state.pastFrontier; i++) {
          state.words[i].el.classList.remove('is-past');
        }
      }
      state.pastFrontier = frontier;
    }

    if (active !== state.activeWordIdx) {
      if (state.activeWordIdx >= 0 && state.words[state.activeWordIdx]) {
        state.words[state.activeWordIdx].el.classList.remove('is-active');
      }
      state.activeWordIdx = active;
      let nextParaEl = null;
      if (active >= 0 && state.words[active]) {
        const w = state.words[active];
        w.el.classList.remove('is-past');
        w.el.classList.add('is-active');
        nextParaEl = w.pEl;
        if ((state.follow && !state.userScrolledAway) || opts.forceScroll) {
          scrollWordIntoView(w.el, Boolean(opts.instantScroll), 0.34);
        }
      } else if (opts.forceScroll && chIdx >= 0) {
        const chSec = $(`#ch-${state.data.chapters[chIdx].id}`, els.txBody);
        if (chSec) scrollWordIntoView(chSec, Boolean(opts.instantScroll), 0.08);
      }
      if (nextParaEl !== state.activeParaEl) {
        if (state.activeParaEl) state.activeParaEl.classList.remove('is-active-para');
        state.activeParaEl = nextParaEl;
        if (nextParaEl) nextParaEl.classList.add('is-active-para');
      }
    } else if (opts.forceScroll) {
      if (active >= 0 && state.words[active]) {
        scrollWordIntoView(state.words[active].el, Boolean(opts.instantScroll), 0.34);
      } else if (chIdx >= 0) {
        const chSec = $(`#ch-${state.data.chapters[chIdx].id}`, els.txBody);
        if (chSec) scrollWordIntoView(chSec, Boolean(opts.instantScroll), 0.08);
      }
    }
  }

  function rafTick() {
    if (!els.video || els.video.paused || els.video.ended) {
      state.rafId = 0;
      return;
    }
    if (state.pendingSeek === null) {
      syncUiToTime(els.video.currentTime);
    }
    state.rafId = requestAnimationFrame(rafTick);
  }

  function startRaf() {
    if (!state.rafId) state.rafId = requestAnimationFrame(rafTick);
  }

  function stopRaf() {
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = 0;
    }
  }

  els.video.addEventListener('loadedmetadata', () => {
    if (state.pendingSeek !== null) {
      applyPendingSeek();
    }
    syncUiToTime(els.video.currentTime);
  });
  els.video.addEventListener('play', () => {
    els.videoShell.classList.add('is-playing');
    els.video.controls = true;
    startRaf();
  });
  els.video.addEventListener('pause', () => {
    stopRaf();
    if (state.pendingSeek === null) syncUiToTime(els.video.currentTime);
  });
  els.video.addEventListener('ended', () => {
    stopRaf();
    syncUiToTime(els.video.duration || (state.data && state.data.duration) || 0);
  });
  els.video.addEventListener('timeupdate', () => {
    if (!state.rafId && state.pendingSeek === null) syncUiToTime(els.video.currentTime);
  });
  els.video.addEventListener('seeked', () => {
    if (state.pendingSeek === null) {
      syncUiToTime(els.video.currentTime, { forceScroll: state.follow && !state.userScrolledAway });
    }
  });

  // Re-center active word/chapter once webfonts finish loading (prevents font-swap scroll drift)
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (!state.follow || state.userScrolledAway || !state.data) return;
      if (state.activeWordIdx >= 0 && state.words[state.activeWordIdx]) {
        scrollWordIntoView(state.words[state.activeWordIdx].el, true, 0.34);
      } else if (state.activeChIdx > 0) {
        const chSec = $(`#ch-${state.data.chapters[state.activeChIdx].id}`, els.txBody);
        if (chSec) scrollWordIntoView(chSec, true, 0.08);
      }
    });
  }

  // ===== Manual Scroll Detection for Auto-Follow =====
  function onUserTranscriptScroll() {
    if (performance.now() < state.programmaticScrollUntil) return;
    if (state.follow && !state.userScrolledAway && els.video && !els.video.paused) {
      state.userScrolledAway = true;
      updateFollowUi();
    }
  }
  els.txBody.addEventListener('wheel', onUserTranscriptScroll, { passive: true });
  els.txBody.addEventListener('touchmove', onUserTranscriptScroll, { passive: true });

  els.followBtn.addEventListener('click', () => {
    if (state.userScrolledAway) {
      state.follow = true;
      state.userScrolledAway = false;
    } else {
      state.follow = !state.follow;
      state.userScrolledAway = false;
    }
    updateFollowUi();
    if (state.follow && state.activeWordIdx >= 0) {
      scrollWordIntoView(state.words[state.activeWordIdx].el, false);
    }
  });

  els.txResume.addEventListener('click', () => {
    state.follow = true;
    state.userScrolledAway = false;
    updateFollowUi();
    if (state.activeWordIdx >= 0) {
      scrollWordIntoView(state.words[state.activeWordIdx].el, false);
    }
  });

  // ===== Chapter Prev / Next & Theater Mode =====
  els.prevChBtn.addEventListener('click', () => {
    if (!state.data || state.activeChIdx <= 0) return;
    const ch = state.data.chapters[state.activeChIdx];
    // If more than 3s into current chapter, restart current chapter; else go to previous
    const targetIdx = (els.video.currentTime - ch.start > 3.5) ? state.activeChIdx : state.activeChIdx - 1;
    seekAndPlay(state.data.chapters[Math.max(0, targetIdx)].start, { snapTranscript: true });
  });
  els.nextChBtn.addEventListener('click', () => {
    if (!state.data || state.activeChIdx >= state.data.chapters.length - 1) return;
    seekAndPlay(state.data.chapters[state.activeChIdx + 1].start, { snapTranscript: true });
  });

  if (els.theaterBtn) {
    els.theaterBtn.addEventListener('click', () => {
      els.studio.classList.toggle('is-theater');
      updateTheaterUi();
    });
  }

  // ===== Share & Copy Handlers =====
  async function handleCopyBase(triggerBtn) {
    const s = STR[state.lang] || STR.en;
    const url = buildShareUrl(state.lang);
    await copyText(url);
    flashButton(triggerBtn);
    showToast(s.copied);
  }

  async function handleCopyAtTime(triggerBtn) {
    const s = STR[state.lang] || STR.en;
    const t = Math.floor(els.video.currentTime || 0);
    const url = buildShareUrl(state.lang, t);
    await copyText(url);
    flashButton(triggerBtn);
    showToast(t >= 1 ? `${s.copiedAt} (${fmtTime(t)})` : s.copied);
  }

  els.topCopyBtn.addEventListener('click', () => handleCopyBase(els.topCopyBtn));
  els.copyLinkBtn.addEventListener('click', () => handleCopyBase(els.copyLinkBtn));
  els.copyAtBtn.addEventListener('click', () => handleCopyAtTime(els.copyAtBtn));
  els.shareUrlInput.addEventListener('focus', () => els.shareUrlInput.select());

  if (els.nativeShareBtn) {
    els.nativeShareBtn.addEventListener('click', async () => {
      const f = FILMS[state.lang];
      const t = Math.floor(els.video.currentTime || 0);
      const url = buildShareUrl(state.lang, t >= 5 ? t : 0);
      try {
        await navigator.share({ title: f.title, text: f.sub, url });
      } catch {}
    });
  }

  // ===== Transcript Search =====
  function clearSearch(silent) {
    state.searchMatches.forEach(group =>
      group.forEach(i => state.words[i]?.el.classList.remove('is-match', 'is-match-cur'))
    );
    state.searchMatches = [];
    state.searchCursor = -1;
    if (!silent && els.txSearch) els.txSearch.value = '';
    if (els.txSearchClear) els.txSearchClear.hidden = true;
    if (els.txSearchNav) els.txSearchNav.hidden = true;
  }

  function runSearch(query) {
    state.searchMatches.forEach(group =>
      group.forEach(i => state.words[i]?.el.classList.remove('is-match', 'is-match-cur'))
    );
    state.searchMatches = [];
    state.searchCursor = -1;

    const trimmed = query.trim();
    els.txSearchClear.hidden = trimmed.length === 0;
    if (trimmed.length < 2) {
      els.txSearchNav.hidden = true;
      return;
    }

    const terms = trimmed.split(/\s+/).map(normalizeSearch).filter(Boolean);
    if (terms.length === 0) {
      els.txSearchNav.hidden = true;
      return;
    }

    const words = state.words;
    for (let i = 0; i <= words.length - terms.length; i++) {
      let ok = true;
      for (let k = 0; k < terms.length; k++) {
        if (terms.length === 1) {
          if (!words[i + k].norm.includes(terms[k])) { ok = false; break; }
        } else if (k === 0) {
          if (!words[i + k].norm.endsWith(terms[k]) && !words[i + k].norm.includes(terms[k])) { ok = false; break; }
        } else if (k === terms.length - 1) {
          if (!words[i + k].norm.startsWith(terms[k]) && !words[i + k].norm.includes(terms[k])) { ok = false; break; }
        } else {
          if (words[i + k].norm !== terms[k]) { ok = false; break; }
        }
      }
      if (ok) {
        const group = [];
        for (let k = 0; k < terms.length; k++) {
          group.push(i + k);
          words[i + k].el.classList.add('is-match');
        }
        state.searchMatches.push(group);
      }
    }

    els.txSearchNav.hidden = false;
    if (state.searchMatches.length === 0) {
      els.txSearchCount.textContent = '0 / 0';
      return;
    }
    focusSearchMatch(0);
  }

  function focusSearchMatch(idx) {
    if (state.searchMatches.length === 0) return;
    if (state.searchCursor >= 0 && state.searchMatches[state.searchCursor]) {
      state.searchMatches[state.searchCursor].forEach(i => state.words[i]?.el.classList.remove('is-match-cur'));
    }
    state.searchCursor = (idx + state.searchMatches.length) % state.searchMatches.length;
    const group = state.searchMatches[state.searchCursor];
    group.forEach(i => state.words[i]?.el.classList.add('is-match-cur'));
    els.txSearchCount.textContent = `${state.searchCursor + 1} / ${state.searchMatches.length}`;
    const firstEl = state.words[group[0]]?.el;
    if (firstEl) {
      state.userScrolledAway = true;
      updateFollowUi();
      scrollWordIntoView(firstEl, false);
    }
  }

  els.txSearch.addEventListener('input', () => runSearch(els.txSearch.value));
  els.txSearch.addEventListener('keydown', e => {
    if (e.key === 'Enter' && state.searchMatches.length > 0) {
      e.preventDefault();
      focusSearchMatch(state.searchCursor + (e.shiftKey ? -1 : 1));
    } else if (e.key === 'Escape') {
      clearSearch(false);
      els.txSearch.blur();
    }
  });
  els.txSearchClear.addEventListener('click', () => { clearSearch(false); els.txSearch.focus(); });
  els.txSearchPrev.addEventListener('click', () => focusSearchMatch(state.searchCursor - 1));
  els.txSearchNext.addEventListener('click', () => focusSearchMatch(state.searchCursor + 1));

  // ===== Mobile Tabs (Transcript / Chapters) =====
  function setMobileTab(tabName) {
    els.mobileTabs.forEach(t => {
      const on = t.dataset.tab === tabName;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    els.transcriptCol.classList.toggle('is-mobile-hidden', tabName !== 'transcript');
    els.chaptersCard.classList.toggle('is-mobile-hidden', tabName !== 'chapters');
  }
  els.mobileTabs.forEach(t => t.addEventListener('click', () => setMobileTab(t.dataset.tab)));
  setMobileTab('transcript');

  // ===== Language Switch Pills & Footer Links =====
  function wireLangSwitch(el) {
    el.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      const code = el.dataset.lang;
      if (!FILMS[code] || code === state.lang) {
        e.preventDefault();
        return;
      }
      e.preventDefault();
      loadLanguage(code, { pushUrl: true, preserveChapter: true });
    });
  }
  els.langPills.forEach(wireLangSwitch);
  $$('.colophon-links a[data-lang]').forEach(wireLangSwitch);

  window.addEventListener('popstate', () => {
    const code = detectInitialLang();
    if (code !== state.lang) {
      loadLanguage(code, { pushUrl: false });
    }
  });

  // ===== Keyboard Shortcuts =====
  document.addEventListener('keydown', e => {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === ' ' || e.key.toLowerCase() === 'k') {
      if (tag === 'BUTTON' && e.key === ' ') return;
      e.preventDefault();
      if (els.video.paused) startFilm(); else els.video.pause();
    } else if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'j') {
      e.preventDefault();
      const delta = e.key === 'ArrowLeft' ? 5 : 10;
      els.video.currentTime = Math.max(0, (els.video.currentTime || 0) - delta);
      syncUiToTime(els.video.currentTime);
    } else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'l') {
      e.preventDefault();
      const delta = e.key === 'ArrowRight' ? 5 : 10;
      const maxD = els.video.duration || (state.data && state.data.duration) || 0;
      els.video.currentTime = Math.min(maxD, (els.video.currentTime || 0) + delta);
      syncUiToTime(els.video.currentTime);
    } else if (e.key === '[') {
      els.prevChBtn.click();
    } else if (e.key === ']') {
      els.nextChBtn.click();
    } else if (e.key.toLowerCase() === 'm') {
      els.video.muted = !els.video.muted;
    } else if (e.key.toLowerCase() === 'f') {
      if (document.fullscreenElement) document.exitFullscreen?.();
      else els.video.requestFullscreen?.();
    }
  });

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  // ===== Initial Boot =====
  function detectInitialLang() {
    const m = location.pathname.match(/\/film\/(en|ru|uz)(?:\/|$)/i);
    if (m) return m[1].toLowerCase();
    const q = new URLSearchParams(location.search).get('lang');
    if (q && FILMS[q.toLowerCase()]) return q.toLowerCase();
    const bodyLang = document.body.dataset.initialLang;
    if (bodyLang && FILMS[bodyLang]) return bodyLang;
    const saved = store.get('lang');
    if (saved && FILMS[saved]) return saved;
    return 'en';
  }

  function detectInitialSeek() {
    const params = new URLSearchParams(location.search);
    const tParam = params.get('t');
    if (tParam) {
      const parsed = parseTimestamp(tParam);
      if (parsed !== null) return { seekTo: parsed, chapterId: null };
    }
    const chParam = params.get('ch');
    if (chParam) return { seekTo: null, chapterId: chParam };
    if (location.hash) {
      const hm = location.hash.match(/^#t=(.+)$/i);
      if (hm) {
        const parsed = parseTimestamp(hm[1]);
        if (parsed !== null) return { seekTo: parsed, chapterId: null };
      }
      const cm = location.hash.match(/^#ch-(.+)$/i);
      if (cm) return { seekTo: null, chapterId: cm[1] };
    }
    return { seekTo: null, chapterId: null };
  }

  const initialLang = detectInitialLang();
  const initialSeek = detectInitialSeek();
  // If user landed on /film/ (or /film/?lang=ru), normalize URL to /film/<lang>/ while keeping ?t= if present
  const isEntryRoot = /^\/film\/?(?:index\.html)?$/i.test(location.pathname);
  if (isEntryRoot) {
    const suffix = initialSeek.seekTo ? `?t=${Math.floor(initialSeek.seekTo)}` : (initialSeek.chapterId ? `?ch=${encodeURIComponent(initialSeek.chapterId)}` : '');
    history.replaceState({ lang: initialLang }, '', `${FILMS[initialLang].path}${suffix}`);
  }
  loadLanguage(initialLang, {
    pushUrl: false,
    seekTo: initialSeek.seekTo,
    chapterId: initialSeek.chapterId
  });
})();
