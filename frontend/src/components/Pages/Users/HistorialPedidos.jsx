import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { PackageOpen } from "lucide-react";
import NavBar from "../../common/NavBar";
import Footer from "../../common/Footer";
import "../../../css/HistorialPedidos.css";

const precioFormatter = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
});

// La API todavía no devuelve un campo de estado; se interpreta si llega y,
// si no, el pedido se muestra como pendiente.
const estadoPedido = (estado) => {
  const valor = String(estado || "PENDIENTE").toUpperCase();

  if (valor.includes("ENTREG")) {
    return { texto: "Entregado", clase: "is-delivered" };
  }
  if (valor.includes("ENVI")) {
    return { texto: "Enviado", clase: "is-shipped" };
  }
  return { texto: "Pendiente", clase: "is-pending" };
};

const HistorialPedidos = () => {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPedidos = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("No se encontró el token. Por favor, inicie sesión.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          "http://localhost:8080/api/pedidos/usuario",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token.trim()}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Error al obtener el historial de pedidos.");
        }

        const data = await response.json();
        setPedidos(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPedidos();
  }, []);

  return (
    <div className="app-shell">
      <NavBar />

      <main id="main-content" className="orders-page">
        <div className="container-site">
          <header className="orders-head">
            <div>
              <h1 className="t-h1">Historial de pedidos</h1>
              <p className="orders-head__meta">
                {loading
                  ? "Cargando pedidos…"
                  : pedidos.length === 1
                  ? "1 pedido registrado"
                  : `${pedidos.length} pedidos registrados`}
              </p>
            </div>
            <Link className="orders-head__back" to="/welcome">
              Volver a la tienda
            </Link>
          </header>

          {loading ? (
            <div className="page-status">
              <div className="loader" aria-hidden="true" />
              <p role="status">Cargando tu historial…</p>
            </div>
          ) : error ? (
            <div className="state-block state-block--error" role="alert">
              <h2 className="state-block__title">No se pudo cargar el historial</h2>
              <p className="state-block__text">{error}</p>
              <Link className="action-btn action-btn--ghost" to="/welcome">
                Volver al inicio
              </Link>
            </div>
          ) : pedidos.length === 0 ? (
            <div className="state-block orders-empty">
              <PackageOpen size={32} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
              <h2 className="state-block__title">Sin pedidos todavía</h2>
              <p className="state-block__text">
                Cuando confirmes tu primer pedido, aparecerá aquí con su
                referencia y su estado.
              </p>
              <Link className="action-btn action-btn--primary" to="/welcome">
                Empezar a comprar
              </Link>
            </div>
          ) : (
            <div className="orders-list">
              {pedidos.map((pedido, index) => {
                const estado = estadoPedido(pedido.estado);
                const referencia = String(pedido.id ?? index + 1).padStart(4, "0");

                return (
                  <article className="order" key={pedido.id ?? index}>
                    <header className="order__head">
                      <div className="order__ident">
                        <span className="tag">REF. PED. {referencia}</span>
                        <time
                          className="order__date"
                          dateTime={pedido.fecha || undefined}
                        >
                          {new Date(pedido.fecha).toLocaleDateString("es-ES")}
                        </time>
                      </div>

                      <span className={`order__status ${estado.clase}`}>
                        {estado.texto}
                      </span>

                      <p className="order__total">
                        {precioFormatter.format(pedido.total)}
                      </p>
                    </header>

                    <ul className="order__lines">
                      {pedido.detalles?.map((detalle) => (
                        <li className="order-line" key={detalle.id}>
                          <img
                            className="order-line__img media-outline"
                            src={detalle.producto?.imagen || "default-image.jpg"}
                            alt={detalle.producto?.nombre || "Producto"}
                          />

                          <div className="order-line__body">
                            <p className="order-line__name">
                              {detalle.producto?.nombre || "Producto"}
                            </p>
                            <p className="order-line__meta">
                              <span>
                                Talla <strong>{detalle.talla?.talla || "N/A"}</strong>
                              </span>
                              <span>Cantidad {detalle.cantidad}</span>
                              <span>{precioFormatter.format(detalle.precio)} / ud.</span>
                            </p>
                          </div>

                          <p className="order-line__subtotal">
                            {precioFormatter.format(detalle.cantidad * detalle.precio)}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default HistorialPedidos;
