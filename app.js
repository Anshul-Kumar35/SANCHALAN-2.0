'use strict';

(() => {
  // =========================================================================
  // 1. Tour Chapters (8 Chapters: OS-Wide + Chrome Extension)
  // =========================================================================
  const TOUR_CHAPTERS = [
    {
      id: 'os-wake',
      short: '1. Wake Key',
      title: 'Wake SANCHALAN Across Windows (“Sanchalan, let’s begin”)',
      desc: 'Click “Listen with Real Microphone” on the desktop and say “Sanchalan, let’s begin” (or click Simulate) to turn on system-wide facial cursor & voice control across the entire PC.',
      highlightSelector: '#sp-os-card',
      app: null,
      tasks: [
        { id: 'wake-os', label: 'Activate via “Sanchalan, let’s begin”' },
        { id: 'move-gaze', label: 'Steer gaze cursor on Desktop' }
      ]
    },
    {
      id: 'desktop-apps',
      short: '2. Desktop & Folders',
      title: 'Control Desktop Folders, Explorer & Notepad Hands-Free',
      desc: 'SANCHALAN is no longer limited to Chrome! Dwell, mouth-click, or say “Sanchalan, open Documents” or “Sanchalan, open Notepad” to browse folders and type across Windows.',
      highlightSelector: '#desktop-icons',
      app: null,
      tasks: [
        { id: 'open-folder', label: 'Open Documents or Projects folder' },
        { id: 'open-app-os', label: 'Open Notepad or Chrome from Desktop' }
      ]
    },
    {
      id: 'calibration',
      short: '3. Calibration',
      title: '100% Hands-Free Head & Mouth Calibration',
      desc: 'No keyboard needed — personalize SANCHALAN to your natural head turn range by simply holding your gaze on each glowing ring, and calibrate your mouth-open threshold hands-free.',
      highlightSelector: '#sp-gaze-card',
      app: 'chrome',
      scrollTo: 0,
      tasks: [
        { id: 'run-head-cal', label: 'Run 5-Point Head Calibration' },
        { id: 'run-mouth-cal', label: 'Calibrate Mouth Click' }
      ]
    },
    {
      id: 'dwell-zones',
      short: '4. Dwell & Zones',
      title: 'Magnetic Snapping, Mouth Clicks & Edge Navigation Zones',
      desc: 'Hover near any button or desktop icon (45px magnetic snap) to fill the dwell ring, tap Mouth to click, hold Mouth 0.9s to arm voice, or enter Chrome’s edge zones to scroll & navigate.',
      highlightSelector: '#sp-mouth-card',
      app: 'chrome',
      scrollTo: 0,
      tasks: [
        { id: 'trigger-edge', label: 'Enter an Edge Scroll/Nav Zone' },
        { id: 'trigger-mouth-click', label: 'Trigger a Mouth-Open Click' }
      ]
    },
    {
      id: 'ai-previews',
      short: '5. Built-in AI',
      title: 'On-Device AI Link & YouTube Previews (Gemini Nano)',
      desc: 'Dwell over any article or YouTube card inside Chrome for 600ms. SANCHALAN extracts content with Readability.js or XHR Caption Interception and streams summaries 100% locally.',
      highlightSelector: '#section-ai-previews',
      app: 'chrome',
      scrollTo: 180,
      tasks: [
        { id: 'preview-article', label: 'Preview a Web Article' },
        { id: 'preview-youtube', label: 'Preview the YouTube Video' }
      ]
    },
    {
      id: 'voice-nav',
      short: '6. Voice Commands',
      title: 'System-Wide & Browser Voice Commands',
      desc: 'Speak aloud with Live Mic or use quick chips! Try “Sanchalan, open Documents”, “switch time YouTube”, “switch to tab github” + “choose 1”, “open whatsapp”, or “search for ...”.',
      highlightSelector: '#sp-voice-card',
      app: 'chrome',
      scrollTo: 0,
      tasks: [
        { id: 'voice-tab', label: 'Switch Chrome tabs by voice' },
        { id: 'voice-web', label: 'Open WhatsApp or Search Web' }
      ]
    },
    {
      id: 'dictation',
      short: '7. Voice Typing',
      title: 'Hands-Free Dictation (Chrome & Windows Notepad)',
      desc: 'Focus Chrome’s composer or Windows Notepad, say “Sanchalan, start dictation”, and speak with punctuation (“period”, “comma”, “new line”). Stop anytime with “stop dictation”.',
      highlightSelector: '#section-dictation',
      app: 'chrome',
      scrollTo: 540,
      tasks: [
        { id: 'start-dict', label: 'Start dictation & speak text' },
        { id: 'stop-dict', label: 'Say “stop dictation”' }
      ]
    },
    {
      id: 'gaze-select',
      short: '8. Gaze Copy/Cut',
      title: 'Two-Point Gaze Text Selection (Copy & Safe Cut)',
      desc: 'Aim gaze at start text → “start copy” (pins Start) → move gaze to end → “end copy”. Static page text is protected from cutting; editable fields prompt “confirm cut”.',
      highlightSelector: '#section-gaze-selection',
      app: 'chrome',
      scrollTo: 370,
      tasks: [
        { id: 'gaze-copy', label: 'Complete a Gaze Copy' },
        { id: 'gaze-cut', label: 'Test Safe Gaze Cut + Confirm' }
      ]
    }
  ];

  // =========================================================================
  // 2. Simulated Windows File System & AI Summaries
  // =========================================================================
  const VIRTUAL_FOLDERS = {
    documents: {
      path: 'C:\\Users\\Anshul\\Documents',
      title: 'File Explorer — Documents',
      items: [
        { name: 'Accessibility_Report.pdf', type: 'doc', info: 'PDF Document • 2.4 MB — Research notes on zero-cost assistive head tracking and privacy-first on-device AI.' },
        { name: 'HackDay_Pitch_Deck.pptx', type: 'doc', info: 'Presentation • 6.1 MB — SANCHALAN 2.0 demo slides for Hacktoberfest HackDay Bengaluru.' },
        { name: 'Voice_Commands_Guide.txt', type: 'notepad', info: 'Text File • 12 KB — Full reference of deterministic OS-wide and browser voice commands.' },
        { name: 'Projects', type: 'folder', target: 'projects', info: 'Shortcut to C:\\Users\\Anshul\\Projects' }
      ]
    },
    projects: {
      path: 'C:\\Users\\Anshul\\Projects\\SANCHALAN-2.0',
      title: 'File Explorer — Projects',
      items: [
        { name: 'os-cursor-daemon.js', type: 'doc', info: 'JavaScript • OS-wide facial landmark cursor hook powered by Human.js + One-Euro filter.' },
        { name: 'voice-wake-service.js', type: 'doc', info: 'JavaScript • Always-local wake key listener for “Sanchalan, let’s begin”.' },
        { name: 'chrome-extension/', type: 'folder', target: 'documents', info: 'Folder • Manifest V3 Chrome Built-in AI summarizer & gaze selection scripts.' },
        { name: 'Photos', type: 'folder', target: 'photos', info: 'Shortcut to C:\\Users\\Anshul\\Pictures' }
      ]
    },
    photos: {
      path: 'C:\\Users\\Anshul\\Pictures\\Sanchalan',
      title: 'File Explorer — Photos',
      items: [
        { name: 'sanchalan-logo.jpg', type: 'video', info: 'Image • 1024×668 — Official Sanchalan brand emblem: Control • Connect • Empower.' },
        { name: 'calibration-grid.png', type: 'doc', info: 'Image • 5-point head tracking calibration telemetry snapshot.' }
      ]
    }
  };

  const AI_SUMMARIES = {
    wcag: {
      title: 'How On-Device AI Democratizes Assistive Web Technology',
      api: 'Chrome Summarizer API (Gemini Nano)',
      bullets: [
        'Traditional eye-gaze hardware costs $10,000+ and often requires specialized calibration rigs.',
        'Browser-native vision (Human.js) + Gemini Nano removes both hardware cost and cloud latency.',
        '100% local processing guarantees camera feeds and browsing history never leave the user’s device.',
        'Streaming link previews cut navigation clicks by up to 60% for motor-impaired users.'
      ]
    },
    youtube: {
      title: 'Building Zero-Cost Eye & Head Tracking in Chrome Extensions',
      api: 'YouTube XHR Captions + Chrome Prompt API',
      bullets: [
        'Main Theme: Combining 468-point facial landmarks with One-Euro filtering for smooth hands-free control.',
        '[01:15] Intercepts YouTube /api/timedtext XHR responses (JSON3 & XML) without external servers.',
        '[04:40] Combines video transcript + description into a structured Prompt API call.',
        '[08:10] Extends from Chrome to full Windows desktop cursor and folder automation.'
      ]
    },
    oneeuro: {
      title: '1€ Filter: Eliminating Cursor Jitter Without Lag',
      api: 'Chrome Summarizer API (Gemini Nano)',
      bullets: [
        'Uses an adaptive low-pass filter (fc=0.4, β=0.0025) that smooths tiny involuntary head tremors.',
        'Automatically raises cutoff frequency during fast head turns to prevent sluggish cursor lag.',
        'Paired with 45px magnetic snapping across desktop icons, folders, and browser links.'
      ]
    }
  };

  // =========================================================================
  // 3. Application State
  // =========================================================================
  const state = {
    stepIndex: 0,
    completedTasks: new Set(),
    demoRunning: false,
    theme: localStorage.getItem('sanchalan-theme') || 'light',

    // OS-Wide System State
    osActive: false, // Woken by "Sanchalan, let's begin"
    openApps: new Set(),
    focusedApp: null,
    currentFolder: 'documents',
    oskVisible: false,
    oskShift: false,
    wheelVisible: false,

    // Gaze & Cursor (Coordinates relative to #os-desktop)
    gazeEnabled: true,
    dwellMs: 600,
    mouthClickEnabled: true,
    gestureArmEnabled: true,
    cursorX: 320,
    cursorY: 220,
    targetX: 320,
    targetY: 220,
    inDesktop: false,
    snappedEl: null,
    dwellTarget: null,
    dwellStart: 0,
    dwellTriggered: false,
    lastMouthClickAt: 0,
    lastNavZoneAt: 0,

    // AI Summaries
    displayMode: 'tooltip',
    summaryCache: new Map(),
    streamTimer: null,

    // Chrome Tabs
    tabs: [
      { id: 1, title: 'SANCHALAN Sandbox', url: 'https://sanchalan.demo/accessibility-guide', domain: 'sanchalan.demo', kind: 'sandbox' },
      { id: 2, title: 'GitHub — Pull Requests', url: 'https://github.com/sanchalan/pulls', domain: 'github.com', kind: 'static', heading: 'GitHub — Pull Requests', body: 'Showing 4 open accessibility PRs for SANCHALAN 2.0. Say "Sanchalan, switch to tab 1" to return to the sandbox.' },
      { id: 3, title: 'GitHub — Issues', url: 'https://github.com/sanchalan/issues', domain: 'github.com', kind: 'static', heading: 'GitHub — Issues', body: 'Tracking OS-wide wake key and voice command ASR aliases. Saying "switch to tab github" prompts candidate disambiguation!' },
      { id: 4, title: 'YouTube — AI Demo', url: 'https://www.youtube.com/watch?v=sanchalan2026', domain: 'youtube.com', kind: 'static', heading: 'YouTube — SANCHALAN Live Demo', body: 'Captions intercepted via XHR (/api/timedtext). Say "Sanchalan, search in youtube lo-fi music" to search directly!' },
      { id: 5, title: 'The New York Times', url: 'https://www.nytimes.com/tech', domain: 'nytimes.com', kind: 'static', heading: 'The New York Times — Technology', body: 'Try saying "Sanchalan, change time New York Times" — "time" in the prefix normalizes without corrupting "Times" in the title!' }
    ],
    activeTabId: 1,
    nextTabId: 6,
    navHistory: [1],
    navIndex: 0,

    // Voice Engine
    voiceState: 'idle',
    armTimer: null,
    armCountdownInterval: null,
    hudHideTimer: null,
    pendingCandidates: [],
    searchProvider: 'google',
    clipboardText: '',
    realRecognition: null,
    realMicActive: false,

    // Gaze Selection
    selectionMode: null,
    selectionStartPoint: null,
    selectionTimer: null,
    selectionCountdown: 15,
    pendingCutData: null,

    // Calibration
    headCalStep: 0,
    mouthCalStep: 0
  };

  // =========================================================================
  // 4. DOM References
  // =========================================================================
  const $ = (id) => document.getElementById(id);

  const dom = {
    stepper: $('tour-stepper'),
    btnPrev: $('btn-prev-step'),
    btnNext: $('btn-next-step'),
    btnDemo: $('btn-auto-demo'),
    btnTheme: $('btn-theme-toggle'),
    themeIcon: $('theme-icon'),
    themeLabel: $('theme-label'),
    calloutStepNum: $('callout-step-num'),
    calloutTitle: $('callout-title'),
    calloutDesc: $('callout-desc'),
    calloutTasks: $('callout-tasks'),

    osDesktop: $('os-desktop'),
    osWakeOverlay: $('os-wake-overlay'),
    btnDesktopLiveMic: $('btn-desktop-live-mic'),
    desktopMicLabel: $('desktop-mic-label'),
    btnSimWake: $('btn-sim-wake'),
    wakeLiveHeard: $('wake-live-heard'),

    winChrome: $('win-chrome'),
    winExplorer: $('win-explorer'),
    winNotepad: $('win-notepad'),
    winSettings: $('win-settings'),

    explorerTitle: $('explorer-title'),
    explorerPath: $('explorer-path'),
    explorerGrid: $('explorer-grid'),
    explorerPreview: $('explorer-preview'),
    btnExplorerNewFolder: $('btn-explorer-new-folder'),
    notepadArea: $('notepad-area'),
    driverPill: $('driver-pill'),

    btnShowDesktop: $('btn-show-desktop'),
    btnTraySanchalan: $('btn-tray-sanchalan'),
    trayStatusText: $('tray-status-text'),
    trayClock: $('tray-clock'),

    tabsList: $('tabs-list'),
    btnNewTab: $('btn-new-tab'),
    btnBack: $('btn-nav-back'),
    btnForward: $('btn-nav-forward'),
    btnReload: $('btn-nav-reload'),
    addressUrl: $('address-url'),

    viewportWrapper: $('viewport-wrapper'),
    viewportContent: $('viewport-content'),
    tabPageView: $('tab-page-view'),
    heroFeedback: $('hero-action-feedback'),
    demoComposer: $('demo-composer'),
    selectableParagraph: $('selectable-paragraph'),

    zoneTop: $('zone-top'),
    zoneBottom: $('zone-bottom'),
    zoneLeft: $('zone-left'),
    zoneRight: $('zone-right'),

    gazeCursor: $('gaze-cursor'),
    dwellProgress: $('dwell-progress'),

    fpsBadge: $('fps-badge'),
    avatarHead: $('avatar-head'),
    avatarFaceFeatures: $('avatar-face-features'),
    earLeft: $('ear-left'),
    earRight: $('ear-right'),
    avatarMouth: $('avatar-mouth'),
    pupilLeft: $('pupil-left'),
    pupilRight: $('pupil-right'),
    telYaw: $('tel-yaw'),
    telPitch: $('tel-pitch'),
    btnMouthAction: $('btn-mouth-action'),
    mouthHoldFill: $('mouth-hold-fill'),

    oskPanel: $('osk-panel'),
    oskKeys: $('osk-keys'),
    btnCloseOsk: $('btn-close-osk'),
    btnTaskOsk: $('btn-task-osk'),
    smartWheel: $('smart-wheel'),
    btnTaskWheel: $('btn-task-wheel'),
    spWheelToggle: $('sp-wheel-toggle'),
    spWheelState: $('sp-wheel-state'),
    spOskToggle: $('sp-osk-toggle'),
    spOskState: $('sp-osk-state'),

    aiTooltip: $('ai-tooltip'),
    tooltipBadge: $('tooltip-badge'),
    tooltipCache: $('tooltip-cache'),
    tooltipTitle: $('tooltip-title'),
    tooltipBody: $('tooltip-body'),
    tooltipClose: $('tooltip-close'),

    gazeStartMarker: $('gaze-start-marker'),
    gazeEndMarker: $('gaze-end-marker'),
    selectionBanner: $('selection-banner'),
    selectionBannerText: $('selection-banner-text'),
    selectionTimer: $('selection-timer'),
    inpageHud: $('inpage-hud'),
    hudDot: $('hud-dot'),
    hudText: $('hud-text'),

    headCalOverlay: $('head-cal-overlay'),
    headCalInstruction: $('head-cal-instruction'),
    headCalDots: $('head-cal-dots'),
    headCalTarget: $('head-cal-target'),
    headCalLabel: $('head-cal-label'),
    btnCancelHeadCal: $('btn-cancel-head-cal'),

    mouthCalOverlay: $('mouth-cal-overlay'),
    mouthCalInstruction: $('mouth-cal-instruction'),
    mouthCalFill: $('mouth-cal-fill'),
    btnSampleMouth: $('btn-sample-mouth'),
    btnCancelMouthCal: $('btn-cancel-mouth-cal'),

    // Side Panel
    spOsActive: $('sp-os-active'),
    spOsDot: $('sp-os-dot'),
    spOsStatus: $('sp-os-status'),
    spWakeBtn: $('sp-wake-btn'),
    spSleepBtn: $('sp-sleep-btn'),

    spGazeEnabled: $('sp-gaze-enabled'),
    spGazeDot: $('sp-gaze-dot'),
    spGazeStatus: $('sp-gaze-status'),
    spCalibrateBtn: $('sp-calibrate-btn'),
    spDwellSlider: $('sp-dwell-slider'),
    spDwellVal: $('sp-dwell-val'),
    spMouthEnabled: $('sp-mouth-enabled'),
    spGestureArmEnabled: $('sp-gesture-arm-enabled'),
    spMouthDot: $('sp-mouth-dot'),
    spMouthStatus: $('sp-mouth-status'),
    spCalMouthBtn: $('sp-cal-mouth-btn'),

    spVoiceDot: $('sp-voice-dot'),
    spVoiceStatusText: $('sp-voice-status-text'),
    spVoicePill: $('sp-voice-pill'),
    spHeard: $('sp-heard'),
    spInterpreted: $('sp-interpreted'),
    voiceSimForm: $('voice-sim-form'),
    voiceSimInput: $('voice-sim-input'),
    spArmBtn: $('sp-arm-btn'),
    spRealMicBtn: $('sp-real-mic-btn'),
    spCandidatesCard: $('sp-candidates-card'),
    spCandidatesList: $('sp-candidates-list'),
    spLastResult: $('sp-last-result'),
    spClipboardBox: $('sp-clipboard-box'),
    spCopyBtn: $('sp-copy-btn'),
    spSearchProvider: $('sp-search-provider'),
    spDisplayMode: $('sp-display-mode'),
    spSummaryOutput: $('sp-summary-output'),
    spSummaryTitle: $('sp-summary-title'),
    spSummaryBody: $('sp-summary-body'),

    telemetryDwell: $('telemetry-dwell'),
    telemetryAi: $('telemetry-ai')
  };

  const sandboxHomeNodes = Array.from(dom.tabPageView.childNodes);

  // =========================================================================
  // 5. Dark Mode / Light Mode
  // =========================================================================
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('sanchalan-theme', theme);
    const isDark = theme === 'dark';
    dom.themeIcon.innerHTML = `<use href="${isDark ? '#ic-sun' : '#ic-moon'}"/>`;
    dom.themeLabel.textContent = isDark ? 'Light' : 'Dark';
  }

  // =========================================================================
  // 6. OS-Wide Wake Key (“Sanchalan, let's begin”) & Windows App Manager
  // =========================================================================
  function wakeOSSanchalan(source = 'Wake Key') {
    if (state.osActive) return;
    state.osActive = true;
    dom.osWakeOverlay.classList.add('hidden');
    dom.spOsActive.checked = true;
    dom.spOsDot.className = 'status-dot live';
    dom.spOsStatus.textContent = 'Active across entire Windows OS';
    dom.spGazeDot.className = 'status-dot live';
    dom.spGazeStatus.textContent = 'Active OS-Wide (One-Euro filtered)';
    dom.fpsBadge.textContent = '30 FPS • OS';
    dom.fpsBadge.classList.add('live');
    dom.trayStatusText.textContent = 'OS Active';
    dom.btnTraySanchalan.classList.add('active');
    dom.driverPill.textContent = 'Active';
    dom.driverPill.className = 'state-pill pill-idle';

    completeTask('wake-os');
    setVoiceUI('OS Active', 'pill-idle', 'live', 'Listening across Windows for “sanchalan”', source, 'os_wake_begin');
    setLastResult('SANCHALAN activated system-wide! Move your head cursor across desktop folders, apps & Chrome.');
    showHUD('SANCHALAN OS-Wide Control Activated!', 'idle', 2800);
  }

  function sleepOSSanchalan() {
    state.osActive = false;
    dom.osWakeOverlay.classList.remove('hidden');
    dom.spOsActive.checked = false;
    dom.spOsDot.className = 'status-dot';
    dom.spOsStatus.textContent = 'Standby — say “Sanchalan, let’s begin”';
    dom.spGazeDot.className = 'status-dot';
    dom.spGazeStatus.textContent = 'Waiting for OS Wake Key';
    dom.fpsBadge.textContent = 'STANDBY';
    dom.fpsBadge.classList.remove('live');
    dom.trayStatusText.textContent = 'Standby';
    dom.btnTraySanchalan.classList.remove('active');
    dom.gazeCursor.classList.remove('visible');
    dom.driverPill.textContent = 'Standby';
    dom.driverPill.className = 'state-pill pill-armed';

    setVoiceUI('Standby', 'pill-armed', 'armed', 'Say “Sanchalan, let’s begin”');
    setLastResult('SANCHALAN placed in Standby mode.');
    showHUD('SANCHALAN OS Driver on Standby', 'idle', 2000);
  }

  const APP_WINDOWS = {
    chrome: dom.winChrome,
    explorer: dom.winExplorer,
    notepad: dom.winNotepad,
    settings: dom.winSettings
  };

  function openApp(appName, opts = {}) {
    const win = APP_WINDOWS[appName];
    if (!win) return;

    if (!state.osActive) wakeOSSanchalan('App Launch');

    state.openApps.add(appName);
    win.classList.remove('hidden');
    focusApp(appName);

    if (appName === 'explorer') {
      renderExplorerFolder(opts.folder || state.currentFolder);
      completeTask('open-folder');
    } else if (appName === 'notepad' || appName === 'chrome') {
      completeTask('open-app-os');
    }
    updateTaskbarUI();
  }

  function focusApp(appName) {
    Object.entries(APP_WINDOWS).forEach(([k, el]) => {
      el.classList.toggle('focused', k === appName);
    });
    state.focusedApp = appName;
  }

  function minimizeApp(appName) {
    const win = APP_WINDOWS[appName];
    if (!win) return;
    win.classList.add('hidden');
    if (state.focusedApp === appName) state.focusedApp = null;
    updateTaskbarUI();
  }

  function closeApp(appName) {
    state.openApps.delete(appName);
    minimizeApp(appName);
  }

  function showDesktop() {
    Object.values(APP_WINDOWS).forEach((el) => el.classList.add('hidden'));
    state.focusedApp = null;
    updateTaskbarUI();
    showHUD('Showing Windows Desktop', 'idle', 1600);
  }

  function updateTaskbarUI() {
    document.querySelectorAll('.taskbar-app').forEach((btn) => {
      const app = btn.getAttribute('data-task-app');
      btn.classList.toggle('open', state.openApps.has(app));
    });
  }

  function renderExplorerFolder(folderKey) {
    const folder = VIRTUAL_FOLDERS[folderKey] || VIRTUAL_FOLDERS.documents;
    state.currentFolder = folderKey;
    dom.explorerTitle.textContent = folder.title;
    dom.explorerPath.textContent = folder.path;
    dom.explorerGrid.innerHTML = '';

    folder.items.forEach((item) => {
      const iconId = item.type === 'folder' ? '#ic-folder-violet'
        : item.type === 'notepad' ? '#ic-notepad'
        : item.type === 'video' ? '#ic-video' : '#ic-doc';

      const card = document.createElement('button');
      card.className = 'explorer-item gaze-target';
      card.innerHTML = `<svg class="ic lg"><use href="${iconId}"/></svg><span>${escapeHtml(item.name)}</span>`;
      card.addEventListener('click', () => activateExplorerItem(item, card));
      card._explorerItem = item;
      dom.explorerGrid.appendChild(card);
    });
  }

  function activateExplorerItem(item, cardEl) {
    dom.explorerGrid.querySelectorAll('.explorer-item').forEach((c) => c.classList.remove('selected'));
    if (cardEl) cardEl.classList.add('selected');

    if (item.type === 'folder' && item.target) {
      renderExplorerFolder(item.target);
      showHUD(`Opened folder: ${item.name}`, 'idle', 1600);
      return;
    }
    dom.explorerPreview.innerHTML = `
      <strong>${escapeHtml(item.name)}</strong>
      <p>${escapeHtml(item.info)}</p>
      <p style="margin-top:10px; font-size:11.5px; color:var(--primary);">Opened hands-free via SANCHALAN OS-Wide Control.</p>
    `;
    showHUD(`Inspecting ${item.name}`, 'idle', 1600);
  }

  function createNewFolderInExplorer() {
    const folder = VIRTUAL_FOLDERS[state.currentFolder];
    const num = folder.items.filter((i) => i.name.startsWith('New Folder')).length + 1;
    const name = num === 1 ? 'New Folder' : `New Folder (${num})`;
    folder.items.push({ name, type: 'folder', info: 'Created hands-free via SANCHALAN OS-Wide File Explorer.' });
    renderExplorerFolder(state.currentFolder);
    showHUD(`Created "${name}"`, 'idle', 1800);
  }

  // =========================================================================
  // 7. Tour Controller
  // =========================================================================
  function renderTourUI() {
    const chapter = TOUR_CHAPTERS[state.stepIndex];

    dom.stepper.innerHTML = '';
    TOUR_CHAPTERS.forEach((ch, idx) => {
      const allDone = ch.tasks.every((t) => state.completedTasks.has(t.id));
      const btn = document.createElement('button');
      btn.className = 'step-pill' + (idx === state.stepIndex ? ' active' : '') + (allDone ? ' completed' : '');
      btn.textContent = (allDone ? '✓ ' : '') + ch.short;
      btn.addEventListener('click', () => goToStep(idx));
      dom.stepper.appendChild(btn);
    });

    dom.calloutStepNum.textContent = `Step ${state.stepIndex + 1} of ${TOUR_CHAPTERS.length}`;
    dom.calloutTitle.textContent = chapter.title;
    dom.calloutDesc.textContent = chapter.desc;

    dom.calloutTasks.innerHTML = '';
    chapter.tasks.forEach((task) => {
      const done = state.completedTasks.has(task.id);
      const chip = document.createElement('span');
      chip.className = 'task-chip' + (done ? ' done' : '');
      chip.textContent = (done ? '✓ ' : '○ ') + task.label;
      dom.calloutTasks.appendChild(chip);
    });

    dom.btnPrev.disabled = state.stepIndex === 0;
    dom.btnNext.textContent = state.stepIndex === TOUR_CHAPTERS.length - 1 ? 'Finish' : 'Next →';

    document.querySelectorAll('.tour-highlight').forEach((el) => el.classList.remove('tour-highlight'));
    if (chapter.highlightSelector) {
      const target = document.querySelector(chapter.highlightSelector);
      if (target) target.classList.add('tour-highlight');
    }
  }

  function completeTask(taskId) {
    if (!state.completedTasks.has(taskId)) {
      state.completedTasks.add(taskId);
      renderTourUI();
    }
  }

  function goToStep(idx) {
    state.stepIndex = Math.max(0, Math.min(TOUR_CHAPTERS.length - 1, idx));
    const chapter = TOUR_CHAPTERS[state.stepIndex];

    if (chapter.id === 'os-wake') {
      showDesktop();
    } else if (chapter.id === 'desktop-apps') {
      if (!state.osActive) wakeOSSanchalan('Tour Step');
      showDesktop();
    } else if (chapter.app === 'chrome') {
      openApp('chrome');
      if (state.activeTabId !== 1 && chapter.id !== 'voice-nav') activateTab(1, false);
      if (typeof chapter.scrollTo === 'number') {
        dom.viewportContent.scrollTo({ top: chapter.scrollTo, behavior: 'smooth' });
      }
    }
    renderTourUI();
  }

  async function runChapterDemo() {
    if (state.demoRunning) return;
    state.demoRunning = true;
    dom.btnDemo.disabled = true;
    const chapter = TOUR_CHAPTERS[state.stepIndex];
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));

    try {
      if (chapter.id === 'os-wake') {
        processVoiceUtterance("Sanchalan, let's begin");
        await wait(600);
        await animateGazeToElement(document.querySelector('[data-open-app="chrome"]'), 700);
        completeTask('move-gaze');
      } else if (chapter.id === 'desktop-apps') {
        if (!state.osActive) wakeOSSanchalan('Demo');
        showDesktop();
        await wait(300);
        await animateGazeToElement(document.querySelector('[data-folder="documents"]'), 650);
        openApp('explorer', { folder: 'documents' });
        await wait(900);
        processVoiceUtterance('sanchalan open notepad');
      } else if (chapter.id === 'calibration') {
        openApp('chrome');
        startHeadCalibration();
        await wait(450);
        for (let i = 0; i < 5; i++) { advanceHeadCalibration(); await wait(420); }
        await wait(350);
        startMouthCalibration();
        await wait(500); advanceMouthCalibration();
        await wait(500); advanceMouthCalibration();
      } else if (chapter.id === 'dwell-zones') {
        openApp('chrome');
        await wait(300);
        const cRect = dom.viewportWrapper.getBoundingClientRect();
        const dRect = dom.osDesktop.getBoundingClientRect();
        await animateGazeToPoint(cRect.left - dRect.left + cRect.width / 2, cRect.bottom - dRect.top - 16, 600);
        await wait(650);
        await animateGazeToElement(document.querySelector('[data-demo-action="ping-button"]'), 600);
        simulateMouthTap();
      } else if (chapter.id === 'ai-previews') {
        openApp('chrome');
        dom.viewportContent.scrollTo({ top: 180, behavior: 'smooth' });
        await wait(350);
        await animateGazeToElement(document.querySelector('[data-summary-id="wcag"]'), 600);
        openAISummary('wcag');
        await wait(2000);
        await animateGazeToElement(document.querySelector('[data-summary-id="youtube"]'), 600);
        openAISummary('youtube');
      } else if (chapter.id === 'voice-nav') {
        openApp('chrome');
        processVoiceUtterance('switch time YouTube');
        await wait(1000);
        processVoiceUtterance('sanchalan switch to tab github');
        await wait(1100);
        processVoiceUtterance('sanchalan choose 1');
        await wait(950);
        processVoiceUtterance('sanchalan open whatsapp');
      } else if (chapter.id === 'dictation') {
        openApp('chrome');
        dom.viewportContent.scrollTo({ top: 540, behavior: 'smooth' });
        await wait(350);
        dom.demoComposer.focus();
        dom.demoComposer.selectionStart = dom.demoComposer.selectionEnd = dom.demoComposer.value.length;
        processVoiceUtterance('sanchalan start dictation');
        await wait(650);
        processVoiceUtterance('new line Hands free dictation works across Chrome and Notepad comma with spoken punctuation period');
        await wait(1000);
        processVoiceUtterance('stop dictation');
      } else if (chapter.id === 'gaze-select') {
        openApp('chrome');
        dom.viewportContent.scrollTo({ top: 370, behavior: 'smooth' });
        await wait(350);
        const pRect = dom.selectableParagraph.getBoundingClientRect();
        const dRect = dom.osDesktop.getBoundingClientRect();
        await animateGazeToPoint(pRect.left - dRect.left + 35, pRect.top - dRect.top + 14, 550);
        processVoiceUtterance('sanchalan start copy');
        await wait(650);
        await animateGazeToPoint(pRect.left - dRect.left + 310, pRect.top - dRect.top + 42, 700);
        processVoiceUtterance('sanchalan end copy');
        await wait(1100);
        dom.demoComposer.focus();
        dom.demoComposer.setSelectionRange(0, 28);
        processVoiceUtterance('sanchalan cut selected text');
        await wait(1000);
        processVoiceUtterance('confirm cut');
      }
    } finally {
      state.demoRunning = false;
      dom.btnDemo.disabled = false;
    }
  }

  function animateGazeToPoint(x, y, duration = 600) {
    return new Promise((resolve) => {
      state.inDesktop = true;
      if (state.osActive && state.gazeEnabled) dom.gazeCursor.classList.add('visible');
      const startX = state.targetX;
      const startY = state.targetY;
      const start = performance.now();
      function frame(now) {
        const t = Math.min(1, (now - start) / duration);
        const ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
        state.targetX = startX + (x - startX) * ease;
        state.targetY = startY + (y - startY) * ease;
        if (t < 1) requestAnimationFrame(frame);
        else resolve();
      }
      requestAnimationFrame(frame);
    });
  }

  function animateGazeToElement(el, duration = 600) {
    if (!el) return Promise.resolve();
    const eRect = el.getBoundingClientRect();
    const dRect = dom.osDesktop.getBoundingClientRect();
    return animateGazeToPoint(eRect.left - dRect.left + eRect.width / 2, eRect.top - dRect.top + eRect.height / 2, duration);
  }

  // =========================================================================
  // 8. Virtual Chrome Tabs & Navigation
  // =========================================================================
  function renderTabs() {
    dom.tabsList.innerHTML = '';
    state.tabs.forEach((tab, idx) => {
      const el = document.createElement('div');
      el.className = 'chrome-tab' + (tab.id === state.activeTabId ? ' active' : '');
      el.setAttribute('role', 'tab');
      el.innerHTML = `
        <span class="tab-num">${idx + 1}</span>
        <span class="tab-label" title="${escapeHtml(tab.title)}">${escapeHtml(tab.title)}</span>
        ${state.tabs.length > 1 ? '<button class="tab-close" title="Close tab">×</button>' : ''}
      `;
      el.addEventListener('click', (e) => {
        if (e.target.classList.contains('tab-close')) closeTabById(tab.id);
        else activateTab(tab.id, true);
      });
      dom.tabsList.appendChild(el);
    });

    const active = state.tabs.find((t) => t.id === state.activeTabId);
    if (active) {
      dom.addressUrl.textContent = active.url;
      renderTabContent(active);
    }
  }

  function renderTabContent(tab) {
    if (tab.kind === 'sandbox') {
      dom.tabPageView.innerHTML = '';
      sandboxHomeNodes.forEach((node) => dom.tabPageView.appendChild(node));
    } else {
      dom.tabPageView.innerHTML = `
        <div class="alt-tab-page">
          <span class="pill-tag">${escapeHtml(tab.domain)}</span>
          <h2>${escapeHtml(tab.heading || tab.title)}</h2>
          <p>${escapeHtml(tab.body || '')}</p>
          ${tab.results ? tab.results.map((r) => `
            <div class="search-result-item">
              <a href="#result" onclick="return false;">${escapeHtml(r.title)}</a>
              <p>${escapeHtml(r.snippet)}</p>
            </div>
          `).join('') : ''}
          <div style="margin-top:14px;">
            <button class="btn-demo primary" id="btn-return-sandbox">← Return to SANCHALAN Sandbox (Tab 1)</button>
          </div>
        </div>
      `;
      const retBtn = $('btn-return-sandbox');
      if (retBtn) retBtn.addEventListener('click', () => activateTab(1, true));
    }
  }

  function activateTab(tabId, recordHistory = true) {
    if (!state.tabs.some((t) => t.id === tabId)) return;
    if (state.activeTabId !== tabId && state.selectionMode) {
      cancelGazeSelection('Selection cancelled on tab switch.');
    }
    state.activeTabId = tabId;
    if (recordHistory) {
      state.navHistory = state.navHistory.slice(0, state.navIndex + 1);
      state.navHistory.push(tabId);
      state.navIndex = state.navHistory.length - 1;
    }
    renderTabs();
  }

  function closeTabById(tabId) {
    if (state.tabs.length <= 1) return false;
    const idx = state.tabs.findIndex((t) => t.id === tabId);
    if (idx === -1) return false;
    state.tabs.splice(idx, 1);
    if (state.activeTabId === tabId) {
      state.activeTabId = state.tabs[Math.max(0, idx - 1)].id;
    }
    renderTabs();
    return true;
  }

  function navigateHistory(dir) {
    const targetIdx = state.navIndex + dir;
    flashButton(dir < 0 ? dom.btnBack : dom.btnForward);
    if (targetIdx >= 0 && targetIdx < state.navHistory.length) {
      state.navIndex = targetIdx;
      activateTab(state.navHistory[state.navIndex], false);
      showHUD(dir < 0 ? 'Navigated Back' : 'Navigated Forward', 'idle', 1800);
    } else {
      showHUD(dir < 0 ? 'Back triggered (start of history)' : 'Forward triggered (latest page)', 'idle', 1800);
    }
  }

  function flashButton(btn) {
    if (!btn) return;
    btn.classList.add('flash');
    setTimeout(() => btn.classList.remove('flash'), 350);
  }

  // =========================================================================
  // 9. OS-Wide Head Tracking, Magnetic Snap, Dwell & Edge Zones
  // =========================================================================
  function isElementVisibleOnDesktop(el) {
    if (!el || el.offsetParent === null) return false;
    // When a calibration overlay is active, only target elements inside that overlay
    if (!dom.headCalOverlay.classList.contains('hidden')) return dom.headCalOverlay.contains(el);
    if (!dom.mouthCalOverlay.classList.contains('hidden')) return dom.mouthCalOverlay.contains(el);
    // Ignore elements inside minimized/hidden windows
    const parentWin = el.closest('.os-window');
    if (parentWin && parentWin.classList.contains('hidden')) return false;
    // Ignore desktop icons covered by a focused window
    if (el.classList.contains('desktop-icon') && state.focusedApp) {
      const winRect = APP_WINDOWS[state.focusedApp].getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      if (elRect.left >= winRect.left && elRect.right <= winRect.right && elRect.top >= winRect.top && elRect.bottom <= winRect.bottom) {
        return false;
      }
    }
    return true;
  }

  function startGazeLoop() {
    const CIRCUMFERENCE = 125.66;

    function tick(now) {
      const dx = state.targetX - state.cursorX;
      const dy = state.targetY - state.cursorY;
      const dist = Math.hypot(dx, dy);
      const alpha = dist > 40 ? 0.28 : 0.14;

      state.cursorX += dx * alpha;
      state.cursorY += dy * alpha;

      const dRect = dom.osDesktop.getBoundingClientRect();

      // Realistic head-turn animation (head stays anchored on neck, features turn in 3D perspective)
      if (dRect.width > 0 && dRect.height > 0) {
        const normX = (state.cursorX / dRect.width) * 2 - 1;
        const normY = (state.cursorY / dRect.height) * 2 - 1;
        dom.telYaw.textContent = `${(normX * 22).toFixed(1)}°`;
        dom.telPitch.textContent = `${(normY * 16).toFixed(1)}°`;

        const headTilt = normX * 3.2;
        const pivotX = 90 + normX * 2.2;
        const pivotY = 58 + normY * 1.6;
        dom.avatarHead.setAttribute('transform', `translate(${pivotX.toFixed(1)}, ${pivotY.toFixed(1)}) rotate(${headTilt.toFixed(2)})`);

        if (dom.avatarFaceFeatures) {
          const turnX = normX * 7.2;
          const turnY = normY * 4.2;
          const scaleX = 1 - Math.abs(normX) * 0.08;
          dom.avatarFaceFeatures.setAttribute('transform', `translate(${turnX.toFixed(1)}, ${turnY.toFixed(1)}) scale(${scaleX.toFixed(3)}, 1)`);
        }
        if (dom.earLeft && dom.earRight) {
          dom.earLeft.setAttribute('opacity', String(Math.max(0.25, 0.85 - normX * 0.45).toFixed(2)));
          dom.earRight.setAttribute('opacity', String(Math.max(0.25, 0.85 + normX * 0.45).toFixed(2)));
        }

        dom.pupilLeft.setAttribute('cx', (-12 + normX * 2.4).toFixed(1));
        dom.pupilLeft.setAttribute('cy', (-5 + normY * 1.4).toFixed(1));
        dom.pupilRight.setAttribute('cx', (12 + normX * 2.4).toFixed(1));
        dom.pupilRight.setAttribute('cy', (-5 + normY * 1.4).toFixed(1));
      }

      if (state.osActive && state.gazeEnabled && state.inDesktop) {
        dom.gazeCursor.classList.add('visible');

        let displayX = state.cursorX;
        let displayY = state.cursorY;
        let nearest = null;
        let nearestDist = 45;

        const targets = dom.osDesktop.querySelectorAll('.gaze-target');
        targets.forEach((el) => {
          if (!isElementVisibleOnDesktop(el)) return;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) return;
          const left = r.left - dRect.left;
          const right = r.right - dRect.left;
          const top = r.top - dRect.top;
          const bottom = r.bottom - dRect.top;
          const clampedX = Math.max(left, Math.min(state.cursorX, right));
          const clampedY = Math.max(top, Math.min(state.cursorY, bottom));
          const d = Math.hypot(state.cursorX - clampedX, state.cursorY - clampedY);
          if (d < nearestDist) {
            nearestDist = d;
            nearest = { el, cx: (left + right) / 2, cy: (top + bottom) / 2, inside: d === 0 };
          }
        });

        if (state.snappedEl && (!nearest || nearest.el !== state.snappedEl)) {
          state.snappedEl.classList.remove('gaze-snapped');
        }

        if (nearest) {
          state.snappedEl = nearest.el;
          nearest.el.classList.add('gaze-snapped');
          dom.gazeCursor.classList.add('snapped');
          if (!nearest.inside) {
            displayX = state.cursorX + (nearest.cx - state.cursorX) * 0.35;
            displayY = state.cursorY + (nearest.cy - state.cursorY) * 0.35;
          }

          if (state.dwellTarget !== nearest.el) {
            state.dwellTarget = nearest.el;
            state.dwellStart = now;
            state.dwellTriggered = false;
          } else if (!state.dwellTriggered) {
            const ratio = Math.min(1, (now - state.dwellStart) / state.dwellMs);
            dom.dwellProgress.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - ratio));
            if (ratio >= 1) {
              state.dwellTriggered = true;
              activateGazeElement(nearest.el, 'Dwell');
            }
          }
        } else {
          state.snappedEl = null;
          state.dwellTarget = null;
          state.dwellTriggered = false;
          dom.gazeCursor.classList.remove('snapped');
          dom.dwellProgress.style.strokeDashoffset = String(CIRCUMFERENCE);
        }

        dom.gazeCursor.style.left = `${displayX}px`;
        dom.gazeCursor.style.top = `${displayY}px`;

        if (state.selectionMode) {
          dom.gazeEndMarker.classList.remove('hidden');
          dom.gazeEndMarker.style.left = `${state.cursorX}px`;
          dom.gazeEndMarker.style.top = `${state.cursorY}px`;
        }

        // Edge zones inside Chrome when Chrome is visible & focused
        if (!dom.winChrome.classList.contains('hidden') && state.focusedApp === 'chrome') {
          const vRect = dom.viewportWrapper.getBoundingClientRect();
          const vx = state.cursorX - (vRect.left - dRect.left);
          const vy = state.cursorY - (vRect.top - dRect.top);
          const insideV = vx >= 0 && vx <= vRect.width && vy >= 0 && vy <= vRect.height;

          const inTop = insideV && vy < 42;
          const inBottom = insideV && vy > vRect.height - 42;
          const inLeft = insideV && vx < 42 && !inTop && !inBottom;
          const inRight = insideV && vx > vRect.width - 42 && !inTop && !inBottom;

          dom.zoneTop.classList.toggle('active', inTop);
          dom.zoneBottom.classList.toggle('active', inBottom);
          dom.zoneLeft.classList.toggle('active', inLeft);
          dom.zoneRight.classList.toggle('active', inRight);

          if (inTop) { dom.viewportContent.scrollTop -= 4.5; completeTask('trigger-edge'); }
          else if (inBottom) { dom.viewportContent.scrollTop += 4.5; completeTask('trigger-edge'); }
          else if ((inLeft || inRight) && now - state.lastNavZoneAt > 1800) {
            state.lastNavZoneAt = now;
            completeTask('trigger-edge');
            navigateHistory(inLeft ? -1 : 1);
          }
        } else {
          dom.zoneTop.classList.remove('active');
          dom.zoneBottom.classList.remove('active');
          dom.zoneLeft.classList.remove('active');
          dom.zoneRight.classList.remove('active');
        }
      } else {
        dom.gazeCursor.classList.remove('visible');
      }

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  function activateGazeElement(el, source) {
    // Desktop icon
    const appToOpen = el.getAttribute('data-open-app');
    if (appToOpen) {
      openApp(appToOpen, { folder: el.getAttribute('data-folder') });
      showHUD(`Opened ${appToOpen} via ${source}`, 'idle', 1700);
      return;
    }
    // Taskbar app button
    const taskApp = el.getAttribute('data-task-app');
    if (taskApp) {
      if (state.focusedApp === taskApp && !APP_WINDOWS[taskApp].classList.contains('hidden')) {
        minimizeApp(taskApp);
      } else {
        openApp(taskApp);
      }
      return;
    }
    // Explorer item
    if (el._explorerItem) {
      activateExplorerItem(el._explorerItem, el);
      return;
    }
    // AI Preview Link
    const summaryId = el.getAttribute('data-summary-id');
    if (summaryId) {
      if (state.selectionMode) return;
      openAISummary(summaryId);
      return;
    }
    // Demo Action
    const action = el.getAttribute('data-demo-action');
    if (action) {
      triggerDemoAction(action, source);
      return;
    }
    // Simulated Voice Button
    const simVoice = el.getAttribute('data-sim-voice');
    if (simVoice) {
      processVoiceUtterance(simVoice);
      return;
    }
    // Generic clickable button fallback (also covers OSK keys, Smart Wheel, & Calibration targets)
    el.click();
  }

  function triggerDemoAction(action, source) {
    if (action === 'ping-button') {
      if (source === 'Mouth Click') completeTask('trigger-mouth-click');
      dom.heroFeedback.textContent = `Activated via ${source} (Magnetic snap + ${state.dwellMs}ms dwell)`;
      pulsePipeline('pipe-dwell');
    } else if (action === 'open-cal') {
      startHeadCalibration();
    } else if (action === 'open-mouth-cal') {
      startMouthCalibration();
    }
  }

  function pulsePipeline(id) {
    const el = $(id);
    if (!el) return;
    el.classList.add('pulse');
    setTimeout(() => el.classList.remove('pulse'), 700);
  }

  // =========================================================================
  // 10. Mouth Click & 900ms Gesture Arming
  // =========================================================================
  let mouthHoldTimer = null;
  let mouthHoldInterval = null;
  let mouthHoldStart = 0;
  let mouthGestureFired = false;

  function beginMouthOpen() {
    dom.avatarMouth.setAttribute('ry', '7.5');
    dom.btnMouthAction.classList.add('holding');
    mouthHoldStart = performance.now();
    mouthGestureFired = false;

    if (state.gestureArmEnabled) {
      mouthHoldInterval = setInterval(() => {
        const pct = Math.min(100, ((performance.now() - mouthHoldStart) / 900) * 100);
        dom.mouthHoldFill.style.width = `${pct}%`;
      }, 30);

      mouthHoldTimer = setTimeout(() => {
        mouthGestureFired = true;
        clearInterval(mouthHoldInterval);
        dom.mouthHoldFill.style.width = '100%';
        if (!state.osActive) wakeOSSanchalan('Mouth Hold');
        armVoiceCommands('Mouth Gesture (900ms hold)');
      }, 900);
    }
  }

  function endMouthOpen() {
    dom.avatarMouth.setAttribute('ry', '1.8');
    dom.btnMouthAction.classList.remove('holding');
    clearTimeout(mouthHoldTimer);
    clearInterval(mouthHoldInterval);
    setTimeout(() => { dom.mouthHoldFill.style.width = '0%'; }, 150);
    if (mouthGestureFired) return;
    if (state.mouthClickEnabled) simulateMouthTap();
  }

  function simulateMouthTap() {
    const now = performance.now();
    if (now - state.lastMouthClickAt < 800) {
      showHUD('Mouth click cooldown (800ms)', 'idle', 1000);
      return;
    }
    state.lastMouthClickAt = now;
    completeTask('trigger-mouth-click');

    if (state.snappedEl) {
      activateGazeElement(state.snappedEl, 'Mouth Click');
      showHUD('Mouth Click activated target', 'idle', 1600);
    } else {
      dom.heroFeedback.textContent = 'Mouth-open click fired! Aim near any desktop icon, folder, or button.';
      showHUD('Mouth Click fired', 'idle', 1400);
    }
  }

  // =========================================================================
  // 11. Chrome Built-in AI Streaming Link & YouTube Previews
  // =========================================================================
  function openAISummary(summaryId) {
    const item = AI_SUMMARIES[summaryId];
    if (!item) return;

    clearInterval(state.streamTimer);
    pulsePipeline('pipe-ai');
    dom.telemetryAi.textContent = 'Streaming Gemini Nano...';

    if (summaryId === 'youtube') completeTask('preview-youtube');
    else completeTask('preview-article');

    const cached = state.summaryCache.has(summaryId);
    const fullHtml = '<ul>' + item.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('') + '</ul>';

    const showInTooltip = state.displayMode === 'tooltip' || state.displayMode === 'both';
    const showInPanel = state.displayMode === 'panel' || state.displayMode === 'both';

    if (showInTooltip) {
      dom.aiTooltip.classList.remove('hidden');
      dom.tooltipBadge.textContent = item.api;
      dom.tooltipCache.classList.toggle('hidden', !cached);
      dom.tooltipTitle.textContent = item.title;
      dom.tooltipBody.innerHTML = '';
    } else {
      dom.aiTooltip.classList.add('hidden');
    }

    if (showInPanel) {
      dom.spSummaryOutput.classList.remove('hidden');
      dom.spSummaryTitle.textContent = item.title;
      dom.spSummaryBody.innerHTML = '';
    }

    if (cached) {
      if (showInTooltip) dom.tooltipBody.innerHTML = fullHtml;
      if (showInPanel) dom.spSummaryBody.innerHTML = fullHtml;
      dom.telemetryAi.textContent = 'Instant Cache Hit (30m TTL)';
      return;
    }

    const tokens = item.bullets.join(' || ').split(' ');
    let idx = 0;
    state.streamTimer = setInterval(() => {
      idx += 2;
      const partial = tokens.slice(0, idx).join(' ').split(' || ').filter(Boolean);
      const html = '<ul>' + partial.map((b) => `<li>${escapeHtml(b)}</li>`).join('') + '</ul>';
      if (showInTooltip) dom.tooltipBody.innerHTML = html;
      if (showInPanel) dom.spSummaryBody.innerHTML = html;

      if (idx >= tokens.length) {
        clearInterval(state.streamTimer);
        state.summaryCache.set(summaryId, fullHtml);
        dom.telemetryAi.textContent = 'Ready (Cached 30m)';
      }
    }, 35);
  }

  // =========================================================================
  // 12. Fuzzy & ASR-Tolerant OS-Wide & Browser Voice Engine
  // =========================================================================
  const WAKE_PHONETIC_SET = new Set([
    'sanchalan', 'sanchaalan', 'sanchalaan', 'sanchal', 'sanchala', 'sanchalon',
    'sanchar', 'sanjalan', 'sanjay', 'sanchez', 'sankalp', 'chalan', 'chalen',
    'central', 'sunshine', 'sanchalin', 'sanchulan', 'sanchallan', 'sanchalen'
  ]);
  const WAKE_PREFIX_REGEX = /^(?:hey|ok|okay|hi|hello)\s+/i;
  const OS_WAKE_INTENT_REGEX = /^(?:let'?s\s+begin|let\s+us\s+begin|begin|wake\s+up|turn\s+on|activate|start\s+system|start\s+sanchalan|power\s+on|let'?s\s+start|let'?s\s+go|come\s+on)$/i;
  const STOP_DICTATION_EXACT = /^(?:stop dictation|stop typing|stop writing|end dictation|finish dictation|finish typing|done typing|done writing|stop voice typing|stop listening)$/i;

  function levenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[m][n];
  }

  function isFuzzyWakeWord(token) {
    const clean = token.toLowerCase().replace(/[^a-z]/g, '');
    if (!clean || clean.length < 4) return false;
    if (WAKE_PHONETIC_SET.has(clean)) return true;
    return levenshtein(clean, 'sanchalan') <= 3;
  }

  // Extracts fuzzy wake word from start of utterance (handles 1-word and 2-word ASR splits like "sun chalan" / "son chalan")
  function parseWakePrefix(rawText) {
    const trimmed = rawText.replace(WAKE_PREFIX_REGEX, '').trim();
    const tokens = trimmed.split(/\s+/);
    if (!tokens.length) return { hasWake: false, matchedWake: '', rest: trimmed };

    // Check 2-word split first (e.g. "sun chalan", "san chalan", "sun salon", "son chalan")
    if (tokens.length >= 2) {
      const joined2 = (tokens[0] + tokens[1]).toLowerCase().replace(/[^a-z]/g, '');
      if (isFuzzyWakeWord(joined2)) {
        const rest = tokens.slice(2).join(' ').replace(/^[,.:;-]+\s*/, '').trim();
        return { hasWake: true, matchedWake: `${tokens[0]} ${tokens[1]}`, rest };
      }
    }
    // Check 1-word fuzzy match (e.g. "sanchalan", "sanchal", "sanjalan", "chalan", "central")
    if (isFuzzyWakeWord(tokens[0])) {
      const rest = tokens.slice(1).join(' ').replace(/^[,.:;-]+\s*/, '').trim();
      return { hasWake: true, matchedWake: tokens[0], rest };
    }
    return { hasWake: false, matchedWake: '', rest: trimmed };
  }

  function setVoiceUI(pillText, pillClass, dotClass, statusMsg, heard, interpreted) {
    dom.spVoicePill.textContent = pillText;
    dom.spVoicePill.className = `state-pill ${pillClass}`;
    dom.spVoiceDot.className = `status-dot ${dotClass}`;
    dom.spVoiceStatusText.textContent = statusMsg;
    if (heard !== undefined) dom.spHeard.textContent = heard;
    if (interpreted !== undefined) dom.spInterpreted.textContent = interpreted;
  }

  function clearArmedUI() {
    clearTimeout(state.armTimer);
    clearInterval(state.armCountdownInterval);
    dom.spArmBtn.classList.remove('armed-btn');
    dom.spArmBtn.textContent = 'Arm Command (10s)';
    dom.voiceSimInput.classList.remove('armed-input');
    dom.voiceSimInput.placeholder = 'Speak or type e.g. "sanchalan open documents"';
  }

  function showHUD(text, mode = 'idle', durationMs = 2500) {
    clearTimeout(state.hudHideTimer);
    dom.inpageHud.classList.remove('hidden');
    dom.hudText.textContent = text;
    dom.hudDot.className = 'hud-dot ' + (mode === 'armed' ? 'armed' : mode === 'dictating' ? 'dictating' : mode === 'error' ? 'error' : '');
    if (durationMs > 0) {
      state.hudHideTimer = setTimeout(() => {
        if (state.voiceState === 'idle') dom.inpageHud.classList.add('hidden');
      }, durationMs);
    }
  }

  function setLastResult(msg, ok = true) {
    dom.spLastResult.textContent = msg;
    dom.spLastResult.style.color = ok ? 'var(--text)' : 'var(--red)';
  }

  function armVoiceCommands(source = 'Wake Phrase') {
    clearArmedUI();
    state.voiceState = 'armed';
    let remaining = 10;

    dom.spArmBtn.classList.add('armed-btn');
    dom.spArmBtn.textContent = `Armed (${remaining}s) — Cancel`;
    dom.voiceSimInput.classList.add('armed-input');
    dom.voiceSimInput.placeholder = 'Armed! Speak or type any command (no "Sanchalan" needed)...';
    if (source === 'Manual Arm Button') dom.voiceSimInput.focus();

    setVoiceUI('Listening', 'pill-armed', 'armed', `Armed via ${source} (${remaining}s)`, source, 'Armed (10s window)');
    setLastResult('Command mode armed! Speak aloud or type any command (e.g. "open documents", "next tab", "dark mode").');
    showHUD(`Listening for command... (${remaining}s)`, 'armed', 0);

    state.armCountdownInterval = setInterval(() => {
      remaining -= 1;
      if (remaining > 0 && state.voiceState === 'armed') {
        dom.spArmBtn.textContent = `Armed (${remaining}s) — Cancel`;
        dom.spVoiceStatusText.textContent = `Listening for command... (${remaining}s)`;
        dom.hudText.textContent = `Listening for command... (${remaining}s)`;
      }
    }, 1000);

    state.armTimer = setTimeout(() => {
      if (state.voiceState === 'armed') {
        clearArmedUI();
        state.voiceState = 'idle';
        setVoiceUI('OS Active', 'pill-idle', 'live', 'Listening for “sanchalan”');
        showHUD('Command window timed out.', 'idle', 1800);
      }
    }, 10000);
  }

  function processVoiceUtterance(rawInput) {
    const raw = (rawInput || '').trim();
    if (!raw) return;

    dom.spHeard.textContent = `“${raw}”`;
    dom.wakeLiveHeard.textContent = `Heard: “${raw}”`;
    const cleaned = raw.replace(/[.!?]+$/, '').trim();
    const wakeInfo = parseWakePrefix(cleaned);

    // 0. System-Wide OS Wake Key ("Sanchalan, let's begin" + fuzzy wake & synonyms)
    if (
      (wakeInfo.hasWake && OS_WAKE_INTENT_REGEX.test(wakeInfo.rest)) ||
      /^(?:let'?s\s+begin|let\s+us\s+begin|wake\s+up\s+sanchalan)$/i.test(cleaned)
    ) {
      wakeOSSanchalan(`“${raw}”`);
      return;
    }

    // If SANCHALAN is still in OS Standby, prompt the wake key!
    if (!state.osActive) {
      setVoiceUI('Standby', 'pill-armed', 'armed', 'Say “Sanchalan, let’s begin” to start', `“${raw}”`, 'waiting_for_wake_key');
      setLastResult('SANCHALAN is in Standby. Say “Sanchalan, let’s begin” (or “wake up”) to activate across Windows.', false);
      return;
    }

    // 1. Dictation mode (wake-word-free tolerant stop detection)
    if (state.voiceState === 'dictating') {
      if (STOP_DICTATION_EXACT.test(cleaned) || (wakeInfo.hasWake && STOP_DICTATION_EXACT.test(wakeInfo.rest))) {
        state.voiceState = 'idle';
        completeTask('stop-dict');
        setVoiceUI('OS Active', 'pill-idle', 'live', 'Listening for “sanchalan”', `“${raw}”`, 'stop_dictation');
        setLastResult('Dictation stopped.');
        showHUD('Dictation stopped', 'idle', 1800);
        return;
      }
      insertDictatedText(raw);
      return;
    }

    // 2. Confirmation states
    const lowerNoWake = (wakeInfo.hasWake ? wakeInfo.rest : cleaned).toLowerCase();
    if (state.voiceState === 'waiting-close-confirmation') {
      if (/^(?:confirm close|yes close|yes|confirm)$/i.test(lowerNoWake)) {
        state.voiceState = 'idle';
        const closed = closeTabById(state.activeTabId);
        setVoiceUI('OS Active', 'pill-idle', 'live', 'Listening for “sanchalan”', `“${raw}”`, 'confirm_close');
        setLastResult(closed ? 'Closed current Chrome tab.' : 'Cannot close the last tab.', closed);
        showHUD(closed ? 'Tab closed' : 'Last tab kept open', closed ? 'idle' : 'error', 2000);
        return;
      }
      if (/^(?:cancel|cancel close|no|never mind)$/i.test(lowerNoWake)) {
        state.voiceState = 'idle';
        setVoiceUI('OS Active', 'pill-idle', 'live', 'Listening for “sanchalan”', `“${raw}”`, 'cancel_close');
        setLastResult('Close cancelled.');
        return;
      }
    }

    if (state.voiceState === 'waiting-cut-confirmation') {
      if (/^(?:confirm cut|yes cut|yes|confirm)$/i.test(lowerNoWake)) { executeConfirmedCut(raw); return; }
      if (/^(?:cancel|cancel cut|no|never mind)$/i.test(lowerNoWake)) {
        state.pendingCutData = null;
        state.voiceState = 'idle';
        setVoiceUI('OS Active', 'pill-idle', 'live', 'Listening for “sanchalan”', `“${raw}”`, 'cancel_cut');
        setLastResult('Cut cancelled — text preserved.');
        return;
      }
    }

    const commandText = wakeInfo.hasWake ? wakeInfo.rest : cleaned;

    if (wakeInfo.hasWake && !commandText) {
      armVoiceCommands(`Wake (“${wakeInfo.matchedWake}”)`);
      return;
    }

    const isDirectAlias = /^(?:switch\s+time|change\s+time|go\s+to\s+time|choose\s+[1-5]|confirm\s+close|confirm\s+cut|cancel\s+(?:selection|copy|cut))/i.test(commandText);
    if (!wakeInfo.hasWake && state.voiceState !== 'armed' && !isDirectAlias && !state.selectionMode) {
      setVoiceUI('OS Active', 'pill-idle', 'live', 'Listening for “sanchalan”', `“${raw}”`, 'Ignored (say “Sanchalan” or click Arm)');
      setLastResult('Ignored — say “Sanchalan” before commands or click Arm Command.', false);
      return;
    }

    clearArmedUI();
    executeCommand(commandText, raw);
  }

  function executeCommand(cmdRaw, originalRaw) {
    const cmd = cmdRaw.trim();
    const lower = cmd.toLowerCase();

    // --- OS-Wide Desktop Commands (Tolerant synonyms & ASR variants) ---
    if (/^(?:go to sleep|sleep|standby|pause sanchalan|turn off|stop sanchalan)$/i.test(lower)) {
      sleepOSSanchalan();
      return;
    }
    if (/(?:open|show|launch|go to)?\s*(?:documents?|docs|doc folder|my files|files)$/i.test(lower)) {
      openApp('explorer', { folder: 'documents' });
      state.voiceState = 'idle';
      setVoiceUI('OS Active', 'pill-idle', 'live', 'Opened Documents', `“${originalRaw}”`, 'os_open_folder(documents)');
      setLastResult('Opened Windows File Explorer → Documents.');
      return;
    }
    if (/(?:open|show|launch|go to)?\s*(?:projects?|project folder|code folder|workspace)$/i.test(lower)) {
      openApp('explorer', { folder: 'projects' });
      state.voiceState = 'idle';
      setVoiceUI('OS Active', 'pill-idle', 'live', 'Opened Projects', `“${originalRaw}”`, 'os_open_folder(projects)');
      setLastResult('Opened Windows File Explorer → Projects.');
      return;
    }
    if (/(?:open|show|launch|go to)?\s*(?:photos?|pictures?|pics|gallery|images|file explorer|explorer)$/i.test(lower)) {
      const isPic = /photo|picture|pic|gallery|image/.test(lower);
      openApp('explorer', { folder: isPic ? 'photos' : 'documents' });
      state.voiceState = 'idle';
      setVoiceUI('OS Active', 'pill-idle', 'live', 'Opened File Explorer', `“${originalRaw}”`, 'os_open_explorer');
      setLastResult('Opened Windows File Explorer.');
      return;
    }
    if (/^(?:new folder|create folder|create new folder|make folder|add folder)$/i.test(lower)) {
      openApp('explorer', { folder: state.currentFolder });
      createNewFolderInExplorer();
      state.voiceState = 'idle';
      setVoiceUI('OS Active', 'pill-idle', 'live', 'Created folder', `“${originalRaw}”`, 'os_new_folder');
      setLastResult('Created a new folder in File Explorer.');
      return;
    }
    if (/(?:open|show|launch|go to)?\s*(?:notepad|note pad|notes|text editor|editor)$/i.test(lower)) {
      openApp('notepad');
      dom.notepadArea.focus();
      state.voiceState = 'idle';
      setVoiceUI('OS Active', 'pill-idle', 'live', 'Opened Notepad', `“${originalRaw}”`, 'os_open_notepad');
      setLastResult('Opened Windows Notepad (ready for dictation or on-screen keyboard).');
      return;
    }
    if (/(?:open|show|launch|go to)?\s*(?:chrome|google chrome|browser|internet|web browser|crown|comb)$/i.test(lower)) {
      openApp('chrome');
      state.voiceState = 'idle';
      setVoiceUI('OS Active', 'pill-idle', 'live', 'Opened Chrome', `“${originalRaw}”`, 'os_open_chrome');
      setLastResult('Opened Chrome Browser.');
      return;
    }
    if (/(?:open|show|launch|go to)?\s*(?:settings|os settings|system settings|accessibility settings)$/i.test(lower)) {
      openApp('settings');
      state.voiceState = 'idle';
      setVoiceUI('OS Active', 'pill-idle', 'live', 'Opened Settings', `“${originalRaw}”`, 'os_open_settings');
      setLastResult('Opened Windows Accessibility Settings.');
      return;
    }
    // --- On-Screen Keyboard & Smart Action Wheel Voice Commands ---
    if (/^(?:open|show|enable|turn on)?\s*(?:keyboard|on ?screen keyboard|virtual keyboard|gaze keyboard)$/i.test(lower)) {
      setOskVisible(true);
      state.voiceState = 'idle';
      setVoiceUI('OS Active', 'pill-idle', 'live', 'On-Screen Keyboard open', `“${originalRaw}”`, 'open_keyboard');
      setLastResult('Opened Gaze On-Screen Keyboard.');
      return;
    }
    if (/^(?:close|hide|disable|turn off)\s*(?:keyboard|on ?screen keyboard|virtual keyboard)$/i.test(lower)) {
      setOskVisible(false);
      state.voiceState = 'idle';
      setVoiceUI('OS Active', 'pill-idle', 'live', 'Keyboard hidden', `“${originalRaw}”`, 'close_keyboard');
      setLastResult('Hidden On-Screen Keyboard.');
      return;
    }
    if (/^(?:open|show|enable|turn on)?\s*(?:action wheel|smart wheel|smart action wheel|wheel|radial menu|quick wheel)$/i.test(lower)) {
      setWheelVisible(true);
      state.voiceState = 'idle';
      setVoiceUI('OS Active', 'pill-idle', 'live', 'Smart Action Wheel open', `“${originalRaw}”`, 'open_action_wheel');
      setLastResult('Opened Smart Action Wheel for restricted head movement.');
      return;
    }
    if (/^(?:close|hide|disable|turn off)\s*(?:action wheel|smart wheel|smart action wheel|wheel|radial menu)$/i.test(lower)) {
      setWheelVisible(false);
      state.voiceState = 'idle';
      setVoiceUI('OS Active', 'pill-idle', 'live', 'Action Wheel hidden', `“${originalRaw}”`, 'close_action_wheel');
      setLastResult('Hidden Smart Action Wheel.');
      return;
    }
    if (/^(?:show desktop|minimize all|go to desktop|home screen|desktop)$/i.test(lower)) {
      showDesktop();
      state.voiceState = 'idle';
      setVoiceUI('OS Active', 'pill-idle', 'live', 'Showing Desktop', `“${originalRaw}”`, 'os_show_desktop');
      setLastResult('Minimized open windows to show Desktop.');
      return;
    }
    const winCtlMatch = lower.match(/^(close|minimize|hide)\s+(chrome|browser|explorer|file explorer|notepad|notes|settings|window)$/);
    if (winCtlMatch) {
      const verb = winCtlMatch[1];
      const rawApp = winCtlMatch[2];
      const appKey = rawApp === 'browser' ? 'chrome'
        : rawApp.includes('explorer') ? 'explorer'
        : rawApp === 'notes' ? 'notepad'
        : rawApp === 'window' ? state.focusedApp
        : rawApp;
      if (appKey && APP_WINDOWS[appKey]) {
        if (verb === 'close') closeApp(appKey);
        else minimizeApp(appKey);
        setLastResult(`${verb === 'close' ? 'Closed' : 'Minimized'} ${appKey}.`);
        showHUD(`${verb === 'close' ? 'Closed' : 'Minimized'} ${appKey}`, 'idle', 1800);
      }
      state.voiceState = 'idle';
      setVoiceUI('OS Active', 'pill-idle', 'live', 'Listening for “sanchalan”', `“${originalRaw}”`, `os_${verb}_${appKey || 'window'}`);
      return;
    }
    if (/^(?:dark mode|night mode|enable dark mode|switch to dark mode|turn dark)$/i.test(lower)) {
      applyTheme('dark');
      state.voiceState = 'idle';
      setVoiceUI('OS Active', 'pill-idle', 'live', 'Dark Mode enabled', `“${originalRaw}”`, 'theme_dark');
      setLastResult('Switched to Dark Mode.');
      return;
    }
    if (/^(?:light mode|day mode|enable light mode|switch to light mode|turn light)$/i.test(lower)) {
      applyTheme('light');
      state.voiceState = 'idle';
      setVoiceUI('OS Active', 'pill-idle', 'live', 'Light Mode enabled', `“${originalRaw}”`, 'theme_light');
      setLastResult('Switched to Light Mode.');
      return;
    }

    // --- Gaze Text Selection Commands ---
    if (/^(?:start copy|start copying|begin copy|copy from here|mark start for copy)$/i.test(lower)) {
      openApp('chrome');
      startGazeSelection('copy', originalRaw);
      return;
    }
    if (/^(?:end copy|finish copy|copy until here|mark end for copy)$/i.test(lower)) {
      finishGazeSelection('copy', originalRaw);
      return;
    }
    if (/^(?:start cut|start cutting|begin cut|cut from here|mark start for cut)$/i.test(lower)) {
      openApp('chrome');
      startGazeSelection('cut', originalRaw);
      return;
    }
    if (/^(?:end cut|finish cut|cut until here|mark end for cut)$/i.test(lower)) {
      finishGazeSelection('cut', originalRaw);
      return;
    }
    if (/^(?:cancel selection|cancel copy|cancel cut|never mind|cancel|stop listening)$/i.test(lower)) {
      if (state.selectionMode) cancelGazeSelection('Selection cancelled by user.');
      else {
        state.voiceState = 'idle';
        setVoiceUI('OS Active', 'pill-idle', 'live', 'Listening for “sanchalan”', `“${originalRaw}”`, 'cancel');
      }
      return;
    }

    // --- Choose Ambiguous Tab Candidate ---
    const chooseMatch = lower.match(/^choose\s+([1-5]|one|two|three|four|five)$/);
    if (chooseMatch) {
      const idx = wordToNum(chooseMatch[1]) - 1;
      const cand = state.pendingCandidates[idx];
      if (cand) {
        state.pendingCandidates = [];
        dom.spCandidatesCard.classList.add('hidden');
        openApp('chrome');
        activateTab(cand.id, true);
        completeTask('voice-tab');
        state.voiceState = 'idle';
        setVoiceUI('OS Active', 'pill-idle', 'live', 'Listening for “sanchalan”', `“${originalRaw}”`, `choose_candidate(${idx + 1})`);
        setLastResult(`Switched to “${cand.title}”.`);
        showHUD(`Switched to ${cand.title}`, 'idle', 1800);
      }
      return;
    }

    // --- Dictation Start (tolerant synonyms) ---
    if (/^(?:start dictation|begin dictation|start typing|begin typing|start voice typing|voice typing|start writing|dictate|type for me)$/i.test(lower)) {
      state.voiceState = 'dictating';
      completeTask('start-dict');
      setVoiceUI('Dictating', 'pill-dictating', 'dictating', 'Dictating... (Say “stop dictation”)', `“${originalRaw}”`, 'start_dictation');
      setLastResult('Dictation started. Speak text + punctuation into Notepad or Chrome.');
      showHUD('Dictating... (Say “stop dictation”)', 'dictating', 0);
      return;
    }

    // --- YouTube Priority Commands ---
    if (/^(?:open youtube|open youtube dot com|launch youtube|go to youtube)$/i.test(lower)) {
      openApp('chrome');
      const existing = state.tabs.find((t) => t.domain.includes('youtube.com'));
      if (existing) activateTab(existing.id, true);
      else openDynamicTab('YouTube', 'https://www.youtube.com/', 'youtube.com', 'YouTube Home', 'Opened YouTube via deterministic voice command.');
      completeTask('voice-web');
      state.voiceState = 'idle';
      setVoiceUI('OS Active', 'pill-idle', 'live', 'Opened YouTube', `“${originalRaw}”`, 'open_youtube');
      setLastResult('Opened YouTube in Chrome.');
      return;
    }

    const ytSearchMatch = cmd.match(/^(?:search\s+(?:in|on)\s+youtube(?:\s+for)?|search\s+youtube\s+for)\s*(.*)$/i);
    if (ytSearchMatch) {
      openApp('chrome');
      const q = (ytSearchMatch[1] || '').trim();
      if (!q) {
        state.voiceState = 'idle';
        setLastResult('Please specify what to search on YouTube.', false);
        return;
      }
      openDynamicTab(`YouTube: ${q}`, `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`, 'youtube.com', `YouTube Search: ${q}`, 'YouTube search took strict priority over general web search.', [
        { title: `${q} — Full Accessible Walkthrough`, snippet: 'Captions available (CC) • Dwell over thumbnail to stream Gemini Nano summary.' }
      ]);
      completeTask('voice-web');
      state.voiceState = 'idle';
      setVoiceUI('OS Active', 'pill-idle', 'live', `YouTube: ${q}`, `“${originalRaw}”`, `youtube_search("${q}")`);
      setLastResult(`Searched YouTube for “${q}”.`);
      return;
    }

    // --- WhatsApp Web (tolerant ASR variants) ---
    if (/^(?:open|launch|go to)?\s*(?:whatsapp|whats app|what'?s up|whatsapp web|my whatsapp)$/i.test(lower)) {
      openApp('chrome');
      const existing = state.tabs.find((t) => t.domain === 'web.whatsapp.com');
      if (existing) {
        activateTab(existing.id, true);
        setLastResult('Opened WhatsApp Web (switched to existing tab).');
      } else {
        openDynamicTab('WhatsApp Web', 'https://web.whatsapp.com/', 'web.whatsapp.com', 'WhatsApp Web', 'Opened in a new active Chrome tab without duplicating existing tabs.');
        setLastResult('Opened WhatsApp Web.');
      }
      completeTask('voice-web');
      state.voiceState = 'idle';
      setVoiceUI('WhatsApp Web', 'pill-success', 'live', 'Opened WhatsApp Web', `“${originalRaw}”`, 'open_whatsapp');
      return;
    }

    // --- General Web Search ---
    const searchMatch = cmd.match(/^(?:search\s+the\s+web\s+for|search\s+for|search|look\s+up|google|find)\s*(.*)$/i);
    if (searchMatch) {
      openApp('chrome');
      const q = (searchMatch[1] || '').replace(/\s+online$/i, '').trim();
      if (!q) {
        state.voiceState = 'idle';
        setLastResult('Please provide a search term.', false);
        return;
      }
      const urls = {
        google: `https://www.google.com/search?q=${encodeURIComponent(q)}`,
        bing: `https://www.bing.com/search?q=${encodeURIComponent(q)}`,
        duckduckgo: `https://duckduckgo.com/?q=${encodeURIComponent(q)}`
      };
      const names = { google: 'Google', bing: 'Bing', duckduckgo: 'DuckDuckGo' };
      const pName = names[state.searchProvider] || 'Google';
      openDynamicTab(`${pName}: ${q}`, urls[state.searchProvider], `${state.searchProvider}.com`, `${pName} Search — ${q}`, `Searched using your configured provider (${pName}).`, [
        { title: `${q} — Accessible Guide`, snippet: 'Dwell over links in SANCHALAN to stream instant Gemini Nano summaries.' }
      ]);
      completeTask('voice-web');
      state.voiceState = 'idle';
      setVoiceUI('Searching', 'pill-processing', 'live', `Searching ${pName}`, `“${originalRaw}”`, `web_search(${pName})`);
      setLastResult(`Searched ${pName} for “${q}”.`);
      return;
    }

    // --- Chrome Tab Switching (tolerant ASR variants: tab/time/tap/top) ---
    if (/^(?:next tab|next time|next tap|right tab)$/i.test(lower)) {
      openApp('chrome');
      const idx = state.tabs.findIndex((t) => t.id === state.activeTabId);
      const next = state.tabs[(idx + 1) % state.tabs.length];
      activateTab(next.id, true);
      completeTask('voice-tab');
      state.voiceState = 'idle';
      setVoiceUI('OS Active', 'pill-idle', 'live', 'Listening for “sanchalan”', `“${originalRaw}”`, 'next_tab');
      setLastResult(`Switched to next tab: “${next.title}”.`);
      return;
    }

    if (/^(?:previous tab|prev tab|last tab|left tab|previous time|previous tap)$/i.test(lower)) {
      openApp('chrome');
      const idx = state.tabs.findIndex((t) => t.id === state.activeTabId);
      const prev = state.tabs[(idx - 1 + state.tabs.length) % state.tabs.length];
      activateTab(prev.id, true);
      completeTask('voice-tab');
      state.voiceState = 'idle';
      setVoiceUI('OS Active', 'pill-idle', 'live', 'Listening for “sanchalan”', `“${originalRaw}”`, 'previous_tab');
      setLastResult(`Switched to previous tab: “${prev.title}”.`);
      return;
    }

    const switchMatch = cmd.match(/^(?:switch\s+(?:to\s+)?(?:tab|time|tap|top|page)|go\s+to\s+(?:tab|time|tap|top|page)|change\s+(?:tab|time|tap|top|page))\s+(.+)$/i);
    if (switchMatch) {
      openApp('chrome');
      const target = switchMatch[1].trim();
      const num = wordToNum(target);
      state.voiceState = 'idle';
      if (num !== null) {
        const tab = state.tabs[num - 1];
        if (tab) {
          activateTab(tab.id, true);
          completeTask('voice-tab');
          setVoiceUI('OS Active', 'pill-idle', 'live', 'Listening for “sanchalan”', `“${originalRaw}”`, `switch_tab(${num})`);
          setLastResult(`Switched to tab #${num}: “${tab.title}”.`);
        }
        return;
      }
      const qLower = target.toLowerCase();
      const matches = state.tabs.filter((t) => t.title.toLowerCase().includes(qLower) || t.domain.toLowerCase().includes(qLower));
      if (matches.length === 1) {
        dom.spCandidatesCard.classList.add('hidden');
        activateTab(matches[0].id, true);
        completeTask('voice-tab');
        setVoiceUI('OS Active', 'pill-idle', 'live', 'Listening for “sanchalan”', `“${originalRaw}”`, `switch_tab("${target}")`);
        setLastResult(`Switched to “${matches[0].title}”.`);
      } else if (matches.length > 1) {
        state.pendingCandidates = matches.slice(0, 5);
        renderTabCandidates(state.pendingCandidates);
        setVoiceUI('Choose tab', 'pill-armed', 'armed', 'Multiple tabs matched', `“${originalRaw}”`, `ambiguous_tabs("${target}")`);
        setLastResult(`Multiple tabs matched “${target}”. Click one or say “choose 1”–“choose ${state.pendingCandidates.length}”.`);
      } else {
        setLastResult(`No open tab matched “${target}”.`, false);
      }
      return;
    }

    if (/^(?:close current tab|close tab)$/i.test(lower)) {
      state.voiceState = 'waiting-close-confirmation';
      setVoiceUI('Confirm close', 'pill-armed', 'armed', 'Say “confirm close” or “cancel”', `“${originalRaw}”`, 'request_close_confirmation');
      setLastResult('Safety check: Say “confirm close” or “cancel”.');
      showHUD('Close current tab? Say “confirm close” or “cancel”', 'armed', 0);
      return;
    }

    if (/^new tab$/i.test(lower)) {
      openApp('chrome');
      openDynamicTab('New Tab', 'chrome://newtab', 'newtab', 'New Tab', 'Created via voice command.');
      state.voiceState = 'idle';
      setLastResult('Opened a new tab.');
      return;
    }

    if (/^reload tab$/i.test(lower)) { flashButton(dom.btnReload); state.voiceState = 'idle'; setLastResult('Reloaded tab.'); return; }
    if (/^go back$/i.test(lower)) { state.voiceState = 'idle'; navigateHistory(-1); return; }
    if (/^go forward$/i.test(lower)) { state.voiceState = 'idle'; navigateHistory(1); return; }

    // --- Clipboard & Editing ---
    if (/^(?:copy|copy selected text)$/i.test(lower)) {
      const selText = getSelectedTextAnywhere();
      state.voiceState = 'idle';
      if (!selText) { setLastResult('Select text first.', false); }
      else { saveToClipboard(selText); setLastResult(`Copied ${selText.length} characters.`); showHUD(`Copied ${selText.length} chars`, 'idle', 2000); }
      return;
    }

    if (/^(?:cut|cut selected text)$/i.test(lower)) {
      const targetEl = getActiveEditable();
      if (targetEl && targetEl.selectionStart !== targetEl.selectionEnd) {
        const text = targetEl.value.slice(targetEl.selectionStart, targetEl.selectionEnd);
        state.pendingCutData = { el: targetEl, start: targetEl.selectionStart, end: targetEl.selectionEnd, text };
        state.voiceState = 'waiting-cut-confirmation';
        setVoiceUI('Confirm cut', 'pill-armed', 'armed', 'Say “confirm cut” or “cancel cut”', `“${originalRaw}”`, 'request_cut_confirmation');
        setLastResult(`Cut ${text.length} characters? Say “confirm cut” or “cancel cut”.`);
        showHUD(`Cut ${text.length} chars? Say “confirm cut”`, 'armed', 0);
      } else {
        state.voiceState = 'idle';
        setLastResult('Static page text cannot be cut. Select editable text first.', false);
      }
      return;
    }

    if (/^(?:paste|paste text)$/i.test(lower)) {
      state.voiceState = 'idle';
      if (!state.clipboardText) { setLastResult('Clipboard is empty.', false); return; }
      const targetEl = getActiveEditable() || (state.focusedApp === 'notepad' ? dom.notepadArea : dom.demoComposer);
      targetEl.focus();
      const s = targetEl.selectionStart;
      const e = targetEl.selectionEnd;
      targetEl.value = targetEl.value.slice(0, s) + state.clipboardText + targetEl.value.slice(e);
      targetEl.selectionStart = targetEl.selectionEnd = s + state.clipboardText.length;
      setLastResult(`Pasted ${state.clipboardText.length} characters.`);
      showHUD('Pasted from clipboard', 'idle', 1800);
      return;
    }

    if (/^select all$/i.test(lower)) {
      const targetEl = getActiveEditable() || (state.focusedApp === 'notepad' ? dom.notepadArea : dom.demoComposer);
      targetEl.focus();
      targetEl.select();
      state.voiceState = 'idle';
      setVoiceUI('OS Active', 'pill-idle', 'live', 'Selected all text', `“${originalRaw}”`, 'select_all');
      setLastResult('Selected all text in active editor.');
      showHUD('Selected all text', 'idle', 1600);
      return;
    }

    if (/^(?:undo|redo)$/i.test(lower)) {
      document.execCommand(lower);
      state.voiceState = 'idle';
      setVoiceUI('OS Active', 'pill-idle', 'live', `Executed ${lower}`, `“${originalRaw}”`, lower);
      setLastResult(`Executed ${lower}.`);
      showHUD(`Executed ${lower}`, 'idle', 1500);
      return;
    }

    state.voiceState = 'idle';
    setVoiceUI('OS Active', 'pill-idle', 'live', 'Listening for “sanchalan”', `“${originalRaw}”`, 'unrecognized');
    setLastResult(`Unrecognized command “${cmd}”.`, false);
  }

  function renderTabCandidates(candidates) {
    dom.spCandidatesCard.classList.remove('hidden');
    dom.spCandidatesList.innerHTML = '';
    candidates.forEach((tab, i) => {
      const li = document.createElement('li');
      li.className = 'cand-item';
      li.innerHTML = `<span class="cand-badge">${i + 1}</span><span><strong>${escapeHtml(tab.title)}</strong> <small>(${escapeHtml(tab.domain)})</small></span>`;
      li.addEventListener('click', () => {
        state.pendingCandidates = [];
        dom.spCandidatesCard.classList.add('hidden');
        openApp('chrome');
        activateTab(tab.id, true);
        completeTask('voice-tab');
        setLastResult(`Switched to “${tab.title}”.`);
      });
      dom.spCandidatesList.appendChild(li);
    });
  }

  function openDynamicTab(title, url, domain, heading, body, results) {
    const id = state.nextTabId++;
    state.tabs.push({ id, title, url, domain, kind: 'static', heading, body, results });
    activateTab(id, true);
  }

  // =========================================================================
  // 13. Dictation (Works in BOTH Chrome Composer & Windows Notepad)
  // =========================================================================
  function getActiveEditable() {
    if (document.activeElement === dom.demoComposer) return dom.demoComposer;
    if (document.activeElement === dom.notepadArea) return dom.notepadArea;
    return null;
  }

  function formatSpokenPunctuation(text) {
    return text
      .replace(/\bnew paragraph\b/gi, '\n\n')
      .replace(/\bnew line\b/gi, '\n')
      .replace(/\s*\bperiod\b/gi, '.')
      .replace(/\s*\bcomma\b/gi, ',')
      .replace(/\s*\bquestion mark\b/gi, '?')
      .replace(/\s*\bexclamation mark\b/gi, '!')
      .replace(/ +([.,?!])/g, '$1')
      .replace(/\n +/g, '\n');
  }

  function insertDictatedText(raw) {
    const formatted = formatSpokenPunctuation(raw);
    const active = getActiveEditable();
    if (active) {
      const s = active.selectionStart;
      const e = active.selectionEnd;
      const prefix = s > 0 && !/[\s\n]$/.test(active.value.slice(0, s)) && !/^[.,?!\n]/.test(formatted) ? ' ' : '';
      active.value = active.value.slice(0, s) + prefix + formatted + active.value.slice(e);
      active.selectionStart = active.selectionEnd = s + prefix.length + formatted.length;
      completeTask('start-dict');
      setVoiceUI('Dictating', 'pill-dictating', 'dictating', 'Dictating... (Say “stop dictation”)', `“${raw}”`, 'dictate_insert');
      setLastResult(`Inserted: “${formatted.trim()}”`);
    } else {
      saveToClipboard(formatted.trim());
      setLastResult('No text field focused — transcript safely saved in side panel.');
      showHUD('No field focused — saved to side panel', 'dictating', 2600);
    }
  }

  // =========================================================================
  // 14. Gaze-Based Two-Point Copy & Cut
  // =========================================================================
  function startGazeSelection(mode, originalRaw) {
    cancelGazeSelection(null, true);
    state.selectionMode = mode;
    state.voiceState = 'selection-pending';
    state.selectionCountdown = 15;

    const dRect = dom.osDesktop.getBoundingClientRect();
    state.selectionStartPoint = {
      x: state.cursorX,
      y: state.cursorY,
      clientX: dRect.left + state.cursorX,
      clientY: dRect.top + state.cursorY
    };

    dom.gazeStartMarker.classList.remove('hidden');
    dom.gazeStartMarker.style.left = `${state.cursorX}px`;
    dom.gazeStartMarker.style.top = `${state.cursorY}px`;

    dom.selectionBanner.classList.remove('hidden');
    dom.selectionBannerText.textContent = mode === 'copy'
      ? 'Copy selection started — move gaze to ending text and say “Sanchalan, end copy”'
      : 'Cut selection started — move gaze to ending text and say “Sanchalan, end cut”';
    dom.selectionTimer.textContent = '15s';

    setVoiceUI('Selection started', 'pill-selection', 'armed', `Look at end text & say “end ${mode}”`, `“${originalRaw}”`, `start_${mode}`);
    state.selectionTimer = setInterval(() => {
      state.selectionCountdown -= 1;
      dom.selectionTimer.textContent = `${state.selectionCountdown}s`;
      if (state.selectionCountdown <= 0) cancelGazeSelection('Selection timed out after 15s.');
    }, 1000);
  }

  function finishGazeSelection(mode, originalRaw) {
    if (!state.selectionMode) {
      setLastResult(`Say “start ${mode}” first to pin the starting gaze point.`, false);
      return;
    }

    const dRect = dom.osDesktop.getBoundingClientRect();
    const startPt = state.selectionStartPoint;
    const endPt = { clientX: dRect.left + state.cursorX, clientY: dRect.top + state.cursorY };

    clearInterval(state.selectionTimer);
    dom.gazeStartMarker.classList.add('hidden');
    dom.gazeEndMarker.classList.add('hidden');
    dom.selectionBanner.classList.add('hidden');
    state.selectionMode = null;

    const cRect = dom.demoComposer.getBoundingClientRect();
    const inComposer = startPt.clientX >= cRect.left && startPt.clientX <= cRect.right && startPt.clientY >= cRect.top && startPt.clientY <= cRect.bottom;

    if (inComposer) {
      const val = dom.demoComposer.value;
      const r1 = Math.max(0, Math.min(1, (startPt.clientX - cRect.left) / cRect.width));
      const r2 = Math.max(0, Math.min(1, (endPt.clientX - cRect.left) / cRect.width));
      const s = Math.floor(Math.min(r1, r2) * Math.min(val.length, 65));
      const e = Math.min(val.length, Math.max(s + 14, Math.floor(Math.max(r1, r2) * Math.min(val.length, 95))));
      const selected = val.slice(s, e);
      dom.demoComposer.focus();
      dom.demoComposer.setSelectionRange(s, e);

      if (mode === 'cut') {
        state.pendingCutData = { el: dom.demoComposer, start: s, end: e, text: selected };
        state.voiceState = 'waiting-cut-confirmation';
        setVoiceUI('Confirm cut', 'pill-armed', 'armed', 'Say “confirm cut” or “cancel cut”', `“${originalRaw}”`, 'request_cut_confirmation');
        showHUD(`Cut ${selected.length} chars? Say “confirm cut”`, 'armed', 0);
        return;
      }

      saveToClipboard(selected);
      completeTask('gaze-copy');
      state.voiceState = 'idle';
      setVoiceUI('Copied', 'pill-success', 'live', `Copied ${selected.length} chars`, `“${originalRaw}”`, 'gaze_copy_done');
      showHUD(`Copied ${selected.length} chars`, 'idle', 2200);
      return;
    }

    if (mode === 'cut') {
      state.voiceState = 'idle';
      setVoiceUI('Blocked', 'pill-error', 'error', 'Static text cannot be cut', `“${originalRaw}”`, 'static_cut_blocked');
      setLastResult('Static page text can never be cut. Try cutting inside the editable composer!', false);
      showHUD('Static page text cannot be cut', 'error', 2400);
      return;
    }

    const range = resolveTextRange(startPt.clientX, startPt.clientY, endPt.clientX, endPt.clientY);
    let copiedText = '';
    if (range && range.toString().trim().length > 0) {
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      copiedText = range.toString().trim();
    } else if (dom.selectableParagraph.firstChild) {
      const tn = dom.selectableParagraph.firstChild;
      const fr = document.createRange();
      fr.setStart(tn, 0);
      fr.setEnd(tn, Math.min(tn.length, 130));
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(fr);
      copiedText = fr.toString().trim();
    }

    saveToClipboard(copiedText);
    completeTask('gaze-copy');
    state.voiceState = 'idle';
    setVoiceUI('Copied', 'pill-success', 'live', `Copied ${copiedText.length} chars`, `“${originalRaw}”`, 'gaze_copy_done');
    setLastResult(`Copied text (${copiedText.length} chars) via two-point gaze selection.`);
    showHUD(`Copied ${copiedText.length} chars`, 'idle', 2200);
  }

  function resolveTextRange(x1, y1, x2, y2) {
    const p1 = caretAtPoint(x1, y1);
    const p2 = caretAtPoint(x2, y2);
    if (!p1 || !p2) return null;
    try {
      const r = document.createRange();
      const cmp = p1.node.compareDocumentPosition(p2.node);
      if (p1.node === p2.node) {
        r.setStart(p1.node, Math.min(p1.offset, p2.offset));
        r.setEnd(p1.node, Math.max(p1.offset, p2.offset));
      } else if (cmp & Node.DOCUMENT_POSITION_FOLLOWING) {
        r.setStart(p1.node, p1.offset);
        r.setEnd(p2.node, p2.offset);
      } else {
        r.setStart(p2.node, p2.offset);
        r.setEnd(p1.node, p1.offset);
      }
      return r;
    } catch { return null; }
  }

  function caretAtPoint(x, y) {
    if (document.caretPositionFromPoint) {
      const pos = document.caretPositionFromPoint(x, y);
      if (pos && pos.offsetNode && pos.offsetNode.nodeType === Node.TEXT_NODE) return { node: pos.offsetNode, offset: pos.offset };
    }
    if (document.caretRangeFromPoint) {
      const rng = document.caretRangeFromPoint(x, y);
      if (rng && rng.startContainer && rng.startContainer.nodeType === Node.TEXT_NODE) return { node: rng.startContainer, offset: rng.startOffset };
    }
    return null;
  }

  function executeConfirmedCut(originalRaw) {
    const data = state.pendingCutData;
    state.pendingCutData = null;
    state.voiceState = 'idle';
    if (!data || !data.el) return;

    const el = data.el;
    el.value = el.value.slice(0, data.start) + el.value.slice(data.end);
    el.focus();
    el.selectionStart = el.selectionEnd = data.start;
    saveToClipboard(data.text);
    completeTask('gaze-cut');
    setVoiceUI('Completed', 'pill-success', 'live', `Cut ${data.text.length} chars`, `“${originalRaw}”`, 'confirm_cut');
    setLastResult(`Cut ${data.text.length} characters to clipboard.`);
    showHUD(`Cut ${data.text.length} characters`, 'idle', 2200);
  }

  function cancelGazeSelection(msg, silent = false) {
    clearInterval(state.selectionTimer);
    state.selectionMode = null;
    state.selectionStartPoint = null;
    dom.gazeStartMarker.classList.add('hidden');
    dom.gazeEndMarker.classList.add('hidden');
    dom.selectionBanner.classList.add('hidden');
    if (!silent) {
      state.voiceState = 'idle';
      setVoiceUI('OS Active', 'pill-idle', 'live', 'Listening for “sanchalan”');
      if (msg) { setLastResult(msg); showHUD(msg, 'idle', 1800); }
    }
  }

  // =========================================================================
  // 15. Calibration Overlays
  // =========================================================================
  const HEAD_CAL_POINTS = [
    { label: 'CENTER', top: '50%', left: '50%' },
    { label: 'LEFT', top: '50%', left: '14%' },
    { label: 'RIGHT', top: '50%', left: '86%' },
    { label: 'UP', top: '16%', left: '50%' },
    { label: 'DOWN', top: '80%', left: '50%' }
  ];

  function startHeadCalibration() {
    state.headCalStep = 0;
    dom.headCalOverlay.classList.remove('hidden');
    renderHeadCalStep();
  }

  function renderHeadCalStep() {
    const pt = HEAD_CAL_POINTS[state.headCalStep];
    dom.headCalTarget.style.top = pt.top;
    dom.headCalTarget.style.left = pt.left;
    dom.headCalLabel.textContent = pt.label;
    dom.headCalInstruction.innerHTML = `Point ${state.headCalStep + 1} of 5: Look at <strong>${pt.label}</strong> and hold your gaze on the glowing ring (hands-free dwell).`;
    dom.headCalDots.innerHTML = '';
    HEAD_CAL_POINTS.forEach((_, idx) => {
      const dot = document.createElement('span');
      dot.className = 'cal-dot' + (idx < state.headCalStep ? ' done' : idx === state.headCalStep ? ' current' : '');
      dom.headCalDots.appendChild(dot);
    });
  }

  function advanceHeadCalibration() {
    state.headCalStep += 1;
    if (state.headCalStep >= HEAD_CAL_POINTS.length) {
      dom.headCalOverlay.classList.add('hidden');
      completeTask('run-head-cal');
      dom.spGazeStatus.textContent = 'Calibrated & tracking OS-Wide';
      showHUD('5-Point Head Calibration saved!', 'idle', 2200);
    } else {
      renderHeadCalStep();
    }
  }

  function startMouthCalibration() {
    state.mouthCalStep = 0;
    dom.mouthCalOverlay.classList.remove('hidden');
    dom.mouthCalInstruction.textContent = 'Step 1 of 2: Keep your mouth relaxed & closed, then click “Sample Closed Mouth”.';
    dom.mouthCalFill.style.width = '18%';
    dom.btnSampleMouth.textContent = 'Sample Closed Mouth';
  }

  function advanceMouthCalibration() {
    if (state.mouthCalStep === 0) {
      state.mouthCalStep = 1;
      dom.mouthCalInstruction.textContent = 'Step 2 of 2: Open your mouth wide (simulated), then click “Sample Wide Open”.';
      dom.mouthCalFill.style.width = '84%';
      dom.avatarMouth.setAttribute('ry', '7.5');
      dom.btnSampleMouth.textContent = 'Sample Wide Open';
    } else {
      dom.avatarMouth.setAttribute('ry', '1.8');
      dom.mouthCalOverlay.classList.add('hidden');
      completeTask('run-mouth-cal');
      dom.spMouthStatus.textContent = 'Calibrated (adaptive threshold saved)';
      showHUD('Mouth Click Calibration saved!', 'idle', 2200);
    }
  }

  // =========================================================================
  // 16. Real Browser Microphone (Continuous Web Speech API for Desktop Wake!)
  // =========================================================================
  function updateMicButtonsUI(active) {
    dom.btnDesktopLiveMic.classList.toggle('listening', active);
    dom.desktopMicLabel.textContent = active ? 'Listening... Say “Sanchalan, let’s begin”' : 'Listen with Real Microphone';
    dom.spRealMicBtn.classList.toggle('listening', active);
    dom.spRealMicBtn.innerHTML = active
      ? '<svg class="ic xs"><use href="#ic-mic"/></svg> Stop Mic'
      : '<svg class="ic xs"><use href="#ic-mic"/></svg> Live Mic';
  }

  function toggleRealMic() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      const msg = 'Web Speech API is not supported in this browser. Use Chrome/Edge or the Simulate button!';
      dom.wakeLiveHeard.textContent = msg;
      setLastResult(msg, false);
      return;
    }

    if (state.realMicActive && state.realRecognition) {
      state.realMicActive = false;
      state.realRecognition.stop();
      updateMicButtonsUI(false);
      dom.wakeLiveHeard.textContent = 'Microphone stopped.';
      return;
    }

    const rec = new SpeechRec();
    rec.lang = 'en-US';
    rec.continuous = true;
    rec.interimResults = true;

    rec.onstart = () => {
      state.realMicActive = true;
      updateMicButtonsUI(true);
      dom.wakeLiveHeard.textContent = 'Microphone LIVE — speak “Sanchalan, let’s begin” aloud!';
      showHUD('Real Microphone active — speak aloud!', 'armed', 2400);
    };

    rec.onresult = (event) => {
      const result = event.results[event.results.length - 1];
      if (!result) return;
      const transcript = (result[0].transcript || '').trim();
      dom.wakeLiveHeard.textContent = `Listening: “${transcript}”`;
      dom.spHeard.textContent = `“${transcript}”`;

      if (result.isFinal) {
        processVoiceUtterance(transcript);
      } else if (!state.osActive) {
        const w = parseWakePrefix(transcript);
        if ((w.hasWake && OS_WAKE_INTENT_REGEX.test(w.rest)) || /^(?:let'?s\s+begin|let\s+us\s+begin)$/i.test(transcript)) {
          wakeOSSanchalan(`“${transcript}”`);
        }
      }
    };

    rec.onerror = (e) => {
      dom.wakeLiveHeard.textContent = `Mic error (${e.error}) — grant microphone permission or use Simulate.`;
      setLastResult(`Microphone error: ${e.error}`, false);
    };

    rec.onend = () => {
      // Auto-restart continuous listening if user didn't explicitly stop it
      if (state.realMicActive) {
        try { rec.start(); } catch { state.realMicActive = false; updateMicButtonsUI(false); }
      } else {
        updateMicButtonsUI(false);
      }
    };

    state.realRecognition = rec;
    try { rec.start(); } catch (err) { setLastResult(`Could not start mic: ${err.message}`, false); }
  }

  // =========================================================================
  // 16B. Gaze On-Screen Keyboard (OSK) & Smart Action Wheel (Low-Mobility)
  // =========================================================================
  const OSK_ROWS = [
    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', '⌫'],
    ['Shift', 'z', 'x', 'c', 'v', 'b', 'n', 'm', '.', '?'],
    ['Clear', 'Space', ',', '↵']
  ];

  function renderOsk() {
    if (!dom.oskKeys) return;
    dom.oskKeys.innerHTML = '';
    OSK_ROWS.forEach((row) => {
      const rowEl = document.createElement('div');
      rowEl.className = 'osk-row';
      row.forEach((key) => {
        const btn = document.createElement('button');
        const isLetter = key.length === 1 && /[a-z]/.test(key);
        const label = isLetter && state.oskShift ? key.toUpperCase() : key;
        btn.className = 'osk-key gaze-target'
          + (key === 'Space' ? ' space' : (key.length > 1 || key === '⌫' || key === '↵' ? ' wide' : ''))
          + (key === 'Shift' && state.oskShift ? ' active-shift' : '');
        btn.textContent = label;
        btn.addEventListener('click', () => handleOskKey(key));
        rowEl.appendChild(btn);
      });
      dom.oskKeys.appendChild(rowEl);
    });
  }

  function getOskTargetInput() {
    const active = getActiveEditable();
    if (active) return active;
    if (state.focusedApp === 'chrome' && !dom.winChrome.classList.contains('hidden')) {
      return dom.demoComposer;
    }
    if (dom.winNotepad.classList.contains('hidden')) {
      openApp('notepad');
    }
    return dom.notepadArea;
  }

  function typeOskText(str) {
    const el = getOskTargetInput();
    el.focus();
    const s = el.selectionStart ?? el.value.length;
    const e = el.selectionEnd ?? el.value.length;
    el.value = el.value.slice(0, s) + str + el.value.slice(e);
    el.selectionStart = el.selectionEnd = s + str.length;
  }

  function handleOskKey(key) {
    if (key === 'Shift') {
      state.oskShift = !state.oskShift;
      renderOsk();
      return;
    }
    if (key === 'Space') { typeOskText(' '); return; }
    if (key === '↵') { typeOskText('\n'); return; }
    if (key === 'Clear') {
      const el = getOskTargetInput();
      el.value = '';
      el.focus();
      showHUD('Cleared text field', 'idle', 1400);
      return;
    }
    if (key === '⌫') {
      const el = getOskTargetInput();
      el.focus();
      const s = el.selectionStart ?? el.value.length;
      const e = el.selectionEnd ?? el.value.length;
      if (s !== e) {
        el.value = el.value.slice(0, s) + el.value.slice(e);
        el.selectionStart = el.selectionEnd = s;
      } else if (s > 0) {
        el.value = el.value.slice(0, s - 1) + el.value.slice(s);
        el.selectionStart = el.selectionEnd = s - 1;
      }
      return;
    }
    const ch = state.oskShift ? key.toUpperCase() : key;
    typeOskText(ch);
    if (state.oskShift) {
      state.oskShift = false;
      renderOsk();
    }
  }

  function setOskVisible(visible) {
    if (visible && !state.osActive) wakeOSSanchalan('On-Screen Keyboard');
    state.oskVisible = visible;
    dom.oskPanel.classList.toggle('hidden', !visible);
    dom.spOskToggle.classList.toggle('active', visible);
    dom.spOskToggle.setAttribute('aria-pressed', String(visible));
    if (dom.spOskState) dom.spOskState.textContent = visible ? 'ON' : 'OFF';
    dom.btnTaskOsk.classList.toggle('open', visible);
    if (visible) {
      renderOsk();
      showHUD('Gaze On-Screen Keyboard active — dwell on any key to type', 'idle', 2400);
    }
  }

  function setWheelVisible(visible) {
    if (visible && !state.osActive) wakeOSSanchalan('Smart Action Wheel');
    state.wheelVisible = visible;
    dom.smartWheel.classList.toggle('hidden', !visible);
    dom.spWheelToggle.classList.toggle('active', visible);
    dom.spWheelToggle.setAttribute('aria-pressed', String(visible));
    if (dom.spWheelState) dom.spWheelState.textContent = visible ? 'ON' : 'OFF';
    dom.btnTaskWheel.classList.toggle('open', visible);
    if (visible) {
      showHUD('Smart Action Wheel active — small head turns reach every task', 'idle', 2400);
    }
  }

  function handleWheelAction(action) {
    if (action === 'chrome') { openApp('chrome'); showHUD('Wheel → Chrome', 'idle', 1500); }
    else if (action === 'explorer') { openApp('explorer', { folder: 'documents' }); showHUD('Wheel → Folders', 'idle', 1500); }
    else if (action === 'notepad') { openApp('notepad'); dom.notepadArea.focus(); showHUD('Wheel → Notepad', 'idle', 1500); }
    else if (action === 'keyboard') { setOskVisible(!state.oskVisible); }
    else if (action === 'desktop') { showDesktop(); }
    else if (action === 'arm') { armVoiceCommands('Smart Action Wheel'); }
    else if (action === 'dictate') {
      if (state.voiceState === 'dictating') processVoiceUtterance('stop dictation');
      else {
        const target = getOskTargetInput();
        target.focus();
        processVoiceUtterance('sanchalan start dictation');
      }
    } else if (action === 'scroll-down') {
      openApp('chrome');
      dom.viewportContent.scrollBy({ top: 180, behavior: 'smooth' });
      showHUD('Wheel → Scrolled Down', 'idle', 1200);
    } else if (action === 'scroll-up') {
      openApp('chrome');
      dom.viewportContent.scrollBy({ top: -180, behavior: 'smooth' });
      showHUD('Wheel → Scrolled Up', 'idle', 1200);
    }
  }

  // =========================================================================
  // 17. Utilities & Clock
  // =========================================================================
  function saveToClipboard(text) {
    state.clipboardText = text;
    dom.spClipboardBox.textContent = text || 'Empty';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
  }

  function getSelectedTextAnywhere() {
    const ed = getActiveEditable();
    if (ed && ed.selectionStart !== ed.selectionEnd) return ed.value.slice(ed.selectionStart, ed.selectionEnd);
    const sel = window.getSelection();
    return sel ? sel.toString().trim() : '';
  }

  function wordToNum(str) {
    const map = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9 };
    const lower = str.toLowerCase();
    if (map[lower]) return map[lower];
    const parsed = parseInt(lower, 10);
    return Number.isNaN(parsed) ? null : parsed;
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function updateClock() {
    const d = new Date();
    dom.trayClock.textContent = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  // =========================================================================
  // 18. Event Wiring
  // =========================================================================
  function bindEvents() {
    // Theme toggle
    dom.btnTheme.addEventListener('click', () => applyTheme(state.theme === 'dark' ? 'light' : 'dark'));

    // Tour controls
    dom.btnPrev.addEventListener('click', () => goToStep(state.stepIndex - 1));
    dom.btnNext.addEventListener('click', () => {
      if (state.stepIndex < TOUR_CHAPTERS.length - 1) goToStep(state.stepIndex + 1);
      else showHUD('Tour complete! Keep exploring the Windows desktop freely.', 'idle', 3000);
    });
    dom.btnDemo.addEventListener('click', runChapterDemo);

    // Desktop Wake Overlay
    dom.btnDesktopLiveMic.addEventListener('click', toggleRealMic);
    dom.btnSimWake.addEventListener('click', () => processVoiceUtterance("Sanchalan, let's begin"));

    // OS-Wide pointer tracking
    dom.osDesktop.addEventListener('mousemove', (e) => {
      const rect = dom.osDesktop.getBoundingClientRect();
      state.targetX = e.clientX - rect.left;
      state.targetY = e.clientY - rect.top;
      state.inDesktop = true;
      if (state.osActive) completeTask('move-gaze');
    });
    dom.osDesktop.addEventListener('mouseleave', () => { state.inDesktop = false; });

    // Desktop Icons
    document.querySelectorAll('.desktop-icon').forEach((btn) => {
      btn.addEventListener('click', () => openApp(btn.getAttribute('data-open-app'), { folder: btn.getAttribute('data-folder') }));
    });

    // Window Focus & Controls
    Object.entries(APP_WINDOWS).forEach(([name, el]) => {
      el.addEventListener('mousedown', () => focusApp(name));
    });
    document.querySelectorAll('[data-win-min]').forEach((b) => b.addEventListener('click', () => minimizeApp(b.getAttribute('data-win-min'))));
    document.querySelectorAll('[data-win-close]').forEach((b) => b.addEventListener('click', () => closeApp(b.getAttribute('data-win-close'))));

    // Taskbar buttons
    dom.btnShowDesktop.addEventListener('click', showDesktop);
    document.querySelectorAll('.taskbar-app').forEach((btn) => {
      btn.addEventListener('click', () => {
        const app = btn.getAttribute('data-task-app');
        if (state.focusedApp === app && !APP_WINDOWS[app].classList.contains('hidden')) minimizeApp(app);
        else openApp(app);
      });
    });
    dom.btnTraySanchalan.addEventListener('click', () => {
      if (state.osActive) sleepOSSanchalan();
      else wakeOSSanchalan('System Tray');
    });

    // Explorer controls
    document.querySelectorAll('[data-explorer-nav]').forEach((b) => {
      b.addEventListener('click', () => renderExplorerFolder(b.getAttribute('data-explorer-nav')));
    });
    dom.btnExplorerNewFolder.addEventListener('click', createNewFolderInExplorer);

    // Notepad toolbar
    dom.winNotepad.addEventListener('click', (e) => {
      const vb = e.target.closest('[data-sim-voice]');
      if (vb) {
        dom.notepadArea.focus();
        processVoiceUtterance(vb.getAttribute('data-sim-voice'));
      }
    });

    // Chrome toolbar
    dom.btnNewTab.addEventListener('click', () => processVoiceUtterance('sanchalan new tab'));
    dom.btnBack.addEventListener('click', () => navigateHistory(-1));
    dom.btnForward.addEventListener('click', () => navigateHistory(1));
    dom.btnReload.addEventListener('click', () => processVoiceUtterance('sanchalan reload tab'));

    // Chrome Sandbox clicks
    dom.tabPageView.addEventListener('click', (e) => {
      const demoBtn = e.target.closest('[data-demo-action]');
      if (demoBtn) { triggerDemoAction(demoBtn.getAttribute('data-demo-action'), 'Click'); return; }
      const previewLink = e.target.closest('[data-summary-id]');
      if (previewLink) { e.preventDefault(); openAISummary(previewLink.getAttribute('data-summary-id')); return; }
      const voiceBtn = e.target.closest('[data-sim-voice]');
      if (voiceBtn) { processVoiceUtterance(voiceBtn.getAttribute('data-sim-voice')); return; }
      const dictateSample = e.target.closest('[data-dictate-sample]');
      if (dictateSample) {
        dom.demoComposer.focus();
        if (state.voiceState !== 'dictating') processVoiceUtterance('sanchalan start dictation');
        processVoiceUtterance(dictateSample.getAttribute('data-dictate-sample'));
      }
    });

    // Mouth simulator button
    dom.btnMouthAction.addEventListener('mousedown', beginMouthOpen);
    dom.btnMouthAction.addEventListener('mouseup', endMouthOpen);
    dom.btnMouthAction.addEventListener('mouseleave', () => {
      if (dom.btnMouthAction.classList.contains('holding')) endMouthOpen();
    });

    dom.tooltipClose.addEventListener('click', () => dom.aiTooltip.classList.add('hidden'));

    // Calibration
    dom.headCalTarget.addEventListener('click', advanceHeadCalibration);
    dom.btnCancelHeadCal.addEventListener('click', () => dom.headCalOverlay.classList.add('hidden'));
    dom.btnSampleMouth.addEventListener('click', advanceMouthCalibration);
    dom.btnCancelMouthCal.addEventListener('click', () => {
      dom.avatarMouth.setAttribute('ry', '1.8');
      dom.mouthCalOverlay.classList.add('hidden');
    });

    // On-Screen Keyboard & Smart Action Wheel Controls
    dom.btnCloseOsk.addEventListener('click', () => setOskVisible(false));
    dom.btnTaskOsk.addEventListener('click', () => setOskVisible(!state.oskVisible));
    dom.spOskToggle.addEventListener('click', () => setOskVisible(!state.oskVisible));
    dom.oskPanel.addEventListener('click', (e) => {
      const wordBtn = e.target.closest('[data-osk-word]');
      if (wordBtn) typeOskText(wordBtn.getAttribute('data-osk-word'));
    });

    dom.btnTaskWheel.addEventListener('click', () => setWheelVisible(!state.wheelVisible));
    dom.spWheelToggle.addEventListener('click', () => setWheelVisible(!state.wheelVisible));
    dom.smartWheel.addEventListener('click', (e) => {
      const wb = e.target.closest('[data-wheel-action]');
      if (wb) handleWheelAction(wb.getAttribute('data-wheel-action'));
    });

    // Side Panel controls
    dom.spOsActive.addEventListener('change', (e) => e.target.checked ? wakeOSSanchalan('Control Center') : sleepOSSanchalan());
    dom.spWakeBtn.addEventListener('click', () => processVoiceUtterance("Sanchalan, let's begin"));
    dom.spSleepBtn.addEventListener('click', sleepOSSanchalan);

    dom.spGazeEnabled.addEventListener('change', (e) => {
      state.gazeEnabled = e.target.checked;
      dom.spGazeDot.className = 'status-dot ' + (state.gazeEnabled && state.osActive ? 'live' : '');
      dom.spGazeStatus.textContent = state.gazeEnabled ? (state.osActive ? 'Active OS-Wide' : 'Waiting for OS Wake Key') : 'Disabled';
    });

    dom.spCalibrateBtn.addEventListener('click', startHeadCalibration);
    dom.spCalMouthBtn.addEventListener('click', startMouthCalibration);
    dom.spDwellSlider.addEventListener('input', (e) => {
      state.dwellMs = parseInt(e.target.value, 10);
      dom.spDwellVal.textContent = state.dwellMs;
      dom.telemetryDwell.textContent = `Snap 45px • ${state.dwellMs}ms`;
    });
    dom.spMouthEnabled.addEventListener('change', (e) => { state.mouthClickEnabled = e.target.checked; });
    dom.spGestureArmEnabled.addEventListener('change', (e) => { state.gestureArmEnabled = e.target.checked; });

    dom.voiceSimForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = dom.voiceSimInput.value.trim();
      if (val) { processVoiceUtterance(val); dom.voiceSimInput.value = ''; }
    });
    document.querySelectorAll('.voice-quick-chips [data-sim-voice]').forEach((chip) => {
      chip.addEventListener('click', () => processVoiceUtterance(chip.getAttribute('data-sim-voice')));
    });

    dom.spArmBtn.addEventListener('click', () => {
      if (state.voiceState === 'armed') {
        clearArmedUI();
        state.voiceState = 'idle';
        setVoiceUI('OS Active', 'pill-idle', 'live', 'Listening for “sanchalan”');
        setLastResult('Command listening cancelled.');
        showHUD('Arm cancelled', 'idle', 1400);
        return;
      }
      if (!state.osActive) wakeOSSanchalan('Manual Arm');
      armVoiceCommands('Manual Arm Button');
    });
    dom.spRealMicBtn.addEventListener('click', toggleRealMic);

    dom.spCopyBtn.addEventListener('click', () => {
      if (state.clipboardText && navigator.clipboard) {
        navigator.clipboard.writeText(state.clipboardText).catch(() => {});
        dom.spCopyBtn.textContent = 'Copied';
        setTimeout(() => { dom.spCopyBtn.innerHTML = '<svg class="ic xs"><use href="#ic-copy"/></svg> Copy'; }, 1400);
      }
    });

    dom.spSearchProvider.addEventListener('change', (e) => { state.searchProvider = e.target.value; });
    dom.spDisplayMode.addEventListener('change', (e) => {
      state.displayMode = e.target.value;
      if (state.displayMode === 'panel') dom.aiTooltip.classList.add('hidden');
      if (state.displayMode === 'tooltip') dom.spSummaryOutput.classList.add('hidden');
    });
  }

  // =========================================================================
  // 19. Initialize
  // =========================================================================
  applyTheme(state.theme);
  renderTabs();
  renderExplorerFolder('documents');
  renderOsk();
  renderTourUI();
  bindEvents();
  updateClock();
  setInterval(updateClock, 15000);
  startGazeLoop();
})();
