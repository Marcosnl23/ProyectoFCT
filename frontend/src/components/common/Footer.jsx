import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import "../../css/Footer.css";

/* Iconos de marca como SVG inline: no se mezclan con los iconos de interfaz
   de lucide-react. */
const svgBase = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  "aria-hidden": "true",
  focusable: "false",
};

const InstagramIcon = () => (
  <svg {...svgBase} fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="4.5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.1" cy="6.9" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const FacebookIcon = () => (
  <svg {...svgBase} fill="currentColor">
    <path d="M13.6 21v-7.2h2.42l.36-2.8H13.6V9.2c0-.81.23-1.36 1.39-1.36h1.48V5.34a19.7 19.7 0 0 0-2.16-.11c-2.14 0-3.6 1.3-3.6 3.7v2.06H8.3v2.8h2.4V21h2.9Z" />
  </svg>
);

const XIcon = () => (
  <svg {...svgBase} fill="currentColor">
    <path d="M17.24 3h3.03l-6.62 7.57L21.4 21h-6.1l-4.78-6.25L4.99 21H1.96l7.08-8.1L1.2 3h6.26l4.32 5.71L17.24 3Zm-1.06 16.17h1.68L7.1 4.75H5.3l10.88 14.42Z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg {...svgBase} fill="currentColor">
    <path d="M4.98 3.5A2.49 2.49 0 1 0 5 8.48 2.49 2.49 0 0 0 4.98 3.5ZM3 9.75h3.96V21H3V9.75Zm6.46 0h3.8v1.54h.05c.53-.95 1.82-1.95 3.75-1.95 4.01 0 4.75 2.5 4.75 5.76V21h-3.96v-5.24c0-1.25-.02-2.86-1.8-2.86-1.8 0-2.08 1.36-2.08 2.77V21H9.46V9.75Z" />
  </svg>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer on-dark">
      <div className="footer__top">
        <Container>
          <Row className="gy-5">
            <Col lg={4} md={6} xs={12}>
              <div className="footer-brand">
                <h2 className="footer__brand">Marcos Streetwear</h2>
                <p className="footer__description">
                  Prendas de diario, sin ruido. Ropa de calle para el día a día.
                </p>
                <ul className="social-links">
                  <li>
                    <a
                      href="#"
                      className="social-link"
                      aria-label="Facebook de Marcos Streetwear"
                    >
                      <FacebookIcon />
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="social-link"
                      aria-label="Instagram de Marcos Streetwear"
                    >
                      <InstagramIcon />
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="social-link"
                      aria-label="X (Twitter) de Marcos Streetwear"
                    >
                      <XIcon />
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="social-link"
                      aria-label="LinkedIn de Marcos Streetwear"
                    >
                      <LinkedInIcon />
                    </a>
                  </li>
                </ul>
              </div>
            </Col>

            <Col lg={2} md={3} xs={6}>
              <h2 className="footer__title">Categorías</h2>
              <ul className="footer-links">
                <li>
                  <Link to="/categoria/ropa">Ropa</Link>
                </li>
                <li>
                  <Link to="/categoria/zapatos">Zapatos</Link>
                </li>
                <li>
                  <Link to="/categoria/accesorios">Accesorios</Link>
                </li>
                <li>
                  <Link to="/categoria/nuevos">Nuevos</Link>
                </li>
                <li>
                  <Link to="/categoria/ofertas">Ofertas</Link>
                </li>
              </ul>
            </Col>

            <Col lg={3} md={3} xs={6}>
              <h2 className="footer__title">Información</h2>
              <ul className="footer-links">
                <li>
                  <Link to="/sobre-nosotros">Sobre Nosotros</Link>
                </li>
                <li>
                  <Link to="/politica-privacidad">Política de Privacidad</Link>
                </li>
                <li>
                  <Link to="/terminos-condiciones">Términos y Condiciones</Link>
                </li>
                <li>
                  <Link to="/devoluciones">Política de Devoluciones</Link>
                </li>
                <li>
                  <Link to="/envios">Información de Envíos</Link>
                </li>
              </ul>
            </Col>

            <Col lg={3} md={12} xs={12}>
              <h2 className="footer__title">Contacto</h2>
              <div className="contact-info">
                <div className="contact-item">
                  <MapPin
                    size={16}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="contact-item__icon"
                  />
                  <span>Calle Principal 123, Madrid, España</span>
                </div>
                <div className="contact-item">
                  <Phone
                    size={16}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="contact-item__icon"
                  />
                  <span>+34 91 123 45 67</span>
                </div>
                <div className="contact-item">
                  <Mail
                    size={16}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="contact-item__icon"
                  />
                  <span>info@tutienda.com</span>
                </div>
                <div className="contact-item">
                  <Clock
                    size={16}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="contact-item__icon"
                  />
                  <span>Lun-Vie: 9:00-20:00, Sáb: 10:00-15:00</span>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      <div className="footer__bottom">
        <Container className="footer__bottom-inner">
          <p className="footer__legal">
            © {currentYear} Marcos Streetwear. Todos los derechos reservados.
          </p>
          <ul className="payment-methods" aria-label="Métodos de pago">
            <li>Visa</li>
            <li>Mastercard</li>
            <li>PayPal</li>
            <li>Bizum</li>
          </ul>
        </Container>
      </div>
    </footer>
  );
};

export default Footer;
