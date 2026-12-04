"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
const read = name => fs.readFileSync(path.join(root, name), "utf8");

test("HTML no carga recursos externos ni contiene formularios de exportación", () => {
  const html = read("index.html");
  assert.doesNotMatch(html, /(?:src|href)=["']https?:\/\//i);
  assert.doesNotMatch(html, /<form[^>]+action=/i);
  assert.doesNotMatch(html, /imprimir|exportar/i);
});

test("JavaScript de producción no usa red, telemetría ni consola", () => {
  const source = read("app.js") + read("domain.js");
  assert.doesNotMatch(source, /\b(?:fetch|XMLHttpRequest|WebSocket|sendBeacon)\s*\(/);
  assert.doesNotMatch(source, /console\.(?:log|error|warn)/);
  assert.doesNotMatch(source, /https?:\/\//i);
});

test("base accesible incluye salto, foco, targets y movimiento reducido", () => {
  const html = read("index.html");
  const css = read("styles.css");
  assert.match(html, /class="skip-link"/);
  assert.match(html, /lang="es"/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /min-height:44px/);
  assert.match(css, /prefers-reduced-motion/);
});

test("la primera estrategia configurable usa el índice cero correctamente", () => {
  const source = read("app.js");
  assert.match(source, /dataset\.strategyLabel !== undefined/);
  assert.match(source, /dataset\.strategyActive !== undefined/);
  assert.doesNotMatch(source, /if \(event\.target\.dataset\.strategyActive\)/);
});
