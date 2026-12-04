(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.EmotiKidsDomain = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const SCHEMA_VERSION = 1;
  const STORAGE_KEY = "emotikids:v1:library";
  const EMOTIONS = Object.freeze([
    { id: "alegria", label: "Alegría", symbol: "☀" },
    { id: "tristeza", label: "Tristeza", symbol: "💧" },
    { id: "enojo", label: "Enojo", symbol: "⚡" },
    { id: "miedo", label: "Miedo", symbol: "◇" },
    { id: "calma", label: "Calma", symbol: "○" },
    { id: "sorpresa", label: "Sorpresa", symbol: "✦" },
    { id: "verguenza", label: "Vergüenza", symbol: "◐" },
    { id: "confusion", label: "Confusión", symbol: "?" }
  ]);
  const BODY_REGIONS = Object.freeze([
    { id: "cabeza", label: "Cabeza" }, { id: "cara", label: "Cara" },
    { id: "garganta", label: "Garganta" }, { id: "pecho", label: "Pecho" },
    { id: "vientre", label: "Vientre" }, { id: "espalda", label: "Espalda" },
    { id: "brazos", label: "Brazos" }, { id: "manos", label: "Manos" },
    { id: "piernas", label: "Piernas" }, { id: "pies", label: "Pies" },
    { id: "otra-zona", label: "Otra zona" }
  ]);
  const DEFAULT_STRATEGIES = Object.freeze([
    { id: "respirar", label: "Respirar con calma", active: true },
    { id: "moverme", label: "Mover mi cuerpo", active: true },
    { id: "hablar", label: "Hablar con alguien", active: true },
    { id: "dibujar", label: "Dibujar o escribir", active: true },
    { id: "pausa", label: "Tomar una pausa", active: true },
    { id: "jugar", label: "Jugar", active: true }
  ]);

  function uid(prefix) {
    const value = typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
    return `${prefix}-${value}`;
  }
  function isoNow() { return new Date().toISOString(); }
  function text(value, max) {
    return typeof value === "string" ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max) : "";
  }
  function validIso(value) { return typeof value === "string" && !Number.isNaN(Date.parse(value)) ? value : isoNow(); }

  function createSession() {
    const now = isoNow();
    return {
      schemaVersion: SCHEMA_VERSION,
      session: { id: uid("ses"), name: "", createdAt: now, updatedAt: now },
      childReport: {
        emotionResponse: { entries: [], unknown: false },
        intensityResponses: [],
        bodyResponses: [],
        situationResponse: { childWords: "", skipped: false },
        strategyResponse: { kind: "none-selected", strategyId: "", strategyLabel: "", childOwnWords: "" }
      },
      professionalLayer: { observations: [] },
      professionalSettings: { strategies: DEFAULT_STRATEGIES.map(x => ({ ...x })) },
      ui: { step: 0, mode: "child" }
    };
  }

  function sanitizeStrategies(input) {
    if (!Array.isArray(input)) return DEFAULT_STRATEGIES.map(x => ({ ...x }));
    const seen = new Set();
    const result = input.slice(0, 30).map(item => {
      const label = text(item && item.label, 80);
      const id = text(item && item.id, 80);
      if (!id || !label || seen.has(id)) return null;
      seen.add(id);
      return { id, label, active: item.active !== false };
    }).filter(Boolean);
    return result.length ? result : DEFAULT_STRATEGIES.map(x => ({ ...x }));
  }

  function sanitizeSession(input) {
    const fresh = createSession();
    if (!input || typeof input !== "object") return fresh;
    const source = input.schemaVersion === 0 ? migrateV0(input) : input;
    const s = source.session || {};
    fresh.session.id = text(s.id, 120) || fresh.session.id;
    fresh.session.name = text(s.name, 100);
    fresh.session.createdAt = validIso(s.createdAt);
    fresh.session.updatedAt = validIso(s.updatedAt);
    const report = source.childReport || {};
    const emotion = report.emotionResponse || {};
    const validEmotionIds = new Set(EMOTIONS.map(x => x.id));
    const seenEmotions = new Set();
    fresh.childReport.emotionResponse.entries = (Array.isArray(emotion.entries) ? emotion.entries : []).slice(0, 20).map(entry => {
      const id = text(entry && entry.id, 80);
      const own = id.startsWith("other-");
      const label = text(entry && entry.label, 80);
      if ((!validEmotionIds.has(id) && !own) || !label || seenEmotions.has(id)) return null;
      seenEmotions.add(id);
      return { id, label, childOwnWords: own ? text(entry.childOwnWords || label, 80) : "" };
    }).filter(Boolean);
    fresh.childReport.emotionResponse.unknown = emotion.unknown === true;
    const entryIds = new Set(fresh.childReport.emotionResponse.entries.map(x => x.id));
    fresh.childReport.intensityResponses = (Array.isArray(report.intensityResponses) ? report.intensityResponses : []).map(item => {
      const emotionId = text(item && item.emotionId, 80);
      const value = Number(item && item.value);
      return entryIds.has(emotionId) && Number.isInteger(value) && value >= 1 && value <= 5
        ? { emotionId, value, scaleId: "neutral-1-5" } : null;
    }).filter(Boolean);
    const validRegions = new Map(BODY_REGIONS.map(x => [x.id, x.label]));
    fresh.childReport.bodyResponses = (Array.isArray(report.bodyResponses) ? report.bodyResponses : []).slice(0, 30).map(item => {
      const regionId = text(item && item.regionId, 80);
      if (!validRegions.has(regionId)) return null;
      return { id: text(item.id, 100) || uid("body"), regionId, accessibleRegionLabel: validRegions.get(regionId), sensationWords: text(item.sensationWords, 120) };
    }).filter(Boolean);
    const situation = report.situationResponse || {};
    fresh.childReport.situationResponse = { childWords: text(situation.childWords, 1200), skipped: situation.skipped === true };
    const strategy = report.strategyResponse || {};
    const kinds = new Set(["catalog", "other", "none", "unknown", "none-selected"]);
    fresh.childReport.strategyResponse = {
      kind: kinds.has(strategy.kind) ? strategy.kind : "none-selected",
      strategyId: text(strategy.strategyId, 80), strategyLabel: text(strategy.strategyLabel, 100), childOwnWords: text(strategy.childOwnWords, 120)
    };
    const layer = source.professionalLayer || {};
    fresh.professionalLayer.observations = (Array.isArray(layer.observations) ? layer.observations : []).slice(0, 20).map(item => {
      const value = text(item && item.text, 3000);
      return value ? { id: text(item.id, 100) || uid("obs"), text: value, createdAt: validIso(item.createdAt) } : null;
    }).filter(Boolean);
    fresh.professionalSettings.strategies = sanitizeStrategies(source.professionalSettings && source.professionalSettings.strategies);
    const ui = source.ui || {};
    fresh.ui.step = Number.isInteger(ui.step) ? Math.max(0, Math.min(6, ui.step)) : 0;
    fresh.ui.mode = ui.mode === "professional" ? "professional" : "child";
    return fresh;
  }

  function migrateV0(input) {
    const migrated = { ...input, schemaVersion: SCHEMA_VERSION };
    if (input.emotions && !input.childReport) {
      migrated.childReport = createSession().childReport;
      migrated.childReport.emotionResponse.entries = input.emotions;
    }
    return migrated;
  }

  function deriveMap(session) {
    const s = sanitizeSession(session);
    const byEmotion = new Map(s.childReport.intensityResponses.map(x => [x.emotionId, x.value]));
    return {
      emotions: s.childReport.emotionResponse.entries.map(x => ({ label: x.label, intensity: byEmotion.get(x.id) || null })),
      unknownEmotion: s.childReport.emotionResponse.unknown,
      body: s.childReport.bodyResponses.map(x => ({ region: x.accessibleRegionLabel, words: x.sensationWords })),
      situation: s.childReport.situationResponse.childWords,
      situationSkipped: s.childReport.situationResponse.skipped,
      strategy: { ...s.childReport.strategyResponse }
    };
  }

  function sanitizeLibrary(raw) {
    let parsed = raw;
    if (typeof raw === "string") {
      try { parsed = JSON.parse(raw); } catch (_) { return { schemaVersion: SCHEMA_VERSION, sessions: [] }; }
    }
    const source = parsed && Array.isArray(parsed.sessions) ? parsed.sessions : [];
    const seen = new Set();
    const sessions = source.map(sanitizeSession).filter(item => {
      if (!item.session.name || seen.has(item.session.id)) return false;
      seen.add(item.session.id); return true;
    }).slice(0, 200);
    return { schemaVersion: SCHEMA_VERSION, sessions };
  }

  function saveToLibrary(library, session, chosenName) {
    const safe = sanitizeLibrary(library);
    const item = sanitizeSession(session);
    const name = text(chosenName, 100);
    if (!name) throw new Error("SESSION_NAME_REQUIRED");
    item.session.name = name;
    item.session.updatedAt = isoNow();
    const index = safe.sessions.findIndex(x => x.session.id === item.session.id);
    if (index >= 0) safe.sessions[index] = item; else safe.sessions.push(item);
    return { library: safe, session: item };
  }

  function deleteFromLibrary(library, id) {
    const safe = sanitizeLibrary(library);
    safe.sessions = safe.sessions.filter(x => x.session.id !== id);
    return safe;
  }

  return { SCHEMA_VERSION, STORAGE_KEY, EMOTIONS, BODY_REGIONS, DEFAULT_STRATEGIES, createSession, sanitizeSession, sanitizeLibrary, saveToLibrary, deleteFromLibrary, deriveMap, uid };
});
