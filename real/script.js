const STORAGE_KEY = "ludo-royale-profile";
const SETTINGS_KEY = "ludo-royale-settings";
const TRACK = [
  { r: 6, c: 1 }, { r: 6, c: 2 }, { r: 6, c: 3 }, { r: 6, c: 4 }, { r: 6, c: 5 },
  { r: 5, c: 6 }, { r: 4, c: 6 }, { r: 3, c: 6 }, { r: 2, c: 6 }, { r: 1, c: 6 }, { r: 0, c: 6 },
  { r: 0, c: 7 }, { r: 0, c: 8 }, { r: 1, c: 8 }, { r: 2, c: 8 }, { r: 3, c: 8 }, { r: 4, c: 8 }, { r: 5, c: 8 },
  { r: 6, c: 9 }, { r: 6, c: 10 }, { r: 6, c: 11 }, { r: 6, c: 12 }, { r: 6, c: 13 }, { r: 6, c: 14 },
  { r: 7, c: 14 }, { r: 8, c: 14 }, { r: 8, c: 13 }, { r: 8, c: 12 }, { r: 8, c: 11 }, { r: 8, c: 10 }, { r: 8, c: 9 },
  { r: 9, c: 8 }, { r: 10, c: 8 }, { r: 11, c: 8 }, { r: 12, c: 8 }, { r: 13, c: 8 }, { r: 14, c: 8 },
  { r: 14, c: 7 }, { r: 14, c: 6 }, { r: 13, c: 6 }, { r: 12, c: 6 }, { r: 11, c: 6 }, { r: 10, c: 6 }, { r: 9, c: 6 },
  { r: 8, c: 5 }, { r: 8, c: 4 }, { r: 8, c: 3 }, { r: 8, c: 2 }, { r: 8, c: 1 }, { r: 8, c: 0 },
  { r: 7, c: 0 }, { r: 6, c: 0 }
];

const HOME_PATHS = {
  red: [{ r: 13, c: 7 }, { r: 12, c: 7 }, { r: 11, c: 7 }, { r: 10, c: 7 }, { r: 9, c: 7 }, { r: 8, c: 7 }],
  green: [{ r: 7, c: 1 }, { r: 7, c: 2 }, { r: 7, c: 3 }, { r: 7, c: 4 }, { r: 7, c: 5 }, { r: 7, c: 6 }],
  yellow: [{ r: 1, c: 7 }, { r: 2, c: 7 }, { r: 3, c: 7 }, { r: 4, c: 7 }, { r: 5, c: 7 }, { r: 6, c: 7 }],
  blue: [{ r: 7, c: 13 }, { r: 7, c: 12 }, { r: 7, c: 11 }, { r: 7, c: 10 }, { r: 7, c: 9 }, { r: 7, c: 8 }]
};

const PLAYER_CONFIG = {
  red: {
    label: "Red",
    startIndex: 39,
    color: "#d9534f",
    baseSlots: [{ r: 10.8, c: 1.8 }, { r: 10.8, c: 4.2 }, { r: 13.2, c: 1.8 }, { r: 13.2, c: 4.2 }],
    finishSlots: [{ r: 7.9, c: 6.5 }, { r: 7.9, c: 7.1 }, { r: 8.5, c: 6.5 }, { r: 8.5, c: 7.1 }]
  },
  green: {
    label: "Green",
    startIndex: 0,
    color: "#5cb85c",
    baseSlots: [{ r: 1.8, c: 1.8 }, { r: 1.8, c: 4.2 }, { r: 4.2, c: 1.8 }, { r: 4.2, c: 4.2 }],
    finishSlots: [{ r: 6.5, c: 6.5 }, { r: 6.5, c: 7.1 }, { r: 7.1, c: 6.5 }, { r: 7.1, c: 7.1 }]
  },
  yellow: {
    label: "Yellow",
    startIndex: 13,
    color: "#f0c74e",
    baseSlots: [{ r: 1.8, c: 10.8 }, { r: 1.8, c: 13.2 }, { r: 4.2, c: 10.8 }, { r: 4.2, c: 13.2 }],
    finishSlots: [{ r: 6.5, c: 7.9 }, { r: 6.5, c: 8.5 }, { r: 7.1, c: 7.9 }, { r: 7.1, c: 8.5 }]
  },
  blue: {
    label: "Blue",
    startIndex: 26,
    color: "#4da3d9",
    baseSlots: [{ r: 10.8, c: 10.8 }, { r: 10.8, c: 13.2 }, { r: 13.2, c: 10.8 }, { r: 13.2, c: 13.2 }],
    finishSlots: [{ r: 7.9, c: 7.9 }, { r: 7.9, c: 8.5 }, { r: 8.5, c: 7.9 }, { r: 8.5, c: 8.5 }]
  }
};

const SAFE_SQUARES = new Set([0, 8, 13, 21, 26, 34, 39, 47]);
const BOTS = { green: "Green Bot", yellow: "Yellow Bot", blue: "Blue Bot" };
const DIE_FACE = { 1: "⚀", 2: "⚁", 3: "⚂", 4: "⚃", 5: "⚄", 6: "⚅" };
const refs = {};
const AUTH_REDIRECT_KEY = "ludo-royale-auth-redirect-provider";
const SOCIAL_PROVIDERS = new Set(["Google"]);
const FATAL_AUTH_CODES = new Set(["auth/invalid-api-key"]);
const ASSET_PATHS = {
  music: "sound/LUDO KING game's BGM music extended..mp3",
  pawn: "sound/pawn sound.mp3",
  diceRoll: "sound/Rolling Dice Sound Effect Copyright FREE.mp3"
};
const BOT_DIFFICULTY_PRESETS = {
  easy: {
    label: "Easy",
    randomness: 160,
    progressWeight: 1.05,
    leaveBaseBonus: 12,
    safeBonus: 8,
    captureBonus: 140,
    homeBonus: 78,
    finishBonus: 260,
    dangerPenalty: 18,
    thinkDelay: 1050,
    moveDelay: 980
  },
  normal: {
    label: "Normal",
    randomness: 48,
    progressWeight: 1.2,
    leaveBaseBonus: 22,
    safeBonus: 12,
    captureBonus: 220,
    homeBonus: 100,
    finishBonus: 400,
    dangerPenalty: 72,
    thinkDelay: 800,
    moveDelay: 850
  },
  hard: {
    label: "Hard",
    randomness: 12,
    progressWeight: 1.35,
    leaveBaseBonus: 24,
    safeBonus: 16,
    captureBonus: 280,
    homeBonus: 128,
    finishBonus: 480,
    dangerPenalty: 140,
    thinkDelay: 620,
    moveDelay: 700
  }
};

function createDefaultProfile() {
  return {
    name: "",
    coins: 1250,
    wins: 0,
    losses: 0,
    rewardClaimedOn: "",
    provider: "Guest",
    email: "",
    photoURL: "",
    uid: ""
  };
}

function createDefaultSettings() {
  return {
    musicEnabled: true,
    diceSoundEnabled: true,
    botDifficulty: "normal"
  };
}

