(function () {
  "use strict";
  const D = window.EmotiKidsDomain;
  const app = document.getElementById("app");
  const toast = document.getElementById("toast");
  let current = D.createSession();
  let library = loadLibrary();
  let route = "home";
  let saveOpen = false;

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>'"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[c]));
  }
  function loadLibrary() {
    try { return D.sanitizeLibrary(localStorage.getItem(D.STORAGE_KEY)); }
    catch (_) { return D.sanitizeLibrary(null); }
  }
  function persistLibrary() {
    try { localStorage.setItem(D.STORAGE_KEY, JSON.stringify(library)); return true; }
    catch (_) { notify("No se pudo guardar en este navegador."); return false; }
  }
  function notify(message) {
    toast.textContent = message; toast.hidden = false;
    clearTimeout(notify.timer); notify.timer = setTimeout(() => { toast.hidden = true; }, 2800);
  }
  function focusMain() { requestAnimationFrame(() => document.getElementById("main").focus()); }
  function render() {
    if (route === "home") app.innerHTML = homeView();
    else if (route === "professional") app.innerHTML = professionalView();
    else if (route === "note") app.innerHTML = noteView();
    else app.innerHTML = childView();
    document.title = route === "home" ? "EmotiKids" : `${headingForRoute()} · EmotiKids`;
  }
  function headingForRoute() {
    if (route === "professional") return "Área profesional";
    if (route === "note") return "Observación profesional";
    return ["Cómo te sientes", "Intensidad", "Cuerpo", "Situación", "Estrategia", "Mapa emocional"][current.ui.step] || "EmotiKids";
  }
  function homeView() {
    return `<section class="hero" aria-labelledby="welcome-title">
      <p class="eyebrow">Exploración emocional acompañada</p>
      <h1 id="welcome-title">Un espacio para contar lo que notas</h1>
      <p class="lead">Puedes elegir, señalar y usar tus propias palabras. No hay respuestas correctas o incorrectas.</p>
      <div class="hero-actions"><button class="primary" data-action="new-session">Comenzar un recorrido</button><button class="ghost" data-action="professional">Abrir biblioteca</button></div>
    </section>
    <section class="privacy-card" aria-label="Privacidad"><span aria-hidden="true">⌂</span><div><strong>Se queda en este dispositivo</strong><p>Solo se guarda cuando la persona profesional lo elige. No hay cuenta, nube ni solicitudes externas. En equipos compartidos, otras personas con acceso a este navegador podrían ver la biblioteca.</p></div></section>`;
  }
  function progress(step) {
    const shown = step + 1;
    return `<div class="progress" aria-label="Paso ${shown} de 6"><span>Paso ${shown} de 6</span><div class="progress-track" aria-hidden="true"><span style="width:${shown / 6 * 100}%"></span></div></div>`;
  }
  function shell(title, helper, content, options) {
    const back = current.ui.step > 0 ? `<button class="ghost" data-action="back">Atrás</button>` : `<button class="ghost" data-action="home">Salir</button>`;
    const next = options && options.map ? "" : `<div class="right"><button class="primary" data-action="next">Continuar</button></div>`;
    return `<section class="screen" aria-labelledby="screen-title">${progress(current.ui.step)}<h1 id="screen-title">${title}</h1><p class="helper">${helper}</p>${content}${options && options.map ? "" : `<div class="step-actions">${back}${next}</div>`}</section>`;
  }
  function childView() {
    const step = current.ui.step;
    if (step === 0) return emotionView();
    if (step === 1) return intensityView();
    if (step === 2) return bodyView();
    if (step === 3) return situationView();
    if (step === 4) return strategyView();
    return mapView();
  }
  function emotionView() {
    const entries = current.childReport.emotionResponse.entries;
    const ids = new Set(entries.map(x => x.id));
    const cards = D.EMOTIONS.map(item => `<button class="choice" aria-pressed="${ids.has(item.id)}" data-action="toggle-emotion" data-id="${item.id}"><span class="symbol" aria-hidden="true">${item.symbol}</span>${item.label}</button>`).join("");
    const own = entries.find(x => x.id.startsWith("other-"));
    return shell("¿Cómo te sientes ahora?", "Puedes elegir más de una. También puedes decir “No sé” junto con otras emociones.",
      `<div class="choices">${cards}<button class="choice wide" aria-pressed="${current.childReport.emotionResponse.unknown}" data-action="toggle-unknown"><span class="symbol" aria-hidden="true">?</span>No sé cómo me siento</button></div>
      <div class="field"><label for="other-emotion">Otra emoción, con tus palabras (opcional)</label><input id="other-emotion" maxlength="80" value="${escapeHtml(own ? own.childOwnWords : "")}" placeholder="Escribe una palabra"></div>`);
  }
  function intensityView() {
    const entries = current.childReport.emotionResponse.entries;
    let content = "";
    if (!entries.length) content = `<p class="notice">No elegiste una emoción concreta. Está bien: puedes continuar.</p>`;
    else content = `<div class="intensity-list">${entries.map(entry => {
      const selected = current.childReport.intensityResponses.find(x => x.emotionId === entry.id);
      return `<fieldset class="intensity-card"><legend class="legend">${escapeHtml(entry.label)}</legend><div class="scale">${[1,2,3,4,5].map(n => `<button type="button" aria-pressed="${selected && selected.value === n ? "true" : "false"}" data-action="intensity" data-id="${escapeHtml(entry.id)}" data-value="${n}"><span>${n}</span><span class="dots" aria-hidden="true">${"○".repeat(n)}</span></button>`).join("")}</div></fieldset>`;
    }).join("")}</div>`;
    return shell("¿Qué intensidad tiene para ti?", "Elige un número del 1 al 5 para cada emoción. Ningún número es mejor o peor.", content);
  }
  function figure(label, back) {
    const selected = new Set(current.childReport.bodyResponses.map(x => x.regionId));
    const marks = [{id:"cabeza",x:50,y:18},{id:"cara",x:50,y:23},{id:"garganta",x:50,y:30},{id:"pecho",x:50,y:41},{id:"vientre",x:50,y:53},{id:"espalda",x:50,y:42},{id:"brazos",x:25,y:48},{id:"manos",x:13,y:65},{id:"piernas",x:39,y:75},{id:"pies",x:37,y:94}].filter(x => selected.has(x.id) && ((back && x.id === "espalda") || (!back && x.id !== "espalda")));
    return `<div class="figure"><strong>${label}</strong><svg viewBox="0 0 100 110" role="img" aria-label="Silueta ${label.toLowerCase()} con ${marks.length} marcas"><circle cx="50" cy="15" r="10"/><path d="M38 28 Q50 24 62 28 L68 59 L60 64 L61 103 L49 103 L47 66 L43 103 L31 103 L40 63 L32 58 Z"/>${marks.map(m => `<circle cx="${m.x}" cy="${m.y}" r="4" fill="#5651a8" stroke="#fff"><title>Marca en ${m.id}</title></circle>`).join("")}</svg></div>`;
  }
  function bodyView() {
    const selected = new Set(current.childReport.bodyResponses.map(x => x.regionId));
    const list = D.BODY_REGIONS.map(region => `<button aria-pressed="${selected.has(region.id)}" data-action="toggle-region" data-id="${region.id}">${region.label}</button>`).join("");
    const marks = current.childReport.bodyResponses.map(mark => `<li><strong>${escapeHtml(mark.accessibleRegionLabel)}</strong><label><span class="visually-hidden">Palabras para ${escapeHtml(mark.accessibleRegionLabel)}</span><input maxlength="120" data-body-words="${mark.id}" value="${escapeHtml(mark.sensationWords)}" placeholder="¿Cómo se siente? (opcional)"></label><button class="ghost compact" data-action="remove-region" data-id="${mark.regionId}" aria-label="Quitar ${escapeHtml(mark.accessibleRegionLabel)}">Quitar</button></li>`).join("");
    return shell("¿Notas algo en tu cuerpo?", "Puedes marcar varias zonas y decir cómo se sienten. Una marca solo muestra el lugar que señalaste.",
      `<div class="body-layout"><div class="silhouettes">${figure("Frente",false)}${figure("Espalda",true)}</div><div><fieldset><legend class="legend">Elige zonas con esta lista</legend><p class="helper">La lista guarda exactamente lo mismo que las marcas de la silueta.</p><div class="region-list">${list}</div></fieldset><ul class="body-marks" aria-label="Zonas marcadas">${marks || "<li>No hay zonas marcadas.</li>"}</ul></div></div>`);
  }
  function situationView() {
    const response = current.childReport.situationResponse;
    return shell("¿Qué estaba pasando?", "Puedes contarlo con tus palabras, pedir que la persona profesional lo escriba tal como lo dices o preferir no responder.",
      `<div class="field"><label for="situation">Tus palabras</label><textarea id="situation" maxlength="1200" placeholder="Escribe aquí...">${escapeHtml(response.childWords)}</textarea></div><button class="ghost" aria-pressed="${response.skipped}" data-action="skip-situation">Prefiero no responder</button>`);
  }
  function strategyView() {
    const response = current.childReport.strategyResponse;
    const strategies = current.professionalSettings.strategies.filter(x => x.active);
    const options = strategies.map(item => `<button class="choice" aria-pressed="${response.kind === "catalog" && response.strategyId === item.id}" data-action="strategy" data-kind="catalog" data-id="${item.id}" data-label="${escapeHtml(item.label)}">${escapeHtml(item.label)}</button>`).join("");
    return shell("¿Qué eliges hacer ahora?", "Puedes elegir algo si quieres. Las opciones no están ordenadas de mejor a peor.",
      `<div class="choices">${options}<button class="choice" aria-pressed="${response.kind === "none"}" data-action="strategy" data-kind="none">Ninguna</button><button class="choice" aria-pressed="${response.kind === "unknown"}" data-action="strategy" data-kind="unknown">No sé</button></div>
      <div class="field"><label for="other-strategy">Otra, con tus palabras (opcional)</label><input id="other-strategy" maxlength="120" value="${escapeHtml(response.kind === "other" ? response.childOwnWords : "")}" placeholder="Escribe lo que eliges"></div>`);
  }
  function strategyText(value) {
    if (value.kind === "catalog") return value.strategyLabel;
    if (value.kind === "other") return value.childOwnWords;
    if (value.kind === "none") return "Ninguna";
    if (value.kind === "unknown") return "No sé";
    return "Sin respuesta";
  }
  function mapView() {
    const map = D.deriveMap(current);
    const emotions = [...map.emotions.map(x => `<li>${escapeHtml(x.label)}${x.intensity ? ` · intensidad ${x.intensity} de 5` : " · sin intensidad elegida"}</li>`), ...(map.unknownEmotion ? ["<li>No sé cómo me siento</li>"] : [])].join("") || "<li>Sin respuesta</li>";
    const body = map.body.map(x => `<li>${escapeHtml(x.region)}${x.words ? ` · “${escapeHtml(x.words)}”` : ""}</li>`).join("") || "<li>Sin zonas marcadas</li>";
    const save = saveOpen ? `<section class="map-card" aria-labelledby="save-title"><h2 id="save-title">Guardar en la biblioteca</h2><div class="field"><label for="session-name">Nombre elegido por la persona profesional</label><input id="session-name" maxlength="100" value="${escapeHtml(current.session.name)}" required></div><div class="actions"><button class="primary" data-action="confirm-save">Guardar</button><button class="ghost" data-action="cancel-save">Cancelar</button></div></section>` : "";
    return shell("Tu mapa emocional", "Este mapa solo muestra lo que elegiste y dijiste. No explica por qué ocurrió ni qué significa.",
      `<div class="map-grid"><section class="map-card"><h2>Emociones e intensidad</h2><ul>${emotions}</ul></section><section class="map-card"><h2>Lo que notaste en tu cuerpo</h2><ul>${body}</ul></section><section class="map-card"><h2>Lo que estaba pasando</h2><p>${map.situation ? `“${escapeHtml(map.situation)}”` : map.situationSkipped ? "Prefiero no responder" : "Sin respuesta"}</p></section><section class="map-card"><h2>Lo que elegiste hacer</h2><p>${escapeHtml(strategyText(map.strategy))}</p></section></div>${save}<div class="step-actions"><button class="ghost" data-action="back">Cambiar algo</button><div class="right"><button class="secondary" data-action="open-save">Guardar sesión</button><button class="primary" data-action="finish-child">Terminar recorrido infantil</button></div></div>`, { map: true });
  }
  function libraryHtml() {
    if (!library.sessions.length) return `<p class="helper">Todavía no hay sesiones guardadas.</p>`;
    return `<ul class="library-list">${[...library.sessions].sort((a,b) => b.session.updatedAt.localeCompare(a.session.updatedAt)).map(item => `<li class="library-item"><div><h3>${escapeHtml(item.session.name)}</h3><p>Actualizada: ${new Date(item.session.updatedAt).toLocaleString("es-MX")}</p></div><div class="item-actions"><button class="secondary compact" data-action="open-session" data-id="${escapeHtml(item.session.id)}">Reabrir</button><button class="danger compact" data-action="delete-session" data-id="${escapeHtml(item.session.id)}" data-name="${escapeHtml(item.session.name)}">Borrar</button></div></li>`).join("")}</ul>`;
  }
  function professionalView() {
    const settings = current.professionalSettings.strategies;
    return `<section class="screen" aria-labelledby="pro-title"><p class="eyebrow">Capa separada</p><h1 id="pro-title">Área profesional</h1><p class="pro-banner">Esta separación visual no es autenticación. Protege la atribución durante el recorrido, pero no impide el acceso de otras personas que usen el navegador.</p>
      <section class="library"><h2>Biblioteca local</h2><button class="primary" data-action="new-session">Nueva sesión</button>${libraryHtml()}</section>
      <section class="library" aria-labelledby="strategies-title"><h2 id="strategies-title">Catálogo para esta sesión</h2><p class="helper">Activa, ajusta o agrega opciones antes del recorrido. El orden no indica preferencia ni eficacia.</p><ul class="strategy-settings">${settings.map((x,i) => `<li><input type="checkbox" data-strategy-active="${i}" ${x.active ? "checked" : ""} aria-label="Mostrar ${escapeHtml(x.label)}"><input type="text" maxlength="80" data-strategy-label="${i}" value="${escapeHtml(x.label)}" aria-label="Texto de estrategia ${i+1}"><button class="ghost compact" data-action="remove-strategy" data-index="${i}">Quitar</button></li>`).join("")}</ul><button class="ghost" data-action="add-strategy">Agregar opción</button></section>
      <div class="step-actions"><button class="ghost" data-action="home">Volver al inicio</button><button class="primary" data-action="start-configured">Iniciar recorrido con este catálogo</button></div></section>`;
  }
  function noteView() {
    const latest = current.professionalLayer.observations[current.professionalLayer.observations.length - 1];
    return `<section class="screen" aria-labelledby="note-title"><p class="eyebrow">Solo área profesional</p><h1 id="note-title">Observación profesional</h1><p class="pro-banner">Esta nota se guarda separada de las palabras infantiles y nunca aparece en su mapa.</p><div class="field"><label for="professional-note">Nota libre</label><textarea id="professional-note" maxlength="3000" placeholder="Observación de la persona profesional">${escapeHtml(latest ? latest.text : "")}</textarea></div><p class="helper">Fecha: ${new Date().toLocaleDateString("es-MX")}</p><div class="step-actions"><button class="ghost" data-action="map">Volver al mapa</button><div class="right"><button class="secondary" data-action="save-note">Guardar nota en la sesión</button><button class="primary" data-action="professional">Ir a la biblioteca</button></div></div></section>`;
  }

  function syncFields(target) {
    if (target.id === "other-emotion") {
      current.childReport.emotionResponse.entries = current.childReport.emotionResponse.entries.filter(x => !x.id.startsWith("other-"));
      const value = target.value.trim(); if (value) current.childReport.emotionResponse.entries.push({ id: "other-custom", label: value, childOwnWords: value });
    } else if (target.id === "situation") {
      current.childReport.situationResponse.childWords = target.value; if (target.value.trim()) current.childReport.situationResponse.skipped = false;
    } else if (target.id === "other-strategy") {
      const value = target.value.trim(); if (value) current.childReport.strategyResponse = { kind: "other", strategyId: "", strategyLabel: "", childOwnWords: value };
      else if (current.childReport.strategyResponse.kind === "other") current.childReport.strategyResponse = { kind: "none-selected", strategyId: "", strategyLabel: "", childOwnWords: "" };
    } else if (target.dataset.bodyWords) {
      const mark = current.childReport.bodyResponses.find(x => x.id === target.dataset.bodyWords); if (mark) mark.sensationWords = target.value;
    } else if (target.dataset.strategyLabel !== undefined) {
      current.professionalSettings.strategies[Number(target.dataset.strategyLabel)].label = target.value.slice(0,80);
    }
  }
  app.addEventListener("input", event => syncFields(event.target));
  app.addEventListener("change", event => {
    syncFields(event.target);
    if (event.target.dataset.strategyActive !== undefined) current.professionalSettings.strategies[Number(event.target.dataset.strategyActive)].active = event.target.checked;
  });
  app.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]"); if (!button) return;
    const action = button.dataset.action;
    if (action === "home") { route = "home"; saveOpen = false; render(); focusMain(); }
    else if (action === "professional") { route = "professional"; render(); focusMain(); }
    else if (action === "new-session") { const settings = current.professionalSettings.strategies.map(x => ({...x})); current = D.createSession(); current.professionalSettings.strategies = settings; route = "child"; render(); focusMain(); }
    else if (action === "start-configured") { current.ui.step = 0; route = "child"; render(); focusMain(); }
    else if (action === "toggle-emotion") {
      const item = D.EMOTIONS.find(x => x.id === button.dataset.id); const entries = current.childReport.emotionResponse.entries; const i = entries.findIndex(x => x.id === item.id);
      if (i >= 0) { entries.splice(i,1); current.childReport.intensityResponses = current.childReport.intensityResponses.filter(x => x.emotionId !== item.id); } else entries.push({ id:item.id,label:item.label,childOwnWords:"" }); render();
    } else if (action === "toggle-unknown") { current.childReport.emotionResponse.unknown = !current.childReport.emotionResponse.unknown; render(); }
    else if (action === "intensity") { current.childReport.intensityResponses = current.childReport.intensityResponses.filter(x => x.emotionId !== button.dataset.id); current.childReport.intensityResponses.push({emotionId:button.dataset.id,value:Number(button.dataset.value),scaleId:"neutral-1-5"}); render(); }
    else if (action === "toggle-region") { toggleRegion(button.dataset.id); render(); }
    else if (action === "remove-region") { current.childReport.bodyResponses = current.childReport.bodyResponses.filter(x => x.regionId !== button.dataset.id); render(); }
    else if (action === "skip-situation") { current.childReport.situationResponse.skipped = !current.childReport.situationResponse.skipped; if (current.childReport.situationResponse.skipped) current.childReport.situationResponse.childWords = ""; render(); }
    else if (action === "strategy") { const kind=button.dataset.kind; current.childReport.strategyResponse={kind,strategyId:button.dataset.id||"",strategyLabel:button.dataset.label||"",childOwnWords:""}; render(); }
    else if (action === "next") { if (current.ui.step < 5) current.ui.step++; route="child"; render(); focusMain(); }
    else if (action === "back") { if (current.ui.step > 0) current.ui.step--; render(); focusMain(); }
    else if (action === "map") { current.ui.step=5; route="child"; render(); focusMain(); }
    else if (action === "open-save") { saveOpen=true; render(); requestAnimationFrame(()=>{ const field=document.getElementById("session-name"); if(field) field.focus(); }); }
    else if (action === "cancel-save") { saveOpen=false; render(); }
    else if (action === "confirm-save") { saveSession(); }
    else if (action === "finish-child") { route="note"; render(); focusMain(); }
    else if (action === "save-note") { saveNote(); }
    else if (action === "open-session") { const found=library.sessions.find(x=>x.session.id===button.dataset.id); if(found){current=D.sanitizeSession(found);current.ui.step=5;route="child";render();focusMain();} }
    else if (action === "delete-session") { if (window.confirm(`¿Borrar “${button.dataset.name}” de este navegador? Esta acción no se puede deshacer.`)){library=D.deleteFromLibrary(library,button.dataset.id);persistLibrary();render();notify("Sesión borrada.");} }
    else if (action === "add-strategy") { current.professionalSettings.strategies.push({id:D.uid("strategy"),label:"Nueva opción",active:true});render(); }
    else if (action === "remove-strategy") { current.professionalSettings.strategies.splice(Number(button.dataset.index),1);render(); }
  });
  document.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");
    if (!button || app.contains(button)) return;
    if (button.dataset.action === "home") { route="home";render();focusMain(); }
    if (button.dataset.action === "professional") { route="professional";render();focusMain(); }
  });
  function toggleRegion(id) {
    const region=D.BODY_REGIONS.find(x=>x.id===id); const i=current.childReport.bodyResponses.findIndex(x=>x.regionId===id);
    if(i>=0) current.childReport.bodyResponses.splice(i,1); else current.childReport.bodyResponses.push({id:D.uid("body"),regionId:id,accessibleRegionLabel:region.label,sensationWords:""});
  }
  function saveSession() {
    const input=document.getElementById("session-name");
    try { const result=D.saveToLibrary(library,current,input.value); library=result.library;current=result.session;if(persistLibrary()){saveOpen=false;render();notify("Sesión guardada en este navegador.");} }
    catch(_){input.setCustomValidity("Escribe un nombre para guardar la sesión.");input.reportValidity();input.addEventListener("input",()=>input.setCustomValidity(""),{once:true});}
  }
  function saveNote() {
    const value=document.getElementById("professional-note").value.trim(); const observations=current.professionalLayer.observations;
    if(value){ if(observations.length) observations[observations.length-1]={...observations[observations.length-1],text:value,createdAt:new Date().toISOString()}; else observations.push({id:D.uid("obs"),text:value,createdAt:new Date().toISOString()}); }
    else current.professionalLayer.observations=[];
    const existing=library.sessions.some(x=>x.session.id===current.session.id);
    if(existing&&current.session.name){const result=D.saveToLibrary(library,current,current.session.name);library=result.library;current=result.session;persistLibrary();}
    notify(existing?"Nota profesional guardada por separado.":"Nota añadida. Guarda la sesión desde el mapa para conservarla.");
  }
  render();
})();
