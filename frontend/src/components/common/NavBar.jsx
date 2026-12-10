import React, { useState, useEffect } from "react";
import { Navbar, Container, Nav, NavDropdown, Form } from "react-bootstrap";
import {
  Heart,
  ShoppingBag,
  Search,
  User,
  Settings,
  History,
  LogOut,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import axios from "axios";
import "../../css/NavBar.css";
import logo from "../../assets/logo.png";
import useFavoritosStore from "../store/useFavoritosStore"; // Store de favoritos
import useCarritoStore from "../store/useCarritoStore"; // Store de carrito

const precioFormatter = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
});

function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const [activePath, setActivePath] = useState("/");
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const navigate = useNavigate();

  const { favoritos } = useFavoritosStore();
  const { carrito } = useCarritoStore(); // Carrito desde el store

  // Calcular el número total de productos en el carrito
  const totalProductosCarrito = carrito.reduce(
    (acc, item) => acc + item.cantidad,
    0
  );

  const hayFavoritos = favoritos.length > 0;

  // Estado para los datos del usuario
  const [user, setUser] = useState({
    username: "",
    nombre: "",
    apellidos: "",
    email: "",
    rol: "",
  });

  // Decodificar el token y obtener los datos del usuario
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decodedToken = jwtDecode(token);
        console.log("Token decodificado:", decodedToken);
        const currentTime = Date.now() / 1000;

        if (decodedToken.exp < currentTime) {
          console.warn(
            "El token ha expirado. Redirigiendo al inicio de sesión..."
          );
          localStorage.removeItem("token");
          navigate("/login");
        } else {
          // Extraer el rol correctamente del array role
          const rol = decodedToken.role?.[0]?.authority || "USER";
          console.log("Rol extraído:", rol);

          setUser({
            username: decodedToken.sub || decodedToken.username || "",
            nombre: decodedToken.nombre || "",
            apellidos: decodedToken.apellidos || "",
            email: decodedToken.email || "",
            rol: rol,
          });
        }
      } catch (error) {
        console.error("Error al decodificar el token:", error);
        localStorage.removeItem("token");
        navigate("/login");
      }
    }
  }, [navigate]);

  // Manejar el scroll para compactar el navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Actualizar la ruta activa
  useEffect(() => {
    setActivePath(location.pathname);
  }, [location]);

  const isActive = (path) => (activePath === path ? "is-active" : "");

  // Llamada a la API cuando cambia el searchQuery
  useEffect(() => {
    const fetchSuggestions = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        console.error("No se encontró el token. Por favor, inicie sesión.");
        return;
      }
      if (searchQuery.trim().length === 0) {
        setSuggestions([]);
        return;
      }

      try {
        const response = await fetch(
          `http://localhost:8080/api/productos?nombre=${encodeURIComponent(
            searchQuery
          )}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) throw new Error("Error al obtener productos");
        const data = await response.json();
        setSuggestions(data.slice(0, 5)); // máximo 5 sugerencias
      } catch (error) {
        console.error("Error al buscar productos:", error);
        setSuggestions([]);
      }
    };

    // Pequeño debounce para no llamar en cada letra
    const timeoutId = setTimeout(fetchSuggestions, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/buscar?q=${encodeURIComponent(searchQuery)}`);
      setSuggestions([]);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion.nombre);
    navigate(`/buscar?q=${encodeURIComponent(suggestion.nombre)}`);
    setSuggestions([]);
  };

  // Manejar el cierre de sesión
  const handleLogout = async () => {
    try {
      // Obtener el token del localStorage
      const token = localStorage.getItem("token");

      // Llamar al endpoint de logout
      await axios.post(
        "http://localhost:8080/auth/api/logout",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Eliminar el token del localStorage
      localStorage.removeItem("token");

      // Redirigir a la página de inicio
      window.location.href = "/";
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
      // Aún así, limpiamos el localStorage y redirigimos
      localStorage.removeItem("token");
      window.location.href = "/";
    }
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Saltar al contenido
      </a>

      <Navbar
        expand="lg"
        fixed="top"
        className={`site-navbar ${isScrolled ? "site-navbar--scrolled" : ""}`}
      >
        <Container className="site-navbar__inner">
          <Navbar.Brand as={Link} to="/welcome" className="site-brand">
            <img
              src={logo}
              height="30"
              width="30"
              className="site-brand__mark"
              alt=""
              aria-hidden="true"
            />
            <span className="site-brand__word">Marcos Streetwear</span>
          </Navbar.Brand>

          <Navbar.Toggle
            aria-controls="basic-navbar-nav"
            aria-label="Abrir menú de navegación"
            className="site-navbar__toggle"
          />

          <Navbar.Collapse id="basic-navbar-nav" className="site-navbar__collapse">
            <Nav className="site-nav">
              <Nav.Link
                as={Link}
                to="/welcome"
                className={`site-nav__link ${isActive("/welcome")}`}
              >
                Tienda
              </Nav.Link>
              <Nav.Link
                as={Link}
                to="/Contacto"
                className={`site-nav__link ${isActive("/Contacto")}`}
              >
                Contacto
              </Nav.Link>
            </Nav>

            <Form
              onSubmit={handleSearch}
              className="site-search"
              role="search"
            >
              <div className="site-search__field">
                <Form.Control
                  type="search"
                  placeholder="Buscar productos..."
                  aria-label="Buscar productos"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="site-search__input"
                  autoComplete="off"
                />
                <button
                  type="submit"
                  className="site-search__submit"
                  aria-label="Buscar"
                >
                  <Search
                    size={16}
                    strokeWidth={2}
                    absoluteStrokeWidth
                    aria-hidden="true"
                  />
                </button>
              </div>

              {suggestions.length > 0 && (
                <div className="site-search__suggestions">
                  {suggestions.map((suggestion, idx) => (
                    <button
                      key={suggestion.id || idx}
                      type="button"
                      className="site-search__suggestion"
                      onClick={() => handleSuggestionClick(suggestion)}
                    >
                      <span className="site-search__suggestion-name">
                        {suggestion.nombre}
                      </span>
                      {suggestion.precio != null &&
                        Number.isFinite(Number(suggestion.precio)) && (
                        <span className="site-search__suggestion-price">
                          {precioFormatter.format(Number(suggestion.precio))}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </Form>

            <Nav className="site-actions">
              {/* Favoritos */}
              <Nav.Link
                as={Link}
                to="/favoritos"
                className={`site-action ${isActive("/favoritos")}`}
                aria-label={`Favoritos (${favoritos.length})`}
                aria-pressed={hayFavoritos}
                title="Favoritos"
              >
                <Heart
                  size={20}
                  strokeWidth={1.75}
                  absoluteStrokeWidth
                  fill={hayFavoritos ? "currentColor" : "none"}
                  aria-hidden="true"
                />
                <span className="site-action__count" aria-hidden="true">
                  {favoritos.length}
                </span>
              </Nav.Link>

              {/* Carrito */}
              <Nav.Link
                as={Link}
                to="/cart"
                className={`site-action ${isActive("/cart")}`}
                aria-label={`Carrito (${totalProductosCarrito} artículos)`}
                title="Carrito"
              >
                <ShoppingBag
                  size={20}
                  strokeWidth={1.75}
                  absoluteStrokeWidth
                  aria-hidden="true"
                />
                {totalProductosCarrito > 0 && (
                  <span
                    className="site-action__count site-action__count--filled"
                    aria-hidden="true"
                  >
                    {totalProductosCarrito}
                  </span>
                )}
              </Nav.Link>

              {/* Menú de usuario */}
              <NavDropdown
                align="end"
                title={
                  <span className="site-action site-action--user">
                    <User
                      size={20}
                      strokeWidth={1.75}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                    <span className="visually-hidden">Cuenta</span>
                  </span>
                }
                id="user-nav-dropdown"
                className="site-user-menu"
              >
                <NavDropdown.ItemText className="site-user__meta">
                  <strong>
                    {user.nombre} {user.apellidos}
                  </strong>
                  <small>{user.email}</small>
                </NavDropdown.ItemText>

                {user.rol?.toLowerCase() === "admin" && (
                  <NavDropdown.Item
                    as={Link}
                    to="/admin"
                    className={isActive("/admin")}
                  >
                    <Settings
                      size={16}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    Panel Admin
                  </NavDropdown.Item>
                )}

                <NavDropdown.Item as={Link} to="/historial" className={isActive("/historial")}>
                  <History size={16} strokeWidth={1.75} aria-hidden="true" />
                  Historial de Pedidos
                </NavDropdown.Item>

                <NavDropdown.Divider />

                <NavDropdown.Item onClick={handleLogout} className="logout-item">
                  <LogOut size={16} strokeWidth={1.75} aria-hidden="true" />
                  Cerrar Sesión
                </NavDropdown.Item>
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}

export default NavBar;
