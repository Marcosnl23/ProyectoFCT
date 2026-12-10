# 01 · Plan de diseño — "La etiqueta"

> Skill: `frontend-design`
> Estado: propuesta para validar en la ronda 1 de `03-decisiones-grilling.md`.

---

## 1. Brief

| Atributo | Definición |
| --- | --- |
| Sujeto | **Marcos Streetwear**, tienda online de ropa urbana (proyecto DAM/FCT). |
| Audiencia | 16–30 años, compra desde el móvil, valora estética de calle, rapidez y confianza. |
| Trabajo principal de la home | Que en menos de 10 segundos se entienda qué se vende y se entre a una categoría. |
| Trabajo secundario | Dar confianza (envío, devoluciones, tallas) y prueba social (valoraciones). |
| Restricciones técnicas | React 19 + Vite + React-Bootstrap 5.3 + Zustand + Axios. Hay que conservar rutas, stores y llamadas a la API `localhost:8080`. |
| Restricciones de contenido | Solo hay un logo y tres fotos (`image1.jpg`, `image2.jpg`, `image3.jpg`). Las categorías y productos llegan de la base de datos. |

**Lo que NO es:** no es una tienda de lujo, ni un marketplace, ni una marca minimalista. Es ropa de calle: directa, física, con códigos de inventario y etiquetas de prenda.

---

## 2. Concepto: "La etiqueta"

Toda prenda lleva una etiqueta: composición, talla, cuidado, referencia, precio. Ese objeto es el idioma visual de la tienda.

La web se comporta como un **archivo de prendas**: etiquetas colgantes, tiras de tallas, símbolos de cuidado, códigos de referencia y un código de barras en el pie. No son adornos: cada etiqueta transporta un dato real (precio, talla, referencia, recuento de categoría, envío).

```
        ┌──────────────┐
        │  MARCOS      │  ← etiqueta de marca
        │  STREETWEAR  │
        │  REF. 024    │
        └──────┬───────┘
               │  ← hilo
        [ prenda / foto ]
```

Esto resuelve de golpe el problema del diseño actual: las tarjetas genéricas con sombra y los títulos centrados no dicen nada de ropa. Una etiqueta sí.

---

## 3. Sistema de tokens

### 3.1 Color

Base fría, no crema. El acento es **ultramar**, un color de tinte textil y de imprenta, no el verde ácido ni el terracota por defecto.

| Token | Hex | Uso | Contraste |
| --- | --- | --- | --- |
| `--ink` | `#131313` | Texto principal, sidebar admin, superficies oscuras. | 15:1 sobre `--bone` |
| `--bone` | `#E9E7E0` | Fondo base de la tienda. | — |
| `--paper` | `#F7F6F2` | Superficies elevadas, tarjetas de producto, formularios. | 17:1 con `--ink` |
| `--ultramarine` | `#2B3AFF` | Acción, enlaces, foco, selección, acentos de dato. | 5.4:1 sobre `--bone` · 6.7:1 con blanco |
| `--muted` | `#5F5F58` | Texto secundario, metadatos. | 5.2:1 sobre `--bone` |
| `--line` | `#C9C6BC` | Reglas, bordes de 1 px, separadores. | Decorativo |
| `--danger` | `#B3261E` | Errores, eliminar. | 5.3:1 sobre `--bone` |
| `--success` | `#1E6B3A` | Confirmaciones, stock. | 5.3:1 sobre `--bone` |

**Reglas de uso**

- El ultramar es el **único** acento. Se elimina el morado `#8A2BE2`, el azul `#0d6efd` y los degradados azules del login.
- El color nunca comunica un estado por sí solo: siempre va con texto o icono (talla seleccionada, favorito activo, error).
- Las superficies se separan con `--line` o con la sombra de elevación; no se inventan grises nuevos.

### 3.2 Tipografía

Una sola familia con eje de anchura: **Archivo** (variable, `wght 100–900`, `wdth 62–125`), disponible en Google Fonts. Fallback: `Arial, Helvetica, sans-serif`.

