# EmotiKids — especificación funcional y de arquitectura

**Estado:** decisiones mínimas aprobadas e implementación V1 local completada; los inventarios y límites marcados como desconocidos siguen pendientes de validación  
**Alcance de este documento:** primera herramienta de dos; la segunda herramienta no se define aquí.  
**Propósito:** convertir el flujo confirmado de exploración emocional en una herramienta local, accesible, descriptiva y no diagnóstica, sin atribuir significados que la niña o el niño no haya expresado.

## 1. Convenciones de evidencia

Para evitar presentar decisiones de producto como protocolo clínico validado, cada elemento usa una de estas etiquetas:

- **[Confirmado]**: requisito proporcionado para EmotiKids.
- **[Recomendación]**: decisión de producto reversible, derivada de los límites confirmados, de la metodología de diseño centrado en la niñez o del estándar técnico observable de GenoKids.
- **[Desconocido]**: requiere una fuente clínica, investigación o decisión de Gabo antes de considerarse definido.

La fuente canónica `genokids-definitiva` se usa únicamente como referencia de calidad para privacidad local, accesibilidad, separación de capas, validación y pruebas. No se copia su interfaz ni se supone que sus mecánicas terapéuticas aplican a EmotiKids.

## 2. Usuarios y contexto de uso

### 2.1 Usuarios

- **Niña o niño de 6 a 12 años [Confirmado]:** aporta sus propias elecciones y palabras durante una sesión acompañada.
- **Profesional facilitador [Confirmado]:** acompaña el flujo en una sesión profesional y registra observaciones en una capa distinta. La formación profesional específica requerida continúa **[Desconocida]**.
- **Madre, padre, cuidador o uso autónomo [Fuera del alcance de V1]:** la primera versión no se diseña para uso autónomo, escolar ni doméstico sin acompañamiento profesional.

### 2.2 Trabajo principal

- **[Confirmado]** Recorrer: emoción → intensidad → sensaciones corporales → situación → estrategia elegida → mapa emocional descriptivo.
- **[Confirmado]** Permitir “No sé cómo me siento”.
- **[Confirmado]** Permitir varias emociones.
- **[Confirmado]** Conservar las palabras del niño separadas de las observaciones profesionales.
- **[Confirmado]** Ejecutarse localmente, sin cuentas ni nube, en móvil y escritorio.

## 3. Límites clínicos y de seguridad

1. **No diagnóstico [Confirmado].** EmotiKids no diagnostica, no propone trastornos, no calcula riesgo, no puntúa salud mental y no sustituye evaluación profesional.
2. **Sin interpretación corporal automática [Confirmado].** Una zona marcada solo significa que la persona participante la señaló. El sistema no relaciona una zona con una emoción, causa, trauma, enfermedad o significado fijo.
3. **Estrategia elegida, no impuesta [Confirmado].** La herramienta registra la estrategia escogida por la niña o el niño; no prescribe una como “correcta”.
4. **Sin meta obligatoria de bajar intensidad [Confirmado].** No hay éxito/fracaso según cambie la intensidad. No se exige una medición posterior ni una reducción.
5. **Voz y observación separadas [Confirmado].** Una observación profesional nunca se presenta como cita o respuesta infantil.
6. **Resumen descriptivo [Confirmado].** El mapa final solo recompone respuestas explícitas y hechos de la sesión. No contiene inferencias clínicas.
7. **Derecho a no saber [Confirmado para emoción].** “No sé cómo me siento” es una respuesta válida y no un error.
8. **Omisión en otros pasos [Recomendación].** Ofrecer “No sé / Prefiero no responder” también en intensidad, cuerpo, situación y estrategia preservaría agencia, pero este alcance no fue confirmado.
9. **Crisis, revelaciones y salvaguarda [Desconocido].** No existe todavía un protocolo confirmado para riesgo inmediato, abuso, autolesión u otras revelaciones sensibles. La aplicación no debe afirmar que gestiona estas situaciones.
10. **Base clínica [Desconocido].** No están confirmados autoría primaria, procedimiento estandarizado, validez, límites culturales, contraindicaciones ni población clínica indicada.

