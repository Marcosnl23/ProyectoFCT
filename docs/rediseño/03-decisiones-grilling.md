# 03 · Decisiones y ronda 1

> Skill: `grilling`
> Estado: **ronda 1 cerrada el 10/12/2026.** Las siete preguntas se aceptan tal y como se recomiendan.
> La implementación se ejecuta en una **sesión nueva de OpenCode**, con contexto limpio, leyendo estos documentos.

---

## Árbol de decisiones

```
R1 · Identidad
├─ concepto visual ........................ Q1
├─ paleta ................................. Q1
├─ tipografía ............................. Q7
└─ tono del copy .......................... Q5

R2 · Alcance
├─ pantallas incluidas .................... Q2
├─ detalle del panel admin ................ (ronda 2, depende de Q2)
├─ responsive y navegadores ............... (ronda 2)
└─ estados vacío / carga / error .......... (ronda 2)

R3 · Implementación
├─ base de estilos ........................ Q3
├─ hero y carrusel ........................ Q4
├─ fuentes e iconos ....................... Q7
└─ orden de las fases ..................... (ronda 2)

R4 · Contenido
├─ fotografías disponibles ................ Q6
├─ textos reales vs. provisionales ........ (ronda 2)
└─ categorías y géneros ................... (ronda 2)

R5 · Calidad
├─ nivel de movimiento .................... (ronda 2)
├─ objetivo de accesibilidad .............. (ronda 2)
└─ modo oscuro ............................ (ronda 2)
```

---

## Hechos ya verificados en el código (no hace falta preguntarlos)

- **Stack:** React 19, Vite 6, React-Bootstrap 2.10, Bootstrap 5.3.3, Zustand 5, Axios, React Router 7. `framer-motion` y `lucide-react` ya están instalados.
- **Rutas:** `/` y `/register` públicas; `/welcome`, `/categoria/:id`, `/buscar`, `/favoritos`, `/cart`, `/historial` protegidas; `/admin` + productos, usuarios, pedidos, categorías y tallas solo para admin.
- **API:** backend en `http://localhost:8080` (auth, productos, categorías, tallas, valoraciones, pedidos).
- **Assets:** un logo y tres fotos (`image1.jpg`, `image2.jpg`, `image3.jpg`). No hay fotografía de producto propia: las imágenes llegan de la base de datos o caen a `default-image.jpg`.
- **Sistema actual:** morado `#8A2BE2` (navbar/categorías), azul `#0d6efd` (footer/precios), degradado azul (login), azul `text-primary` (beneficios). Sin tokens.
- **Deuda:** `admin.css` y `ProductoStyles.css` no se importan; el README describe "React Native" cuando el frontend es web.

---

## Ronda 1 · Preguntas

❓ **Q1** - **Identidad visual y paleta**: ¿Aceptas el concepto **"La etiqueta"** (la web como archivo de prendas: etiquetas colgantes con referencia, tiras de tallas, símbolos de cuidado) con la paleta hueso `#E9E7E0` + tinta `#131313` + ultramar `#2B3AFF`? Alternativas: (a) mantener el morado actual `#8A2BE2`, (b) otro acento que propongas.

➡️ Sí. El concepto nace del propio producto (ropa) y la paleta fría se aleja del crema + serif + terracota que usa todo el mundo. El ultramar pasa a ser el único color de acción.

---

❓ **Q2** - **Alcance de pantallas**: ¿Rediseñamos **toda** la app en fases — tienda, autenticación y panel admin — o solo la tienda visible para el usuario? Alternativas: (a) solo home, (b) tienda + auth, (c) todo incluido admin (recomendado).

➡️ Todo, por fases. Si el admin se queda con Bootstrap por defecto, la app se ve a medias justo en la demo del proyecto. La fase 6 se puede dejar para el final sin bloquear al usuario.

---

❓ **Q3** - **Base de estilos**: ¿Mantenemos **React-Bootstrap** y montamos encima una capa de tokens + CSS propio (sin reescribir la lógica), en vez de migrar a Tailwind o a CSS Modules? Alternativas: Tailwind (requiere configuración y reescribir clases), styled-components (ya instalado, pero dispersa el sistema).

