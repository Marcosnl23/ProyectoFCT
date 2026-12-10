import React, { useEffect, useState } from "react";
import { Nav, Tab, Form } from "react-bootstrap";
import { Link } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import NavBar from "../../common/NavBar";
import Footer from "../../common/Footer";
import imagen1 from "../../../assets/image1.jpg";
import imagen2 from "../../../assets/image2.jpg";
import imagen3 from "../../../assets/image3.jpg";
import {
  Truck,
  RotateCcw,
  Ruler,
  Headset,
  Star,
} from "lucide-react";
import "../../../css/CategoriaStyles.css";
import "../../../css/Welcome.css";

const lookbook = [
  {
    src: imagen1,
    alt: "Look 01 de la colección: prenda de calle en exterior.",
    caption: "Look 01",
  },
  {
    src: imagen2,
    alt: "Look 02 de la colección: prenda de calle en exterior.",
    caption: "Look 02",
  },
  {
    src: imagen3,
    alt: "Look 03 de la colección: prenda de calle en exterior.",
    caption: "Look 03",
  },
];

const Estrellas = ({ puntuacion }) => {
  const total = Number(puntuacion) || 0;

  return (
    <p
      className="reviews__stars"
      role="img"
      aria-label={`${total} de 5 estrellas`}
    >
      {Array.from({ length: 5 }).map((_, idx) => (
        <Star
          key={idx}
          size={14}
          strokeWidth={1.5}
          absoluteStrokeWidth
          fill={idx < total ? "currentColor" : "none"}
          className={idx < total ? "is-filled" : "is-empty"}
          aria-hidden="true"
        />
      ))}
    </p>
  );
};

const ReviewQuote = ({ valoracion, featured = false }) => (
  <blockquote className={`review ${featured ? "review--featured" : ""}`}>
    <Estrellas puntuacion={valoracion.puntuacion} />
    <p className="review__text">“{valoracion.comentario}”</p>
    <footer className="review__footer">
      <span className="review__author">
        — {valoracion.usuario?.nombre || "Cliente"}
      </span>
      <span className="review__badge tag">Cliente registrado</span>
    </footer>
  </blockquote>
);

