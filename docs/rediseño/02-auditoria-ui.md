# 02 · Auditoría UI — estado actual

> Skill: `better-ui`
> Alcance: `frontend/src` (CSS y JSX de la tienda y del panel admin).
> Método: lectura de código. **No se ha levantado el navegador**, así que los estados visuales (hover real, foco, carga, vacío) no se han verificado en pantalla.
> Severidad según `better-ui`: `HIGH` rompe una interacción · `MEDIUM` defecto de comportamiento o inconsistencia visible · `LOW` pulido aislado.

---

## 1. Hover effects only on hover-capable pointers

| Severidad | Ubicación | Antes | Después | Por qué |
| --- | --- | --- | --- | --- |
| **HIGH** | `src/css/CategoriaStyles.css:45,49,53,71,95` · `src/css/Footer.css:46,57,81` · `src/css/NavBar.css:32,65,92` · `src/css/ProductoStyles.css:27,41,59,89` · `src/css/Carousel.css:88` · `src/css/admin.css:16` | Reglas `:hover` sin condicionar, p. ej. `.categoria-card:hover { transform: translateY(-8px); }` | Envolver cada bloque hover en `@media (hover: hover) { … }` | En táctil, `:hover` se queda pegado tras el toque: la tarjeta queda levantada, el icono desplazado o el enlace morado como si estuviera seleccionado. |

**Patrón a aplicar**

```css
@media (hover: hover) {
  .categoria-card:hover { transform: translateY(-4px); }
  .categoria-card:hover .categoria-imagen { transform: scale(1.03); }
}
```

No mover dentro del `@media` los estados que no son hover (`.active`, `.scrolled`, `[aria-pressed="true"]`).

---

## 2. One icon library per surface

| Severidad | Ubicación | Antes | Después | Por qué |
| --- | --- | --- | --- | --- |
| **MEDIUM** | `components/common/NavBar.jsx:12,310,317,322` · `components/Pages/Users/Welcome.jsx:23,236` · `components/common/Footer.jsx:22-25,56-68,85-88` · `components/Pages/Users/Carrito.jsx:65,81,150,161,179,187,190,217,221` · `components/auth/Register.jsx:83,106,130,152,174` | Cuatro sistemas conviviendo: `react-bootstrap-icons`, `react-icons/fa`, clases `<i className="bi bi-*">` y `lucide-react` instalado sin usar. | Una sola librería para la interfaz: **`lucide-react`**. Los iconos de marca (Facebook, Instagram, PayPal…) se hacen como SVG inline o con `simple-icons`, en un componente aparte. | Trazos, tamaños ópticos y alineación distintos dentro de la misma pantalla; además obliga a cargar dos fuentes de iconos. |

**Nota:** `bootstrap-icons` solo se importa en `Register.jsx:4`, y `ProductoStyles.css` importa por CDN una versión distinta (`1.10.0`) que la del paquete (`1.11.3`). Es una fuente de iconos duplicada.

---

## 3. Outline default, fill active

| Severidad | Ubicación | Antes | Después | Por qué |
| --- | --- | --- | --- | --- |
| **MEDIUM** | `components/common/NavBar.jsx:261-270` | El corazón de favoritos es siempre outline; el estado activo solo se intuye por el número del badge. | `<Heart fill={hayFavoritos ? "currentColor" : "none"} />` y `aria-pressed={hayFavoritos}`. En la tarjeta de producto, el botón de favoritos alterna outline/relleno. | El icono no comunica su estado; el usuario no sabe si la prenda está guardada. |

---

## 4. Shadows for elevation, borders for structure

| Severidad | Ubicación | Antes | Después | Por qué |
| --- | --- | --- | --- | --- |
| **MEDIUM** | `src/css/NavBar.css:6,11` · `src/css/CategoriaStyles.css:9,55` · `src/css/ProductoStyles.css:37,43` · `NavBar.jsx:242` (`shadow-sm`) · `CategoriaProductos.jsx:181` · `Favoritos.jsx:86` · `Carrito.jsx:91,198` · `HistorialPedidos.jsx:89` · `BusquedaProductos.jsx:214` (`shadow-sm`) | Sombra difusa usada para separar superficies estructurales; en categorías incluso sombra de color `rgba(138,43,226,.15)`. | Estructura con `border: 1px solid var(--line)`; sombra solo en capas flotantes (dropdown, modal, toast) con `--shadow-border`, y `border: 1px solid transparent` al lado para `forced-colors`. | La sombra como estructura es el tell del kit SaaS: todas las tarjetas pesan igual y ninguna jerarquía se lee. |

**Receta de elevación**

```css
--shadow-border:
  0 0 0 1px oklch(0 0 0 / 0.06),
  0 1px 2px -1px oklch(0 0 0 / 0.06),
  0 2px 4px 0 oklch(0 0 0 / 0.04);

.floating {
  border: 1px solid transparent;
  box-shadow: var(--shadow-border);
}
```

---

## 5. Contain scroll inside overlays

| Severidad | Ubicación | Antes | Después | Por qué |
| --- | --- | --- | --- | --- |
| **MEDIUM** | `components/common/NavBar.jsx:241-244` | El desplegable de sugerencias usa `maxHeight: 200px; overflowY: "auto"` sin contener el scroll. | Añadir `overscrollBehavior: "contain"` (y clase `.suggestions-menu`). | Al llegar al final de la lista, el scroll continúa en la página de detrás: el dedo mueve el fondo mientras se elige un producto. |

---

## 6. One visual system (acento único)