| Rol | Token | Tamaño | Peso / anchura | Uso |
| --- | --- | --- | --- | --- |
| Display | `--type-display` | `clamp(3rem, 8vw, 7rem)` | 800 / `wdth 112` | Titular del hero. MAYÚSCULAS a propósito (voz de marca). |
| Título 1 | `--type-h1` | `clamp(2rem, 4vw, 3.5rem)` | 800 / `wdth 105` | Título de página y de sección. |
| Título 2 | `--type-h2` | `clamp(1.5rem, 2.4vw, 2.25rem)` | 700 / `wdth 100` | Subsecciones. |
| Título 3 | `--type-h3` | `1.25rem` | 700 | Nombre de producto, encabezado de tarjeta. |
| Cuerpo | `--type-body` | `1.0625rem` (17px) | 400 / `wdth 100` | Texto general. `line-height: 1.55`. Máx. 68 caracteres. |
| Pequeño | `--type-small` | `0.875rem` | 500 | Metadatos, ayudas. |
| Etiqueta | `--type-tag` | `0.75rem` | 700 / `wdth 88` | Solo dentro de un componente de etiqueta física. MAYÚSCULAS, tracking `0.04em`. |

**Decisiones tipográficas**

- Nada de serif: el sujeto es ropa de calle, no una revista de arquitectura.
- Nada de monoespaciada para códigos: es uno de los tells de página generada. La referencia de producto usa Archivo estrecha.
- Las MAYÚSCULAS quedan reservadas al titular del hero y a las etiquetas físicas. Los títulos de sección van en caja alta y baja.
- Sin "eyebrows" (etiqueta pequeña en mayúsculas encima de cada título).

### 3.3 Espaciado, radio y sombra

```
--space-1: 4px    --space-2: 8px    --space-3: 12px   --space-4: 16px
--space-5: 24px   --space-6: 32px   --space-7: 48px   --space-8: 64px
--space-9: 96px

--radius-sm: 2px   /* etiquetas, inputs, botones, imágenes */
--radius-md: 4px   /* desplegables, toasts */
--gutter: 24px móvil / 48px escritorio
--container: 1320px
```

- **Radio 2 px**, no 0: parece una etiqueta impresa, no una página de periódico.
- Nada de píldoras (`border-radius: 999px`): las etiquetas y botones son rectángulos.
- **Sin sombras estructurales.** Las tarjetas se separan con `1px solid var(--line)`. La sombra queda solo para capas flotantes (dropdown, modal, toast) usando la receta de tres capas de `better-ui`:

```css
--shadow-border:
  0 0 0 1px oklch(0 0 0 / 0.06),
  0 1px 2px -1px oklch(0 0 0 / 0.06),
  0 2px 4px 0 oklch(0 0 0 / 0.04);

.floating {
  border: 1px solid transparent; /* forced-colors */
  box-shadow: var(--shadow-border);
}
```

### 3.4 Iconografía

- **Una sola librería para la interfaz: `lucide-react`** (ya está instalada). Trazo 1.5 px a 400, 2 px a 600, `absoluteStrokeWidth` para que el trazo no se adelgace al escalar.
- Iconos de marca (Instagram, etc.) como SVG inline o `simple-icons`, nunca mezclados con los de interfaz.
- Se retiran `react-bootstrap-icons`, `react-icons/fa` y las clases `<i className="bi bi-*">` de la tienda.
- `currentColor` siempre. Outline por defecto, relleno para el estado activo (corazón de favoritos).

---

## 4. Layout

### 4.1 Home — escritorio

```
┌────────────────────────────────────────────────────────────────────┐
│ MARCOS STREETWEAR      Tienda   Colecciones   Nosotros   [ buscar ] │
│                                                           ♡ 0  ▣ 2 │
├────────────────────────────────────────────────────────────────────┤
│                                                                    │
│  NUEVA TEMPORADA                 ┌──────────────────────────────┐   │
│  HECHO PARA                      │                              │   │
│  LA CALLE.                       │        foto lookbook         │   │
│                                  │                              │   │
│  Prendas de diario,              │        ┌─ REF. 024 ─┐        │   │
│  sin ruido.                      │        │ 24 prendas │        │   │
│                                  │        └────────────┘        │   │
│  [ Ver colección ]  [ Novedades ]└──────────────────────────────┘   │
│                                                                    │
├────────────────────────────────────────────────────────────────────┤
│  ⌁ ENVÍO 24–48 H   │   ⌁ 30 DÍAS PARA CAMBIOS   │   ⌁ XS–XXL  │ ⌁ SOPORTE │
├────────────────────────────────────────────────────────────────────┤
│  Categorías                                          12 categorías │
│  ┌───────────────────────────────┐  ┌───────────────────────────┐  │
│  │                               │  │        Hombre             │  │
│  │           Mujer               │  ├───────────────────────────┤  │
│  │                               │  │        Accesorios         │  │
│  └───────────────────────────────┘  └───────────────────────────┘  │
├────────────────────────────────────────────────────────────────────┤
│  Lo que dicen los clientes                                         │
│  " .................... "  grande         │  · cita 2                 │
│  — Nombre, verificado                     │  · cita 3                 │
└────────────────────────────────────────────────────────────────────┘
```