function Welcome() {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [valoraciones, setValoraciones] = useState([]);
  const [miValoracion, setMiValoracion] = useState({
    comentario: "",
    puntuacion: 5,
  });
  const [yaValorado, setYaValorado] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("No se encontró token de autenticación.");
        setLoading(false);
        return;
      }
      try {
        // Decodificar token para obtener el username
        const decoded = jwtDecode(token);

        // Obtener categorías
        const categoriasRes = await axios.get(
          "http://localhost:8080/api/categorias",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setCategorias(categoriasRes.data);

        // Obtener valoraciones
        const valoracionesRes = await axios.get(
          "http://localhost:8080/api/valoraciones",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setValoraciones(valoracionesRes.data);

        // Verificar si el usuario ya ha valorado
        const yaExiste = valoracionesRes.data.some(
          (v) => v.usuario?.username === decoded.sub
        );
        setYaValorado(yaExiste);

        setLoading(false);
      } catch (err) {
        console.error("Error al cargar los datos:", err);
        setError("Error al cargar los datos.");
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const renderCategorias = (categoriasToRender) => {
    if (categoriasToRender.length === 0) {
      return (
        <div className="state-block">
          <p className="state-block__title">Sin categorías</p>
          <p className="state-block__text">
            No hay categorías disponibles en esta selección.
          </p>
        </div>
      );
    }

    return (
      <div
        className={`category-grid ${
          categoriasToRender.length >= 3 ? "category-grid--asymmetric" : ""
        }`}
      >
        {categoriasToRender.map((categoria) => (
          <Link
            key={categoria.id}
            to={`/categoria/${categoria.id}`}
            className="category-tile"
          >
            <div className="category-tile__media">
              <img
                src={categoria.imagen || imagen1}
                alt=""
                className="category-tile__img media-outline"
                loading="lazy"
              />
              <span className="tag category-tile__ref" aria-hidden="true">
                CAT. {String(categoria.id).padStart(2, "0")}
              </span>
            </div>
            <div className="category-tile__body">
              <p className="category-tile__meta t-tag">
                {categoria.genero || "Unisex"}
              </p>
              <h3 className="category-tile__name">{categoria.nombre}</h3>
              <p className="category-tile__desc">
                {categoria.descripcion ||
                  `Explora nuestra colección de ${categoria.nombre}`}
              </p>
            </div>
          </Link>
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="app-shell">
        <NavBar />
        <main id="main-content" className="page-status">
          <div className="loader" aria-hidden="true" />
          <p role="status">Cargando la tienda…</p>
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-shell">
        <NavBar />
        <main id="main-content" className="page-status">
          <div className="state-block state-block--error" role="alert">
            <h1 className="state-block__title">No se pudo cargar la tienda</h1>
            <p className="state-block__text">{error}</p>
            <Link className="action-btn action-btn--ghost" to="/">
              Volver al inicio de sesión
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const categoriasHombre = categorias.filter((cat) => cat.genero === "Hombre");
  const categoriasMujer = categorias.filter((cat) => cat.genero === "Mujer");

  return (
    <div className="app-shell">
      <NavBar />

      <main id="main-content" className="home">
        {/* Hero partido: texto a la izquierda, foto a la derecha */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__copy">
            <h1 id="hero-title" className="t-display hero__title">
              Hecho para la calle.
            </h1>
            <p className="hero__text">
              Prendas de diario, sin ruido. Cortes rectos, tejidos honestos y
              una sola idea: vestir para salir.
            </p>
            <div className="hero__actions">
              <a href="#categorias" className="action-btn action-btn--primary">
                Ver colección
              </a>
              <a href="#lookbook" className="action-btn action-btn--ghost">
                Novedades
              </a>
            </div>
          </div>
          <div className="hero__media">
            <img
              src={imagen1}
              alt="Lookbook de Marcos Streetwear"
              className="hero__img media-outline"
            />
            <div className="hero__tag">
              <span className="t-tag">REF. 001</span>
              <strong>{categorias.length} categorías</strong>
            </div>
          </div>
        </section>

        {/* Tira de cuidado de 4 datos */}
        <section className="care" aria-label="Información de compra">
          <div className="container-site care__inner">
            <div className="care__item">
              <Truck size={22} strokeWidth={1.75} aria-hidden="true" />
              <div>
                <p className="care__title">Envío 24–48 h</p>
                <p className="care__text">En península</p>
              </div>
            </div>
            <div className="care__item">
              <RotateCcw size={22} strokeWidth={1.75} aria-hidden="true" />
              <div>
                <p className="care__title">30 días para cambios</p>
                <p className="care__text">Devoluciones sencillas</p>
              </div>
            </div>
            <div className="care__item">
              <Ruler size={22} strokeWidth={1.75} aria-hidden="true" />
              <div>
                <p className="care__title">Tallas XS–XXL</p>
                <p className="care__text">Guía de tallas disponible</p>
              </div>
            </div>
            <div className="care__item">
              <Headset size={22} strokeWidth={1.75} aria-hidden="true" />
              <div>
                <p className="care__title">Soporte</p>
                <p className="care__text">Lun–Vie, 9:00–20:00</p>
              </div>
            </div>
          </div>
        </section>

        {/* Tira de lookbook estática */}
        <section
          id="lookbook"
          className="lookbook"
          aria-labelledby="lookbook-title"
        >
          <div className="container-site">
            <div className="section-head">
              <h2 id="lookbook-title" className="t-h2">
                Lookbook
              </h2>
              <span className="section-head__meta">Nueva temporada</span>
            </div>
            <div className="lookbook__grid">
              {lookbook.map((foto) => (
                <figure key={foto.caption} className="lookbook__item">
                  <img
                    src={foto.src}
                    alt={foto.alt}
                    className="lookbook__img media-outline"
                    loading="lazy"
                  />
                  <figcaption className="lookbook__caption t-tag">
                    {foto.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Categorías con tabs y grid asimétrico */}
        <section
          id="categorias"
          className="categories"
          aria-labelledby="categorias-title"
        >
          <div className="container-site">
            <div className="section-head">
              <h2 id="categorias-title" className="t-h2">
                Categorías
              </h2>
              <span className="section-head__meta">
                {categorias.length} categorías
              </span>
            </div>

            <Tab.Container id="categorias-tabs" defaultActiveKey="todos">
              <Nav className="category-tabs">
                <Nav.Item>
                  <Nav.Link eventKey="todos" className="category-tabs__link">
                    Todos
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="hombre" className="category-tabs__link">
                    Hombre
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="mujer" className="category-tabs__link">
                    Mujer
                  </Nav.Link>
                </Nav.Item>
              </Nav>
              <Tab.Content>
                <Tab.Pane eventKey="todos">
                  {renderCategorias(categorias)}
                </Tab.Pane>
                <Tab.Pane eventKey="hombre">
                  {renderCategorias(categoriasHombre)}
                </Tab.Pane>
                <Tab.Pane eventKey="mujer">
                  {renderCategorias(categoriasMujer)}
                </Tab.Pane>
              </Tab.Content>
            </Tab.Container>
          </div>
        </section>

        {/* Reseñas: una cita grande + dos pequeñas */}
        <section
          className="reviews"
          aria-labelledby="reviews-title"
        >
          <div className="container-site">
            <div className="section-head">
              <h2 id="reviews-title" className="t-h2">
                Lo que dicen los clientes
              </h2>
              <span className="section-head__meta">
                {valoraciones.length} valoraciones
              </span>
            </div>

            {valoraciones.length === 0 ? (
              <div className="state-block">
                <p className="state-block__title">Todavía sin valoraciones</p>
                <p className="state-block__text">
                  Sé el primero en contar cómo te sienta la ropa.
                </p>
              </div>
            ) : (
              <div className="reviews__grid">
                <ReviewQuote valoracion={valoraciones[0]} featured />
                {valoraciones.length > 1 && (
                  <div className="reviews__aside">
                    {valoraciones.slice(1, 3).map((valoracion) => (
                      <ReviewQuote
                        key={valoracion.id}
                        valoracion={valoracion}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Formulario de nueva valoración */}
            <div className="review-form">
              <h3 className="t-h3 review-form__heading">
                Tu opinión nos importa
              </h3>

              {yaValorado ? (
                <p className="review-form__done" role="status">
                  Ya has enviado tu valoración. Gracias.
                </p>
              ) : (
                <Form
                  className="review-form__form"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const token = localStorage.getItem("token");
                    if (!token) {
                      alert("No estás autenticado.");
                      return;
                    }

                    try {
                      // Decodificamos el token para obtener el username actual
                      const decoded = jwtDecode(token);

                      // Enviamos la valoración con los datos necesarios
                      const response = await axios.post(
                        "http://localhost:8080/api/valoraciones/crear",
                        {
                          comentario: miValoracion.comentario,
                          puntuacion: miValoracion.puntuacion,
                          username: decoded.sub,
                        },
                        {
                          headers: {
                            Authorization: `Bearer ${token}`,
                            "Content-Type": "application/json",
                          },
                        }
                      );

                      // Actualizamos el estado tras enviar
                      setValoraciones([...valoraciones, response.data]);
                      setYaValorado(true);
                      setMiValoracion({ comentario: "", puntuacion: 5 });
                    } catch (err) {
                      console.error("Error al enviar valoración:", err);
                      alert("Error al enviar la valoración.");
                    }
                  }}
                >
                  <Form.Group
                    className="review-form__field"
                    controlId="valoracion-comentario"
                  >
                    <Form.Label>Comentario</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      value={miValoracion.comentario}
                      onChange={(e) =>
                        setMiValoracion({
                          ...miValoracion,
                          comentario: e.target.value,
                        })
                      }
                      required
                      placeholder="Escribe tu opinión sobre la tienda..."
                      className="review-form__control"
                    />
                  </Form.Group>

                  <Form.Group
                    className="review-form__field"
                    controlId="valoracion-puntuacion"
                  >
                    <Form.Label>Puntuación</Form.Label>
                    <Form.Select
                      value={miValoracion.puntuacion}
                      onChange={(e) =>
                        setMiValoracion({
                          ...miValoracion,
                          puntuacion: parseInt(e.target.value),
                        })
                      }
                      required
                      className="review-form__control"
                    >
                      {[5, 4, 3, 2, 1].map((val) => (
                        <option key={val} value={val}>
                          {val} estrella{val !== 1 && "s"}
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>

                  <button
                    type="submit"
                    className="action-btn action-btn--ink review-form__submit"
                  >
                    Enviar valoración
                  </button>
                </Form>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Welcome;