## 4. Trazabilidad de las mecánicas

| Mecánica | Estado | Soporte y límite |
|---|---|---|
| Elegir o nombrar emoción | [Confirmado] | Catálogo visual inicial para 6–12 años, selección múltiple, opción “Otra” con palabra propia y “No sé cómo me siento”. El inventario concreto requiere revisión. |
| Elegir varias emociones | [Confirmado] | Debe conservar entradas independientes; no fusionarlas en una sola etiqueta. |
| Responder “No sé cómo me siento” | [Confirmado] | Respuesta válida; no debe obligar a elegir una emoción. |
| Registrar intensidad | [Confirmado] | Segundo paso. Cada emoción elegida usa su propia escala neutral de 1 a 5. |
| Señalar sensaciones corporales | [Confirmado] | Silueta neutral frontal y posterior, varias marcas y alternativa textual por zonas para la experiencia completa; no se atribuye significado automático. |
| Describir una situación | [Confirmado] | Cuarto paso. Debe conservarse como palabras del niño. |
| Elegir una estrategia | [Confirmado] | Catálogo inicial configurable por el profesional, sin selección predeterminada ni calificación; incluye “Otra”, “Ninguna” y “No sé”. |
| Construir mapa emocional descriptivo | [Confirmado] | Sexto paso. Solo muestra elecciones y palabras registradas. |
| Registrar observación profesional | [Confirmado] | Una nota libre separada al final del recorrido, con fecha, visible únicamente en modo profesional y sin modificar el mapa infantil. |
| Editar o volver atrás | [Recomendación] | Favorece agencia y corrección; no está explícitamente confirmado. |
| Guardar varias sesiones | [Confirmado] | Biblioteca persistente únicamente en el navegador actual, con guardado explícito, nombres elegidos por el profesional y borrado con confirmación. |
| Exportar, imprimir o compartir | [Desconocido] | No se infiere de “local”; podría aumentar exposición de datos. |
| Recomendar estrategias automáticamente | **Fuera de alcance** | Contradice “no imponer estrategias”. |
| Interpretar cuerpo o emociones | **Fuera de alcance** | Contradice los límites confirmados y el carácter no diagnóstico. |
| Medir éxito por reducción de intensidad | **Fuera de alcance** | Contradice el requisito confirmado. |

## 5. Modelo funcional del recorrido

### 5.1 Inicio de sesión

**[Recomendación]** Pantalla breve con:

- “Esta herramienta ayuda a describir lo que notas. No hay respuestas correctas o incorrectas.”
- Indicador persistente: “En este dispositivo · sin diagnóstico”.
- Acción “Comenzar”.
- Acceso profesional separado para revisar observaciones, sin mezclarlo con el recorrido infantil.

No se asume nombre, edad, diagnóstico, expediente o identificador de la persona. Cualquier metadato adicional queda **[Desconocido]**.

### 5.2 Emoción

**Objetivo confirmado:** registrar una o varias emociones o la respuesta “No sé cómo me siento”.

**Comportamiento propuesto [Recomendación]:**

- **[Confirmado]** Selección múltiple mediante un catálogo visual inicial adaptado a 6–12 años.
- **[Confirmado]** Acción de igual jerarquía “No sé cómo me siento”.
- **[Confirmado]** “No sé” puede coexistir con emociones concretas cuando la niña o el niño identifica solo una parte de lo que siente; no borra selecciones previas.
- **[Confirmado]** Opción “Otra” para registrar una palabra propia.
- **[Desconocido]** El inventario exacto de emociones, pictogramas y términos requiere revisión antes de implementarse como contenido definitivo.

### 5.3 Intensidad

**Objetivo confirmado:** registrar intensidad sin exigir que disminuya.

**Arquitectura confirmada:** cada emoción elegida recibe su propia intensidad para no mezclar experiencias distintas.