function loadSettings() {
  const defaults = createDefaultSettings();
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return {
      musicEnabled: typeof parsed.musicEnabled === "boolean" ? parsed.musicEnabled : defaults.musicEnabled,
      diceSoundEnabled: typeof parsed.diceSoundEnabled === "boolean" ? parsed.diceSoundEnabled : defaults.diceSoundEnabled,
      botDifficulty: BOT_DIFFICULTY_PRESETS[parsed.botDifficulty] ? parsed.botDifficulty : defaults.botDifficulty
    };
  } catch (error) {
    return defaults;
  }
}

function loadProfile() {
  const defaults = createDefaultProfile();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return {
      ...defaults,
      name: typeof parsed.name === "string" ? parsed.name : defaults.name,
      coins: Number.isFinite(parsed.coins) ? parsed.coins : defaults.coins,
      wins: Number.isFinite(parsed.wins) ? parsed.wins : defaults.wins,
      losses: Number.isFinite(parsed.losses) ? parsed.losses : defaults.losses,
      rewardClaimedOn: typeof parsed.rewardClaimedOn === "string" ? parsed.rewardClaimedOn : defaults.rewardClaimedOn,
      provider: typeof parsed.provider === "string" && parsed.provider ? parsed.provider : defaults.provider,
      email: typeof parsed.email === "string" ? parsed.email : defaults.email,
      photoURL: typeof parsed.photoURL === "string" ? parsed.photoURL : defaults.photoURL,
      uid: typeof parsed.uid === "string" ? parsed.uid : defaults.uid
    };
  } catch (error) {
    return defaults;
  }
}

function saveProfile() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(App.profile));
}

function saveSettings() {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(App.settings));
}

function getBotDifficultySettings() {
  return BOT_DIFFICULTY_PRESETS[App.settings.botDifficulty] || BOT_DIFFICULTY_PRESETS.normal;
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function todayKey() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const date = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${date}`;
}

function initials(name) {
  const clean = (name || "").trim();
  if (!clean) return "PL";
  return clean.split(/\s+/).slice(0, 2).map((part) => part[0].toUpperCase()).join("");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  }[char]));
}

function providerLabelFromId(providerId = "") {
  if (providerId.includes("google")) return "Google";
  return "";
}

function profileMeta(profile) {
  if (!profile.uid || profile.provider === "Guest") return "Guest profile";
  return profile.email || `${profile.provider} connected`;
}

function humanizeAuthError(error, provider) {
  switch (error?.code) {
    case "auth/invalid-api-key":
      return "This Firebase web API key is invalid for Authentication. In Firebase Project settings, copy a fresh Web app config, replace apiKey in auth-config.js, and make sure the key still allows Firebase Authentication API.";
    case "auth/account-exists-with-different-credential":
      return "That email is already linked to a different sign-in method.";
    case "auth/operation-not-allowed":
      return `Enable ${provider} in Firebase Authentication before trying again.`;
    case "auth/popup-closed-by-user":
      return `${provider} sign-in was closed before it finished.`;
    case "auth/popup-blocked":
      return "Your browser blocked the sign-in popup. Allow popups and try again.";
    case "auth/unauthorized-domain":
      return `Add ${location.hostname || "this domain"} to Firebase Authentication's authorized domains.`;
    case "auth/network-request-failed":
      return `The browser could not reach ${provider}. Check your connection and Firebase settings.`;
    default:
      return error?.message || `${provider} sign-in could not be completed.`;
  }
}