➡️ Sí, mantener React-Bootstrap y neutralizar su tema con tokens. Es la opción de menor riesgo para un proyecto FCT: no se tocan rutas, stores ni llamadas a la API y el resultado deja de parecer Bootstrap.

---

❓ **Q4** - **Hero y carrusel**: ¿Sustituimos el carrusel automático por un **hero partido estático** (titular a la izquierda, foto a la derecha) más una tira de lookbook con las tres fotos? Alternativas: (a) conservar el carrusel, pero con pausa visible, sin autoplay y con controles accesibles; (b) hero a sangre con overlay.

➡️ Sí, sustituirlo. El autoplay mueve contenido sin permiso, no se puede pausar y compite con el titular. Las tres fotos siguen presentes en el lookbook.

---

❓ **Q5** - **Identidad verbal**: ¿Mantenemos el nombre **Marcos Streetwear**, los textos en castellano y un tono directo de calle ("Hecho para la calle", "Ver colección", "Añadir a la cesta"), sin exclamaciones ni lenguaje comercial agresivo? Alternativa: tono más formal/institucional.

➡️ Sí. El nombre ya está en el logo y en el token del JWT; el tono directo encaja con la audiencia y con el concepto de etiqueta de prenda.

---

❓ **Q6** - **Fotografías**: ¿Trabajamos con las **tres fotos actuales** (`image1-3.jpg`) para hero, lookbook y como imagen de respaldo de categorías, sin bloquear el rediseño a que consigas fotografía nueva? Alternativas: (a) aportas fotos nuevas antes de empezar, (b) generamos imágenes provisionales.

➡️ Sí, usar las tres actuales. El sistema está pensado para que una foto 4:5 o 3:4 funcione en cualquier hueco; cambiar fotos después no rompe nada.

---

❓ **Q7** - **Fuentes e iconos**: ¿Usamos **Archivo variable** desde Google Fonts (con `Arial` como respaldo) y **`lucide-react`** como única librería de iconos, retirando `react-bootstrap-icons`, `react-icons` y `bootstrap-icons`? Alternativas: (a) self-hosting de fuentes, (b) seguir con la tipografía del sistema.

➡️ Sí, Google Fonts + Lucide. Es la vía más rápida y ya está instalada; el self-hosting se puede añadir después sin cambiar el diseño.

---

## Ronda 2 · Bloqueada hasta responder la ronda 1

Estas preguntas dependen de las respuestas anteriores y no se preguntan todavía:

- Detalle del panel admin (solo shell o también tablas, formularios y modales).
- Nivel de movimiento permitido en la página (mínimo / una secuencia de carga / más expresivo).
- Objetivo de accesibilidad formal (WCAG 2.1 AA) y navegadores soportados.
- ¿Modo oscuro? (recomendación inicial: no, una sola identidad bien resuelta).
- Textos definitivos de hero, beneficios y estados vacíos.
- Orden y entrega de las fases (¿se revisa fase a fase o al final?).

---

## Registro de respuestas

| Pregunta | Respuesta | Fecha |
| --- | --- | --- |
| Q1 | Sí: concepto "La etiqueta" + hueso/tinta/ultramar. | 10/12/2026 |
| Q2 | Sí: toda la app por fases (tienda + auth + admin). | 10/12/2026 |
| Q3 | Sí: React-Bootstrap + capa de tokens y CSS propio. | 10/12/2026 |
| Q4 | Sí: hero partido estático + tira de lookbook. | 10/12/2026 |
| Q5 | Sí: "Marcos Streetwear", castellano, tono directo. | 10/12/2026 |
| Q6 | Sí: usar las tres fotos actuales. | 10/12/2026 |
| Q7 | Sí: Archivo variable (Google Fonts) + `lucide-react`. | 10/12/2026 |

**Ronda 2:** se resuelve durante la implementación con los valores ya fijados en el plan (sin modo oscuro, WCAG 2.1 AA, movimiento mínimo con una sola secuencia de carga, revisión fase a fase).