- **[Confirmado]** Escala neutral de 1 a 5 por emoción.
- **[Recomendación]** Representar cada nivel mediante número y círculos progresivos, sin usar rostros ni colores que sugieran valoración. Los anclajes verbales concretos siguen por validar.
- No mostrar verde/rojo, aprobado/desaprobado ni mensajes de logro por valores bajos.
- No pedir intensidad final de forma obligatoria.

### 5.4 Sensaciones corporales

**Objetivo confirmado:** registrar sensaciones corporales sin asignar significado a zonas.

**Comportamiento confirmado:**

- Silueta corporal neutral con vista frontal y posterior, acompañada por una lista textual accesible de zonas equivalentes.
- Permitir varias marcas para la experiencia completa, sin obligar a vincular cada marca con una emoción específica.
- Cada marca conserva la zona elegida y puede incluir palabras opcionales de la persona (“caliente”, “apretado” u otra descripción). El catálogo concreto de sensaciones continúa **[Desconocido]**.
- El almacenamiento conserva la elección literal; no incluye campos como `meaning`, `diagnosis`, `cause` ni una tabla zona→interpretación.
- La silueta y la lista son dos interfaces del mismo dato; ninguna es secundaria ni produce resultados diferentes.

### 5.5 Situación

**Objetivo confirmado:** registrar la situación relacionada.

**Comportamiento propuesto [Recomendación]:** texto libre o dictado por el facilitador con atribución explícita. No se estructura automáticamente en causa, culpable o evento traumático.

### 5.6 Estrategia elegida

**Objetivo confirmado:** registrar una estrategia elegida sin imponerla.

- **[Confirmado]** La aplicación ofrece un catálogo inicial que el profesional puede revisar, activar o ajustar antes del recorrido infantil.
- **[Confirmado]** La niña o el niño puede elegir una opción visible, aportar “Otra”, responder “Ninguna” o “No sé”.
- Presentación neutral, sin ordenar por “mejor”, sin selección predeterminada y sin afirmar eficacia.
- **[Desconocido]** El contenido exacto y las fuentes del catálogo inicial requieren revisión profesional antes de considerarse definitivos.
- Si se permite registrar qué ocurrió después, será descriptivo y opcional; no convierte la reducción de intensidad en objetivo. Esta medición posterior es **[Desconocido]**.

### 5.7 Mapa emocional descriptivo

**Objetivo confirmado:** mostrar un mapa descriptivo al terminar el flujo.

Debe incluir únicamente, con atribución visible:

- emociones elegidas o “No sé cómo me siento”;
- intensidad registrada con la escala tal como fue presentada;
- zonas y sensaciones señaladas, sin leyenda interpretativa;
- palabras sobre la situación;
- estrategia elegida;
- observaciones profesionales en un bloque separado, solo en vista profesional **[Recomendación de visibilidad]**.

No debe incluir: “esto significa…”, hipótesis diagnósticas, puntuaciones, alertas automáticas, personalidad inferida, causalidad inferida ni recomendaciones clínicas.

### 5.8 Revisión

**[Recomendación]** Permitir volver a cualquier paso antes de cerrar y mostrar qué cambió sin juzgarlo. Historial de cambios, cierre de sesión y reapertura son **[Desconocido]**.

## 6. Flujo de pantallas

La composición visual final es **[Desconocida]**. La siguiente es una arquitectura de navegación recomendada, no una copia de GenoKids:

1. **Bienvenida y privacidad [Recomendación]**
   - propósito breve, condición local y no diagnóstica;
   - comenzar o continuar solo si la persistencia se aprueba.
2. **¿Cómo te sientes? [Confirmado]**
   - catálogo visual inicial con selección múltiple;
   - “No sé cómo me siento”, compatible con selecciones concretas;
   - opción “Otra” para una palabra propia.
3. **¿Qué intensidad tiene? [Confirmado]**
   - una escala neutral de 1 a 5 por cada emoción elegida;
   - número y círculos progresivos [Recomendación visual];
   - sin colores o mensajes normativos.
4. **¿Qué notas en tu cuerpo? [Confirmado]**
   - silueta neutral frontal y posterior;
   - lista textual accesible de las mismas zonas;
   - varias marcas para la experiencia completa;
   - palabras opcionales para describir la sensación;
   - sin asociación emocional obligatoria ni interpretación.