function animateNumber(node, from, to, formatter = (value) => String(value)) {
  const start = performance.now();
  const duration = 600;
  const delta = to - from;
  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    node.textContent = formatter(Math.round(from + delta * eased));
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const App = {
  profile: loadProfile(),
  settings: loadSettings(),
  selectedMode: "quick",
  loginProvider: "Guest",
  usernameContext: "login",
  toastTimer: 0
};

const Auth = {
  app: null,
  auth: null,
  initError: "",
  fatalError: "",
  fatalErrorCode: "",
  redirectHandled: false,
  getConfig() {
    return window.LUDO_AUTH_CONFIG?.firebase || null;
  },
  hasValidConfig(config) {
    return ["apiKey", "authDomain", "projectId", "appId"].every((key) => {
      const value = config?.[key];
      return typeof value === "string" && value.trim() && !value.includes("REPLACE_WITH_");
    });
  },
  sanitizeConfig(config) {
    return Object.fromEntries(
      Object.entries(config).filter(([, value]) => typeof value === "string" ? value.trim() : value != null)
    );
  },
  getSetupMessage() {
    if (location.protocol === "file:") {
      return "Open the app through http://localhost or https:// instead of double-clicking index.html.";
    }
    if (!window.firebase?.initializeApp || !window.firebase?.auth) {
      return "Firebase could not load from the Google CDN. Check your internet connection and reload the page.";
    }
    const config = this.getConfig();
    if (!this.hasValidConfig(config)) {
      return "Open auth-config.js and replace the REPLACE_WITH_ values with your Firebase web app config.";
    }
    if (this.fatalError) {
      return this.fatalError;
    }
    return "";
  },
  captureFatalError(error, providerName = "Google") {
    if (!FATAL_AUTH_CODES.has(error?.code)) return;
    this.fatalErrorCode = error.code;
    this.fatalError = humanizeAuthError(error, providerName);
    this.initError = this.fatalError;
    this.app = null;
    this.auth = null;
  },
  init() {
    if (this.auth) return true;
    const setupMessage = this.getSetupMessage();
    if (setupMessage) {
      this.initError = setupMessage;
      return false;
    }
    try {
      const config = this.getConfig();
      this.app = firebase.apps.length ? firebase.app() : firebase.initializeApp(this.sanitizeConfig(config));
      this.auth = firebase.auth();
      this.auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(() => {});
      this.initError = "";
      return true;
    } catch (error) {
      this.captureFatalError(error);
      this.initError = this.fatalError || error?.message || "Firebase Auth could not start.";
      return false;
    }
  },
  updateSetupHint() {
    const hint = document.getElementById("authSetupHint");
    const buttons = document.querySelectorAll(".auth-btn");
    if (!hint) return;
    if (location.protocol === "file:") {
      buttons.forEach((button) => {
        button.disabled = true;
        button.title = "Serve the app from http://localhost or https:// first.";
      });
      hint.innerHTML = "Social sign-in needs <code>http://localhost</code> or <code>https://</code> instead of opening the file directly.";
      return;
    }
    if (App.profile.uid && App.profile.provider !== "Guest") {
      buttons.forEach((button) => {
        button.disabled = false;
        button.title = `Continue with ${button.dataset.provider}`;
      });
      hint.textContent = `${App.profile.provider} is connected for ${App.profile.name || "this profile"}.`;
      return;
    }
    const setupMessage = this.getSetupMessage();
    if (!setupMessage) {
      buttons.forEach((button) => {
        button.disabled = false;
        button.title = `Continue with ${button.dataset.provider}`;
      });
      hint.textContent = "Firebase config is loaded. If sign-in fails, enable Google and authorize this domain in Firebase.";
      return;
    }
    buttons.forEach((button) => {
      button.disabled = true;
      button.title = setupMessage;
    });
    hint.textContent = setupMessage;
  },
  createProvider(providerName) {
    if (providerName === "Google") {
      const provider = new firebase.auth.GoogleAuthProvider();
      provider.addScope("profile");
      provider.addScope("email");
      provider.setCustomParameters({ prompt: "select_account" });
      return provider;
    }
    throw new Error(`Unsupported provider: ${providerName}`);
  },
  applyUser(user, fallbackProvider = "") {
    const provider = providerLabelFromId(user.providerData?.[0]?.providerId || "") || fallbackProvider || "Guest";
    App.loginProvider = provider;
    App.profile.name = user.displayName || App.profile.name || `${provider} Player`;
    App.profile.email = user.email || "";
    App.profile.photoURL = user.photoURL || "";
    App.profile.uid = user.uid || "";
    App.profile.provider = provider;
    saveProfile();
  },
  async signIn(providerName) {
    if (location.protocol === "file:") {
      throw new Error("Social sign-in needs http://localhost or https:// instead of opening index.html directly.");
    }
    if (!this.init()) {
      throw new Error(this.initError || "Add your Firebase config before using social login.");
    }
    const provider = this.createProvider(providerName);
    try {
      const result = await this.auth.signInWithPopup(provider);
      if (result?.user) this.applyUser(result.user, providerName);
      return { redirected: false, user: result?.user || null };
    } catch (error) {
      this.captureFatalError(error, providerName);
      if (["auth/popup-blocked", "auth/operation-not-supported-in-this-environment"].includes(error?.code)) {
        sessionStorage.setItem(AUTH_REDIRECT_KEY, providerName);
        try {
          await this.auth.signInWithRedirect(provider);
        } catch (redirectError) {
          this.captureFatalError(redirectError, providerName);
          throw redirectError;
        }
        return { redirected: true, user: null };
      }
      throw error;
    }
  },
  async finishRedirectSignIn() {
    if (this.redirectHandled) return false;
    this.redirectHandled = true;
    const providerName = sessionStorage.getItem(AUTH_REDIRECT_KEY);
    if (!providerName) {
      this.updateSetupHint();
      return false;
    }
    if (!this.init()) {
      sessionStorage.removeItem(AUTH_REDIRECT_KEY);
      this.updateSetupHint();
      return false;
    }
    UI.showLoader(`Finishing ${providerName} Sign-In`, "Checking the provider response and restoring your lobby profile.");
    try {
      const result = await this.auth.getRedirectResult();
      sessionStorage.removeItem(AUTH_REDIRECT_KEY);
      UI.hideLoader();
      if (result?.user) {
        this.applyUser(result.user, providerName);
        UI.renderLobby();
        UI.showScreen("lobby");
        UI.maybeShowReward();
        this.updateSetupHint();
        return true;
      }
      UI.showToast("Sign-In Cancelled", `${providerName} sign-in was not completed.`);
      this.updateSetupHint();
      return false;
    } catch (error) {
      this.captureFatalError(error, providerName);
      sessionStorage.removeItem(AUTH_REDIRECT_KEY);
      UI.hideLoader();
      UI.showToast("Sign-In Failed", humanizeAuthError(error, providerName));
      this.updateSetupHint();
      return false;
    }
  },
  async signOut() {
    if (!this.init()) return;
    await this.auth.signOut();
  }
};

const SoundEngine = {
  ctx: null,
  userActivated: false,
  musicAudio: null,
  effects: {},
  assetPath(path) {
    return encodeURI(path);
  },
  onFirstGesture() {
    if (this.userActivated) return;
    this.userActivated = true;
    this.ensure();
    this.primeAudio();
    this.syncMusic();
  },
  primeAudio() {
    this.getMusicAudio();
    this.getEffect("move", ASSET_PATHS.pawn, 0.5);
    this.getEffect("roll", ASSET_PATHS.diceRoll, 0.7);
  },
  getMusicAudio() {
    if (!this.musicAudio) {
      const audio = new Audio(this.assetPath(ASSET_PATHS.music));
      audio.loop = true;
      audio.preload = "auto";
      audio.volume = 0.26;
      this.musicAudio = audio;
    }
    return this.musicAudio;
  },
  getEffect(name, src, volume) {
    if (!this.effects[name]) {
      const audio = new Audio(this.assetPath(src));
      audio.preload = "auto";
      audio.volume = volume;
      this.effects[name] = audio;
    }
    return this.effects[name];
  },
  restartAudio(audio, volume = audio.volume) {
    audio.pause();
    try {
      audio.currentTime = 0;
    } catch (error) {
      // Some browsers briefly lock currentTime while decoding.
    }
    audio.volume = volume;
    audio.play().catch(() => {});
  },
  ensure() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
    return this.ctx;
  },
  tone(freq, duration, delay = 0, type = "triangle", volume = 0.025) {
    if (!this.userActivated) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start(now);
    oscillator.stop(now + duration + 0.03);
  },
  stopMusic() {
    if (!this.musicAudio) return;
    this.musicAudio.pause();
  },
  syncMusic() {
    if (!this.userActivated) return;
    const music = this.getMusicAudio();
    if (!App.settings.musicEnabled) {
      music.pause();
      return;
    }
    music.play().catch(() => {});
  },
  roll() {
    if (!this.userActivated || !App.settings.diceSoundEnabled) return;
    this.restartAudio(this.getEffect("roll", ASSET_PATHS.diceRoll, 0.7), 0.7);
  },
  move() {
    if (!this.userActivated) return;
    this.restartAudio(this.getEffect("move", ASSET_PATHS.pawn, 0.5), 0.5);
  },
  capture() {
    this.tone(200, 0.12, 0, "sawtooth", 0.03);
    this.tone(340, 0.16, 0.08, "triangle", 0.03);
  },
  reward() {
    this.tone(520, 0.1);
    this.tone(660, 0.12, 0.07);
  },
  win() {
    this.tone(392, 0.12);
    this.tone(523, 0.15, 0.08);
    this.tone(659, 0.2, 0.16);
  }
};

document.addEventListener("pointerdown", () => SoundEngine.onFirstGesture(), { once: true });
document.addEventListener("keydown", () => SoundEngine.onFirstGesture(), { once: true });

