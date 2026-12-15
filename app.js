'use strict';

(() => {
  // =========================================================================
  // 1. Tour Chapters Definition
  // =========================================================================
  const TOUR_CHAPTERS = [
    {
      id: 'welcome',
      short: '1. Overview',
      title: 'Welcome to SANCHALAN — Hands-Free Web Browsing',
      desc: 'Move your pointer inside the virtual browser to steer the simulated head-tracking cursor. Notice the Virtual Webcam (bottom-left) tracking Yaw & Pitch through Human.js and the One-Euro filter.',
      highlightSelector: null,
      scrollTo: 0,
      tasks: [
        { id: 'move-gaze', label: 'Move cursor inside browser' },
        { id: 'click-demo-btn', label: 'Dwell or click a button' }
      ]
    },
    {
      id: 'calibration',
      short: '2. Calibration',
      title: 'Head & Mouth Calibration (Alt+H / Alt+M)',
      desc: 'SANCHALAN adapts to your natural head range with a 5-point calibration and learns your facial mouth-open threshold so clicks are effortless and accurate.',
      highlightSelector: '#sp-gaze-card',
      scrollTo: 0,
      tasks: [
        { id: 'run-head-cal', label: 'Run 5-Point Head Calibration' },
        { id: 'run-mouth-cal', label: 'Calibrate Mouth Click' }
      ]
    },
    {
      id: 'dwell-zones',
      short: '3. Dwell & Zones',
      title: 'Magnetic Snapping, Mouth Clicks & Edge Navigation Zones',
      desc: 'Hover near buttons (45px magnetic snap) to fill the dwell ring, tap the Mouth button to click, or steer to the top/bottom edges to auto-scroll and left/right edges to go Back/Forward.',
      highlightSelector: '#sp-mouth-card',
      scrollTo: 0,
      tasks: [
        { id: 'trigger-edge', label: 'Enter an Edge Scroll/Nav Zone' },
        { id: 'trigger-mouth-click', label: 'Trigger a Mouth-Open Click' }
      ]
    },
    {
      id: 'ai-previews',
      short: '4. Built-in AI',
      title: 'On-Device AI Link & YouTube Previews (Gemini Nano)',
      desc: 'Dwell over any article or YouTube card for 600ms. SANCHALAN extracts content with Readability.js or XHR Caption Interception and streams summaries 100% on-device via Chrome Built-in AI.',
      highlightSelector: '#section-ai-previews',
      scrollTo: 180,
      tasks: [
        { id: 'preview-article', label: 'Preview a Web Article' },
        { id: 'preview-youtube', label: 'Preview the YouTube Video' }
      ]
    },
    {
      id: 'voice-nav',
      short: '5. Voice Commands',
      title: 'Deterministic Voice Commands & Smart Tab Switching',
      desc: 'Arm voice by saying "Sanchalan" (or holding Mouth open 900ms). Try ASR-tolerant "switch time YouTube", ambiguous "switch to tab github" + "choose 1", "open whatsapp", or "close current tab".',
      highlightSelector: '#sp-voice-card',
      scrollTo: 0,
      tasks: [
        { id: 'voice-tab', label: 'Switch tabs by voice' },
        { id: 'voice-web', label: 'Open WhatsApp or Search Web' }
      ]
    },
    {
      id: 'dictation',
      short: '6. Voice Typing',
      title: 'Hands-Free Dictation with Spoken Punctuation',
      desc: 'Focus the text composer, trigger "Sanchalan, start dictation", and speak sentences with "period", "comma", or "new line". Stop anytime with "stop dictation" (no wake word required).',
      highlightSelector: '#section-dictation',
      scrollTo: 560,
      tasks: [
        { id: 'start-dict', label: 'Start dictation & speak text' },
        { id: 'stop-dict', label: 'Say "stop dictation"' }
      ]
    },
    {
      id: 'gaze-select',
      short: '7. Gaze Copy/Cut',
      title: 'Two-Point Gaze Text Selection (Copy & Safe Cut)',
      desc: 'Aim gaze at start text → "start copy" (pins 📍 Start) → move gaze to end → "end copy". Try "start cut" in the editable composer to see the explicit "confirm cut" safety prompt!',
      highlightSelector: '#section-gaze-selection',
      scrollTo: 390,
      tasks: [
        { id: 'gaze-copy', label: 'Complete a Gaze Copy' },
        { id: 'gaze-cut', label: 'Test Safe Gaze Cut + Confirm' }
      ]
    }
  ];

  // =========================================================================
  // 2. Simulated Summaries (Chrome Summarizer API & YouTube Prompt API)
  // =========================================================================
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
        '[08:10] Uses MV3 offscreen documents for continuous microphone capture and deterministic voice commands.'
      ]
    },
    oneeuro: {
      title: '1€ Filter: Eliminating Cursor Jitter Without Lag',
      api: 'Chrome Summarizer API (Gemini Nano)',
      bullets: [
        'Uses an adaptive low-pass filter (fc=0.4, β=0.0025) that smooths tiny involuntary head tremors.',
        'Automatically raises cutoff frequency during fast head turns to prevent sluggish cursor lag.',
        'Paired with 45px magnetic snapping so users can effortlessly target small links and buttons.'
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

    // Gaze & Cursor
    gazeEnabled: true,
    dwellMs: 600,
    mouthClickEnabled: true,
    gestureArmEnabled: true,
    cursorX: 280,
    cursorY: 220,
    targetX: 280,
    targetY: 220,
    inViewport: false,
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

    // Tabs
    tabs: [
      { id: 1, title: 'SANCHALAN Sandbox', url: 'https://sanchalan.demo/accessibility-guide', domain: 'sanchalan.demo', kind: 'sandbox' },
      { id: 2, title: 'GitHub — Pull Requests', url: 'https://github.com/sanchalan/pulls', domain: 'github.com', kind: 'static', heading: 'GitHub — Pull Requests', body: 'Showing 4 open accessibility PRs for SANCHALAN 2.0. Say "Sanchalan, switch to tab 1" to return to the interactive sandbox.' },
      { id: 3, title: 'GitHub — Issues', url: 'https://github.com/sanchalan/issues', domain: 'github.com', kind: 'static', heading: 'GitHub — Issues', body: 'Tracking voice command ASR aliases and One-Euro filter tuning. Notice how saying "switch to tab github" prompts candidate disambiguation!' },
      { id: 4, title: 'YouTube — AI Demo', url: 'https://www.youtube.com/watch?v=sanchalan2026', domain: 'youtube.com', kind: 'static', heading: 'YouTube — SANCHALAN Live Demo', body: 'Captions intercepted via XHR (/api/timedtext). Say "Sanchalan, search in youtube lo-fi music" to search directly!' },
      { id: 5, title: 'The New York Times', url: 'https://www.nytimes.com/tech', domain: 'nytimes.com', kind: 'static', heading: 'The New York Times — Technology', body: 'Try saying "Sanchalan, change time New York Times" — notice how "time" in the prefix is normalized without corrupting "Times" in the title!' }
    ],
    activeTabId: 1,
    nextTabId: 6,
    navHistory: [1],
    navIndex: 0,

    // Voice State Machine
    voiceState: 'idle', // idle | armed | dictating | selection-pending | waiting-cut-confirmation | waiting-close-confirmation
    armTimer: null,
    armCountdownInterval: null,
    hudHideTimer: null,
    pendingCandidates: [],
    searchProvider: 'google',
    clipboardText: '',
    realRecognition: null,
    realMicActive: false,

    // Gaze Selection
    selectionMode: null, // 'copy' | 'cut'
    selectionStartPoint: null, // { x, y, clientX, clientY }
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
    calloutStepNum: $('callout-step-num'),
    calloutTitle: $('callout-title'),
    calloutDesc: $('callout-desc'),
    calloutTasks: $('callout-tasks'),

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

    avatarHead: $('avatar-head'),
    avatarMouth: $('avatar-mouth'),
    pupilLeft: $('pupil-left'),
    pupilRight: $('pupil-right'),
    telYaw: $('tel-yaw'),
    telPitch: $('tel-pitch'),
    btnMouthAction: $('btn-mouth-action'),
    mouthHoldFill: $('mouth-hold-fill'),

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

  // Preserve original sandbox DOM so switching tabs and returning keeps everything intact
  const sandboxHomeNodes = Array.from(dom.tabPageView.childNodes);

  // =========================================================================
  // 5. Tour Controller
  // =========================================================================
  function renderTourUI() {
    const chapter = TOUR_CHAPTERS[state.stepIndex];

    // Stepper pills
    dom.stepper.innerHTML = '';
    TOUR_CHAPTERS.forEach((ch, idx) => {
      const allDone = ch.tasks.every((t) => state.completedTasks.has(t.id));
      const btn = document.createElement('button');
      btn.className = 'step-pill' + (idx === state.stepIndex ? ' active' : '') + (allDone ? ' completed' : '');
      btn.textContent = (allDone ? '✓ ' : '') + ch.short;
      btn.addEventListener('click', () => goToStep(idx));
      dom.stepper.appendChild(btn);
    });

    // Callout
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
    dom.btnNext.textContent = state.stepIndex === TOUR_CHAPTERS.length - 1 ? 'Finish ✓' : 'Next →';

    // Highlights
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

    // Switch back to sandbox tab for chapters that interact with sandbox content
    if (state.activeTabId !== 1 && chapter.id !== 'voice-nav') {
      activateTab(1, false);
    }

    if (typeof chapter.scrollTo === 'number') {
      dom.viewportContent.scrollTo({ top: chapter.scrollTo, behavior: 'smooth' });
    }
    renderTourUI();
  }

  // Scripted live demo for each chapter when clicking "▶ Demo Step"
  async function runChapterDemo() {
    if (state.demoRunning) return;
    state.demoRunning = true;
    dom.btnDemo.disabled = true;
    dom.btnDemo.textContent = 'Running...';

    const chapter = TOUR_CHAPTERS[state.stepIndex];
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));

    try {
      if (state.activeTabId !== 1 && chapter.id !== 'voice-nav') {
        activateTab(1, false);
        await wait(250);
      }

      if (chapter.id === 'welcome') {
        await animateGazeToElement(document.querySelector('[data-demo-action="ping-button"]'), 700);
        completeTask('move-gaze');
        await wait(650);
        triggerDemoAction('ping-button', 'Dwell Click');
      } else if (chapter.id === 'calibration') {
        startHeadCalibration();
        await wait(500);
        for (let i = 0; i < 5; i++) {
          advanceHeadCalibration();
          await wait(450);
        }
        await wait(400);
        startMouthCalibration();
        await wait(550);
        advanceMouthCalibration();
        await wait(550);
        advanceMouthCalibration();
      } else if (chapter.id === 'dwell-zones') {
        const rect = dom.viewportWrapper.getBoundingClientRect();
        state.inViewport = true;
        dom.gazeCursor.classList.add('visible');
        await animateGazeToPoint(rect.width / 2, rect.height - 20, 600);
        await wait(700);
        await animateGazeToElement(document.querySelector('[data-demo-action="ping-button"]'), 600);
        simulateMouthTap();
      } else if (chapter.id === 'ai-previews') {
        dom.viewportContent.scrollTo({ top: 180, behavior: 'smooth' });
        await wait(350);
        const articleLink = document.querySelector('[data-summary-id="wcag"]');
        await animateGazeToElement(articleLink, 650);
        openAISummary('wcag');
        await wait(2200);
        const ytLink = document.querySelector('[data-summary-id="youtube"]');
        await animateGazeToElement(ytLink, 650);
        openAISummary('youtube');
      } else if (chapter.id === 'voice-nav') {
        processVoiceUtterance('switch time YouTube');
        await wait(1100);
        processVoiceUtterance('sanchalan switch to tab github');
        await wait(1200);
        processVoiceUtterance('sanchalan choose 1');
        await wait(1000);
        processVoiceUtterance('sanchalan open whatsapp');
      } else if (chapter.id === 'dictation') {
        dom.viewportContent.scrollTo({ top: 560, behavior: 'smooth' });
        await wait(350);
        dom.demoComposer.focus();
        dom.demoComposer.selectionStart = dom.demoComposer.selectionEnd = dom.demoComposer.value.length;
        processVoiceUtterance('sanchalan start dictation');
        await wait(700);
        processVoiceUtterance('new line Hands free dictation works smoothly comma with spoken punctuation period');
        await wait(1100);
        processVoiceUtterance('stop dictation');
      } else if (chapter.id === 'gaze-select') {
        dom.viewportContent.scrollTo({ top: 390, behavior: 'smooth' });
        await wait(350);
        const pRect = dom.selectableParagraph.getBoundingClientRect();
        const vRect = dom.viewportWrapper.getBoundingClientRect();
        await animateGazeToPoint(pRect.left - vRect.left + 40, pRect.top - vRect.top + 14, 550);
        processVoiceUtterance('sanchalan start copy');
        await wait(700);
        await animateGazeToPoint(pRect.left - vRect.left + 320, pRect.top - vRect.top + 42, 750);
        processVoiceUtterance('sanchalan end copy');
        await wait(1200);
        // Now demonstrate safe cut in composer
        dom.demoComposer.focus();
        dom.demoComposer.setSelectionRange(0, 28);
        processVoiceUtterance('sanchalan cut selected text');
        await wait(1100);
        processVoiceUtterance('confirm cut');
      }
    } finally {
      state.demoRunning = false;
      dom.btnDemo.disabled = false;
      dom.btnDemo.textContent = '▶ Demo Step';
    }
  }

  function animateGazeToPoint(x, y, duration = 600) {
    return new Promise((resolve) => {
      state.inViewport = true;
      dom.gazeCursor.classList.add('visible');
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
    const vRect = dom.viewportWrapper.getBoundingClientRect();
    const x = eRect.left - vRect.left + eRect.width / 2;
    const y = eRect.top - vRect.top + eRect.height / 2;
    return animateGazeToPoint(x, y, duration);
  }

  // =========================================================================
  // 6. Virtual Chrome Tabs & Navigation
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
        if (e.target.classList.contains('tab-close')) {
          closeTabById(tab.id);
        } else {
          activateTab(tab.id, true);
        }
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
          <div style="margin-top:16px;">
            <button class="btn-demo primary" id="btn-return-sandbox">← Return to SANCHALAN Sandbox (Tab 1)</button>
          </div>
        </div>
      `;
      const retBtn = $('btn-return-sandbox');
      if (retBtn) retBtn.addEventListener('click', () => activateTab(1, true));
    }
  }

  function activateTab(tabId, recordHistory = true) {
    const exists = state.tabs.some((t) => t.id === tabId);
    if (!exists) return;

    // Tab scoping: cancel active gaze selection when switching tabs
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
      const nextTab = state.tabs[Math.max(0, idx - 1)];
      state.activeTabId = nextTab.id;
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
      showHUD(dir < 0 ? '⬅ Navigated Back' : '➡ Navigated Forward', 'idle', 1800);
    } else {
      showHUD(dir < 0 ? '⬅ Back triggered (start of history)' : '➡ Forward triggered (latest page)', 'idle', 1800);
    }
  }

  function flashButton(btn) {
    if (!btn) return;
    btn.classList.add('flash');
    setTimeout(() => btn.classList.remove('flash'), 350);
  }

  // =========================================================================
  // 7. Head Tracking, One-Euro Smoothing, Magnetic Snap, Dwell & Edge Zones
  // =========================================================================
  function startGazeLoop() {
    const CIRCUMFERENCE = 125.66;

    function tick(now) {
      // Smooth adaptive lerp (mimics One-Euro filter + adaptive smoothing)
      const dx = state.targetX - state.cursorX;
      const dy = state.targetY - state.cursorY;
      const dist = Math.hypot(dx, dy);
      const alpha = dist > 40 ? 0.28 : 0.14;

      state.cursorX += dx * alpha;
      state.cursorY += dy * alpha;

      const vRect = dom.viewportWrapper.getBoundingClientRect();

      // Update virtual webcam SVG head pose (Yaw & Pitch)
      if (vRect.width > 0 && vRect.height > 0) {
        const normX = (state.cursorX / vRect.width) * 2 - 1;  // -1 .. 1
        const normY = (state.cursorY / vRect.height) * 2 - 1; // -1 .. 1
        const yaw = normX * 22;
        const pitch = normY * 16;

        dom.telYaw.textContent = `${yaw.toFixed(1)}°`;
        dom.telPitch.textContent = `${pitch.toFixed(1)}°`;

        dom.avatarHead.setAttribute('transform', `translate(${80 + normX * 14}, ${62 + normY * 9})`);
        dom.pupilLeft.setAttribute('cx', -11 + normX * 2.2);
        dom.pupilLeft.setAttribute('cy', -8 + normY * 1.8);
        dom.pupilRight.setAttribute('cx', 11 + normX * 2.2);
        dom.pupilRight.setAttribute('cy', -8 + normY * 1.8);
      }

      if (state.gazeEnabled && state.inViewport) {
        // Magnetic snap (45px radius) to nearest .demo-clickable inside viewport
        let displayX = state.cursorX;
        let displayY = state.cursorY;
        let nearest = null;
        let nearestDist = 45;

        const clickables = dom.tabPageView.querySelectorAll('.demo-clickable');
        clickables.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) return;
          const cx = r.left - vRect.left + r.width / 2;
          const cy = r.top - vRect.top + r.height / 2;
          const clampedX = Math.max(r.left - vRect.left, Math.min(state.cursorX, r.right - vRect.left));
          const clampedY = Math.max(r.top - vRect.top, Math.min(state.cursorY, r.bottom - vRect.top));
          const d = Math.hypot(state.cursorX - clampedX, state.cursorY - clampedY);
          if (d < nearestDist) {
            nearestDist = d;
            nearest = { el, cx, cy, inside: d === 0 };
          }
        });

        if (state.snappedEl && (!nearest || nearest.el !== state.snappedEl)) {
          state.snappedEl.classList.remove('gaze-snapped');
        }

        if (nearest) {
          state.snappedEl = nearest.el;
          nearest.el.classList.add('gaze-snapped');
          dom.gazeCursor.classList.add('snapped');
          // Gentle magnetic pull when within 45px
          if (!nearest.inside) {
            displayX = state.cursorX + (nearest.cx - state.cursorX) * 0.35;
            displayY = state.cursorY + (nearest.cy - state.cursorY) * 0.35;
          }

          // Dwell timer (suppressed for AI links during active gaze text selection)
          if (state.dwellTarget !== nearest.el) {
            state.dwellTarget = nearest.el;
            state.dwellStart = now;
            state.dwellTriggered = false;
          } else if (!state.dwellTriggered) {
            const elapsed = now - state.dwellStart;
            const ratio = Math.min(1, elapsed / state.dwellMs);
            dom.dwellProgress.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - ratio));
            if (ratio >= 1) {
              state.dwellTriggered = true;
              handleElementActivation(nearest.el, 'Dwell');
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

        // Live end marker during gaze text selection
        if (state.selectionMode) {
          dom.gazeEndMarker.classList.remove('hidden');
          dom.gazeEndMarker.style.left = `${state.cursorX}px`;
          dom.gazeEndMarker.style.top = `${state.cursorY}px`;
        }

        // Edge Navigation & Auto-Scroll Zones
        const inTop = state.cursorY < 48 && state.cursorY > 0;
        const inBottom = state.cursorY > vRect.height - 48 && state.cursorY < vRect.height;
        const inLeft = state.cursorX < 46 && state.cursorX > 0 && !inTop && !inBottom;
        const inRight = state.cursorX > vRect.width - 46 && state.cursorX < vRect.width && !inTop && !inBottom;

        dom.zoneTop.classList.toggle('active', inTop);
        dom.zoneBottom.classList.toggle('active', inBottom);
        dom.zoneLeft.classList.toggle('active', inLeft);
        dom.zoneRight.classList.toggle('active', inRight);

        if (inTop) {
          dom.viewportContent.scrollTop -= 4.5;
          completeTask('trigger-edge');
        } else if (inBottom) {
          dom.viewportContent.scrollTop += 4.5;
          completeTask('trigger-edge');
        } else if ((inLeft || inRight) && now - state.lastNavZoneAt > 1800) {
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

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  function handleElementActivation(el, source) {
    const summaryId = el.getAttribute('data-summary-id');
    if (summaryId) {
      if (state.selectionMode) return; // Suppress link dwell tooltips during gaze selection
      openAISummary(summaryId);
      return;
    }
    const action = el.getAttribute('data-demo-action');
    if (action) {
      triggerDemoAction(action, source);
    }
  }

  function triggerDemoAction(action, source) {
    if (action === 'ping-button') {
      completeTask('click-demo-btn');
      if (source === 'Mouth Click') completeTask('trigger-mouth-click');
      dom.heroFeedback.textContent = `✓ Activated via ${source}! (Magnetic snap + ${state.dwellMs}ms dwell)`;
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
  // 8. Mouth Click (800ms Cooldown) & 900ms Hold-to-Arm Voice Coordination
  // =========================================================================
  let mouthHoldTimer = null;
  let mouthHoldInterval = null;
  let mouthHoldStart = 0;
  let mouthGestureFired = false;

  function beginMouthOpen() {
    dom.avatarMouth.setAttribute('ry', '10.5');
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
        armVoiceCommands('Mouth Gesture (900ms hold)');
      }, 900);
    }
  }

  function endMouthOpen() {
    dom.avatarMouth.setAttribute('ry', '2.2');
    dom.btnMouthAction.classList.remove('holding');
    clearTimeout(mouthHoldTimer);
    clearInterval(mouthHoldInterval);
    setTimeout(() => { dom.mouthHoldFill.style.width = '0%'; }, 150);

    // Conflict coordination: if 900ms voice arming fired, suppress click completely!
    if (mouthGestureFired) return;

    if (state.mouthClickEnabled) {
      simulateMouthTap();
    }
  }

  function simulateMouthTap() {
    const now = performance.now();
    if (now - state.lastMouthClickAt < 800) {
      showHUD('👄 Mouth click cooldown (800ms)', 'idle', 1000);
      return;
    }
    state.lastMouthClickAt = now;
    completeTask('trigger-mouth-click');

    if (state.snappedEl) {
      handleElementActivation(state.snappedEl, 'Mouth Click');
      showHUD('👄 Mouth Click triggered on target!', 'idle', 1600);
    } else {
      dom.heroFeedback.textContent = '👄 Mouth-open click fired! Aim near any button or link to click it.';
      showHUD('👄 Mouth Click fired', 'idle', 1400);
    }
  }

  // =========================================================================
  // 9. Chrome Built-in AI Streaming Link & YouTube Previews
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
      dom.tooltipBadge.textContent = `🤖 ${item.api}`;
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

    // Realistic streaming character/word-by-word output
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
  // 10. Deterministic Voice Command Parser & State Machine
  // =========================================================================
  const WAKE_REGEX = /^(?:sanchalan|sanchaalan|sun\s*chalan|san\s*chalan|sanchalaan)\b[\s,.:;-]*/i;
  const STOP_DICTATION_EXACT = /^(?:stop dictation|stop typing|end dictation|finish dictation|stop voice typing|stop listening)$/i;

  function setVoiceUI(pillText, pillClass, dotClass, statusMsg, heard, interpreted) {
    dom.spVoicePill.textContent = pillText;
    dom.spVoicePill.className = `state-pill ${pillClass}`;
    dom.spVoiceDot.className = `status-dot ${dotClass}`;
    dom.spVoiceStatusText.textContent = statusMsg;
    if (heard !== undefined) dom.spHeard.textContent = heard;
    if (interpreted !== undefined) dom.spInterpreted.textContent = interpreted;
  }

  function showHUD(text, mode = 'idle', durationMs = 2600) {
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
    dom.spLastResult.textContent = `${ok ? '✓' : '⚠️'} ${msg}`;
    dom.spLastResult.style.color = ok ? 'var(--text)' : 'var(--red)';
  }

  function armVoiceCommands(source = 'Wake Phrase') {
    clearTimeout(state.armTimer);
    clearInterval(state.armCountdownInterval);
    state.voiceState = 'armed';
    let remaining = 5;
    setVoiceUI('Listening for command', 'pill-armed', 'armed', `Armed via ${source} (${remaining}s)`, source, 'Armed (5s window)');
    showHUD(`🎙️ Listening for command... (${remaining}s)`, 'armed', 0);

    state.armCountdownInterval = setInterval(() => {
      remaining -= 1;
      if (remaining > 0 && state.voiceState === 'armed') {
        dom.spVoiceStatusText.textContent = `Listening for command... (${remaining}s)`;
        dom.hudText.textContent = `🎙️ Listening for command... (${remaining}s)`;
      }
    }, 1000);

    state.armTimer = setTimeout(() => {
      clearInterval(state.armCountdownInterval);
      if (state.voiceState === 'armed') {
        state.voiceState = 'idle';
        setVoiceUI('Idle', 'pill-idle', 'live', 'Listening for "sanchalan"');
        showHUD('⏱️ Command window timed out.', 'idle', 1800);
      }
    }, 5000);
  }

  function processVoiceUtterance(rawInput) {
    const raw = (rawInput || '').trim();
    if (!raw) return;

    dom.spHeard.textContent = `"${raw}"`;
    const cleaned = raw.replace(/[.!?]+$/, '').trim();

    // 1. Dictation mode handling (wake-word-free exact stop detection!)
    if (state.voiceState === 'dictating') {
      const withoutWake = cleaned.replace(WAKE_REGEX, '').trim();
      if (STOP_DICTATION_EXACT.test(cleaned) || (WAKE_REGEX.test(cleaned) && STOP_DICTATION_EXACT.test(withoutWake))) {
        state.voiceState = 'idle';
        completeTask('stop-dict');
        setVoiceUI('Idle', 'pill-idle', 'live', 'Listening for "sanchalan"', `"${raw}"`, 'stop_dictation');
        setLastResult('Dictation stopped.');
        showHUD('🛑 Dictation stopped', 'idle', 2000);
        return;
      }
      insertDictatedText(raw);
      return;
    }

    // 2. Confirmation states (confirm close / confirm cut / cancel)
    const lowerNoWake = cleaned.replace(WAKE_REGEX, '').trim().toLowerCase();
    if (state.voiceState === 'waiting-close-confirmation') {
      if (lowerNoWake === 'confirm close') {
        state.voiceState = 'idle';
        const closed = closeTabById(state.activeTabId);
        setVoiceUI('Idle', 'pill-idle', 'live', 'Listening for "sanchalan"', `"${raw}"`, 'confirm_close');
        setLastResult(closed ? 'Closed current tab.' : 'Cannot close the last remaining tab.', closed);
        showHUD(closed ? '✓ Tab closed' : '⚠️ Last tab kept open', closed ? 'idle' : 'error', 2000);
        return;
      }
      if (lowerNoWake === 'cancel' || lowerNoWake === 'cancel close') {
        state.voiceState = 'idle';
        setVoiceUI('Idle', 'pill-idle', 'live', 'Listening for "sanchalan"', `"${raw}"`, 'cancel_close');
        setLastResult('Close tab cancelled.');
        showHUD('✖ Close cancelled', 'idle', 1800);
        return;
      }
    }

    if (state.voiceState === 'waiting-cut-confirmation') {
      if (lowerNoWake === 'confirm cut') {
        executeConfirmedCut(raw);
        return;
      }
      if (lowerNoWake === 'cancel' || lowerNoWake === 'cancel cut') {
        state.pendingCutData = null;
        state.voiceState = 'idle';
        setVoiceUI('Idle', 'pill-idle', 'live', 'Listening for "sanchalan"', `"${raw}"`, 'cancel_cut');
        setLastResult('Cut cancelled — text preserved.');
        showHUD('✖ Cut cancelled', 'idle', 1800);
        return;
      }
    }

    // 3. Check wake phrase OR already armed OR direct candidate choose / switch time alias
    const hasWake = WAKE_REGEX.test(cleaned);
    let commandText = hasWake ? cleaned.replace(WAKE_REGEX, '').trim() : cleaned;

    // If user just said wake phrase alone -> arm for 5 seconds
    if (hasWake && !commandText) {
      armVoiceCommands('Wake Phrase ("sanchalan")');
      return;
    }

    // Allow direct execution if armed, has wake phrase, or is a known quick-demo phrase
    const isDirectDemoAlias = /^(?:switch\s+time|change\s+time|go\s+to\s+time|choose\s+[1-5]|confirm\s+close|confirm\s+cut|cancel\s+(?:selection|copy|cut))$/i.test(commandText)
      || /^(?:switch\s+time|change\s+time|go\s+to\s+time)\s+/i.test(commandText);

    if (!hasWake && state.voiceState !== 'armed' && !isDirectDemoAlias && !state.selectionMode) {
      setVoiceUI('Idle', 'pill-idle', 'live', 'Listening for "sanchalan"', `"${raw}"`, 'Ignored (say "Sanchalan" first)');
      setLastResult('Ignored — say "Sanchalan" before commands (privacy boundary).', false);
      return;
    }

    clearTimeout(state.armTimer);
    clearInterval(state.armCountdownInterval);
    executeCommand(commandText, raw);
  }

  function executeCommand(cmdRaw, originalRaw) {
    const cmd = cmdRaw.trim();
    const lower = cmd.toLowerCase();

    // --- Gaze Text Selection Commands ---
    if (/^(?:start copy|start copying|begin copy|copy from here|mark start for copy)$/i.test(lower)) {
      startGazeSelection('copy', originalRaw);
      return;
    }
    if (/^(?:end copy|finish copy|copy until here|mark end for copy)$/i.test(lower)) {
      finishGazeSelection('copy', originalRaw);
      return;
    }
    if (/^(?:start cut|start cutting|begin cut|cut from here|mark start for cut)$/i.test(lower)) {
      startGazeSelection('cut', originalRaw);
      return;
    }
    if (/^(?:end cut|finish cut|cut until here|mark end for cut)$/i.test(lower)) {
      finishGazeSelection('cut', originalRaw);
      return;
    }
    if (/^(?:cancel selection|cancel copy|cancel cut|never mind|cancel|stop listening)$/i.test(lower)) {
      if (state.selectionMode) {
        cancelGazeSelection('Selection cancelled by user.');
      } else {
        state.voiceState = 'idle';
        setVoiceUI('Idle', 'pill-idle', 'live', 'Listening for "sanchalan"', `"${originalRaw}"`, 'cancel');
        showHUD('✖ Cancelled', 'idle', 1400);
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
        activateTab(cand.id, true);
        completeTask('voice-tab');
        state.voiceState = 'idle';
        setVoiceUI('Idle', 'pill-idle', 'live', 'Listening for "sanchalan"', `"${originalRaw}"`, `choose_candidate(${idx + 1})`);
        setLastResult(`Switched to "${cand.title}"`);
        showHUD(`✓ Switched to ${cand.title}`, 'idle', 2000);
      } else {
        setLastResult('No matching tab candidate at that number.', false);
      }
      return;
    }

    // --- Dictation Start ---
    if (/^(?:start dictation|start typing|start voice typing)$/i.test(lower)) {
      state.voiceState = 'dictating';
      completeTask('start-dict');
      setVoiceUI('Dictating', 'pill-dictating', 'dictating', 'Dictating... (Say "stop dictation")', `"${originalRaw}"`, 'start_dictation');
      setLastResult('Dictation started. Speak text or punctuation.');
      showHUD('✍️ Dictating... (Say "stop dictation")', 'dictating', 0);
      return;
    }

    // --- YouTube Priority Commands (strict priority over general web search) ---
    if (/^(?:open youtube|open youtube dot com|launch youtube|go to youtube)$/i.test(lower)) {
      const existing = state.tabs.find((t) => t.domain.includes('youtube.com'));
      if (existing) {
        activateTab(existing.id, true);
      } else {
        openDynamicTab('YouTube', 'https://www.youtube.com/', 'youtube.com', 'YouTube Home', 'Opened YouTube via deterministic voice command.');
      }
      completeTask('voice-web');
      state.voiceState = 'idle';
      setVoiceUI('Idle', 'pill-idle', 'live', 'Listening for "sanchalan"', `"${originalRaw}"`, 'open_youtube');
      setLastResult('Opened YouTube.');
      showHUD('📺 Opened YouTube', 'idle', 2000);
      return;
    }

    const ytSearchMatch = cmd.match(/^(?:search\s+(?:in|on)\s+youtube(?:\s+for)?|search\s+youtube\s+for)\s*(.*)$/i);
    if (ytSearchMatch) {
      const q = (ytSearchMatch[1] || '').trim();
      if (!q) {
        state.voiceState = 'idle';
        setVoiceUI('Error / retry required', 'pill-error', 'error', 'Missing YouTube search query', `"${originalRaw}"`, 'empty_youtube_query');
        setLastResult('Please specify what to search on YouTube. Example: "search in youtube lo-fi music".', false);
        showHUD('⚠️ Specify a YouTube search term', 'error', 2400);
        return;
      }
      const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
      openDynamicTab(`YouTube: ${q}`, url, 'youtube.com', `YouTube Search: ${q}`, `Deterministic YouTube search took strict priority over general web search.`, [
        { title: `${q} — Full Accessible Walkthrough`, snippet: 'Captions available (CC) • Hover thumbnail in Chrome to stream Gemini Nano summary.' },
        { title: `Top Highlights: ${q}`, snippet: 'On-device transcript extraction ready.' }
      ]);
      completeTask('voice-web');
      state.voiceState = 'idle';
      setVoiceUI('Idle', 'pill-idle', 'live', 'Listening for "sanchalan"', `"${originalRaw}"`, `youtube_search("${q}")`);
      setLastResult(`Searched YouTube for "${q}".`);
      showHUD(`📺 YouTube search: ${q}`, 'idle', 2200);
      return;
    }

    // --- WhatsApp Web ---
    if (/^(?:open whatsapp|open whatsapp web|launch whatsapp|go to whatsapp|open my whatsapp)$/i.test(lower)) {
      const existing = state.tabs.find((t) => t.domain === 'web.whatsapp.com');
      if (existing) {
        activateTab(existing.id, true);
        setLastResult('Opened WhatsApp Web (switched to existing tab).');
      } else {
        openDynamicTab('WhatsApp Web', 'https://web.whatsapp.com/', 'web.whatsapp.com', 'WhatsApp Web', 'Activated in a new active tab. SANCHALAN prevents duplicate WhatsApp tabs and never bypasses QR login.');
        setLastResult('Opened WhatsApp Web.');
      }
      completeTask('voice-web');
      state.voiceState = 'idle';
      setVoiceUI('Opened WhatsApp Web', 'pill-success', 'live', 'Opened WhatsApp Web', `"${originalRaw}"`, 'open_whatsapp');
      showHUD('💬 Opened WhatsApp Web', 'idle', 2200);
      return;
    }

    // --- General Web Search ---
    const searchMatch = cmd.match(/^(?:search\s+the\s+web\s+for|search\s+for|search|look\s+up|google|find)\s*(.*)$/i);
    if (searchMatch) {
      let q = (searchMatch[1] || '').replace(/\s+online$/i, '').trim();
      if (!q) {
        state.voiceState = 'idle';
        setVoiceUI('Error / retry required', 'pill-error', 'error', 'Empty search query', `"${originalRaw}"`, 'empty_search_query');
        setLastResult('Please provide a search term. Example: "Sanchalan, search for accessible web design".', false);
        showHUD('⚠️ Please provide a search term', 'error', 2400);
        return;
      }
      const providerUrls = {
        google: `https://www.google.com/search?q=${encodeURIComponent(q)}`,
        bing: `https://www.bing.com/search?q=${encodeURIComponent(q)}`,
        duckduckgo: `https://duckduckgo.com/?q=${encodeURIComponent(q)}`
      };
      const providerNames = { google: 'Google', bing: 'Bing', duckduckgo: 'DuckDuckGo' };
      const pName = providerNames[state.searchProvider] || 'Google';
      openDynamicTab(`${pName}: ${q}`, providerUrls[state.searchProvider], `${state.searchProvider}.com`, `${pName} Search — ${q}`, `Query preserved verbatim with URL encoding using your selected provider (${pName}).`, [
        { title: `${q} — Comprehensive Guide`, snippet: 'Accessible, keyboard- and gaze-friendly resource matching your voice query.' },
        { title: `W3C Accessibility Notes on ${q}`, snippet: 'Hover links in SANCHALAN to stream instant Gemini Nano key-points.' }
      ]);
      completeTask('voice-web');
      state.voiceState = 'idle';
      setVoiceUI('Searching the web', 'pill-processing', 'live', `Searching ${pName} for "${q}"`, `"${originalRaw}"`, `web_search(${pName}, "${q}")`);
      setLastResult(`Searched ${pName} for "${q}".`);
      showHUD(`🔍 Searching ${pName}: ${q}`, 'idle', 2200);
      return;
    }

    // --- Tab Switching (including ASR-tolerant "switch time" / "change time" / "go to time") ---
    if (/^(?:next tab)$/i.test(lower)) {
      const idx = state.tabs.findIndex((t) => t.id === state.activeTabId);
      const next = state.tabs[(idx + 1) % state.tabs.length];
      activateTab(next.id, true);
      completeTask('voice-tab');
      state.voiceState = 'idle';
      setVoiceUI('Idle', 'pill-idle', 'live', 'Listening for "sanchalan"', `"${originalRaw}"`, 'next_tab');
      setLastResult(`Switched to next tab: "${next.title}"`);
      showHUD(`⇥ Next tab: ${next.title}`, 'idle', 1800);
      return;
    }

    if (/^(?:previous tab|prev tab)$/i.test(lower)) {
      const idx = state.tabs.findIndex((t) => t.id === state.activeTabId);
      const prev = state.tabs[(idx - 1 + state.tabs.length) % state.tabs.length];
      activateTab(prev.id, true);
      completeTask('voice-tab');
      state.voiceState = 'idle';
      setVoiceUI('Idle', 'pill-idle', 'live', 'Listening for "sanchalan"', `"${originalRaw}"`, 'previous_tab');
      setLastResult(`Switched to previous tab: "${prev.title}"`);
      showHUD(`⇤ Previous tab: ${prev.title}`, 'idle', 1800);
      return;
    }

    const switchMatch = cmd.match(/^(?:switch\s+(?:to\s+)?(?:tab|time)|go\s+to\s+(?:tab|time)|change\s+(?:tab|time))\s+(.+)$/i);
    if (switchMatch) {
      const target = switchMatch[1].trim();
      const num = wordToNum(target);
      state.voiceState = 'idle';
      if (num !== null) {
        const tab = state.tabs[num - 1];
        if (tab) {
          activateTab(tab.id, true);
          completeTask('voice-tab');
          setVoiceUI('Idle', 'pill-idle', 'live', 'Listening for "sanchalan"', `"${originalRaw}"`, `switch_tab_index(${num})`);
          setLastResult(`Switched to tab #${num}: "${tab.title}"`);
          showHUD(`✓ Tab ${num}: ${tab.title}`, 'idle', 1800);
        } else {
          setLastResult(`Tab #${num} does not exist (only ${state.tabs.length} open).`, false);
        }
        return;
      }

      // Title / Domain matching with disambiguation
      const qLower = target.toLowerCase();
      const matches = state.tabs.filter((t) => t.title.toLowerCase().includes(qLower) || t.domain.toLowerCase().includes(qLower));
      if (matches.length === 1) {
        dom.spCandidatesCard.classList.add('hidden');
        activateTab(matches[0].id, true);
        completeTask('voice-tab');
        setVoiceUI('Idle', 'pill-idle', 'live', 'Listening for "sanchalan"', `"${originalRaw}"`, `switch_tab_title("${target}")`);
        setLastResult(`Matched and switched to "${matches[0].title}".`);
        showHUD(`✓ Switched to ${matches[0].title}`, 'idle', 2000);
      } else if (matches.length > 1) {
        state.pendingCandidates = matches.slice(0, 5);
        renderTabCandidates(state.pendingCandidates);
        setVoiceUI('Idle', 'pill-armed', 'armed', 'Choose a matching tab', `"${originalRaw}"`, `ambiguous_tabs("${target}")`);
        setLastResult(`Multiple tabs matched "${target}". Click a candidate or say "choose 1"–"choose ${state.pendingCandidates.length}".`);
        showHUD(`🔀 ${state.pendingCandidates.length} tabs matched "${target}" — say "choose 1"`, 'armed', 3500);
      } else {
        setLastResult(`No open tab matched "${target}".`, false);
        showHUD(`⚠️ No tab matched "${target}"`, 'error', 2000);
      }
      return;
    }

    // --- Browser Actions ---
    if (/^(?:close current tab|close tab)$/i.test(lower)) {
      state.voiceState = 'waiting-close-confirmation';
      setVoiceUI('Confirm close', 'pill-armed', 'armed', 'Say "confirm close" or "cancel"', `"${originalRaw}"`, 'request_close_confirmation');
      setLastResult('Safety check: Close current tab? Say "confirm close" or "cancel".');
      showHUD('⚠️ Close current tab? Say "confirm close" or "cancel"', 'armed', 0);
      return;
    }

    if (/^new tab$/i.test(lower)) {
      openDynamicTab('New Tab', 'chrome://newtab', 'newtab', 'New Tab', 'Created a new tab via voice command.');
      state.voiceState = 'idle';
      setVoiceUI('Idle', 'pill-idle', 'live', 'Listening for "sanchalan"', `"${originalRaw}"`, 'new_tab');
      setLastResult('Opened a new tab.');
      showHUD('＋ Opened new tab', 'idle', 1800);
      return;
    }

    if (/^reload tab$/i.test(lower)) {
      flashButton(dom.btnReload);
      state.voiceState = 'idle';
      setVoiceUI('Idle', 'pill-idle', 'live', 'Listening for "sanchalan"', `"${originalRaw}"`, 'reload_tab');
      setLastResult('Reloaded current tab.');
      showHUD('↻ Tab reloaded', 'idle', 1600);
      return;
    }

    if (/^go back$/i.test(lower)) {
      state.voiceState = 'idle';
      setVoiceUI('Idle', 'pill-idle', 'live', 'Listening for "sanchalan"', `"${originalRaw}"`, 'go_back');
      navigateHistory(-1);
      return;
    }

    if (/^go forward$/i.test(lower)) {
      state.voiceState = 'idle';
      setVoiceUI('Idle', 'pill-idle', 'live', 'Listening for "sanchalan"', `"${originalRaw}"`, 'go_forward');
      navigateHistory(1);
      return;
    }

    // --- Clipboard & Editing ---
    if (/^(?:copy|copy selected text)$/i.test(lower)) {
      const selText = getSelectedTextAnywhere();
      state.voiceState = 'idle';
      if (!selText) {
        setVoiceUI('Error / retry required', 'pill-error', 'error', 'Select text first', `"${originalRaw}"`, 'copy_empty');
        setLastResult('Select text first (or use "start copy" / "end copy").', false);
        showHUD('⚠️ Select text first', 'error', 2000);
      } else {
        saveToClipboard(selText);
        setVoiceUI('Copied text', 'pill-success', 'live', `Copied ${selText.length} chars`, `"${originalRaw}"`, 'copy');
        setLastResult(`Copied selected text (${selText.length} chars).`);
        showHUD(`✓ Copied selected text (${selText.length} chars)`, 'idle', 2000);
      }
      return;
    }

    if (/^(?:cut|cut selected text)$/i.test(lower)) {
      const el = document.activeElement;
      if (el === dom.demoComposer && el.selectionStart !== el.selectionEnd) {
        const text = el.value.slice(el.selectionStart, el.selectionEnd);
        state.pendingCutData = { start: el.selectionStart, end: el.selectionEnd, text };
        state.voiceState = 'waiting-cut-confirmation';
        setVoiceUI('Waiting for cut confirmation', 'pill-armed', 'armed', 'Say "confirm cut" or "cancel cut"', `"${originalRaw}"`, 'request_cut_confirmation');
        setLastResult(`Cut ${text.length} characters? Say "confirm cut" or "cancel cut".`);
        showHUD(`✂️ Cut ${text.length} chars? Say "confirm cut" or "cancel cut"`, 'armed', 0);
      } else {
        state.voiceState = 'idle';
        setVoiceUI('Error / retry required', 'pill-error', 'error', 'Cannot cut static/unselected text', `"${originalRaw}"`, 'cut_blocked');
        setLastResult('Select text in an editable field first. Static page text can never be cut.', false);
        showHUD('⚠️ Static page text cannot be cut', 'error', 2400);
      }
      return;
    }

    if (/^(?:paste|paste text)$/i.test(lower)) {
      state.voiceState = 'idle';
      if (!state.clipboardText) {
        setLastResult('Clipboard is empty. Copy something first!', false);
        showHUD('⚠️ Clipboard empty', 'error', 1800);
        return;
      }
      dom.demoComposer.focus();
      const s = dom.demoComposer.selectionStart;
      const e = dom.demoComposer.selectionEnd;
      const val = dom.demoComposer.value;
      dom.demoComposer.value = val.slice(0, s) + state.clipboardText + val.slice(e);
      dom.demoComposer.selectionStart = dom.demoComposer.selectionEnd = s + state.clipboardText.length;
      setVoiceUI('Idle', 'pill-idle', 'live', 'Listening for "sanchalan"', `"${originalRaw}"`, 'paste');
      setLastResult(`Pasted ${state.clipboardText.length} characters into composer.`);
      showHUD('📋 Pasted from session clipboard', 'idle', 1800);
      return;
    }

    if (/^select all$/i.test(lower)) {
      dom.demoComposer.focus();
      dom.demoComposer.select();
      state.voiceState = 'idle';
      setVoiceUI('Idle', 'pill-idle', 'live', 'Listening for "sanchalan"', `"${originalRaw}"`, 'select_all');
      setLastResult('Selected all text in composer.');
      showHUD('✨ Selected all text', 'idle', 1600);
      return;
    }

    // Fallback: unrecognized command
    state.voiceState = 'idle';
    setVoiceUI('Idle', 'pill-idle', 'live', 'Listening for "sanchalan"', `"${originalRaw}"`, 'unrecognized');
    setLastResult(`Unrecognized command "${cmd}". Try a quick chip or check the tour steps.`, false);
    showHUD(`❓ Unrecognized: "${cmd}"`, 'error', 2200);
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
        activateTab(tab.id, true);
        completeTask('voice-tab');
        setLastResult(`Switched to "${tab.title}"`);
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
  // 11. Voice Typing (Dictation) with Spoken Punctuation
  // =========================================================================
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
    const active = document.activeElement;
    if (active === dom.demoComposer) {
      const s = active.selectionStart;
      const e = active.selectionEnd;
      const prefix = s > 0 && !/[\s\n]$/.test(active.value.slice(0, s)) && !/^[.,?!\n]/.test(formatted) ? ' ' : '';
      active.value = active.value.slice(0, s) + prefix + formatted + active.value.slice(e);
      const nextPos = s + prefix.length + formatted.length;
      active.selectionStart = active.selectionEnd = nextPos;
      completeTask('start-dict');
      setVoiceUI('Dictating', 'pill-dictating', 'dictating', 'Dictating... (Say "stop dictation")', `"${raw}"`, 'dictate_insert');
      setLastResult(`Inserted: "${formatted.trim()}"`);
    } else {
      saveToClipboard(formatted.trim());
      setVoiceUI('Dictating', 'pill-dictating', 'dictating', 'No text field focused — saved to panel', `"${raw}"`, 'dictate_fallback');
      setLastResult('No editable field focused. Transcript safely saved in side panel.');
      showHUD('ℹ️ No field focused — transcript saved to side panel', 'dictating', 3000);
    }
  }

  // =========================================================================
  // 12. Gaze-Based Two-Point Copy & Cut
  // =========================================================================
  function startGazeSelection(mode, originalRaw) {
    cancelGazeSelection(null, true);
    state.selectionMode = mode;
    state.voiceState = 'selection-pending';
    state.selectionCountdown = 15;

    const vRect = dom.viewportWrapper.getBoundingClientRect();
    state.selectionStartPoint = {
      x: state.cursorX,
      y: state.cursorY,
      clientX: vRect.left + state.cursorX,
      clientY: vRect.top + state.cursorY
    };

    // Pin Start Marker
    dom.gazeStartMarker.classList.remove('hidden');
    dom.gazeStartMarker.style.left = `${state.cursorX}px`;
    dom.gazeStartMarker.style.top = `${state.cursorY}px`;

    // Show 15s countdown banner
    dom.selectionBanner.classList.remove('hidden');
    dom.selectionBannerText.textContent = mode === 'copy'
      ? 'Copy selection started — move gaze to ending text and say "Sanchalan, end copy"'
      : 'Cut selection started — move gaze to ending text and say "Sanchalan, end cut"';
    dom.selectionTimer.textContent = '15s';

    setVoiceUI('Selection started', 'pill-selection', 'armed', `Look at end text & say "end ${mode}"`, `"${originalRaw}"`, `start_${mode}`);
    setLastResult(`Pinned 📍 Start for gaze ${mode}. Move gaze to end text.`);

    state.selectionTimer = setInterval(() => {
      state.selectionCountdown -= 1;
      dom.selectionTimer.textContent = `${state.selectionCountdown}s`;
      if (state.selectionCountdown <= 0) {
        cancelGazeSelection('Selection timed out after 15s.');
      }
    }, 1000);
  }

  function finishGazeSelection(mode, originalRaw) {
    if (!state.selectionMode) {
      setLastResult(`Say "start ${mode}" first to pin the starting gaze point.`, false);
      showHUD(`⚠️ Say "start ${mode}" first`, 'error', 2000);
      return;
    }

    const vRect = dom.viewportWrapper.getBoundingClientRect();
    const startPt = state.selectionStartPoint;
    const endPt = {
      x: state.cursorX,
      y: state.cursorY,
      clientX: vRect.left + state.cursorX,
      clientY: vRect.top + state.cursorY
    };

    clearInterval(state.selectionTimer);
    dom.gazeStartMarker.classList.add('hidden');
    dom.gazeEndMarker.classList.add('hidden');
    dom.selectionBanner.classList.add('hidden');
    state.selectionMode = null;

    // Check if selection was inside editable composer
    const cRect = dom.demoComposer.getBoundingClientRect();
    const inComposer = (
      startPt.clientX >= cRect.left && startPt.clientX <= cRect.right &&
      startPt.clientY >= cRect.top && startPt.clientY <= cRect.bottom
    );

    if (inComposer) {
      const val = dom.demoComposer.value;
      const ratio1 = Math.max(0, Math.min(1, (startPt.clientX - cRect.left) / cRect.width));
      const ratio2 = Math.max(0, Math.min(1, (endPt.clientX - cRect.left) / cRect.width));
      const s = Math.floor(Math.min(ratio1, ratio2) * Math.min(val.length, 65));
      const e = Math.max(s + 14, Math.floor(Math.max(ratio1, ratio2) * Math.min(val.length, 95)));
      const clampedE = Math.min(val.length, e);
      const selected = val.slice(s, clampedE);

      dom.demoComposer.focus();
      dom.demoComposer.setSelectionRange(s, clampedE);

      if (mode === 'cut') {
        state.pendingCutData = { start: s, end: clampedE, text: selected };
        state.voiceState = 'waiting-cut-confirmation';
        setVoiceUI('Waiting for cut confirmation', 'pill-armed', 'armed', 'Say "confirm cut" or "cancel cut"', `"${originalRaw}"`, 'request_cut_confirmation');
        setLastResult(`Cut ${selected.length} characters? Say "confirm cut" or "cancel cut".`);
        showHUD(`✂️ Cut ${selected.length} chars? Say "confirm cut" or "cancel cut"`, 'armed', 0);
        return;
      }

      saveToClipboard(selected);
      completeTask('gaze-copy');
      state.voiceState = 'idle';
      setVoiceUI('Copied text', 'pill-success', 'live', `Copied ${selected.length} chars`, `"${originalRaw}"`, 'gaze_copy_done');
      setLastResult(`Gaze copied ${selected.length} characters from composer.`);
      showHUD(`✓ Copied text (${selected.length} chars)`, 'idle', 2400);
      return;
    }

    // Static page text: block cut safely!
    if (mode === 'cut') {
      state.voiceState = 'idle';
      setVoiceUI('Error / retry required', 'pill-error', 'error', 'Static text cannot be cut', `"${originalRaw}"`, 'static_cut_blocked');
      setLastResult('Cannot cut ordinary static page text. Text can only be copied. Try cutting inside the editable composer below!', false);
      showHUD('🛡️ Static page text cannot be cut', 'error', 2800);
      return;
    }

    // Resolve DOM text range on the selectable paragraph (with automatic backward normalization)
    const range = resolveTextRange(startPt.clientX, startPt.clientY, endPt.clientX, endPt.clientY);
    let copiedText = '';
    if (range && range.toString().trim().length > 0) {
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      copiedText = range.toString().trim();
    } else {
      // Fallback highlight on the demo paragraph so the user always sees a crisp result
      const textNode = dom.selectableParagraph.firstChild;
      if (textNode) {
        const fallbackRange = document.createRange();
        fallbackRange.setStart(textNode, 0);
        fallbackRange.setEnd(textNode, Math.min(textNode.length, 132));
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(fallbackRange);
        copiedText = fallbackRange.toString().trim();
      }
    }

    saveToClipboard(copiedText);
    completeTask('gaze-copy');
    state.voiceState = 'idle';
    setVoiceUI('Copied text', 'pill-success', 'live', `Copied ${copiedText.length} chars`, `"${originalRaw}"`, 'gaze_copy_done');
    setLastResult(`Copied text (${copiedText.length} chars) via two-point gaze selection.`);
    showHUD(`✓ Copied text (${copiedText.length} chars)`, 'idle', 2400);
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
        // Automatic backward gaze normalization
        r.setStart(p2.node, p2.offset);
        r.setEnd(p1.node, p1.offset);
      }
      return r;
    } catch {
      return null;
    }
  }

  function caretAtPoint(x, y) {
    if (document.caretPositionFromPoint) {
      const pos = document.caretPositionFromPoint(x, y);
      if (pos && pos.offsetNode && pos.offsetNode.nodeType === Node.TEXT_NODE) {
        return { node: pos.offsetNode, offset: pos.offset };
      }
    }
    if (document.caretRangeFromPoint) {
      const rng = document.caretRangeFromPoint(x, y);
      if (rng && rng.startContainer && rng.startContainer.nodeType === Node.TEXT_NODE) {
        return { node: rng.startContainer, offset: rng.startOffset };
      }
    }
    return null;
  }

  function executeConfirmedCut(originalRaw) {
    const data = state.pendingCutData;
    state.pendingCutData = null;
    state.voiceState = 'idle';
    if (!data) return;

    const val = dom.demoComposer.value;
    dom.demoComposer.value = val.slice(0, data.start) + val.slice(data.end);
    dom.demoComposer.focus();
    dom.demoComposer.selectionStart = dom.demoComposer.selectionEnd = data.start;
    saveToClipboard(data.text);
    completeTask('gaze-cut');
    setVoiceUI('Selection completed', 'pill-success', 'live', `Cut ${data.text.length} chars`, `"${originalRaw}"`, 'confirm_cut');
    setLastResult(`Cut ${data.text.length} characters to clipboard.`);
    showHUD(`✓ Cut ${data.text.length} characters`, 'idle', 2400);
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
      setVoiceUI('Idle', 'pill-idle', 'live', 'Listening for "sanchalan"');
      if (msg) {
        setLastResult(msg);
        showHUD(msg, 'idle', 2000);
      }
    }
  }

  // =========================================================================
  // 13. 5-Point Head Calibration & Mouth Calibration Overlays
  // =========================================================================
  const HEAD_CAL_POINTS = [
    { label: 'CENTER', top: '50%', left: '50%' },
    { label: 'LEFT', top: '50%', left: '14%' },
    { label: 'RIGHT', top: '50%', left: '86%' },
    { label: 'UP', top: '16%', left: '50%' },
    { label: 'DOWN', top: '84%', left: '50%' }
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
    dom.headCalInstruction.innerHTML = `Point ${state.headCalStep + 1} of 5: Look at <strong>${pt.label}</strong> and click the glowing ring (or press <kbd>SPACE</kbd>).`;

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
      dom.spGazeStatus.textContent = 'Calibrated & tracking ✓';
      showHUD('🎯 5-Point Head Calibration saved!', 'idle', 2400);
    } else {
      renderHeadCalStep();
    }
  }

  function startMouthCalibration() {
    state.mouthCalStep = 0;
    dom.mouthCalOverlay.classList.remove('hidden');
    dom.mouthCalInstruction.textContent = 'Step 1 of 2: Keep your mouth relaxed & closed, then click "Sample Closed Mouth".';
    dom.mouthCalFill.style.width = '18%';
    dom.btnSampleMouth.textContent = 'Sample Closed Mouth';
  }

  function advanceMouthCalibration() {
    if (state.mouthCalStep === 0) {
      state.mouthCalStep = 1;
      dom.mouthCalInstruction.textContent = 'Step 2 of 2: Open your mouth wide (simulated), then click "Sample Wide Open".';
      dom.mouthCalFill.style.width = '84%';
      dom.avatarMouth.setAttribute('ry', '10.5');
      dom.btnSampleMouth.textContent = 'Sample Wide Open';
    } else {
      dom.avatarMouth.setAttribute('ry', '2.2');
      dom.mouthCalOverlay.classList.add('hidden');
      completeTask('run-mouth-cal');
      dom.spMouthStatus.textContent = 'Calibrated ✓ (adaptive threshold saved)';
      showHUD('👄 Mouth Click Calibration saved!', 'idle', 2400);
    }
  }

  // =========================================================================
  // 14. Optional Live Browser Microphone (Web Speech API)
  // =========================================================================
  function toggleRealMic() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setLastResult('Browser Web Speech API not supported here. Use the simulated voice input or chips instead!', false);
      return;
    }
    if (state.realMicActive && state.realRecognition) {
      state.realRecognition.stop();
      return;
    }
    const rec = new SpeechRec();
    rec.lang = 'en-US';
    rec.continuous = true;
    rec.interimResults = false;

    rec.onstart = () => {
      state.realMicActive = true;
      dom.spRealMicBtn.classList.add('listening');
      dom.spRealMicBtn.textContent = '⏹ Stop Mic';
      showHUD('🎤 Live Microphone active — say "Sanchalan..."', 'armed', 2400);
    };
    rec.onresult = (event) => {
      const last = event.results[event.results.length - 1];
      if (last && last.isFinal) {
        processVoiceUtterance(last[0].transcript);
      }
    };
    rec.onerror = (e) => {
      setLastResult(`Microphone error: ${e.error}. You can still use simulated voice commands.`, false);
    };
    rec.onend = () => {
      state.realMicActive = false;
      dom.spRealMicBtn.classList.remove('listening');
      dom.spRealMicBtn.textContent = '🎤 Live Mic';
    };

    state.realRecognition = rec;
    rec.start();
  }

  // =========================================================================
  // 15. Utilities
  // =========================================================================
  function saveToClipboard(text) {
    state.clipboardText = text;
    dom.spClipboardBox.textContent = text || 'Empty';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
  }

  function getSelectedTextAnywhere() {
    const active = document.activeElement;
    if (active === dom.demoComposer && active.selectionStart !== active.selectionEnd) {
      return active.value.slice(active.selectionStart, active.selectionEnd);
    }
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

  // =========================================================================
  // 16. Event Wiring
  // =========================================================================
  function bindEvents() {
    // Tour controls
    dom.btnPrev.addEventListener('click', () => goToStep(state.stepIndex - 1));
    dom.btnNext.addEventListener('click', () => {
      if (state.stepIndex < TOUR_CHAPTERS.length - 1) goToStep(state.stepIndex + 1);
      else showHUD('🎉 Tour complete! Keep exploring the sandbox freely.', 'idle', 3200);
    });
    dom.btnDemo.addEventListener('click', runChapterDemo);

    // Virtual Browser toolbar
    dom.btnNewTab.addEventListener('click', () => processVoiceUtterance('sanchalan new tab'));
    dom.btnBack.addEventListener('click', () => navigateHistory(-1));
    dom.btnForward.addEventListener('click', () => navigateHistory(1));
    dom.btnReload.addEventListener('click', () => processVoiceUtterance('sanchalan reload tab'));

    // Pointer tracking inside viewport (drives simulated head tracking)
    dom.viewportWrapper.addEventListener('mousemove', (e) => {
      const rect = dom.viewportWrapper.getBoundingClientRect();
      state.targetX = e.clientX - rect.left;
      state.targetY = e.clientY - rect.top;
      state.inViewport = true;
      if (state.gazeEnabled) dom.gazeCursor.classList.add('visible');
      completeTask('move-gaze');
    });

    dom.viewportWrapper.addEventListener('mouseleave', () => {
      state.inViewport = false;
      dom.gazeCursor.classList.remove('visible');
    });

    // Direct clicks on demo buttons/links (in addition to Dwell & Mouth Click)
    dom.tabPageView.addEventListener('click', (e) => {
      const demoBtn = e.target.closest('[data-demo-action]');
      if (demoBtn) {
        triggerDemoAction(demoBtn.getAttribute('data-demo-action'), 'Click');
        return;
      }
      const previewLink = e.target.closest('[data-summary-id]');
      if (previewLink) {
        e.preventDefault();
        openAISummary(previewLink.getAttribute('data-summary-id'));
        return;
      }
      const voiceBtn = e.target.closest('[data-sim-voice]');
      if (voiceBtn) {
        processVoiceUtterance(voiceBtn.getAttribute('data-sim-voice'));
        return;
      }
      const dictateSampleBtn = e.target.closest('[data-dictate-sample]');
      if (dictateSampleBtn) {
        dom.demoComposer.focus();
        if (state.voiceState !== 'dictating') {
          processVoiceUtterance('sanchalan start dictation');
        }
        processVoiceUtterance(dictateSampleBtn.getAttribute('data-dictate-sample'));
      }
    });

    // Mouth simulator button (tap = click, hold 900ms = arm voice)
    dom.btnMouthAction.addEventListener('mousedown', beginMouthOpen);
    dom.btnMouthAction.addEventListener('mouseup', endMouthOpen);
    dom.btnMouthAction.addEventListener('mouseleave', () => {
      if (dom.btnMouthAction.classList.contains('holding')) endMouthOpen();
    });

    // Tooltip close
    dom.tooltipClose.addEventListener('click', () => dom.aiTooltip.classList.add('hidden'));

    // Calibration controls
    dom.headCalTarget.addEventListener('click', advanceHeadCalibration);
    dom.btnCancelHeadCal.addEventListener('click', () => dom.headCalOverlay.classList.add('hidden'));
    dom.btnSampleMouth.addEventListener('click', advanceMouthCalibration);
    dom.btnCancelMouthCal.addEventListener('click', () => {
      dom.avatarMouth.setAttribute('ry', '2.2');
      dom.mouthCalOverlay.classList.add('hidden');
    });

    // Keyboard shortcuts matching SANCHALAN (Alt+H, Alt+M, Space during cal, Esc)
    document.addEventListener('keydown', (e) => {
      if (e.altKey && e.key.toLowerCase() === 'h') {
        e.preventDefault();
        startHeadCalibration();
      } else if (e.altKey && e.key.toLowerCase() === 'm') {
        e.preventDefault();
        startMouthCalibration();
      } else if (e.code === 'Space' && !dom.headCalOverlay.classList.contains('hidden')) {
        e.preventDefault();
        advanceHeadCalibration();
      } else if (e.key === 'Escape') {
        dom.aiTooltip.classList.add('hidden');
        dom.headCalOverlay.classList.add('hidden');
        dom.mouthCalOverlay.classList.add('hidden');
        if (state.selectionMode) cancelGazeSelection('Selection cancelled (Esc).');
      }
    });

    // Side Panel controls
    dom.spGazeEnabled.addEventListener('change', (e) => {
      state.gazeEnabled = e.target.checked;
      dom.gazeCursor.classList.toggle('visible', state.gazeEnabled && state.inViewport);
      dom.spGazeDot.className = 'status-dot ' + (state.gazeEnabled ? 'live' : '');
      dom.spGazeStatus.textContent = state.gazeEnabled ? 'Active & tracking (One-Euro filtered)' : 'Disabled';
    });

    dom.spCalibrateBtn.addEventListener('click', startHeadCalibration);
    dom.spCalMouthBtn.addEventListener('click', startMouthCalibration);

    dom.spDwellSlider.addEventListener('input', (e) => {
      state.dwellMs = parseInt(e.target.value, 10);
      dom.spDwellVal.textContent = state.dwellMs;
      dom.telemetryDwell.textContent = `Snap 45px • ${state.dwellMs}ms`;
    });

    dom.spMouthEnabled.addEventListener('change', (e) => {
      state.mouthClickEnabled = e.target.checked;
    });

    dom.spGestureArmEnabled.addEventListener('change', (e) => {
      state.gestureArmEnabled = e.target.checked;
    });

    dom.voiceSimForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = dom.voiceSimInput.value.trim();
      if (val) {
        processVoiceUtterance(val);
        dom.voiceSimInput.value = '';
      }
    });

    document.querySelectorAll('.voice-quick-chips [data-sim-voice]').forEach((chip) => {
      chip.addEventListener('click', () => processVoiceUtterance(chip.getAttribute('data-sim-voice')));
    });

    dom.spArmBtn.addEventListener('click', () => armVoiceCommands('Manual Arm Button'));
    dom.spRealMicBtn.addEventListener('click', toggleRealMic);

    dom.spCopyBtn.addEventListener('click', () => {
      if (state.clipboardText && navigator.clipboard) {
        navigator.clipboard.writeText(state.clipboardText).catch(() => {});
        dom.spCopyBtn.textContent = '✓ Copied';
        setTimeout(() => { dom.spCopyBtn.textContent = '📋 Copy'; }, 1400);
      }
    });

    dom.spSearchProvider.addEventListener('change', (e) => {
      state.searchProvider = e.target.value;
    });

    dom.spDisplayMode.addEventListener('change', (e) => {
      state.displayMode = e.target.value;
      if (state.displayMode === 'panel') dom.aiTooltip.classList.add('hidden');
      if (state.displayMode === 'tooltip') dom.spSummaryOutput.classList.add('hidden');
    });
  }

  // =========================================================================
  // 17. Initialize
  // =========================================================================
  renderTabs();
  renderTourUI();
  bindEvents();
  startGazeLoop();
})();