5. **¿Qué estaba pasando? [Confirmado]**
   - respuesta literal;
   - opción de no responder [Recomendación].
6. **¿Qué estrategia eliges? [Confirmado]**
   - catálogo inicial configurable por el profesional;
   - opciones no jerarquizadas;
   - “Otra”, “Ninguna” y “No sé”;
   - ninguna selección predeterminada.
7. **Tu mapa emocional [Confirmado]**
   - resumen descriptivo;
   - revisar/cambiar [Recomendación];
   - terminar [Recomendación].
8. **Observación profesional [Confirmado]**
   - una nota de texto libre al final del recorrido;
   - fecha asociada;
   - visible únicamente en modo profesional;
   - nunca aparece en las pantallas infantiles ni modifica el mapa del niño.

**Navegación transversal [Recomendación]:** atrás, continuar, indicador textual de progreso y conservación temporal de respuestas al regresar. No bloquear el avance por una respuesta opcional.

## 7. Prompts neutrales

Los textos siguientes son propuestas de interfaz **[Recomendación]** y requieren validación por edad, cultura y lectura:

| Paso | Prompt neutral propuesto | Evitar |
|---|---|---|
| Emoción | “¿Cómo te sientes ahora?” / “Puedes elegir más de una o decir ‘No sé cómo me siento’.” | “¿Qué te pasa?”; forzar una sola etiqueta. |
| Intensidad | “¿Qué intensidad tiene esta emoción para ti?” | “¿Qué tan mal estás?”; “Vamos a bajarla”. |
| Cuerpo | “¿Notas algo en alguna parte de tu cuerpo? Puedes señalarlo y decir cómo se siente.” | “Si lo sientes en el pecho significa…” |
| Situación | “¿Qué estaba pasando cuando notaste esto?” | “¿Quién lo causó?”; asumir causalidad. |
| Estrategia | “¿Qué eliges hacer ahora, si quieres elegir algo?” | “Debes respirar”; “La mejor opción es…”. |
| Revisión | “Este mapa muestra lo que elegiste y dijiste. ¿Quieres cambiar algo?” | “Este resultado demuestra que…”. |
| Observación profesional | “Observación de la persona profesional” | Mezclarla con “La niña/el niño dijo…”. |

Reglas de redacción **[Confirmadas por los límites]:**

- no interpretar zonas, intensidad, orden, omisiones ni combinaciones;
- no elogiar una emoción o intensidad como más correcta;
- no prometer alivio;
- no diagnosticar ni sugerir causalidad.

## 8. Arquitectura del estado

### 8.1 Principio de capas

El estado se divide para que cada dato sea recuperable con su atribución y no pueda confundirse con interpretación profesional.

```text
EmotiKidsState
├── schemaVersion
├── session
│   ├── id                       [Recomendación técnica]
│   ├── createdAt / updatedAt    [Recomendación técnica]
│   └── status                   [Desconocido: borrador/cerrada]
├── childReport                  [Confirmado]
│   ├── emotionResponse
│   ├── intensityResponses
│   ├── bodyResponses
│   ├── situationResponse
│   └── strategyResponse
├── professionalLayer            [Confirmado]
│   └── observations[]
├── descriptiveMap               [Derivado; no fuente de verdad]
└── ui                           [Recomendación; estado de navegación]
```

### 8.2 Forma conceptual

```text
childReport.emotionResponse = {
  mode: "selected" | "unknown",
  entries: [{ id, label, childOwnWords? }],
  childWords?
}

childReport.intensityResponses = [{
  emotionId?,
  value?,
  scaleId?,
  childWords?
}]

childReport.bodyResponses = [{
  id,
  regionId?,
  accessibleRegionLabel?,
  coordinates?,
  sensationWords?,
  emotionIds?: []
}]

childReport.situationResponse = {
  childWords?,
  capturedBy: "child" | "facilitator-verbatim"?
}

childReport.strategyResponse = {
  strategyId?,
  strategyLabel?,
  childOwnWords?
}

professionalLayer.observations = [{
  id,
  text,
  createdAt?,
  authorLabel?
}]
```