| Severidad | Ubicación | Antes | Después | Por qué |
| --- | --- | --- | --- | --- |
| **MEDIUM** | `NavBar.css:18,33,50,67,84` · `CategoriaStyles.css:37,87,119,142,158` · `Footer.css:32,58,82,106` · `ProductoStyles.css:14,67,131` · `Welcome.jsx:178,186` (`text-primary`) · `Login.jsx:44,59,96,214` (degradado azul) · `Register.jsx:49,60` | Morado `#8A2BE2`, azul Bootstrap `#0d6efd`, azul de login `#5b7d9c` y azul de `text-primary` conviviendo. | Un único token `--ultramarine` para acción, enlace y foco; `--ink` para texto; `--line` para bordes. Se eliminan degradados. | Tres identidades en la misma app: navbar morada, footer azul y login azul. El usuario no aprende qué color significa "acción". |

---

## 7. Styles not loaded (dead CSS)

| Severidad | Ubicación | Antes | Después | Por qué |
| --- | --- | --- | --- | --- |
| **MEDIUM** | `src/css/admin.css` y `src/css/ProductoStyles.css` | No se importan en ningún JSX (`grep` sin resultados). El panel admin se queda con el estilo por defecto de Bootstrap y las reglas de producto nunca se aplican. | Importar `admin.css` en `AdminLayout.jsx` (o borrarlo y plegar sus reglas en los tokens), e importar `ProductoStyles.css` en las páginas de producto, o eliminarlo si el rediseño lo sustituye. | Hay estilos escritos que no llegan al usuario y una apariencia de admin sin sistema. |

---

## 8. Outline images in pure black or white

| Severidad | Ubicación | Antes | Después | Por qué |
| --- | --- | --- | --- | --- |
| **LOW** | `CategoriaStyles.css:20` · `ProductoStyles.css:52` · `CategoriaProductos.jsx:183` · `Carrito.jsx:108` · `Favoritos.jsx` y `BusquedaProductos.jsx` (mismas tarjetas) | Imágenes de contenido sin borde; sobre fondo claro el canto se funde. | `.media-outline { outline: 1px solid oklch(0 0 0 / 0.1); outline-offset: -1px; }` en todas las imágenes de contenido. | Define el canto de la foto sin cambiar su tamaño ni teñirla de morado. |

---

## 9. Concentric radius

| Severidad | Ubicación | Antes | Después | Por qué |
| --- | --- | --- | --- | --- |
| **LOW** | `CategoriaStyles.css:5,85` · `Carrito.jsx:141` · `Register.jsx:54` | Tarjeta de 12 px con botón de 25 px dentro; control de cantidad `rounded` con `Button` de radio nativo; tarjeta `rounded-4` con cabecera a sangre. | Radio `2px` para todo el sistema (ver plan). Si se mantiene una superficie anidada: `outer = inner + padding + border`. | Radios que no encajan entre sí; el ojo detecta el desajuste aunque no sepa nombrarlo. |

---

## 10. Optical alignment

| Severidad | Ubicación | Antes | Después | Por qué |
| --- | --- | --- | --- | --- |
| **LOW** | `NavBar.jsx:231-237` · `Carrito.jsx:142-163` | Botón de buscar y stepper de cantidad con padding simétrico alrededor del icono. | `padding-inline-start: 16px; padding-inline-end: 14px;` en botones con icono final; ajustar a ojo ±1 px. | El icono parece desplazado hacia el borde cuando el padding es igual por ambos lados. |

---

## 11. Temporary surfaces (toast)

| Severidad | Ubicación | Antes | Después | Por qué |
| --- | --- | --- | --- | --- |
| **LOW** | `App.jsx:35` | `ToastContainer` con el tema por defecto de `react-toastify` (blanco, radio y sombra propios). | Tema con tokens: `--paper`, `--ink`, `--line`, radio `2px`, `--shadow-border`; icono de color semántico + texto. | Es la única superficie de la app que no sigue ningún sistema visual. |

---

## Bloqueantes fuera del alcance de `better-ui`

Estos puntos pertenecen a `better-accessibility` / `better-motion`, pero condicionan el rediseño y conviene resolverlos en la misma pasada:

- `Carousel.jsx:21-24` — autoplay de 6 s con `pause={false}`, controles que solo aparecen al pasar el ratón y sin botón de pausa. Incumple WCAG 2.2.2 y compite con el hero.
- `Carousel.css:99-113` — `fadeInUp` no está bajo `prefers-reduced-motion`.
- `Carousel.jsx` ignora la prop `images` que le pasa `Welcome.jsx:167-172`: los textos del carrusel están duplicados y distintos de los que se pasan por props.
- `Welcome.jsx:145-149` y `CategoriaProductos.jsx:119-123` — spinners con `text-primary` (azul) fuera del sistema.
- `App.jsx:21-25` — importa `../src/components/pages/admin/...` con `pages` en minúscula; la carpeta real es `Pages`. En Windows funciona, en un servidor Linux (build de producción) puede fallar.

---

## Verificación

| Comprobación | Estado |
| --- | --- |
| Lectura de todos los CSS de `frontend/src/css` | Hecho |
| Lectura de NavBar, Footer, Carrito, Categoría, Welcome, Login, Register, AdminLayout | Hecho |
| Hover real en dispositivo táctil | **No verificado** (sin navegador) |
| Foco de teclado en navbar, tarjetas y modales | **No verificado** |
| Estados de carga / vacío / error en pantalla | **No verificado** |
| Contraste medido con herramienta | Calculado a mano; pendiente de verificación con navegador |

**Resultado: `Block`.** Queda al menos un `HIGH` (hover en táctil). El resto son trabajo planificado para el rediseño.
