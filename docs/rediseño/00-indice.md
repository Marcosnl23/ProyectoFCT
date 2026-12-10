# Rediseño de Marcos Streetwear

Documentación previa a tocar código. Aquí se decide **qué** se va a construir y **por qué**, antes de escribir una sola línea de CSS.

## Documentos

| Archivo | Qué contiene | Skill que lo guía |
| --- | --- | --- |
| [`01-plan-de-diseno.md`](./01-plan-de-diseno.md) | Brief, concepto visual, paleta, tipografía, layout, principios, autocrítica y dirección por pantalla. | `frontend-design` |
| [`02-auditoria-ui.md`](./02-auditoria-ui.md) | Auditoría del frontend actual con hallazgos, severidad, ubicación exacta y corrección. | `better-ui` |
| [`03-decisiones-grilling.md`](./03-decisiones-grilling.md) | Árbol de decisiones, hechos ya verificados en el código y preguntas abiertas por rondas. | `grilling` |

## Estado

- [x] Investigación del código actual (stack, rutas, CSS, assets).
- [x] Plan de diseño propuesto.
- [x] Auditoría UI del estado actual.
- [x] **Ronda 1 de decisiones respondida: sí a las siete recomendaciones.**
- [ ] Implementación por fases (ver hoja de ruta en el plan de diseño).

## Regla de trabajo

La ronda 1 está cerrada. La implementación se ejecuta en una sesión nueva de OpenCode con contexto limpio, usando estos documentos como única fuente de verdad. Cualquier desviación del plan se anota aquí antes de aplicarla.

## Nota sobre el README

El `README.md` raíz describe el frontend como "React Native + Expo + React Navigation", pero el código real es **React 19 web con Vite y React Router 7**. Conviene corregirlo en la misma pasada de rediseño para que la documentación del proyecto FCT no se contradiga.