Los signos `?` representan decisiones o datos opcionales todavía no confirmados, no campos obligatorios.

### 8.3 Invariantes funcionales

1. **[Confirmado]** `childReport` y `professionalLayer` nunca comparten el mismo campo de texto ni la misma etiqueta visual.
2. **[Confirmado]** El mapa descriptivo se deriva de `childReport` y, en vista profesional, puede mostrar `professionalLayer` como bloque separado; nunca reescribe respuestas fuente.
3. **[Confirmado]** `bodyResponses` no contiene significado inferido.
4. **[Confirmado]** Puede haber más de una entrada emocional.
5. **[Confirmado]** `emotionResponse.mode = unknown` permite completar el paso sin una emoción seleccionada.
6. **[Confirmado]** No existe validación que exija intensidad posterior menor a intensidad inicial.
7. **[Confirmado]** No existe estrategia seleccionada por defecto ni regla que la imponga según emoción/intensidad/cuerpo.
8. **[Recomendación]** Todo dato cargado desde almacenamiento se sanea contra el esquema; referencias inválidas se descartan de forma acotada sin inventar respuestas.
9. **[Recomendación]** La vista se genera desde el estado; el DOM o lienzo no es la fuente de verdad.
10. **[Recomendación]** `descriptiveMap` se recalcula y no persiste inferencias.

### 8.4 Decisiones de almacenamiento

- **Local, sin cuentas ni nube [Confirmado].** No se diseña backend, autenticación, telemetría remota, sincronización ni recursos externos que transmitan datos.
- **Biblioteca local [Confirmado].** La primera versión guarda múltiples sesiones únicamente en el navegador y dispositivo actuales. El guardado es explícito, cada registro usa un nombre elegido por el profesional y el borrado requiere confirmación.
- **Tecnología concreta [Recomendación].** Usar `localStorage` si las sesiones permanecen pequeñas y textuales; cambiar a IndexedDB solo si el volumen real lo exige. No habrá archivos automáticos ni sincronización.
- **[Recomendación]** Usar una clave exclusiva de EmotiKids y `schemaVersion` para migraciones controladas.
- **[Recomendación]** Fallar de forma segura ante datos corruptos y no mezclar sesiones.
- **Cifrado en reposo [Desconocido].** “Local” no equivale a cifrado; otros usuarios del dispositivo o perfiles del navegador podrían acceder.

## 9. Privacidad

### 9.1 Compromisos mínimos

- **[Confirmado]** Procesamiento en el dispositivo; sin cuenta ni nube.
- **[Recomendación]** Cero solicitudes de red durante el uso normal, verificadas en prueba automatizada.
- **[Recomendación]** Sin analítica, píxeles, fuentes remotas, CDN, seguimiento ni registro de consola con contenido infantil.
- **[Recomendación]** Minimización: no pedir nombre, fecha de nacimiento, escuela, diagnóstico o contacto salvo requisito posterior explícito.
- **[Recomendación]** Aviso visible y comprensible de dónde quedan los datos.
- **[Recomendación]** Borrado local explícito con confirmación y alcance claro.
- **[Confirmado]** Persistencia en una biblioteca del navegador, guardado explícito y borrado individual con confirmación.
- **[Desconocido]** Retención recomendada, exportación, impresión, respaldo y borrado total de la biblioteca.
- **[Desconocido]** Consentimiento/asentimiento, aviso de privacidad aplicable, responsable del tratamiento y requisitos regulatorios por jurisdicción.

### 9.2 Modelo de amenazas básico [Recomendación]

- Dispositivo compartido: una persona posterior podría ver sesiones persistidas.
- Copias de seguridad del navegador/sistema: pueden incluir almacenamiento local.
- Capturas, impresión o exportación futura: pueden sacar datos del límite local.
- Extensiones del navegador o malware: quedan fuera de la protección de la app.
- Acceso profesional: una “barrera adulta” visual no equivale a autenticación.