- **Hero partido**, no carrusel centrado. Texto a la izquierda sobre `--bone`, foto a la derecha sangrando hasta el borde. Sin overlay oscuro ni texto encima de la foto.
- **Tira de cuidado** justo debajo: reemplaza la fila genérica de tres beneficios centrados. Cuatro datos alineados a la izquierda con iconos de cuidado, separados por reglas.
- **Categorías asimétricas**: un tile grande y dos apilados. En móvil pasan a una columna.
- **Reseñas**: una cita grande + dos pequeñas separadas por reglas. No tres tarjetas idénticas.

### 4.2 Tarjeta de producto

```
┌──────────────────┐
│                  │
│      foto        │   ← marco 4:5, outline 1px
│              ♡   │
│  ┌─ REF. 031 ─┐  │   ← etiqueta colgante
├──────────────────┤
│ Camiseta boxy    │
│ 24,90 €    XS S M│   ← tira de tallas
└──────────────────┘
```

- Sin caja con sombra ni `border-radius` de tarjeta. La foto manda.
- Nombre y precio debajo, separados por una regla de 1 px.
- La etiqueta de referencia cuelga de la esquina de la foto (dato real del producto).
- "Añadir" aparece como una etiqueta que se desliza solo en dispositivos con hover.

### 4.3 Móvil

```
┌──────────────────────┐
│ ☰  MARCOS       ♡ ▣  │
├──────────────────────┤
│ NUEVA TEMPORADA      │
│ HECHO PARA LA CALLE. │
│ Prendas de diario... │
│ [ Ver colección ]    │
│ ┌──────────────────┐ │
│ │      foto        │ │
│ └──────────────────┘ │
├──────────────────────┤
│ ENVÍO 24–48H │ 30 DÍAS│
│ XS–XXL       │ SOPORTE│
└──────────────────────┘
```

- El texto va antes que la imagen: en móvil se lee primero, se mira después.
- Áreas táctiles de 44×44 px mínimo.
- La etiqueta de referencia se oculta por debajo de 480 px para no tapar la foto.

---

## 5. Principios

1. **La etiqueta transporta datos, no decoración.** Si un elemento con forma de etiqueta no lleva precio, talla, referencia o recuento, se elimina.
2. **Un solo momento fuerte por pantalla.** El hero (tipografía + foto) es lo memorable; todo lo demás es disciplinado.
3. **Alineación a la izquierda y reglas visibles** en lugar de títulos centrados con subrayado y tarjetas flotantes.
4. **El movimiento responde a una acción.** Una sola secuencia de carga; nada de fade-up en cada sección.
5. **Cada hover tiene equivalente táctil.** Nada se descubre solo pasando el ratón.

---

## 6. Segunda pasada: qué descarté y por qué

Antes de dar el plan por bueno, lo comparé con lo que produciría por defecto para "rediseño de tienda de ropa". Estos son los cambios:

| Borrador inicial | Problema | Decisión final |
| --- | --- | --- |
| Fondo crema `#F4F1EA` + serif display + acento terracota | Es el triángulo genérico de página generada. | Hueso frío `#E9E7E0` + grotesca Archivo + ultramar. |
| Tarjetas con radio 12 px y sombra suave `rgba(0,0,0,.1)` | Kit SaaS: todo parece el mismo componente. | Sin caja: foto + reglas de 1 px + etiqueta de dato. |
| Numeración `01 / 02 / 03` en las secciones | El contenido no es una secuencia. | Fuera. Los números solo aparecen si hay orden real (tallas, pasos de compra). |
| Etiquetas pequeñas en mayúsculas encima de cada título | "Eyebrow" de plantilla. | Fuera. El título de sección empieza directamente. |
| Monoespaciada para referencias y precios | Tell de página generada. | Archivo estrecha (`wdth 88`). |
| Botones en píldora con `→` al final | Estética de landing genérica. | Rectángulos de radio 2 px, verbo explícito ("Ver colección"), sin flechas decorativas. |
| Carrusel automático de 3 fotos | Mueve contenido solo, sin pausa; compite con el titular. | Hero partido estático + tira de lookbook con las tres fotos. |
| Barra de navegación con sombra | Sombra usada como estructura. | Regla inferior de 1 px; sombra solo si la barra flota sobre contenido. |