const GameState = {
  state: null,
  create(mode) {
    const ids = mode === "quick" ? ["red", "yellow"] : ["red", "green", "yellow", "blue"];
    const players = ids.map((id, index) => ({
      id,
      name: index === 0 ? (App.profile.name || "Player") : BOTS[id],
      human: index === 0,
      avatar: index === 0 ? initials(App.profile.name || "Player") : PLAYER_CONFIG[id].label[0],
      captures: 0,
      turns: index === 0 ? 1 : 0,
      finishedCount: 0
    }));
    const tokens = players.flatMap((player) =>
      Array.from({ length: 4 }, (_, slot) => ({
        id: `${player.id}-${slot}`,
        playerId: player.id,
        slot,
        progress: -1,
        finished: false
      }))
    );
    this.state = {
      mode,
      players,
      tokens,
      turnIndex: 0,
      phase: "roll",
      diceValue: null,
      validMoves: [],
      feed: [],
      lastRolls: [],
      totalTurns: 1,
      actionLock: false,
      winnerId: "",
      rewardCoins: 0
    };
  },
  getCurrentPlayer() {
    return this.state.players[this.state.turnIndex];
  },
  getPlayer(playerId) {
    return this.state.players.find((player) => player.id === playerId);
  },
  getTokens(playerId) {
    return this.state.tokens.filter((token) => token.playerId === playerId);
  },
  getToken(tokenId) {
    return this.state.tokens.find((token) => token.id === tokenId);
  },
  getTrackIndex(token) {
    if (token.progress < 0 || token.progress > 50) return null;
    return (PLAYER_CONFIG[token.playerId].startIndex + token.progress) % 52;
  },
  canMove(token, roll) {
    if (token.finished) return false;
    if (token.progress === -1) return roll === 6;
    return token.progress + roll <= 57;
  },
  getValidMoves(playerId, roll) {
    return this.getTokens(playerId).filter((token) => this.canMove(token, roll)).map((token) => token.id);
  },
  getProgressSteps(token, roll) {
    if (token.progress === -1) return [0];
    return Array.from({ length: roll }, (_, index) => token.progress + index + 1);
  },
  getLanding(token, roll) {
    if (!this.canMove(token, roll)) return null;
    const progress = token.progress === -1 ? 0 : token.progress + roll;
    if (progress <= 50) {
      return { progress, zone: "track", trackIndex: (PLAYER_CONFIG[token.playerId].startIndex + progress) % 52 };
    }
    if (progress <= 56) return { progress, zone: "home" };
    return { progress, zone: "finish" };
  },
  tokenCoord(token) {
    if (token.finished || token.progress === 57) return PLAYER_CONFIG[token.playerId].finishSlots[token.slot];
    if (token.progress === -1) return PLAYER_CONFIG[token.playerId].baseSlots[token.slot];
    if (token.progress <= 50) return TRACK[this.getTrackIndex(token)];
    return HOME_PATHS[token.playerId][token.progress - 51];
  },
  getCapturableOpponents(token) {
    if (token.progress < 0 || token.progress > 50) return [];
    const trackIndex = this.getTrackIndex(token);
    if (SAFE_SQUARES.has(trackIndex)) return [];
    return this.state.tokens.filter((candidate) => {
      if (candidate.playerId === token.playerId || candidate.finished) return false;
      if (candidate.progress < 0 || candidate.progress > 50) return false;
      return this.getTrackIndex(candidate) === trackIndex;
    });
  },
  sendHome(tokens) {
    tokens.forEach((token) => {
      token.progress = -1;
      token.finished = false;
    });
  },
  checkWinner(playerId) {
    return this.getTokens(playerId).every((token) => token.finished);
  },
  pushFeed(message) {
    this.state.feed.unshift({
      message,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    });
    this.state.feed = this.state.feed.slice(0, 6);
  }
};

const BoardRenderer = {
  tokenMap: new Map(),
  trackLookup: new Map(),
  homeLookup: new Map(),
  init() {
    TRACK.forEach((coord, index) => this.trackLookup.set(`${coord.r},${coord.c}`, index));
    Object.entries(HOME_PATHS).forEach(([color, coords]) => {
      coords.forEach((coord) => this.homeLookup.set(`${coord.r},${coord.c}`, color));
    });
    this.buildBoard();
    window.addEventListener("resize", () => this.renderTokens(true));
  },
  buildBoard() {
    refs.boardGrid.innerHTML = "";
  },
  ensureTokens() {
    const state = GameState.state;
    if (!state) return;
    const ids = new Set(state.tokens.map((token) => token.id));
    Array.from(this.tokenMap.keys()).forEach((id) => {
      if (!ids.has(id)) {
        this.tokenMap.get(id).remove();
        this.tokenMap.delete(id);
      }
    });
    state.tokens.forEach((token) => {
      if (this.tokenMap.has(token.id)) return;
      const button = document.createElement("button");
      button.className = `token token-${token.playerId}`;
      button.type = "button";
      button.dataset.tokenId = token.id;
      button.innerHTML = `<span>${token.slot + 1}</span>`;
      button.addEventListener("click", () => UI.handleTokenPress(token.id));
      refs.tokenLayer.appendChild(button);
      this.tokenMap.set(token.id, button);
    });
  },
  positionKey(token) {
    if (token.finished || token.progress === 57) return `finish-${token.playerId}-${token.slot}`;
    if (token.progress === -1) return `base-${token.playerId}-${token.slot}`;
    if (token.progress <= 50) return `track-${GameState.getTrackIndex(token)}`;
    return `home-${token.playerId}-${token.progress}`;
  },
  stackOffset(positionKey, tokenId) {
    const groups = new Map();
    GameState.state.tokens.forEach((token) => {
      const key = this.positionKey(token);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(token.id);
    });
    const group = groups.get(positionKey) || [];
    const index = group.indexOf(tokenId);
    const offsets = [{ x: 0, y: 0 }, { x: 0.18, y: -0.18 }, { x: -0.18, y: 0.18 }, { x: 0.18, y: 0.18 }];
    return offsets[index] || offsets[0];
  },
  renderTokens(instant = false) {
    const state = GameState.state;
    if (!state) return;
    this.ensureTokens();
    const rect = refs.boardShell.getBoundingClientRect();
    const cell = rect.width / 15;
    state.tokens.forEach((token) => {
      const node = this.tokenMap.get(token.id);
      const coord = GameState.tokenCoord(token);
      const offset = this.stackOffset(this.positionKey(token), token.id);
      const size = cell * 0.72;
      const x = (coord.c + 0.5 + offset.x) * cell - size / 2;
      const y = (coord.r + 0.5 + offset.y) * cell - size / 2;
      if (instant) node.style.transition = "none";
      else node.style.transition = "";
      node.style.width = `${size}px`;
      node.style.height = `${size}px`;
      node.style.setProperty("--x", `${x}px`);
      node.style.setProperty("--y", `${y}px`);
      node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      node.classList.toggle("selectable", state.phase === "move" && GameState.getCurrentPlayer().human && state.validMoves.includes(token.id) && !state.actionLock);
    });
    if (instant) {
      requestAnimationFrame(() => {
        this.tokenMap.forEach((node) => {
          node.style.transition = "";
        });
      });
    }
  },
  async animateMove(tokenId, steps) {
    const token = GameState.getToken(tokenId);
    const node = this.tokenMap.get(tokenId);
    if (!token || !node) return;
    for (let index = 0; index < steps.length; index += 1) {
      token.progress = steps[index];
      this.renderTokens();
      SoundEngine.move();
      await wait(index === 0 && steps[index] === 0 ? 220 : 150);
    }
  },
  async animateCapture(tokens) {
    tokens.forEach((token) => this.tokenMap.get(token.id)?.classList.add("captured"));
    await wait(220);
    tokens.forEach((token) => this.tokenMap.get(token.id)?.classList.remove("captured"));
  }
};