La interfaz no debe afirmar “datos completamente seguros” ni “confidencialidad garantizada”.

## 10. Accesibilidad y adaptación

### 10.1 Requisitos de producto

- **Móvil y escritorio [Confirmado].** Flujo usable sin desbordamiento horizontal en anchos objetivo por definir.
- **[Recomendación]** WCAG 2.2 nivel AA como objetivo verificable; conformidad formal pendiente de auditoría.
- **[Recomendación]** Navegación completa por teclado, orden de foco lógico, foco visible y enlace para saltar al contenido.
- **[Recomendación]** Controles táctiles de al menos 44 × 44 CSS px.
- **[Recomendación]** Etiquetas asociadas, instrucciones, errores y cambios de paso anunciables por tecnología de asistencia.
- **[Recomendación]** No depender solo de color, posición, icono o forma para comunicar selección/intensidad.
- **[Recomendación]** Alternativa textual equivalente al mapa corporal; cada zona seleccionable tiene nombre accesible.
- **[Recomendación]** Lenguaje breve, lectura simple y ausencia de animación no esencial; respetar `prefers-reduced-motion`.
- **[Recomendación]** Zoom al 200 % sin pérdida de contenido/función.
- **[Desconocido]** Necesidades por edad, lectura emergente, pictogramas, audio, idiomas, lateralidad, neurodivergencia y discapacidades motoras/cognitivas.

### 10.2 Riesgo específico del mapa corporal

Una silueta visual puede ser inaccesible o culturalmente inadecuada. **[Recomendación]** La selección textual debe permitir completar la misma tarea, y la anatomía/estilo de la silueta requiere revisión antes de implementarse.

## 11. Criterios de aceptación

### A. Flujo y agencia

1. **[Confirmado]** Dado un recorrido nuevo, cuando la persona elige dos o más emociones, entonces todas aparecen como entradas distintas en el estado y el mapa.
2. **[Confirmado]** Cuando elige “No sé cómo me siento”, puede avanzar sin seleccionar una emoción concreta y el mapa conserva esa frase sin reinterpretarla.
3. **[Confirmado]** El orden implementado es emoción → intensidad → sensaciones corporales → situación → estrategia elegida → mapa descriptivo.
4. **[Recomendación]** Puede regresar y cambiar una respuesta antes de finalizar sin perder otras respuestas.

### B. Neutralidad clínica

5. **[Confirmado]** Marcar cualquier zona corporal no genera texto, color, estrategia, diagnóstico o significado asociado automáticamente.
6. **[Confirmado]** Ninguna estrategia aparece preseleccionada ni se selecciona según respuestas anteriores.
7. **[Confirmado]** Completar el flujo no depende de reducir la intensidad y no existe mensaje de éxito/fracaso ligado a su valor.
8. **[Confirmado]** El mapa final contiene solo respuestas registradas y etiquetas neutrales; cada frase derivada puede trazarse a un campo fuente.
9. **[Confirmado]** No existe diagnóstico, puntuación clínica, perfil, inferencia causal ni recomendación terapéutica automática.

### C. Atribución y capas

10. **[Confirmado]** Las palabras infantiles y las observaciones profesionales se almacenan en ramas distintas y se muestran con atribución inequívoca.
11. **[Confirmado]** Editar una observación profesional no modifica ninguna respuesta infantil y viceversa.
12. **[Recomendación]** La vista infantil no expone observaciones profesionales.

### D. Privacidad

13. **[Confirmado]** La aplicación funciona sin crear cuenta y sin backend/nube.
14. **[Recomendación]** Un recorrido completo funciona con red bloqueada y produce cero solicitudes externas.
15. **[Recomendación]** El contenido de respuestas no aparece en consola, URL, título de página ni errores técnicos.
16. **[Confirmado]** Una sesión solo entra en la biblioteca mediante guardado explícito; puede reabrirse sin duplicarse, actualizarse conservando su ID y eliminarse únicamente tras confirmación.

### E. Accesibilidad y responsive

