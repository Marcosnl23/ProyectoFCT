import React, { useState, useEffect } from "react";
import { Table, Modal, Form } from "react-bootstrap";
import { Pencil, Plus, Trash2 } from "lucide-react";
import axios from "axios";

const TallasAdmin = () => {
  const [tallas, setTallas] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("add"); // "add" o "edit"
  const [selectedTalla, setSelectedTalla] = useState(null);
  const [nombre, setNombre] = useState("");
  const [error, setError] = useState(null);

  // Obtener tallas al cargar el componente
  useEffect(() => {
    const fetchTallas = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("http://localhost:8080/api/tallas", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setTallas(response.data);
      } catch (err) {
        console.error("Error al obtener las tallas:", err);
        setError("No se pudieron cargar las tallas.");
      }
    };

    fetchTallas();
  }, []);

  // Abrir el modal para agregar o editar
  const handleShowModal = (type, talla = null) => {
    setModalType(type);
    setSelectedTalla(talla);
    setNombre(talla ? talla.nombre : "");
    setShowModal(true);
  };

  // Cerrar el modal
  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedTalla(null);
    setNombre("");
  };

  // Manejar el envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      if (modalType === "add") {
        // Agregar talla
        const response = await axios.post(
          "http://localhost:8080/api/tallas",
          { talla: nombre },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setTallas([...tallas, response.data]);
      } else if (modalType === "edit") {
        // Editar talla
        const response = await axios.put(
          `http://localhost:8080/api/tallas/${selectedTalla.id}`,
          { talla : nombre },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setTallas(
          tallas.map((t) =>
            t.id === selectedTalla.id ? response.data : t
          )
        );
      }
      handleCloseModal();
    } catch (err) {
      console.error("Error al guardar la talla:", err);
      setError("No se pudo guardar la talla.");
    }
  };

  // Eliminar talla
  const handleDelete = async (id) => {
    const token = localStorage.getItem("token");
    try {
      await axios.delete(`http://localhost:8080/api/tallas/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setTallas(tallas.filter((t) => t.id !== id));
    } catch (err) {
      console.error("Error al eliminar la talla:", err);
      setError("No se pudo eliminar la talla.");
    }
  };

  return (
    <div className="admin-page">
      <header className="admin-page__head">
        <div>
          <h1 className="admin-page__title">Tallas</h1>
          <p className="admin-page__meta">
            {tallas.length} talla{tallas.length === 1 ? "" : "s"} disponible
            {tallas.length === 1 ? "" : "s"}
          </p>
        </div>
        <button
          type="button"
          className="admin-btn admin-btn--primary"
          onClick={() => handleShowModal("add")}
        >
          <Plus size={18} strokeWidth={1.75} absoluteStrokeWidth aria-hidden="true" />
          Agregar talla
        </button>
      </header>

      {error && <p className="admin-alert" role="alert">{error}</p>}

      <div className="admin-table-wrap">
        <Table responsive className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {tallas.map((talla) => (
              <tr key={talla.id}>
                <td>{talla.id}</td>
                <td>{talla.talla}</td>
                <td>
                  <div className="admin-row-actions">
                    <button
                      type="button"
                      className="admin-btn admin-btn--ghost admin-btn--icon"
                      aria-label={`Editar la talla ${talla.talla}`}
                      onClick={() => handleShowModal("edit", talla)}
                    >
                      <Pencil
                        size={18}
                        strokeWidth={1.75}
                        absoluteStrokeWidth
                        aria-hidden="true"
                      />
                    </button>
                    <button
                      type="button"
                      className="admin-btn admin-btn--danger admin-btn--icon"
                      aria-label={`Eliminar la talla ${talla.talla}`}
                      onClick={() => handleDelete(talla.id)}
                    >
                      <Trash2
                        size={18}
                        strokeWidth={1.75}
                        absoluteStrokeWidth
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>

      {/* Modal para agregar/editar talla */}
      <Modal show={showModal} onHide={handleCloseModal} className="admin-modal">
        <Modal.Header closeButton>
          <Modal.Title>
            {modalType === "add" ? "Agregar talla" : "Editar talla"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit} className="admin-form">
            <Form.Group controlId="formNombre">
              <Form.Label>Nombre</Form.Label>
              <Form.Control
                type="text"
                placeholder="Ingrese el nombre de la talla"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </Form.Group>
            <button type="submit" className="admin-btn admin-btn--primary admin-form__submit">
              Guardar
            </button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default TallasAdmin;
