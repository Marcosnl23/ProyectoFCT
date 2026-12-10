// Importaciones de React y componentes de React Bootstrap
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Modal } from "react-bootstrap";
import { ArrowLeft, CreditCard, Minus, Plus, ShieldCheck, ShoppingBag, Trash2 } from "lucide-react";
// Importaciones de componentes comunes
import NavBar from "../../common/NavBar";
import Footer from "../../common/Footer";
// Importación del store de carrito
import useCarritoStore from "../../store/useCarritoStore";
import "../../../css/Carrito.css";

const precioFormatter = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
});

function Carrito() {
  // Extraer funciones y estado del store del carrito
  const {
    carrito,           // Array de productos en el carrito
    removeFromCarrito, // Función para eliminar producto
    clearCarrito,      // Función para vaciar carrito
    crearPedido       // Función para crear pedido
  } = useCarritoStore();

  // Estado local para controlar el modal de confirmación
  const [showConfirm, setShowConfirm] = useState(false);

  // Calcular el subtotal sumando precio * cantidad de cada producto
  const subtotal = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );

  // Por ahora el total es igual al subtotal (sin impuestos/envío)
  const total = subtotal;

  // Número total de unidades, para el encabezado y el resumen
  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  // Función para actualizar la cantidad de un producto
  const actualizarCantidad = (id, tallaId, nuevaCantidad) => {
    // Evitar cantidades negativas o cero
    if (nuevaCantidad < 1) return;

    // Actualizar cantidad del producto específico
    const carritoActualizado = carrito.map((item) =>
      item.id === id && item.tallaId === tallaId
        ? { ...item, cantidad: nuevaCantidad }
        : item
    );

    // Actualizar el estado en el store
    useCarritoStore.setState({ carrito: carritoActualizado });
  };

  // Manejadores para el modal de confirmación
  const handleConfirmShow = () => setShowConfirm(true);
  const handleConfirmClose = () => setShowConfirm(false);
  const handleConfirmYes = () => {
    crearPedido();
    setShowConfirm(false);
  };

  return (
    <div className="app-shell">
      {/* Barra de navegación */}
      <NavBar />

      {/* Contenido principal */}
      <main id="main-content" className="cart-page">
        <div className="container-site">
          <header className="cart-head">
            <div>
              <h1 className="t-h1">Carrito</h1>
              <p className="cart-head__meta">
                {totalUnidades === 1
                  ? "1 artículo"
                  : `${totalUnidades} artículos`}
              </p>
            </div>
            <Link className="cart-head__back" to="/welcome">
              Volver a la tienda
            </Link>
          </header>

          {carrito.length === 0 ? (
            // Estado vacío con acción real hacia la tienda
            <div className="state-block cart-empty">
              <ShoppingBag size={32} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
              <h2 className="state-block__title">Tu carrito está vacío</h2>
              <p className="state-block__text">
                Todavía no has añadido ninguna prenda. Explora las categorías y
                empieza por la que más te encaje.
              </p>
              <Link className="action-btn action-btn--primary" to="/welcome">
                Seguir comprando
              </Link>
            </div>
          ) : (
            <div className="cart-layout">
              {/* Columna izquierda: albaranes del carrito */}
              <section className="cart-lines" aria-label="Productos del carrito">
                <div className="cart-lines__head">
                  <span>Prenda</span>
                  <span>Importe</span>
                </div>

                {carrito.map((producto) => {
                  const clave = `${producto.id}-${producto.tallaId ?? "sin-talla"}`;

                  return (
                    <article className="cart-line" key={clave}>
                      <div className="cart-line__media">
                        <img
                          src={producto.imagen || "default-image.jpg"}
                          alt={producto.nombre}
                          className="cart-line__img media-outline"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.style.display = "none";
                          }}
                        />
                      </div>

                      <div className="cart-line__body">
                        <h2 className="cart-line__name">{producto.nombre}</h2>

                        <p className="cart-line__meta">
                          <span className="tag">
                            REF. {String(producto.id).padStart(3, "0")}
                          </span>
                          {producto.talla && (
                            <span>
                              Talla <strong>{producto.talla}</strong>
                            </span>
                          )}
                          <span>{precioFormatter.format(producto.precio)} / ud.</span>
                        </p>

                        <div className="cart-line__row">
                          <div
                            className="qty"
                            role="group"
                            aria-label={`Cantidad de ${producto.nombre}`}
                          >
                            <button
                              type="button"
                              className="qty__btn"
                              aria-label={`Quitar una unidad de ${producto.nombre}`}
                              onClick={() =>
                                actualizarCantidad(
                                  producto.id,
                                  producto.tallaId,
                                  producto.cantidad - 1
                                )
                              }
                              disabled={producto.cantidad <= 1}
                            >
                              <Minus size={16} strokeWidth={1.75} absoluteStrokeWidth aria-hidden="true" />
                            </button>
                            <span className="qty__value" aria-live="polite">
                              {producto.cantidad}
                            </span>
                            <button
                              type="button"
                              className="qty__btn"
                              aria-label={`Añadir una unidad de ${producto.nombre}`}
                              onClick={() =>
                                actualizarCantidad(
                                  producto.id,
                                  producto.tallaId,
                                  producto.cantidad + 1
                                )
                              }
                            >
                              <Plus size={16} strokeWidth={1.75} absoluteStrokeWidth aria-hidden="true" />
                            </button>
                          </div>

                          <p className="cart-line__subtotal">
                            {precioFormatter.format(producto.precio * producto.cantidad)}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="cart-line__remove"
                        aria-label={`Eliminar ${producto.nombre} del carrito`}
                        onClick={() => removeFromCarrito(producto.id, producto.tallaId)}
                      >
                        <Trash2 size={18} strokeWidth={1.75} absoluteStrokeWidth aria-hidden="true" />
                      </button>
                    </article>
                  );
                })}

                <div className="cart-lines__actions">
                  <button
                    type="button"
                    className="action-btn action-btn--ghost"
                    onClick={clearCarrito}
                  >
                    <Trash2 size={16} strokeWidth={1.75} absoluteStrokeWidth aria-hidden="true" />
                    Vaciar carrito
                  </button>
                  <Link className="action-btn action-btn--ghost" to="/welcome">
                    <ArrowLeft size={16} strokeWidth={1.75} absoluteStrokeWidth aria-hidden="true" />
                    Seguir comprando
                  </Link>
                </div>
              </section>

              {/* Columna derecha: resumen pegajoso */}
              <aside className="cart-summary" aria-labelledby="cart-summary-title">
                <h2 id="cart-summary-title" className="cart-summary__title">
                  Resumen del pedido
                </h2>

                <dl className="cart-summary__list">
                  <div className="cart-summary__row">
                    <dt>Subtotal</dt>
                    <dd>{precioFormatter.format(subtotal)}</dd>
                  </div>
                  <div className="cart-summary__row cart-summary__row--total">
                    <dt>Total</dt>
                    <dd>{precioFormatter.format(total)}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  className="action-btn action-btn--primary cart-summary__pay"
                  onClick={handleConfirmShow}
                >
                  <CreditCard size={18} strokeWidth={1.75} absoluteStrokeWidth aria-hidden="true" />
                  Finalizar pedido
                </button>

                <p className="cart-summary__note">
                  <ShieldCheck size={16} strokeWidth={1.75} absoluteStrokeWidth aria-hidden="true" />
                  Pago seguro con cifrado SSL
                </p>
              </aside>
            </div>
          )}
        </div>
      </main>

      <Footer />

      {/* Modal de confirmación de pedido */}
      <Modal
        show={showConfirm}
        onHide={handleConfirmClose}
        centered
        className="cart-modal"
        contentClassName="cart-modal__content"
      >
        <Modal.Header closeButton className="cart-modal__header">
          <Modal.Title className="cart-modal__title">Confirmar pedido</Modal.Title>
        </Modal.Header>
        <Modal.Body className="cart-modal__body">
          <p>¿Seguro que quieres realizar este pedido?</p>
          <p className="cart-modal__amount">
            Total: <strong>{precioFormatter.format(total)}</strong>
          </p>
        </Modal.Body>
        <Modal.Footer className="cart-modal__footer">
          <button
            type="button"
            className="action-btn action-btn--ghost"
            onClick={handleConfirmClose}
          >
            No
          </button>
          <button
            type="button"
            className="action-btn action-btn--primary"
            onClick={handleConfirmYes}
          >
            Sí, confirmar
          </button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default Carrito;