17. **[Confirmado + medida recomendada]** El flujo es funcional en móvil y escritorio; probar inicialmente 390 × 844 y 1440 × 900 como referencias heredadas de calidad, no como únicos tamaños soportados.
18. **[Recomendación]** Todo control y paso puede completarse con teclado y tecnología de asistencia sin usar el mapa visual.
19. **[Recomendación]** Los targets táctiles principales miden al menos 44 × 44 CSS px y el foco es visible.
20. **[Recomendación]** No hay desbordamiento horizontal al 200 % de zoom en los tamaños acordados.

## 12. Plan de pruebas

Se adopta el estándar comprobable de GenoKids —pruebas de contrato/estado más smoke real móvil y escritorio— sin copiar su interfaz.

### 12.1 Pruebas unitarias y de contrato

- Crear estado inicial con capas separadas y versión de esquema.
- Registrar 0, 1 y varias emociones; conservar IDs y palabras propias.
- Aceptar `unknown` sin emoción concreta.
- Saneamiento: descartar referencias, tipos y valores corruptos sin inventar respuestas.
- Intensidades: conservar valor y escala; nunca validar “debe bajar”.
- Cuerpo: registrar zona/coordenada/palabras sin campo de interpretación ni efectos automáticos.
- Estrategia: ninguna por defecto; solo guardar elección explícita.
- Atribución: impedir que observaciones profesionales entren en `childReport`.
- Mapa: snapshot/contrato de cada frase contra su campo fuente; lista de términos prohibidos para inferencias automáticas.
- Si se aprueba persistencia: aislamiento entre sesiones, migración de esquema, corrupción y borrado.

### 12.2 Pruebas de integración

- Recorrido completo con una emoción.
- Recorrido con varias emociones.
- Recorrido con “No sé cómo me siento”.
- Regreso y cambio de respuesta [Recomendación].
- Varias marcas corporales y alternativa textual [Recomendación].
- Observación profesional separada y oculta en vista infantil [Recomendación].
- Recorrido sin reducción de intensidad y sin mensajes normativos.

### 12.3 Smoke E2E en navegador real

- Carga sin errores y sin consola de error.
- Móvil 390 × 844 y escritorio 1440 × 900; ampliar matriz tras definir soporte.
- Navegación por teclado y foco visible.
- Targets táctiles, reflow y ausencia de overflow horizontal.
- Recarga y persistencia solo si esa función se aprueba.
- Ejecución con red bloqueada; cero solicitudes externas.
- Inspección de almacenamiento, URL y consola para evitar exposición accidental.

### 12.4 Pruebas de accesibilidad

- Auditoría automatizada como filtro, no como sustituto de revisión manual.
- Lector de pantalla en al menos una combinación de escritorio y una móvil por definir.
- Solo teclado, zoom 200 %, contraste, modo de alto contraste y movimiento reducido.
- Equivalencia funcional entre silueta corporal y selector textual.
- Prueba con usuarios del rango de edad acordado **[Desconocido; requiere protocolo ético y consentimiento]**.

### 12.5 Revisión clínica y de lenguaje

Antes de programar el contenido definitivo:

- revisar prompts con profesional competente;
- verificar que cada salida sea descriptiva y trazable;
- evaluar vocabulario, escala de intensidad, silueta y estrategias para edad/cultura;
- documentar fuentes y límites;
- probar que ninguna omisión, orden o zona reciba significado automático.

## 13. Arquitectura prevista de implementación

Todo este apartado es **[Recomendación técnica]** y no autoriza todavía escribir código.

- **Capa de dominio:** tipos de estado, invariantes, saneamiento, validación y derivación del mapa; sin DOM ni almacenamiento.
- **Capa de aplicación:** acciones de sesión (`setEmotions`, `setIntensity`, `setBodyResponse`, `setSituation`, `chooseStrategy`, `addProfessionalObservation`) y navegación.
- **Capa de persistencia:** adaptador local intercambiable; ausente o en memoria hasta decidir retención.
- **Capa de presentación:** vistas responsive y accesibles que despachan acciones; no interpreta respuestas.
- **Capa de pruebas:** contratos del dominio, integración del flujo y smoke de navegador real.

