"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const D = require("../domain.js");

test("estado inicial separa capas y no preselecciona estrategia", () => {
  const s = D.createSession();
  assert.equal(s.schemaVersion, 1);
  assert.notEqual(s.childReport, s.professionalLayer);
  assert.deepEqual(s.childReport.emotionResponse.entries, []);
  assert.equal(s.childReport.strategyResponse.kind, "none-selected");
  assert.equal(s.professionalLayer.observations.length, 0);
});

test("saneamiento conserva varias emociones y No sé coexistente", () => {
  const s = D.createSession();
  s.childReport.emotionResponse = { unknown: true, entries: [
    { id: "alegria", label: "Alegría" }, { id: "miedo", label: "Miedo" }
  ]};
  const safe = D.sanitizeSession(s);
  assert.deepEqual(safe.childReport.emotionResponse.entries.map(x => x.id), ["alegria", "miedo"]);
  assert.equal(safe.childReport.emotionResponse.unknown, true);
});

test("saneamiento descarta tipos, intensidades y referencias corruptas", () => {
  const s = D.createSession();
  s.childReport.emotionResponse.entries = [{ id: "alegria", label: "Alegría" }, { id: "fake", label: "Inventada" }];
  s.childReport.intensityResponses = [{ emotionId: "alegria", value: 5 }, { emotionId: "fake", value: 3 }, { emotionId: "alegria", value: 99 }];
  s.childReport.bodyResponses = [{ id: "x", regionId: "pecho", sensationWords: "apretado", meaning: "ansiedad" }, { regionId: "inventada" }];
  s.professionalLayer.observations = [{ text: 4 }, { text: "Nota separada" }];
  const safe = D.sanitizeSession(s);
  assert.equal(safe.childReport.emotionResponse.entries.length, 1);
  assert.deepEqual(safe.childReport.intensityResponses, [{ emotionId: "alegria", value: 5, scaleId: "neutral-1-5" }]);
  assert.equal(safe.childReport.bodyResponses.length, 1);
  assert.equal("meaning" in safe.childReport.bodyResponses[0], false);
  assert.equal(safe.professionalLayer.observations.length, 1);
  assert.equal("observations" in safe.childReport, false);
});

test("mapa derivado es descriptivo y no incluye capa profesional", () => {
  const s = D.createSession();
  s.childReport.emotionResponse = { unknown: true, entries: [{ id: "enojo", label: "Enojo", childOwnWords: "" }] };
  s.childReport.intensityResponses = [{ emotionId: "enojo", value: 4, scaleId: "neutral-1-5" }];
  s.childReport.bodyResponses = [{ id: "b1", regionId: "manos", accessibleRegionLabel: "Manos", sensationWords: "calientes" }];
  s.childReport.situationResponse.childWords = "Durante el juego";
  s.professionalLayer.observations.push({ id: "o1", text: "Texto profesional", createdAt: new Date().toISOString() });
  const map = D.deriveMap(s);
  const json = JSON.stringify(map);
  assert.deepEqual(map.emotions, [{ label: "Enojo", intensity: 4 }]);
  assert.equal(map.unknownEmotion, true);
  assert.match(json, /calientes/);
  assert.doesNotMatch(json, /Texto profesional|diagnóstico|significa|recomend/iu);
});

test("guardar actualiza por ID estable sin duplicar y borrar aísla sesiones", () => {
  const a = D.createSession();
  const b = D.createSession();
  let result = D.saveToLibrary(null, a, "Sesión A");
  const stableId = result.session.session.id;
  result.session.childReport.situationResponse.childWords = "Cambio";
  result = D.saveToLibrary(result.library, result.session, "Sesión A actualizada");
  assert.equal(result.library.sessions.length, 1);
  assert.equal(result.library.sessions[0].session.id, stableId);
  result = D.saveToLibrary(result.library, b, "Sesión B");
  assert.equal(result.library.sessions.length, 2);
  const afterDelete = D.deleteFromLibrary(result.library, stableId);
  assert.equal(afterDelete.sessions.length, 1);
  assert.equal(afterDelete.sessions[0].session.id, b.session.id);
});

test("biblioteca falla segura ante corrupción y migra esquema 0 acotadamente", () => {
  assert.deepEqual(D.sanitizeLibrary("{not json"), { schemaVersion: 1, sessions: [] });
  const migrated = D.sanitizeSession({ schemaVersion: 0, emotions: [{ id: "calma", label: "Calma" }], session: { id: "legacy", name: "Anterior" } });
  assert.equal(migrated.schemaVersion, 1);
  assert.equal(migrated.childReport.emotionResponse.entries[0].id, "calma");
});

test("clave de almacenamiento es exclusiva", () => {
  assert.match(D.STORAGE_KEY, /emotikids/i);
  assert.ok(D.STORAGE_KEY.length > 12);
});
