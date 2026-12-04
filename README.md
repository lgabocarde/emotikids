# EmotiKids V1

Aplicación web estática, local, descriptiva y no diagnóstica para niñas y niños de 6 a 12 años en una sesión acompañada por una persona profesional.

Recorrido: **emoción → intensidad → sensaciones corporales → situación → estrategia elegida → mapa emocional descriptivo**.

La especificación funcional, límites clínicos, arquitectura y decisiones aprobadas se conservan en [`PRODUCT_SPEC.md`](./PRODUCT_SPEC.md).

## Ejecutar

No requiere instalación, compilación, servidor, cuenta ni conexión. Abre [`index.html`](./index.html) en Edge o Chrome. También puede servirse como archivos estáticos desde un servidor local si la política del navegador lo exige.

No hay dependencias de runtime ni recursos remotos. Los datos solo entran en `localStorage` al pulsar **Guardar sesión**, bajo la clave exclusiva `emotikids:v1:library`.

## Funciones V1

- biblioteca de sesiones con nombre profesional, ID estable, actualización sin duplicar y borrado con confirmación;
- emociones múltiples, “Otra” y “No sé cómo me siento” coexistente;
- intensidad neutral 1–5 independiente por emoción;
- siluetas frontal/posterior con múltiples marcas y selector textual equivalente;
- situación en palabras infantiles;
- catálogo de estrategias configurable, no jerarquizado, con “Otra”, “Ninguna” y “No sé”;
- mapa final derivado solo de respuestas registradas;
- nota profesional fechada, separada y oculta en el recorrido infantil;
- saneamiento defensivo, migración de esquema 0 y recuperación segura ante almacenamiento corrupto;
- navegación por teclado, foco visible, controles de 44 px, `prefers-reduced-motion` y diseño responsive.

## Pruebas

Requisitos de pruebas: Node.js 18+ y, para smoke real, Edge instalado.

```text
node --check domain.js
node --check app.js
node tests/run.js
python tests/run-smoke.py
```

`tests/run-smoke.py` abre `tests/smoke.html` en Edge headless y prueba dos tamaños de ventana. El smoke verifica recorrido real, varias emociones, coexistencia de “No sé”, varias marcas corporales, persistencia con ID estable, separación profesional, cero solicitudes HTTP(S), ausencia de errores JavaScript capturados y ausencia de desbordamiento horizontal.

## Privacidad y seguridad

- No hay backend, nube, analítica, telemetría, CDN, fuentes remotas ni solicitudes externas.
- “Local” no significa cifrado. Otras personas con acceso al mismo perfil del navegador, extensiones o copias del sistema podrían acceder a la biblioteca.
- La separación del área profesional es de atribución y presentación; **no es autenticación**.
- La aplicación no implementa un protocolo de crisis ni sustituye el criterio o la evaluación profesional.

## Límites explícitos de V1

- Solo español.
- Sin exportación, impresión, sincronización ni borrado total de biblioteca.
- Sin audio, lectura asistida ni pictogramas clínicamente validados.
- Sin cifrado en reposo ni control de acceso.
- No diagnostica, interpreta zonas corporales, prescribe estrategias, calcula riesgo ni exige reducir intensidad.
- WCAG 2.2 AA es el objetivo de diseño; falta una auditoría formal y pruebas con lector de pantalla/personas usuarias.

## Pendiente de decisión o validación profesional

- inventarios definitivos de emociones, pictogramas, zonas, sensaciones y estrategias;
- anclajes verbales de la escala 1–5;
- estilo anatómico/cultural de las siluetas;
- política de retención y borrado total;
- protocolo y texto de salvaguarda ante revelaciones de riesgo;
- modalidad presencial/remota y adaptaciones de lectura, audio o accesibilidad por edad;
- revisión ética y con usuarios antes de publicación clínica.
