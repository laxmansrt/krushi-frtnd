/* ─────────────────────────────────────────
   KRISHIRENT AI — VOICE CONTROL SYSTEM
   Safe add-on. Does NOT modify any
   existing app.js functions or variables.
   ───────────────────────────────────────── */

(function () {
  'use strict';

  /* ── CONFIG ── */
  const KRISHI_VOICE = {
    languages: {
      tamil:     { code: 'ta-IN', label: 'தமிழ்',   greeting: 'என்ன வேண்டும்?' },
      telugu:    { code: 'te-IN', label: 'తెలుగు',  greeting: 'ఏం కావాలి?' },
      kannada:   { code: 'kn-IN', label: 'ಕನ್ನಡ',   greeting: 'ಏನು ಬೇಕು?' },
      malayalam: { code: 'ml-IN', label: 'മലയാളം', greeting: 'എന്ത് വേണം?' },
      hindi:     { code: 'hi-IN', label: 'हिन्दी',  greeting: 'क्या चाहिए?' },
      english:   { code: 'en-IN', label: 'English',  greeting: 'What do you need?' },
    },

    /* Voice commands mapped to app actions */
    commands: {
      /* Navigation */
      home:      ['home', 'main', 'back', 'வீடு', 'ಮನೆ', 'హోమ్', 'होम'],
      search:    ['search', 'find', 'தேடு', 'ಹುಡುಕು', 'వెతుకు', 'खोजो'],
      bookings:  ['booking', 'my booking', 'புக்கிங்', 'ಬುಕ್ಕಿಂಗ್', 'బుకింగ్'],
      profile:   ['profile', 'my profile', 'சுயவிவரம்', 'ಪ್ರೊಫೈಲ್'],
      voice:     ['voice', 'mic', 'speak', 'பேசு', 'ಮಾತನಾಡು', 'మాట్లాడు'],
      owner:     ['owner', 'dashboard', 'உரிமையாளர்', 'ಮಾಲೀಕ'],

      /* Equipment search triggers */
      harvester: ['harvester', 'harvest', 'அறுவடை', 'ಕೊಯ್ಲು', 'కోత'],
      tractor:   ['tractor', 'ட்ராக்டர்', 'ಟ್ರ್ಯಾಕ್ಟರ್', 'ట్రాక్టర్', 'ट्रैक्टर'],
      drone:     ['drone', 'ட்ரோன்', 'ಡ್ರೋನ್', 'డ్రోన్'],
      irrigation:['irrigation', 'pump', 'water', 'பம்ப்', 'ಪಂಪ್', 'పంప్'],
      sprayer:   ['spray', 'sprayer', 'தெளிப்பான்', 'ಸ್ಪ್ರೇಯರ್'],
    }
  };

  /* ── STATE ── */
  let recognition   = null;
  let isListening   = false;
  let currentLang   = 'english';
  let fabEl         = null;
  let toastEl       = null;
  let langPillEl    = null;

  /* ── INIT ── */
  function init () {
    // Get selected language from app if available
    // Uses window.selectedLanguage set by existing app.js
    if (window.selectedLanguage && KRISHI_VOICE.languages[window.selectedLanguage]) {
      currentLang = window.selectedLanguage;
    }

    buildUI();
    setupSpeechRecognition();
    watchLanguageChanges();
    console.log('[KrishiVoice] Initialized. Language:', currentLang);
  }

  /* ── BUILD UI ── */
  function buildUI () {
    // Get the phone container to append to, or fallback to body
    const container = document.getElementById('app') || document.querySelector('.phone-frame') || document.body;

    // Floating mic button
    fabEl = document.createElement('button');
    fabEl.className = 'voice-fab';
    fabEl.setAttribute('aria-label', 'Voice control');
    fabEl.innerHTML = `
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
        <path d="M19 10v2a7 7 0 0 1-14 0v-2H3v2a9 9 0 0 0 8 8.94V23h2v-2.06A9 9 0 0 0 21 12v-2h-2z"/>
      </svg>`;
    fabEl.addEventListener('click', toggleListening);
    container.appendChild(fabEl);

    // Toast notification
    toastEl = document.createElement('div');
    toastEl.className = 'voice-toast';
    toastEl.innerHTML = `
      <div class="voice-toast-status" id="voiceStatus">KRISHI LISTENING</div>
      <div class="voice-waveform" id="voiceWave">
        <span></span><span></span><span></span>
        <span></span><span></span><span></span><span></span>
      </div>
      <div class="voice-toast-text" id="voiceText"></div>
      <div class="voice-toast-action" id="voiceAction"></div>`;
    container.appendChild(toastEl);

    // Language pill
    langPillEl = document.createElement('div');
    langPillEl.className = 'voice-lang-pill';
    langPillEl.textContent = KRISHI_VOICE.languages[currentLang].label;
    container.appendChild(langPillEl);
  }

  /* ── SPEECH RECOGNITION SETUP ── */
  function setupSpeechRecognition () {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.warn('[KrishiVoice] Speech recognition not supported in this browser.');
      // Update the button behavior instead of hiding it
      fabEl.innerHTML = `<span class="material-icons-round" style="color:#0A1F0E; font-size: 28px;">mic_off</span>`;
      fabEl.removeEventListener('click', toggleListening);
      fabEl.addEventListener('click', () => {
        alert('Voice AI requires Google Chrome, Edge, or Safari. Brave/Firefox might have speech recognition disabled for privacy.');
      });
      return;
    }

    recognition = new SpeechRecognition();
    recognition.continuous      = false;
    recognition.interimResults  = true;
    recognition.maxAlternatives = 3;
    recognition.lang = KRISHI_VOICE.languages[currentLang].code;

    recognition.onstart = () => {
      isListening = true;
      fabEl.classList.add('listening');
      showToast('KRISHI LISTENING', KRISHI_VOICE.languages[currentLang].greeting, '', true);
      langPillEl.classList.add('visible');
    };

    recognition.onresult = (event) => {
      let interim = '';
      let final   = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const t = event.results[i][0].transcript;
        if (event.results[i].isFinal) final += t;
        else interim += t;
      }

      const display = final || interim;
      if (display) {
        updateToastText(display);
      }

      if (final) {
        handleVoiceCommand(final.toLowerCase().trim());
      }
    };

    recognition.onerror = (e) => {
      console.warn('[KrishiVoice] Error:', e.error);
      stopListening();
      if (e.error === 'not-allowed') {
        showToast('MICROPHONE BLOCKED',
          'Please allow microphone access in browser settings.', '', false);
        setTimeout(hideToast, 3000);
      }
    };

    recognition.onend = () => {
      stopListening();
    };
  }

  /* ── TOGGLE LISTENING ── */
  function toggleListening () {
    if (!recognition) return;
    if (isListening) {
      recognition.stop();
    } else {
      recognition.lang = KRISHI_VOICE.languages[currentLang].code;
      recognition.start();
    }
  }

  function stopListening () {
    isListening = false;
    fabEl.classList.remove('listening');
    langPillEl.classList.remove('visible');
    setTimeout(hideToast, 2000);
  }

  /* ── HANDLE COMMAND ── */
  function handleVoiceCommand (text) {
    console.log('[KrishiVoice] Command received:', text);

    /* ── Navigation commands ── */
    if (matchesAny(text, KRISHI_VOICE.commands.home)) {
      safeNavigate('home', 'Going to Home');
      return;
    }
    if (matchesAny(text, KRISHI_VOICE.commands.search)) {
      safeNavigate('search', 'Opening Search');
      return;
    }
    if (matchesAny(text, KRISHI_VOICE.commands.bookings)) {
      safeNavigate('bookings', 'Opening Bookings');
      return;
    }
    if (matchesAny(text, KRISHI_VOICE.commands.profile)) {
      safeNavigate('profile', 'Opening Profile');
      return;
    }
    if (matchesAny(text, KRISHI_VOICE.commands.owner)) {
      safeNavigate('owner', 'Opening Owner Dashboard');
      return;
    }
    if (matchesAny(text, KRISHI_VOICE.commands.voice)) {
      safeNavigate('voice', 'Opening Voice Match');
      return;
    }

    /* ── Equipment search commands ── */
    if (matchesAny(text, KRISHI_VOICE.commands.harvester)) {
      showToast('AI MATCH', text, 'Searching for harvesters near you...', false);
      safeNavigate('voice', null);
      triggerVoiceSearch(text);
      return;
    }
    if (matchesAny(text, KRISHI_VOICE.commands.tractor)) {
      showToast('AI MATCH', text, 'Searching for tractors near you...', false);
      safeNavigate('voice', null);
      triggerVoiceSearch(text);
      return;
    }
    if (matchesAny(text, KRISHI_VOICE.commands.drone)) {
      showToast('AI MATCH', text, 'Searching for drone sprayers...', false);
      safeNavigate('voice', null);
      triggerVoiceSearch(text);
      return;
    }
    if (matchesAny(text, KRISHI_VOICE.commands.irrigation)) {
      showToast('AI MATCH', text, 'Searching for irrigation equipment...', false);
      triggerCategoryFilter('irrigation');
      return;
    }
    if (matchesAny(text, KRISHI_VOICE.commands.sprayer)) {
      showToast('AI MATCH', text, 'Searching for sprayers...', false);
      triggerCategoryFilter('spraying');
      return;
    }

    /* ── No match ── */
    showToast('NOT UNDERSTOOD', text, 'Try: "find tractor" or "open bookings"', false);
    setTimeout(hideToast, 3000);
  }

  /* ── SAFE NAVIGATION ── */
  /* Uses existing app.js showScreen() if available, otherwise triggers nav clicks */
  function safeNavigate (screenName, message) {
    if (message) {
      showToast('NAVIGATING', message, '', false);
    }

    // Try using existing app navigation function first
    if (typeof window.showScreen === 'function') {
      try {
        window.showScreen('screen-' + screenName);
        setTimeout(hideToast, 1500);
        return;
      } catch (e) {
        console.warn('[KrishiVoice] showScreen failed, trying nav click');
      }
    }

    // Fallback: simulate clicking the bottom nav item
    const navItem = document.querySelector(\`.nav-item[data-nav="\${screenName}"]\`);
    if (navItem) {
      navItem.click();
      setTimeout(hideToast, 1500);
      return;
    }

    // Fallback 2: direct screen visibility toggle
    const target = document.getElementById('screen-' + screenName);
    if (target) {
      document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
      target.classList.add('active');
      setTimeout(hideToast, 1500);
    }
  }

  /* ── TRIGGER VOICE SEARCH IN EXISTING VOICE SCREEN ── */
  /* Fills the AI results in the existing voice screen without rewriting it */
  function triggerVoiceSearch (query) {
    setTimeout(() => {
      const resultsEl = document.getElementById('voiceResults');
      const statusEl  = document.getElementById('voiceStatus');
      const instrEl   = document.getElementById('voiceInstruction');

      if (resultsEl) {
        resultsEl.style.display = 'block';
        resultsEl.scrollIntoView({ behavior: 'smooth' });
      }
      if (statusEl) {
        statusEl.innerHTML = \`<span class="voice-status-tamil">AI பொருத்துகிறது...</span>\`;
      }

      // Update Gemini card text to reflect the voice query
      const geminiText = document.querySelector('.gemini-text');
      if (geminiText) {
        geminiText.innerHTML =
          \`Understood: "\${query}"<br>\` +
          \`Finding best match near your location...\`;
      }
    }, 800);
  }

  /* ── TRIGGER CATEGORY FILTER ── */
  /* Clicks the existing category chip without modifying existing code */
  function triggerCategoryFilter (category) {
    const chip = document.querySelector(\`.cat-chip[data-cat="\${category}"]\`);
    if (chip) {
      chip.click();
      setTimeout(hideToast, 1500);
    }
  }

  /* ── TOAST HELPERS ── */
  function showToast (status, text, action, showWave) {
    document.getElementById('voiceStatus').textContent = status;
    document.getElementById('voiceText').textContent   = text;
    document.getElementById('voiceAction').textContent = action || '';
    const wave = document.getElementById('voiceWave');
    if (wave) wave.className = 'voice-waveform' + (showWave ? ' active' : '');
    toastEl.classList.add('visible');
  }

  function updateToastText (text) {
    const el = document.getElementById('voiceText');
    if (el) el.textContent = text;
  }

  function hideToast () {
    toastEl.classList.remove('visible');
  }

  /* ── MATCH HELPER ── */
  function matchesAny (text, keywords) {
    return keywords.some(kw => text.includes(kw.toLowerCase()));
  }

  /* ── WATCH LANGUAGE CHANGES ── */
  /* Listens for language change events from existing app.js */
  function watchLanguageChanges () {
    // Poll window.selectedLanguage every 500ms
    // Safe — does not hook into or modify any existing function
    setInterval(() => {
      const appLang = window.selectedLanguage;
      if (appLang && appLang !== currentLang && KRISHI_VOICE.languages[appLang]) {
        currentLang = appLang;
        if (recognition) {
          recognition.lang = KRISHI_VOICE.languages[currentLang].code;
        }
        if (langPillEl) {
          langPillEl.textContent = KRISHI_VOICE.languages[currentLang].label;
        }
        console.log('[KrishiVoice] Language updated to:', currentLang);
      }
    }, 500);
  }

  /* ── START ── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