const DiceEngine = {
  async roll() {
    refs.diceCube.classList.add("rolling");
    refs.diceValueLabel.textContent = "?";
    SoundEngine.roll();
    await wait(550);
    const value = Math.floor(Math.random() * 6) + 1;
    refs.diceCube.classList.remove("rolling");
    refs.diceValueLabel.textContent = String(value);
    return value;
  }
};

const PlayerAI = {
  countThreats(playerId, trackIndex) {
    if (SAFE_SQUARES.has(trackIndex)) return 0;
    return GameState.state.tokens.filter((other) => {
      if (other.playerId === playerId || other.finished) return false;
      if (other.progress < 0 || other.progress > 50) return false;
      const otherTrackIndex = GameState.getTrackIndex(other);
      const distance = (trackIndex - otherTrackIndex + 52) % 52;
      return distance > 0 && distance <= 6;
    }).length;
  },
  chooseMove(playerId, roll) {
    const difficulty = getBotDifficultySettings();
    const options = GameState.state.validMoves.map((tokenId) => {
      const token = GameState.getToken(tokenId);
      const landing = GameState.getLanding(token, roll);
      let score = landing.progress * difficulty.progressWeight;
      if (token.progress === -1) score += difficulty.leaveBaseBonus;
      if (landing.zone === "home") score += difficulty.homeBonus;
      if (landing.zone === "finish") score += difficulty.finishBonus;
      if (landing.zone === "track") {
        if (SAFE_SQUARES.has(landing.trackIndex)) score += difficulty.safeBonus;
        const captures = GameState.state.tokens.filter((other) => {
          if (other.playerId === playerId || other.finished) return false;
          if (other.progress < 0 || other.progress > 50) return false;
          return GameState.getTrackIndex(other) === landing.trackIndex;
        }).length;
        score += captures * difficulty.captureBonus;
        score -= this.countThreats(playerId, landing.trackIndex) * difficulty.dangerPenalty;
      }
      score += Math.random() * difficulty.randomness;
      return { tokenId, score };
    });
    options.sort((left, right) => right.score - left.score);
    return options[0].tokenId;
  }
};

const TurnTimer = {
  seconds: 15,
  timeLeft: 15,
  timer: 0,
  start() {
    this.stop();
    if (!GameState.getCurrentPlayer().human || GameState.state.winnerId) {
      refs.timerText.textContent = "-";
      return;
    }
    this.timeLeft = this.seconds;
    refs.timerText.textContent = String(this.timeLeft);
    this.timer = setInterval(() => {
      this.timeLeft -= 1;
      refs.timerText.textContent = String(Math.max(this.timeLeft, 0));
      if (this.timeLeft <= 0) {
        this.stop();
        GameFlow.handleTimeout();
      }
    }, 1000);
  },
  stop() {
    clearInterval(this.timer);
    this.timer = 0;
  }
};

const Confetti = {
  particles: [],
  frame: 0,
  init() {
    this.ctx = refs.confettiCanvas.getContext("2d");
    this.resize();
    window.addEventListener("resize", () => this.resize());
  },
  resize() {
    refs.confettiCanvas.width = window.innerWidth;
    refs.confettiCanvas.height = window.innerHeight;
  },
  burst(colors = ["#00d4ff", "#ff2d78", "#ffd23f", "#39ff14", "#ffffff"]) {
    const startX = refs.confettiCanvas.width / 2;
    const startY = refs.confettiCanvas.height * 0.22;
    for (let i = 0; i < 120; i += 1) {
      this.particles.push({
        x: startX,
        y: startY,
        vx: (Math.random() - 0.5) * 10,
        vy: Math.random() * -9 - 4,
        size: 4 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.25,
        life: 80 + Math.random() * 24
      });
    }
    if (!this.frame) this.loop();
  },
  loop() {
    this.frame = requestAnimationFrame(() => this.loop());
    this.ctx.clearRect(0, 0, refs.confettiCanvas.width, refs.confettiCanvas.height);
    this.particles = this.particles.filter((particle) => particle.life > 0);
    this.particles.forEach((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += 0.18;
      particle.rotation += particle.spin;
      particle.life -= 1;
      this.ctx.save();
      this.ctx.translate(particle.x, particle.y);
      this.ctx.rotate(particle.rotation);
      this.ctx.fillStyle = particle.color;
      this.ctx.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size * 0.65);
      this.ctx.restore();
    });
    if (!this.particles.length) {
      cancelAnimationFrame(this.frame);
      this.frame = 0;
      this.ctx.clearRect(0, 0, refs.confettiCanvas.width, refs.confettiCanvas.height);
    }
  }
};

