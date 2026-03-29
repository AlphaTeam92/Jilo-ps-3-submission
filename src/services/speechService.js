// ============================================================
// Multilingual Speech Service — Free Voice AI (Web Speech API)
// Supports 10+ Indian languages for TTS and ASR
// No API keys, no backend, no cost — works in Chrome/Edge
// ============================================================

// Language code mapping for Indian languages
export const LANGUAGE_CODES = {
  'Hindi':      { tts: 'hi-IN', asr: 'hi-IN', label: 'हिन्दी' },
  'Bengali':    { tts: 'bn-IN', asr: 'bn-IN', label: 'বাংলা' },
  'Tamil':      { tts: 'ta-IN', asr: 'ta-IN', label: 'தமிழ்' },
  'Telugu':     { tts: 'te-IN', asr: 'te-IN', label: 'తెలుగు' },
  'Marathi':    { tts: 'mr-IN', asr: 'mr-IN', label: 'मराठी' },
  'Gujarati':   { tts: 'gu-IN', asr: 'gu-IN', label: 'ગુજરાતી' },
  'Kannada':    { tts: 'kn-IN', asr: 'kn-IN', label: 'ಕನ್ನಡ' },
  'Malayalam':  { tts: 'ml-IN', asr: 'ml-IN', label: 'മലയാളം' },
  'Punjabi':    { tts: 'pa-IN', asr: 'pa-IN', label: 'ਪੰਜਾਬੀ' },
  'Odia':       { tts: 'or-IN', asr: 'or-IN', label: 'ଓଡ଼ିଆ' },
  'Urdu':       { tts: 'ur-IN', asr: 'ur-IN', label: 'اردو' },
  'Assamese':   { tts: 'as-IN', asr: 'as-IN', label: 'অসমীয়া' },
  'Maithili':   { tts: 'hi-IN', asr: 'hi-IN', label: 'मैथिली' }, // fallback to Hindi
  'English':    { tts: 'en-IN', asr: 'en-IN', label: 'English' },
};

class SpeechService {
  constructor() {
    this.synth = window.speechSynthesis;
    this.recognition = null;
    this.isSupported = {
      tts: 'speechSynthesis' in window,
      asr: 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window,
    };
    this.voices = [];
    this.isSpeaking = false;
    this.isListening = false;
    this._loadVoices();
  }

  _loadVoices() {
    const load = () => {
      this.voices = this.synth.getVoices();
    };
    load();
    if (this.synth.onvoiceschanged !== undefined) {
      this.synth.onvoiceschanged = load;
    }
  }

  /**
   * Find the best voice for a language
   */
  _findVoice(langCode) {
    const prefix = langCode.split('-')[0];
    return this.voices.find(v => v.lang === langCode) ||
           this.voices.find(v => v.lang.startsWith(prefix)) ||
           null;
  }

  /**
   * Get the language code for a patient's language
   */
  getLangCode(language) {
    return LANGUAGE_CODES[language] || LANGUAGE_CODES['Hindi'];
  }

  /**
   * Speak text aloud in the specified language
   * @param {string} text - Text to speak
   * @param {string} language - Patient language name (e.g. 'Hindi', 'Tamil', 'Bengali')
   * @returns {Promise} Resolves when speech ends (with safety timeout)
   */
  speak(text, language = 'Hindi') {
    return new Promise((resolve) => {
      if (!this.isSupported.tts) { resolve(); return; }

      this.synth.cancel();

      const langConfig = this.getLangCode(language);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = langConfig.tts;
      utterance.rate = 0.92;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;

      const voice = this._findVoice(langConfig.tts);
      if (voice) utterance.voice = voice;

      // === Safety: track whether we already resolved ===
      let resolved = false;
      const done = () => {
        if (resolved) return;
        resolved = true;
        clearInterval(keepAlive);
        clearTimeout(safetyTimer);
        this.isSpeaking = false;
        resolve();
      };

      utterance.onstart = () => { this.isSpeaking = true; };
      utterance.onend = done;
      utterance.onerror = done;

      this.synth.speak(utterance);

      // Chrome bug workaround: long utterances get cut off after ~15s
      // Keep-alive by pausing and resuming
      const keepAlive = setInterval(() => {
        if (!this.synth.speaking) { clearInterval(keepAlive); return; }
        this.synth.pause();
        this.synth.resume();
      }, 10000);

      // === CRITICAL FIX: Safety timeout ===
      // Chrome's onend event frequently fails to fire for non-English voices
      // or when autoplay policy silently blocks audio. We estimate speech
      // duration from text length and add a generous buffer.
      // ~70ms per character at rate 0.92, plus a 3-second buffer.
      const estimatedDuration = Math.max(text.length * 70, 2000) + 3000;
      const safetyTimer = setTimeout(() => {
        console.warn('[SpeechService] Safety timeout fired — Chrome onend likely failed to fire.');
        done();
      }, estimatedDuration);
    });
  }

  /**
   * Listen for speech via microphone
   * @param {string} language - Patient language name
   * @param {number} timeout - Max listen time in ms
   * @returns {Promise<string>} Recognized text
   */
  listen(language = 'Hindi', timeout = 10000) {
    return new Promise((resolve) => {
      if (!this.isSupported.asr) { resolve(''); return; }

      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      this.recognition = new SpeechRecognition();

      const langConfig = this.getLangCode(language);
      this.recognition.lang = langConfig.asr;
      this.recognition.continuous = false;
      this.recognition.interimResults = false;
      this.recognition.maxAlternatives = 1;

      this.isListening = true;

      const timer = setTimeout(() => {
        this.recognition.stop();
        this.isListening = false;
      }, timeout);

      this.recognition.onresult = (event) => {
        clearTimeout(timer);
        this.isListening = false;
        resolve(event.results[0][0].transcript.trim());
      };

      this.recognition.onerror = () => {
        clearTimeout(timer);
        this.isListening = false;
        resolve('');
      };

      this.recognition.onend = () => {
        clearTimeout(timer);
        this.isListening = false;
      };

      try {
        this.recognition.start();
      } catch(e) {
        this.isListening = false;
        resolve('');
      }
    });
  }

  /** Stop all speech and recognition */
  stop() {
    this.synth.cancel();
    this.isSpeaking = false;
    this.isListening = false;
    if (this.recognition) {
      try { this.recognition.stop(); } catch(e) {}
    }
  }

  /** Get list of available Indian language voices */
  getAvailableLanguages() {
    const available = [];
    for (const [name, config] of Object.entries(LANGUAGE_CODES)) {
      const voice = this._findVoice(config.tts);
      available.push({
        name,
        code: config.tts,
        label: config.label,
        hasVoice: !!voice,
        voiceName: voice?.name || 'Default',
      });
    }
    return available;
  }
}

const speechService = new SpeechService();
export default speechService;
