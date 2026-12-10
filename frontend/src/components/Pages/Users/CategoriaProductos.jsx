import React, { useCallback, useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { Heart } from "lucide-react";
import Navbar from "../../common/NavBar"; // Componente NavBar
import Footer from "../../common/Footer"; // Componente Footer
import useFavoritosStore from "../../store/useFavoritosStore"; // Store de favoritos
import useCarritoStore from "../../store/useCarritoStore"; // Store del carrito
import { toast } from "react-toastify"; // Notificaciones
import "../../../css/ProductoStyles.css";

const precioFormatter = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
});

function CategoriaProductos() {
  const { categoriaId } = useParams(); // ID de la categoría desde la URL
  const { favoritos, toggleFavorito } = useFavoritosStore();
  const { addToCarrito } = useCarritoStore();
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [nombreCategoria, setNombreCategoria] = useState("");
  const navigate = useNavigate();
  const [tallasPorProducto, setTallasPorProducto] = useState({});
  const [tallasSeleccionadas, setTallasSeleccionadas] = useState({});

  // Obtener las tallas del producto
  const obtenerTallas = useCallback(async (productoId) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("No se encontró el token. Por favor, inicie sesión.");
        return;
      }

      const response = await axios.get(
        `http://localhost:8080/api/tallas/producto/${productoId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTallasPorProducto((prevState) => ({
        ...prevState,
        [productoId]: response.data.filter((t) => t && t.id),
      }));
    } catch (err) {
      console.error(
        `Error al obtener las tallas para el producto ${productoId}:`,
        err
      );
    }
  }, []);

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setError("No se encontró el token. Por favor, inicie sesión.");
          setLoading(false);
          return;
        }

        const response = await axios.get(
          `http://localhost:8080/api/productos/categoria/${categoriaId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        // Obtener el nombre de la categoría
        try {
          const categoriaResponse = await axios.get(
            `http://localhost:8080/api/categorias/${categoriaId}`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );
          if (categoriaResponse.data && categoriaResponse.data.nombre) {
            setNombreCategoria(categoriaResponse.data.nombre);
          }
        } catch (catErr) {
          console.error("Error al obtener el nombre de la categoría:", catErr);
        }

        setProductos(response.data);

        // Obtener las tallas para cada producto
        response.data.forEach((producto) => {
          obtenerTallas(producto.id);
        });

        setLoading(false);
      } catch (err) {
        if (err.response && err.response.status === 401) {
          setError(
            "Token inválido o expirado. Redirigiendo al inicio de sesión..."
          );
          localStorage.removeItem("token");
          setTimeout(() => navigate("/"), 3000);
        } else {
          setError("Error al cargar los productos. Intente más tarde.");
        }
        setLoading(false);
      }
    };

    fetchProductos();
  }, [categoriaId, navigate, obtenerTallas]);

  if (loading) {
    return (
      <div className="app-shell">
        <Navbar />
        <main id="main-content" className="page-status">
          <div className="loader" aria-hidden="true" />
          <p role="status">Cargando productos…</p>
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-shell">
        <Navbar />
        <main id="main-content" className="page-status">
          <div className="state-block state-block--error" role="alert">
            <h1 className="state-block__title">No se pudo cargar la categoría</h1>
            <p className="state-block__text">{error}</p>
            <Link className="action-btn action-btn--ghost" to="/welcome">
              Volver al inicio
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const handleTallaSeleccionada = (productoId, talla) => {
    setTallasSeleccionadas((prevState) => ({
      ...prevState,
      [productoId]: prevState[productoId] === talla.id ? null : talla.id, // Deseleccionar si ya está
    }));
  };

  const handleAñadirAlCarrito = (producto) => {
    const tallaSeleccionadaId = tallasSeleccionadas[producto.id];
    if (tallasPorProducto[producto.id] && !tallaSeleccionadaId) {
      toast.error(
        "Por favor, selecciona una talla antes de añadir al carrito."
      );
      return;
    }

    addToCarrito(producto, tallaSeleccionadaId);
    toast.success("Producto añadido al carrito.");
  };

  return (
    <div className="app-shell">
      <Navbar />
      <main id="main-content" className="category-page">
        <div className="container-site">
          <header className="category-head">
            <div>
              <h1 className="t-h1">
                {nombreCategoria || "Productos de la categoría"}
              </h1>
              <p className="category-head__count">
                {productos.length} producto{productos.length === 1 ? "" : "s"}
              </p>
            </div>
            <Link className="category-head__back" to="/welcome">
              Volver al inicio
            </Link>
          </header>

          {productos.length === 0 ? (
            <div className="state-block">
              <p className="state-block__title">Sin productos</p>
              <p className="state-block__text">
                No hay productos disponibles en esta categoría.
              </p>
              <Link className="action-btn action-btn--ghost" to="/welcome">
                Ver todas las categorías
              </Link>
            </div>
          ) : (
            <div className="product-grid">
              {productos.map((producto) => {
                const esFavorito = favoritos.includes(producto.id);
                const tallas = tallasPorProducto[producto.id] || [];
                const tallaSeleccionada = tallasSeleccionadas[producto.id];

                return (
                  <article key={producto.id} className="product-card">
                    <div className="product-card__media">
                      <img
                        className="product-card__img media-outline"
                        src={producto.imagen || "default-image.jpg"}
                        alt={producto.nombre}
                        loading="lazy"
                      />
                      <span className="tag product-card__ref">
                        REF. {String(producto.id).padStart(3, "0")}
                      </span>
                      <button
                        type="button"
                        className="product-card__fav"
                        aria-label={
                          esFavorito
                            ? `Quitar ${producto.nombre} de favoritos`
                            : `Añadir ${producto.nombre} a favoritos`
                        }
                        aria-pressed={esFavorito}
                        onClick={() => toggleFavorito(producto.id)}
                      >
                        <Heart
                          size={18}
                          strokeWidth={1.75}
                          absoluteStrokeWidth
                          fill={esFavorito ? "currentColor" : "none"}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <div className="product-card__body">
                      <h2 className="product-card__name">{producto.nombre}</h2>

                      {producto.precio != null &&
                        Number.isFinite(Number(producto.precio)) && (
                        <p className="product-card__price">
                          {precioFormatter.format(Number(producto.precio))}
                        </p>
                      )}

                      {tallas.length > 0 && (
                        <div
                          className="product-card__sizes"
                          role="group"
                          aria-label={`Tallas de ${producto.nombre}`}
                        >
                          <span className="product-card__sizes-label t-tag">
                            Tallas
                          </span>
                          <div className="size-strip">
                            {tallas.map((talla) => (
                              <button
                                key={talla.id}
                                type="button"
                                className={`size-chip ${
                                  tallaSeleccionada === talla.id
                                    ? "is-selected"
                                    : ""
                                }`}
                                aria-pressed={tallaSeleccionada === talla.id}
                                onClick={() =>
                                  handleTallaSeleccionada(producto.id, talla)
                                }
                              >
                                {talla.talla}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      <button
                        type="button"
                        className="action-btn action-btn--primary product-card__add"
                        onClick={() => handleAñadirAlCarrito(producto)}
                      >
                        Añadir a la cesta
                      </button>
                    </div>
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
}

export default CategoriaProductos;