const GameFlow = {
  botDelay: 0,
  async startGame(mode) {
    clearTimeout(this.botDelay);
    GameState.create(mode);
    UI.showScreen("game");
    GameState.pushFeed(`${App.profile.name || "Player"} joined the ${mode === "quick" ? "Quick Play" : "Classic"} table.`);
    UI.renderGame(true);
    this.beginTurn();
  },
  beginTurn() {
    clearTimeout(this.botDelay);
    const state = GameState.state;
    if (!state || state.winnerId) return;
    state.phase = "roll";
    state.diceValue = null;
    state.validMoves = [];
    state.actionLock = false;
    refs.diceValueLabel.textContent = "-";
    const player = GameState.getCurrentPlayer();
    GameState.pushFeed(`${player.name}'s turn starts now.`);
    UI.renderGame();
    if (player.human) {
      UI.setTurnText("It's your turn!", "Tap the dice, then tap one of the glowing tokens.");
      TurnTimer.start();
    } else {
      const difficulty = getBotDifficultySettings();
      refs.timerText.textContent = "-";
      UI.setTurnText(`${player.name} is thinking...`, `The ${difficulty.label.toLowerCase()} bot is choosing the best move.`);
      this.botDelay = setTimeout(() => this.rollDice(), difficulty.thinkDelay);
    }
  },
  async rollDice() {
    const state = GameState.state;
    if (!state || state.phase !== "roll" || state.actionLock || state.winnerId) return;
    state.actionLock = true;
    TurnTimer.stop();
    const player = GameState.getCurrentPlayer();
    const value = await DiceEngine.roll();
    state.diceValue = value;
    state.lastRolls.unshift({ playerId: player.id, value, name: player.name });
    state.lastRolls = state.lastRolls.slice(0, 3);
    state.validMoves = GameState.getValidMoves(player.id, value);
    state.actionLock = false;
    GameState.pushFeed(`${player.name} rolled a ${value}.`);
    UI.renderGame();

    if (!state.validMoves.length) {
      UI.setTurnText("No move this time", "That is okay. The turn moves on.");
      await wait(550);
      this.advanceTurn(false);
      return;
    }

    state.phase = "move";
    UI.renderGame();
    if (player.human) {
      UI.setTurnText("Pick a token", "Tap a glowing token to move it.");
      TurnTimer.start();
    } else {
      const difficulty = getBotDifficultySettings();
      const tokenId = PlayerAI.chooseMove(player.id, value);
      this.botDelay = setTimeout(() => this.moveToken(tokenId), difficulty.moveDelay);
    }
  },
  async moveToken(tokenId) {
    const state = GameState.state;
    if (!state || state.phase !== "move" || state.actionLock || state.winnerId) return;
    if (!state.validMoves.includes(tokenId)) return;
    const token = GameState.getToken(tokenId);
    const player = GameState.getPlayer(token.playerId);
    state.actionLock = true;
    TurnTimer.stop();

    await BoardRenderer.animateMove(tokenId, GameState.getProgressSteps(token, state.diceValue));

    if (token.progress === 57 && !token.finished) {
      token.finished = true;
      player.finishedCount += 1;
      GameState.pushFeed(`${player.name} sent token ${token.slot + 1} all the way home.`);
    }

    const victims = GameState.getCapturableOpponents(token);
    if (victims.length) {
      await BoardRenderer.animateCapture(victims);
      GameState.sendHome(victims);
      player.captures += victims.length;
      SoundEngine.capture();
      GameState.pushFeed(`${player.name} bumped ${victims.length} token${victims.length > 1 ? "s" : ""} back to base.`);
    }

    BoardRenderer.renderTokens();
    if (GameState.checkWinner(player.id)) {
      this.finishGame(player.id);
      return;
    }

    state.actionLock = false;
    if (state.diceValue === 6) {
      UI.setTurnText("Bonus roll!", "A 6 means you get another turn.");
      this.advanceTurn(true);
      return;
    }
    this.advanceTurn(false);
  },
  advanceTurn(extraTurn) {
    if (!extraTurn) GameState.state.turnIndex = (GameState.state.turnIndex + 1) % GameState.state.players.length;
    GameState.state.totalTurns += 1;
    GameState.getCurrentPlayer().turns += 1;
    UI.renderGame();
    this.beginTurn();
  },
  handleTimeout() {
    const state = GameState.state;
    if (!state || state.actionLock || state.winnerId) return;
    if (state.phase === "roll") {
      GameState.pushFeed("Time ran out, so the dice rolled by itself.");
      this.rollDice();
      return;
    }
    if (state.phase === "move" && state.validMoves.length) {
      const tokenId = PlayerAI.chooseMove(GameState.getCurrentPlayer().id, state.diceValue);
      GameState.pushFeed("Time ran out, so a token moved by itself.");
      this.moveToken(tokenId);
    }
  },
  finishGame(winnerId) {
    const winner = GameState.getPlayer(winnerId);
    if (!winner) return;
    TurnTimer.stop();
    clearTimeout(this.botDelay);
    GameState.state.winnerId = winnerId;
    const coins = winner.human ? 150 : 35;
    if (winner.human) App.profile.wins += 1;
    else App.profile.losses += 1;
    App.profile.coins += coins;
    saveProfile();
    GameState.state.rewardCoins = coins;
    SoundEngine.win();
    Confetti.burst([PLAYER_CONFIG[winnerId].color, "#00d4ff", "#ff2d78", "#ffd23f", "#ffffff"]);
    UI.showWin(winner, coins);
  },
  leaveToLobby() {
    clearTimeout(this.botDelay);
    TurnTimer.stop();
    UI.closeModal(refs.leaveModal);
    UI.closeModal(refs.winOverlay);
    UI.showScreen("lobby");
    UI.renderLobby();
  }
};

