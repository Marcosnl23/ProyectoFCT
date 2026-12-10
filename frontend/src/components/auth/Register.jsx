import React, { useState } from "react";
import { Form } from "react-bootstrap";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  UserPlus,
} from "lucide-react";
import image3 from "../../assets/image3.jpg";
import "../../css/Auth.css";

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [nombre, setNombre] = useState("");
  const [apellidos, setApellidos] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      // Enviar datos al backend
      await axios.post("http://localhost:8080/auth/api/register", {
        username,
        password,
        nombre,
        apellidos,
        email,
        rol: "USER",
      });

      setSuccess(
        "Usuario registrado exitosamente. Ahora puedes iniciar sesión."
      );
      setUsername("");
      setPassword("");
      setNombre("");
      setApellidos("");
      setEmail("");
    } catch (err) {
      setError(err.response?.data || "Error al registrar el usuario.");
    }
  };

  return (
    <div className="auth-page">
      {/* Imagen de marca: decorativa, solo en escritorio */}
      <div className="auth-visual" aria-hidden="true">
        <img className="auth-visual__img" src={image3} alt="" />
        <span className="auth-visual__tag tag">MARCOS STREETWEAR · REF. 002</span>
      </div>

      <main id="main-content" className="auth-panel">
        <div className="auth-card">
          <Link className="auth-brand" to="/">
            Marcos <span>Streetwear</span>
          </Link>

          <h1 className="t-h1 auth-title">Crear cuenta</h1>
          <p className="auth-lead">
            Guarda tus favoritos y consulta tus pedidos desde cualquier
            dispositivo.
          </p>

          {error && (
            <p className="auth-alert auth-alert--error" role="alert">
              <AlertCircle
                size={18}
                strokeWidth={1.75}
                absoluteStrokeWidth
                aria-hidden="true"
              />
              <span>{error}</span>
            </p>
          )}

          {success && (
            <p className="auth-alert auth-alert--success" role="status">
              <CheckCircle2
                size={18}
                strokeWidth={1.75}
                absoluteStrokeWidth
                aria-hidden="true"
              />
              <span>{success}</span>
            </p>
          )}

          <Form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-row">
              <Form.Group className="auth-field" controlId="register-nombre">
                <Form.Label className="auth-label">Nombre</Form.Label>
                <div className="auth-control">
                  <User
                    className="auth-control__icon"
                    size={18}
                    strokeWidth={1.75}
                    absoluteStrokeWidth
                    aria-hidden="true"
                  />
                  <Form.Control
                    className="auth-input"
                    type="text"
                    placeholder="Nombre"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    autoComplete="given-name"
                    required
                  />
                </div>
              </Form.Group>

              <Form.Group className="auth-field" controlId="register-apellidos">
                <Form.Label className="auth-label">Apellidos</Form.Label>
                <div className="auth-control">
                  <UserPlus
                    className="auth-control__icon"
                    size={18}
                    strokeWidth={1.75}
                    absoluteStrokeWidth
                    aria-hidden="true"
                  />
                  <Form.Control
                    className="auth-input"
                    type="text"
                    placeholder="Apellidos"
                    value={apellidos}
                    onChange={(e) => setApellidos(e.target.value)}
                    autoComplete="family-name"
                    required
                  />
                </div>
              </Form.Group>
            </div>

            <Form.Group className="auth-field" controlId="register-email">
              <Form.Label className="auth-label">Email</Form.Label>
              <div className="auth-control">
                <Mail
                  className="auth-control__icon"
                  size={18}
                  strokeWidth={1.75}
                  absoluteStrokeWidth
                  aria-hidden="true"
                />
                <Form.Control
                  className="auth-input"
                  type="email"
                  placeholder="tu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>
            </Form.Group>

            <Form.Group className="auth-field" controlId="register-username">
              <Form.Label className="auth-label">Usuario</Form.Label>
              <div className="auth-control">
                <User
                  className="auth-control__icon"
                  size={18}
                  strokeWidth={1.75}
                  absoluteStrokeWidth
                  aria-hidden="true"
                />
                <Form.Control
                  className="auth-input"
                  type="text"
                  placeholder="Tu usuario"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                  required
                />
              </div>
            </Form.Group>

            <Form.Group className="auth-field" controlId="register-password">
              <Form.Label className="auth-label">Contraseña</Form.Label>
              <div className="auth-control">
                <Lock
                  className="auth-control__icon"
                  size={18}
                  strokeWidth={1.75}
                  absoluteStrokeWidth
                  aria-hidden="true"
                />
                <Form.Control
                  className="auth-input auth-input--password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Tu contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  className="auth-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                  }
                  aria-pressed={showPassword}
                >
                  {showPassword ? (
                    <EyeOff
                      size={18}
                      strokeWidth={1.75}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                  ) : (
                    <Eye
                      size={18}
                      strokeWidth={1.75}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                  )}
                </button>
              </div>
            </Form.Group>

            <button type="submit" className="action-btn action-btn--primary auth-submit">
              Registrarse
            </button>

            <p className="auth-alt">
              ¿Ya tienes cuenta? <Link to="/">Inicia sesión aquí</Link>
            </p>
          </Form>
        </div>
      </main>
    </div>
  );
}

export default Register;