**Lo que se conserva:** la fotografía a sangre, porque es el material nativo del sujeto; y la estructura de rutas y componentes existente, para no romper la funcionalidad del proyecto.

---

## 7. Dirección por pantalla

| Pantalla | Cambio principal |
| --- | --- |
| **NavBar** | Fondo `--bone`, regla inferior, wordmark Archivo 800. Buscador como campo-etiqueta rectangular. Favoritos y carrito con contador en etiqueta cuadrada. Corazón relleno cuando hay favoritos. |
| **Home** | Hero partido, tira de cuidado, categorías asimétricas, reseñas editoriales. |
| **Categoría** | Cabecera con nombre + recuento de productos. Filtros como etiquetas. Grid 3 columnas (2 en tablet, 1 en móvil). |
| **Búsqueda** | Campo grande arriba, resultados en el mismo grid, estado vacío con acción ("Ver todas las categorías"). |
| **Favoritos** | Lista de inventario: miniatura, nombre, precio, quitar. Estado vacío con llamada a explorar. |
| **Carrito** | Dos columnas. Cada línea es un albarán: REF, talla, cantidad, subtotal. Resumen pegajoso en escritorio, botón a ancho completo en móvil. |
| **Historial** | Pedidos como filas de archivo con etiqueta de estado (Pendiente / Enviado / Entregado). |
| **Login / Register** | Pantalla partida: foto a la izquierda, formulario sobre `--paper` a la derecha. Sin degradado azul. Inputs de 1 px, foco ultramar, botón principal rectangular. |
| **Admin** | Sidebar `--ink` con marcador ultramar, contenido `--bone`, tablas con cabecera de 2 px, etiquetas de estado. Se elimina la sombra global de `.card`. |

---

## 8. Movimiento

| Momento | Qué pasa | Valores |
| --- | --- | --- |
| Carga del hero | Titular, texto y botones aparecen escalonados; la foto entra con un leve zoom. | `opacity 0→1`, `translateY 16px→0`, `scale 1.02→1`, 420 ms, stagger 60 ms, `cubic-bezier(.2,.7,.2,1)` |
| Hover de tarjeta | La foto escala y la etiqueta de añadir sube 4 px. | 500 ms para la imagen, 180 ms para la etiqueta, solo `@media (hover: hover)` |
| Cambio de estado | Corazón outline → relleno, talla seleccionada. | 120 ms de color/opacidad |
| Apertura de menú o toast | Elevación y opacidad. | 180 ms |

**Reduced motion:** toda animación y transición se anula bajo `@media (prefers-reduced-motion: reduce)`. Sin carrusel automático. Si en el futuro se recupera, llevará pausa visible y `pause` al pasar el ratón o el foco.

---

## 9. Accesibilidad (objetivo WCAG 2.1 AA)

- Contraste mínimo 4.5:1 en texto normal y 3:1 en texto grande, ya cumplido por los tokens.
- `:focus-visible` de 2 px en ultramar con `offset: 2px`; sobre fondo ultramar, anillo en `--paper`.
- Áreas táctiles de 44×44 px.
- Etiquetas `aria-label` en botones solo-icono (favoritos, carrito, cerrar).
- Favoritos con `aria-pressed`; tallas como grupo con `aria-labelledby`.
- Skip link al contenido principal.
- `alt` descriptivo en producto; `alt=""` en imágenes decorativas.
- No se comunica nada solo con color.

---

## 10. Hoja de ruta de implementación

| Fase | Contenido | Archivos principales |
| --- | --- | --- |
| 0 | Tokens, fuentes, base y utilidades. | `src/index.css`, `src/styles/tokens.css` |
| 1 | NavBar y Footer. | `NavBar.jsx`, `Footer.jsx`, `NavBar.css`, `Footer.css` |
| 2 | Home: hero, tira de cuidado, categorías, reseñas. | `Welcome.jsx`, `CategoriaStyles.css`, nuevo `Welcome.css` |
| 3 | Grid y tarjeta de producto. | `CategoriaProductos.jsx`, `ProductoStyles.css` |
| 4 | Carrito, favoritos, historial. | `Carrito.jsx`, `Favoritos.jsx`, `HistorialPedidos.jsx` |
| 5 | Login y registro. | `Login.jsx`, `Register.jsx`, nuevo `Auth.css` |
| 6 | Panel de administración. | `AdminLayout.jsx`, `Sidebar.jsx`, `admin.css`, páginas admin |
| 7 | QA: responsive, teclado, reduced motion, contraste. | — |

Cada fase debe dejar la app funcionando: no se rompen rutas, stores ni llamadas a la API.