const UI = {
  cacheRefs() {
    Object.assign(refs, {
      landingScreen: document.getElementById("landingScreen"),
      lobbyScreen: document.getElementById("lobbyScreen"),
      gameScreen: document.getElementById("gameScreen"),
      coinBalance: document.getElementById("coinBalance"),
      settingsButton: document.getElementById("settingsButton"),
      profileAvatar: document.getElementById("profileAvatar"),
      profileName: document.getElementById("profileName"),
      profileMeta: document.getElementById("profileMeta"),
      signOutButton: document.getElementById("signOutButton"),
      heroModeChip: document.getElementById("heroModeChip"),
      leaderboardList: document.getElementById("leaderboardList"),
      boardGrid: document.getElementById("boardGrid"),
      boardShell: document.getElementById("boardShell"),
      tokenLayer: document.getElementById("tokenLayer"),
      playerCards: document.getElementById("playerCards"),
      diceHistory: document.getElementById("diceHistory"),
      actionFeed: document.getElementById("actionFeed"),
      turnTitle: document.getElementById("turnTitle"),
      turnSubtitle: document.getElementById("turnSubtitle"),
      turnPill: document.getElementById("turnPill"),
      turnCounter: document.getElementById("turnCounter"),
      matchModeLabel: document.getElementById("matchModeLabel"),
      rollButton: document.getElementById("rollButton"),
      diceCube: document.getElementById("diceCube"),
      diceValueLabel: document.getElementById("diceValueLabel"),
      timerText: document.getElementById("timerText"),
      loaderOverlay: document.getElementById("loaderOverlay"),
      loaderTitle: document.getElementById("loaderTitle"),
      loaderText: document.getElementById("loaderText"),
      usernameModal: document.getElementById("usernameModal"),
      settingsModal: document.getElementById("settingsModal"),
      usernameEyebrow: document.getElementById("usernameEyebrow"),
      usernameTitle: document.getElementById("usernameTitle"),
      usernameCopy: document.getElementById("usernameCopy"),
      usernameInput: document.getElementById("usernameInput"),
      musicToggle: document.getElementById("musicToggle"),
      diceSoundToggle: document.getElementById("diceSoundToggle"),
      rewardModal: document.getElementById("rewardModal"),
      leaveModal: document.getElementById("leaveModal"),
      winOverlay: document.getElementById("winOverlay"),
      winTitle: document.getElementById("winTitle"),
      winSubtitle: document.getElementById("winSubtitle"),
      winTurns: document.getElementById("winTurns"),
      winCaptures: document.getElementById("winCaptures"),
      winCoins: document.getElementById("winCoins"),
      toastLayer: document.getElementById("toastLayer"),
      toast: document.getElementById("toast"),
      toastTitle: document.getElementById("toastTitle"),
      toastMessage: document.getElementById("toastMessage"),
      confettiCanvas: document.getElementById("confettiCanvas")
    });
  },
  bind() {
    document.querySelectorAll(".auth-btn").forEach((button) => {
      button.addEventListener("click", () => this.beginLogin(button.dataset.provider));
    });
    document.getElementById("guestButton").addEventListener("click", () => this.beginLogin("Guest"));
    document.getElementById("profileButton").addEventListener("click", () => this.openUsername("profile"));
    refs.settingsButton.addEventListener("click", () => this.openSettings());
    document.getElementById("signOutButton").addEventListener("click", () => this.handleSignOut());
    document.getElementById("playNowButton").addEventListener("click", () => GameFlow.startGame(App.selectedMode));
    document.getElementById("usernameCancel").addEventListener("click", () => this.closeModal(refs.usernameModal));
    document.getElementById("usernameConfirm").addEventListener("click", () => this.confirmUsername());
    document.getElementById("closeSettingsButton").addEventListener("click", () => this.closeModal(refs.settingsModal));
    refs.musicToggle.addEventListener("click", () => this.updateSetting("musicEnabled", !App.settings.musicEnabled));
    refs.diceSoundToggle.addEventListener("click", () => this.updateSetting("diceSoundEnabled", !App.settings.diceSoundEnabled));
    document.querySelectorAll(".difficulty-btn").forEach((button) => {
      button.addEventListener("click", () => this.setBotDifficulty(button.dataset.difficulty));
    });
    document.getElementById("claimRewardButton").addEventListener("click", () => this.claimReward());
    document.getElementById("leaveGameButton").addEventListener("click", () => this.openModal(refs.leaveModal));
    document.getElementById("stayInGameButton").addEventListener("click", () => this.closeModal(refs.leaveModal));
    document.getElementById("confirmLeaveButton").addEventListener("click", () => GameFlow.leaveToLobby());
    document.getElementById("playAgainButton").addEventListener("click", () => {
      this.closeModal(refs.winOverlay);
      GameFlow.startGame(GameState.state ? GameState.state.mode : App.selectedMode);
    });
    document.getElementById("backToLobbyButton").addEventListener("click", () => GameFlow.leaveToLobby());
    refs.rollButton.addEventListener("click", () => {
      if (GameState.state?.phase === "roll" && !GameState.state.actionLock && GameState.getCurrentPlayer().human) {
        GameFlow.rollDice();
      }
    });
    refs.usernameInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") this.confirmUsername();
    });
    document.querySelectorAll(".mode-card").forEach((button) => {
      button.addEventListener("click", () => {
        const mode = button.dataset.mode;
        if (mode === "tournament") {
          this.showToast("Locked For Now", "Tournament mode will arrive in a later update.");
          return;
        }
        App.selectedMode = mode;
        this.renderLobby();
      });
    });
    document.querySelectorAll(".nav-btn").forEach((button) => {
      button.addEventListener("click", () => this.handleNav(button.dataset.nav));
    });
  },
  init() {
    this.cacheRefs();
    this.bind();
    this.renderLobby();
    this.renderSettings();
    SoundEngine.syncMusic();
    this.showScreen("landing");
  },
  showScreen(name) {
    refs.landingScreen.classList.toggle("active", name === "landing");
    refs.lobbyScreen.classList.toggle("active", name === "lobby");
    refs.gameScreen.classList.toggle("active", name === "game");
  },
  openModal(node) {
    node.classList.add("active");
    node.setAttribute("aria-hidden", "false");
  },
  closeModal(node) {
    node.classList.remove("active");
    node.setAttribute("aria-hidden", "true");
  },
  openSettings() {
    this.renderSettings();
    this.openModal(refs.settingsModal);
  },
  showLoader(title, message) {
    refs.loaderTitle.textContent = title;
    refs.loaderText.textContent = message;
    this.openModal(refs.loaderOverlay);
  },
  hideLoader() {
    this.closeModal(refs.loaderOverlay);
  },
  async beginLogin(provider) {
    App.loginProvider = provider;
    if (!SOCIAL_PROVIDERS.has(provider)) {
      try {
        await Auth.signOut();
      } catch (error) {
        // Ignore sign-out errors when switching to a local guest profile.
      }
      App.profile.provider = "Guest";
      App.profile.email = "";
      App.profile.photoURL = "";
      App.profile.uid = "";
      saveProfile();
      this.openUsername("login");
      Auth.updateSetupHint();
      return;
    }

    const setupMessage = Auth.getSetupMessage();
    if (setupMessage) {
      this.showToast("Social Login Not Ready", setupMessage);
      Auth.updateSetupHint();
      return;
    }

    this.showLoader(`Connecting ${provider}`, `Opening secure ${provider} sign-in for your lobby profile.`);
    try {
      const result = await Auth.signIn(provider);
      if (result.redirected) return;
      this.hideLoader();
      this.renderLobby();
      this.showScreen("lobby");
      this.showToast("Connected", `${App.profile.name || "Player"} signed in with ${provider}.`);
      this.maybeShowReward();
      Auth.updateSetupHint();
    } catch (error) {
      this.hideLoader();
      this.showToast("Sign-In Failed", humanizeAuthError(error, provider));
      Auth.updateSetupHint();
    }
  },
  openUsername(context) {
    App.usernameContext = context;
    if (context === "profile") {
      refs.usernameEyebrow.textContent = "Profile";
      refs.usernameTitle.textContent = "Update Name";
      refs.usernameCopy.textContent = App.profile.provider === "Guest"
        ? "Change the name used in the lobby and during matches."
        : `Change the local display name shown on top of your ${App.profile.provider} account.`;
      document.getElementById("usernameConfirm").textContent = "Save Profile";
    } else {
      refs.usernameEyebrow.textContent = "Guest Profile";
      refs.usernameTitle.textContent = "Choose Your Name";
      refs.usernameCopy.textContent = "This guest profile is saved only on this device.";
      document.getElementById("usernameConfirm").textContent = "Enter Lobby";
    }
    refs.usernameInput.value = App.profile.name || "Guest Player";
    this.openModal(refs.usernameModal);
    requestAnimationFrame(() => refs.usernameInput.focus());
  },
  confirmUsername() {
    const name = refs.usernameInput.value.trim().replace(/\s+/g, " ").slice(0, 18) || "Player";
    App.profile.name = name;
    saveProfile();
    this.closeModal(refs.usernameModal);
    this.renderLobby();
    Auth.updateSetupHint();
    if (App.usernameContext === "profile") {
      this.showToast("Profile Saved", `${name} is now your active profile.`);
      return;
    }
    this.showScreen("lobby");
    this.maybeShowReward();
  },
  maybeShowReward() {
    if (App.profile.rewardClaimedOn === todayKey()) return;
    setTimeout(() => this.openModal(refs.rewardModal), 250);
  },
  claimReward() {
    App.profile.coins += 50;
    App.profile.rewardClaimedOn = todayKey();
    saveProfile();
    this.closeModal(refs.rewardModal);
    this.renderLobby();
    SoundEngine.reward();
    Confetti.burst(["#ffd23f", "#ff2d78", "#00d4ff"]);
    this.showToast("Reward Claimed", "50 coins were added to your profile.");
  },
  renderLobby() {
    refs.profileAvatar.textContent = initials(App.profile.name || "Player");
    refs.profileName.textContent = App.profile.name || "Player";
    refs.profileMeta.textContent = profileMeta(App.profile);
    refs.signOutButton.hidden = !App.profile.uid || App.profile.provider === "Guest";
    const from = Number(refs.coinBalance.dataset.value || App.profile.coins);
    refs.coinBalance.dataset.value = String(App.profile.coins);
    animateNumber(refs.coinBalance, from, App.profile.coins);
    refs.heroModeChip.textContent = App.selectedMode === "quick" ? "Quick Play / 2 Players" : "Classic / 4 Players";
    document.querySelectorAll(".mode-card").forEach((button) => {
      button.classList.toggle("selected", button.dataset.mode === App.selectedMode);
    });
    refs.leaderboardList.innerHTML = this.buildLeaderboard();
  },
  renderSettings() {
    refs.musicToggle.classList.toggle("is-on", App.settings.musicEnabled);
    refs.musicToggle.setAttribute("aria-pressed", String(App.settings.musicEnabled));
    refs.musicToggle.textContent = App.settings.musicEnabled ? "On" : "Off";
    refs.diceSoundToggle.classList.toggle("is-on", App.settings.diceSoundEnabled);
    refs.diceSoundToggle.setAttribute("aria-pressed", String(App.settings.diceSoundEnabled));
    refs.diceSoundToggle.textContent = App.settings.diceSoundEnabled ? "On" : "Off";
    document.querySelectorAll(".difficulty-btn").forEach((button) => {
      button.classList.toggle("active", button.dataset.difficulty === App.settings.botDifficulty);
      button.setAttribute("aria-pressed", String(button.dataset.difficulty === App.settings.botDifficulty));
    });
  },
  updateSetting(key, value) {
    App.settings[key] = value;
    saveSettings();
    this.renderSettings();
    SoundEngine.syncMusic();
    this.showToast("Settings Saved", `${key === "musicEnabled" ? "Music" : "Dice roll sound"} ${value ? "enabled" : "disabled"}.`);
  },
  setBotDifficulty(level) {
    if (!BOT_DIFFICULTY_PRESETS[level]) return;
    App.settings.botDifficulty = level;
    saveSettings();
    this.renderSettings();
    this.showToast("Bot Difficulty", `${BOT_DIFFICULTY_PRESETS[level].label} mode is now active.`);
  },
  buildLeaderboard() {
    const entries = [
      { name: "Rohan", score: 1880 },
      { name: "Asha", score: 1730 },
      { name: "Green Bot", score: 1690 },
      { name: App.profile.name || "Player", score: 1460 + App.profile.wins * 140 + Math.floor(App.profile.coins / 10), current: true },
      { name: "Yellow Bot", score: 1610 }
    ].sort((left, right) => right.score - left.score).slice(0, 5);
    return entries.map((entry, index) => (
      `<div class="leader-row ${entry.current ? "current" : ""}">
        <div class="rank">#${index + 1}</div>
        <div><strong>${escapeHtml(entry.name)}</strong><p>${entry.current ? "You" : "Classic Table"}</p></div>
        <strong>${entry.score}</strong>
      </div>`
    )).join("");
  },
  setTurnText(title, subtitle) {
    refs.turnTitle.textContent = title;
    refs.turnSubtitle.textContent = subtitle;
  },
  renderGame(initial = false) {
    if (!GameState.state) return;
    const state = GameState.state;
    const current = GameState.getCurrentPlayer();
    refs.matchModeLabel.textContent = state.mode === "quick" ? "Quick Play" : "Classic Party";
    refs.turnCounter.textContent = String(state.totalTurns);
    refs.turnPill.textContent = PLAYER_CONFIG[current.id].label.toUpperCase();
    refs.turnPill.style.color = PLAYER_CONFIG[current.id].color;
    refs.rollButton.disabled = !(state.phase === "roll" && !state.actionLock && current.human && !state.winnerId);

    refs.playerCards.innerHTML = state.players.map((player) => (
      `<div class="player-card ${current.id === player.id ? "current" : ""}">
        <div class="player-avatar" style="background:linear-gradient(135deg, ${PLAYER_CONFIG[player.id].color}, rgba(255,255,255,0.12));">${escapeHtml(player.avatar)}</div>
        <div><strong>${escapeHtml(player.name)}</strong><p>${player.human ? "You" : "Bot"} / Captures ${player.captures}</p></div>
        <strong>${player.finishedCount}/4</strong>
      </div>`
    )).join("");

    refs.diceHistory.innerHTML = state.lastRolls.length ? state.lastRolls.map((roll) => (
      `<div class="history-item">
        <div><strong>${escapeHtml(roll.name)}</strong><p>${PLAYER_CONFIG[roll.playerId].label}</p></div>
        <div class="mini-roll">${DIE_FACE[roll.value] || roll.value}</div>
      </div>`
    )).join("") : `<div class="feed-item"><strong>No rolls yet</strong><p>The dice story will appear here soon.</p></div>`;

    refs.actionFeed.innerHTML = state.feed.length ? state.feed.map((item) => (
      `<div class="feed-item"><strong>${escapeHtml(item.message)}</strong><p>${item.time}</p></div>`
    )).join("") : `<div class="feed-item"><strong>The story starts soon</strong><p>Game updates will appear here.</p></div>`;

    BoardRenderer.renderTokens(initial);
  },
  handleTokenPress(tokenId) {
    if (!GameState.state || GameState.state.phase !== "move" || GameState.state.actionLock) return;
    if (!GameState.getCurrentPlayer().human) return;
    if (!GameState.state.validMoves.includes(tokenId)) return;
    GameFlow.moveToken(tokenId);
  },
  showWin(winner, coins) {
    refs.winTitle.textContent = winner.human ? "You Win!" : `${winner.name} Wins!`;
    refs.winSubtitle.textContent = winner.human
      ? "Your local stats and coins have been updated."
      : `${winner.name} won this round. Tap play again and have another try.`;
    refs.winTurns.textContent = String(winner.turns);
    refs.winCaptures.textContent = String(winner.captures);
    refs.winCoins.textContent = "+0";
    this.openModal(refs.winOverlay);
    animateNumber(refs.winCoins, 0, coins, (value) => `+${value}`);
    this.renderLobby();
  },
  showToast(title, message) {
    clearTimeout(App.toastTimer);
    refs.toastTitle.textContent = title;
    refs.toastMessage.textContent = message;
    refs.toastLayer.classList.add("active");
    requestAnimationFrame(() => refs.toast.classList.add("show"));
    App.toastTimer = setTimeout(() => {
      refs.toast.classList.remove("show");
      refs.toastLayer.classList.remove("active");
    }, 2000);
  },
  async handleSignOut() {
    this.showLoader("Signing Out", "Closing your social session and returning to the lobby gate.");
    try {
      await Auth.signOut();
    } catch (error) {
      // Resetting local auth state is enough to switch accounts in the app.
    }
    App.loginProvider = "Guest";
    App.profile.provider = "Guest";
    App.profile.email = "";
    App.profile.photoURL = "";
    App.profile.uid = "";
    saveProfile();
    this.hideLoader();
    this.renderLobby();
    this.showScreen("landing");
    this.showToast("Signed Out", "You can connect again with Google or Guest.");
    Auth.updateSetupHint();
  },
  handleNav(nav) {
    document.querySelectorAll(".nav-btn").forEach((button) => button.classList.toggle("active", button.dataset.nav === nav));
    if (nav === "home") {
      refs.lobbyScreen.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (nav === "play") {
      GameFlow.startGame(App.selectedMode);
      return;
    }
    if (nav === "leaderboard") {
      document.getElementById("leaderboardSection").scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (nav === "profile") {
      this.openUsername("profile");
      return;
    }
    this.openSettings();
  }
};

async function init() {
  UI.init();
  BoardRenderer.init();
  Confetti.init();
  refs.usernameInput.value = App.profile.name || "";
  await Auth.finishRedirectSignIn();
  Auth.updateSetupHint();
}

init().catch(() => {
  Auth.updateSetupHint();
});