La separación permite demostrar que privacidad, atribución y neutralidad no dependen solo de textos de interfaz.

## 14. Riesgos principales

1. **Interpretación accidental:** colores, iconos, orden, lenguaje o resumen podrían sugerir que una emoción/zona es buena, mala o diagnóstica.
2. **Extensión del paso de intensidad:** la escala por emoción evita mezclar experiencias, pero puede alargar el flujo cuando se eligen muchas emociones; deberá validarse la carga para el rango de 6 a 12 años.
3. **Catálogo de estrategias:** mostrar opciones sin fuente puede convertirse en recomendación implícita.
4. **Privacidad en equipos compartidos:** persistir respuestas sensibles localmente puede exponerlas aunque no exista nube.
5. **Separación solo visual:** si el modelo de datos mezcla voces, la atribución puede perderse en exportaciones o cambios futuros.
6. **Mapa corporal inaccesible o sesgado:** una silueta única puede excluir o inducir interpretaciones.
7. **Adaptación dentro del rango de 6 a 12 años:** aunque la población ya está definida, lenguaje, lectura, densidad visual y autonomía pueden requerir variantes para niñez menor y mayor.
8. **Manejo de revelaciones sensibles no definido:** la herramienta no debe prometer salvaguarda que no implementa.

## 15. Preguntas abiertas que requieren decisión de Gabo

Estas decisiones cambian alcance, datos o seguridad y deben resolverse antes de implementar:

1. **Población [Resuelto]:** niñas y niños de 6 a 12 años, con uso acompañado en sesión profesional. La modalidad presencial o remota sigue por definir.
2. **Persistencia [Resuelto]:** biblioteca con múltiples sesiones únicamente en el navegador y dispositivo actuales; guardado explícito, nombre elegido por el profesional y borrado individual con confirmación. La política de retención y el borrado total siguen por definir.
3. **Emociones [Resuelto parcialmente]:** catálogo visual inicial para 6–12 años, selección múltiple, opción “Otra” y “No sé” compatible con emociones concretas. El inventario exacto y los pictogramas requieren revisión.
4. **Intensidad [Resuelto parcialmente]:** escala neutral de 1 a 5 por cada emoción elegida. Se recomienda mostrar número y círculos progresivos; los anclajes verbales aún requieren validación.
5. **Cuerpo [Resuelto parcialmente]:** silueta neutral frontal y posterior, varias marcas y lista textual accesible equivalente; las marcas corresponden a la experiencia completa y no se vinculan obligatoriamente a emociones individuales. El estilo anatómico y el catálogo de zonas/sensaciones requieren revisión.
6. **Estrategias [Resuelto parcialmente]:** catálogo inicial configurable por el profesional, con “Otra”, “Ninguna” y “No sé”. El contenido exacto y las fuentes del catálogo inicial requieren revisión.
7. **Observaciones profesionales [Resuelto]:** una nota de texto libre con fecha, capturada al final y visible solo en modo profesional; permanece oculta durante el recorrido infantil y no modifica su mapa.
8. **Salida local:** ¿se necesita imprimir/exportar el mapa? En caso afirmativo, ¿qué capas incluye y qué advertencias/controles de privacidad requiere?
9. **Salvaguarda:** ¿qué protocolo y texto debe seguir la persona profesional ante una revelación de riesgo? La app no debe automatizar esta decisión sin fuente y alcance aprobados.
10. **Idiomas y accesibilidad prioritaria:** ¿solo español inicialmente? ¿Se requieren audio, lectura asistida, pictogramas o adaptaciones específicas desde V1?

## 16. Condición para iniciar programación

Las decisiones mínimas para iniciar programación están aprobadas: población y contexto, biblioteca local, intensidad, formato del vocabulario emocional, interacción corporal, estrategias configurables y observación profesional separada. Los inventarios exactos de emociones, zonas, sensaciones y estrategias se implementarán como contenido inicial revisable y deberán validarse antes de una publicación clínica. Lo no decidido permanecerá marcado como desconocido y no se convertirá silenciosamente en comportamiento clínico.
