"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const D = require("../domain.js");

test("flujo integrado: varias emociones, cuerpo, situación y estrategia", () => {
  const s = D.createSession();
  s.childReport.emotionResponse.entries.push(
    { id: "alegria", label: "Alegría", childOwnWords: "" },
    { id: "miedo", label: "Miedo", childOwnWords: "" }
  );
  s.childReport.intensityResponses.push(
    { emotionId: "alegria", value: 5, scaleId: "neutral-1-5" },
    { emotionId: "miedo", value: 2, scaleId: "neutral-1-5" }
  );
  s.childReport.bodyResponses.push(
    { id: "one", regionId: "pecho", accessibleRegionLabel: "Pecho", sensationWords: "rápido" },
    { id: "two", regionId: "manos", accessibleRegionLabel: "Manos", sensationWords: "frías" }
  );
  s.childReport.situationResponse.childWords = "Iba a entrar al salón";
  s.childReport.strategyResponse = { kind: "catalog", strategyId: "hablar", strategyLabel: "Hablar con alguien", childOwnWords: "" };
  const saved = D.saveToLibrary(null, s, "Primera sesión");
  const reopened = D.sanitizeSession(JSON.parse(JSON.stringify(saved.library.sessions[0])));
  const map = D.deriveMap(reopened);
  assert.equal(map.emotions.length, 2);
  assert.equal(map.body.length, 2);
  assert.equal(map.strategy.strategyLabel, "Hablar con alguien");
  assert.equal(reopened.session.id, s.session.id);
});

test("flujo No sé puede completarse sin emoción ni intensidad", () => {
  const s = D.createSession();
  s.childReport.emotionResponse.unknown = true;
  s.childReport.strategyResponse = { kind: "unknown", strategyId: "", strategyLabel: "", childOwnWords: "" };
  const map = D.deriveMap(s);
  assert.equal(map.unknownEmotion, true);
  assert.deepEqual(map.emotions, []);
  assert.deepEqual(s.childReport.intensityResponses, []);
  assert.equal(map.strategy.kind, "unknown");
});

test("nota profesional no modifica respuestas infantiles", () => {
  const s = D.createSession();
  s.childReport.situationResponse.childWords = "Mis palabras";
  const before = JSON.stringify(s.childReport);
  s.professionalLayer.observations.push({ id: "obs", text: "Nota", createdAt: new Date().toISOString() });
  assert.equal(JSON.stringify(s.childReport), before);
  assert.equal(JSON.stringify(D.deriveMap(s)).includes("Nota"), false);
});

test("no hay regla que exija reducir intensidad", () => {
  const s = D.createSession();
  s.childReport.emotionResponse.entries = [{ id: "enojo", label: "Enojo", childOwnWords: "" }];
  s.childReport.intensityResponses = [{ emotionId: "enojo", value: 5, scaleId: "neutral-1-5" }];
  const safe = D.sanitizeSession(s);
  assert.equal(safe.childReport.intensityResponses[0].value, 5);
  assert.equal("finalIntensity" in safe.childReport, false);
});
