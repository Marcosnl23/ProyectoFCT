import React, { useState } from "react";
import { Form } from "react-bootstrap";
import { Link } from "react-router-dom";
import axios from "axios";
import { GoogleLogin } from "@react-oauth/google";
import { AlertCircle, Eye, EyeOff, Lock, User } from "lucide-react";
import image1 from "../../assets/image1.jpg";
import "../../css/Auth.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await axios.post(
        "http://localhost:8080/auth/api/generate-token",
        {
          username,
          password,
        }
      );

      localStorage.setItem("token", response.data);
      window.location.href = "/welcome";
    } catch {
      setError("Error al iniciar sesión usuario o contraseña incorrectos");
    }
  };

  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="auth-page">
      {/* Imagen de marca: decorativa, solo en escritorio */}
      <div className="auth-visual" aria-hidden="true">
        <img className="auth-visual__img" src={image1} alt="" />
        <span className="auth-visual__tag tag">MARCOS STREETWEAR · REF. 001</span>
      </div>

      <main id="main-content" className="auth-panel">
        <div className="auth-card">
          <Link className="auth-brand" to="/">
            Marcos <span>Streetwear</span>
          </Link>

          <h1 className="t-h1 auth-title">Iniciar sesión</h1>
          <p className="auth-lead">
            Entra para ver tus favoritos, tu carrito y el historial de pedidos.
          </p>

          <Form onSubmit={handleSubmit} className="auth-form">
            <Form.Group className="auth-field" controlId="login-username">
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

            <Form.Group className="auth-field" controlId="login-password">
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
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="auth-toggle"
                  onClick={handleShowPassword}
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

            <button type="submit" className="action-btn action-btn--primary auth-submit">
              Iniciar sesión
            </button>

            <div className="auth-divider">
              <span>o entra con una cuenta de Google</span>
            </div>

            <div className="auth-google">
              <GoogleLogin
                onSuccess={async (credentialResponse) => {
                  const { credential } = credentialResponse;
                  console.log(credentialResponse);

                  try {
                    const res = await axios.post(
                      "http://localhost:8080/auth/api/google-login",
                      {
                        token: credential,
                      }
                    );

                    localStorage.setItem("token", res.data.token);
                    window.location.href = "/welcome";
                  } catch (err) {
                    setError("Error al iniciar sesión con Google");
                    console.error(err);
                  }
                }}
                onError={() => {
                  setError("Fallo la autenticación con Google");
                }}
              />
            </div>

            <p className="auth-alt">
              ¿No tienes cuenta?{" "}
              <Link to="/register">Regístrate aquí</Link>
            </p>
          </Form>
        </div>
      </main>
    </div>
  );
}

export default Login;
