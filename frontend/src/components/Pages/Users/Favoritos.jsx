import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { HeartOff, Trash2 } from "lucide-react";
import Navbar from "../../common/NavBar";
import Footer from "../../common/Footer";
import useFavoritosStore from "../../store/useFavoritosStore";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import "../../../css/Favoritos.css";

const precioFormatter = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
});

function Favoritos() {
  const { toggleFavorito } = useFavoritosStore(); // Usar Zustand para manejar favoritos
  const [productos, setProductos] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true); // Estado para el indicador de carga

  // Obtener el username del token
  const getUsernameFromToken = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setError("No se encontró el token. Por favor, inicie sesión.");
      return null;
    }
    try {
      const decodedToken = jwtDecode(token);
      return decodedToken.sub || decodedToken.username; // Ajusta según el campo del token
    } catch (err) {
      console.error("Error al decodificar el token:", err);
      setError("Token inválido. Por favor, inicie sesión.");
      return null;
    }
  };

  // Obtener los productos favoritos desde la API
  useEffect(() => {
    const fetchFavoritos = async () => {
      setLoading(true); // Mostrar el indicador de carga
      const token = localStorage.getItem("token");
      const username = getUsernameFromToken();
      if (!token || !username) {
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get(`http://localhost:8080/api/favoritos/${username}`, {
          headers: {
            Authorization: `Bearer ${token}`, // Incluir el token en los headers
          },
        });
        setProductos(response.data); // Asume que el backend devuelve los productos favoritos directamente
      } catch (err) {
        console.error("Error al obtener los favoritos:", err);
        setError("Error al cargar los favoritos. Por favor, intente más tarde.");
      } finally {
        setLoading(false); // Ocultar el indicador de carga
      }
    };

    fetchFavoritos();
  }, []);

  // Manejar la eliminación de un producto de favoritos
  const handleEliminarFavorito = (productoId) => {
    toggleFavorito(productoId); // Actualizar Zustand y el backend
    setProductos((prevProductos) =>
      prevProductos.filter((producto) => producto.id !== productoId) // Eliminar del estado local
    );
  };

  return (
    <div className="app-shell">
      <Navbar />

      <main id="main-content" className="favorites-page">
        <div className="container-site">
          <header className="favorites-head">
            <div>
              <h1 className="t-h1">Favoritos</h1>
              <p className="favorites-head__meta">
                {productos.length === 1
                  ? "1 prenda guardada"
                  : `${productos.length} prendas guardadas`}
              </p>
            </div>
            <Link className="favorites-head__back" to="/welcome">
              Volver a la tienda
            </Link>
          </header>

          {loading ? (
            <div className="page-status">
              <div className="loader" aria-hidden="true" />
              <p role="status">Cargando tus favoritos…</p>
            </div>
          ) : error ? (
            <div className="state-block state-block--error" role="alert">
              <h2 className="state-block__title">No se pudieron cargar los favoritos</h2>
              <p className="state-block__text">{error}</p>
              <Link className="action-btn action-btn--ghost" to="/welcome">
                Volver al inicio
              </Link>
            </div>
          ) : productos.length === 0 ? (
            <div className="state-block favorites-empty">
              <HeartOff size={32} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
              <h2 className="state-block__title">Todavía no tienes favoritos</h2>
              <p className="state-block__text">
                Marca el corazón de las prendas que te interesen y las
                encontrarás aquí.
              </p>
              <Link className="action-btn action-btn--primary" to="/welcome">
                Explorar la tienda
              </Link>
            </div>
          ) : (
            <section className="favorites-list" aria-label="Prendas favoritas">
              <div className="favorites-list__head">
                <span>Prenda</span>
                <span>Precio</span>
              </div>

              {productos.map((producto) => (
                <article className="favorite-line" key={producto.id}>
                  <div className="favorite-line__media">
                    <img
                      src={producto.imagen || "default-image.jpg"}
                      alt={producto.nombre}
                      className="favorite-line__img media-outline"
                    />
                  </div>

                  <div className="favorite-line__body">
                    <h2 className="favorite-line__name">{producto.nombre}</h2>
                    <p className="favorite-line__meta">
                      <span className="tag">
                        REF. {String(producto.id).padStart(3, "0")}
                      </span>
                      {producto.categoria?.nombre && (
                        <span>{producto.categoria.nombre}</span>
                      )}
                    </p>
                  </div>

                  <p className="favorite-line__price">
                    {producto.precio != null
                      ? precioFormatter.format(Number(producto.precio))
                      : "—"}
                  </p>

                  <div className="favorite-line__actions">
                    {producto.categoria?.id && (
                      <Link
                        className="action-btn action-btn--ghost favorite-line__link"
                        to={`/categoria/${producto.categoria.id}`}
                      >
                        Ver categoría
                      </Link>
                    )}
                    <button
                      type="button"
                      className="favorite-line__remove"
                      onClick={() => handleEliminarFavorito(producto.id)}
                      aria-label={`Quitar ${producto.nombre} de favoritos`}
                    >
                      <Trash2 size={18} strokeWidth={1.75} absoluteStrokeWidth aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Favoritos;
