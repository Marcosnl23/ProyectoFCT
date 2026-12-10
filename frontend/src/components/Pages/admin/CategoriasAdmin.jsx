import React, { useState, useEffect } from "react";
import { Table, Modal, Form } from "react-bootstrap";
import { Pencil, Plus, Trash2 } from "lucide-react";
import axios from "axios";

const CategoriasAdmin = () => {
  const [categorias, setCategorias] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("add"); // "add" o "edit"
  const [selectedCategoria, setSelectedCategoria] = useState(null);
  const [nombre, setNombre] = useState("");
  const [genero, setGenero] = useState(""); // Nuevo estado para el género
  const [error, setError] = useState(null);

  // Obtener categorías al cargar el componente
  useEffect(() => {
    const fetchCategorias = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(
          "http://localhost:8080/api/categorias",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setCategorias(response.data);
      } catch (err) {
        console.error("Error al obtener las categorías:", err);
        setError("No se pudieron cargar las categorías.");
      }
    };

    fetchCategorias();
  }, []);

  // Abrir el modal para agregar o editar
  const handleShowModal = (type, categoria = null) => {
    setModalType(type);
    setSelectedCategoria(categoria);
    setNombre(categoria ? categoria.nombre : "");
    setGenero(categoria ? categoria.genero : ""); // Establecer el género si se edita
    setShowModal(true);
  };

  // Cerrar el modal
  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedCategoria(null);
    setNombre("");
    setGenero(""); // Reiniciar el género
  };

  // Manejar el envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      if (modalType === "add") {
        // Agregar categoría
        const response = await axios.post(
          "http://localhost:8080/api/categorias",
          { nombre, genero }, // Enviar nombre y género
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setCategorias([...categorias, response.data]);
      } else if (modalType === "edit") {
        // Editar categoría
        const response = await axios.put(
          `http://localhost:8080/api/categorias/${selectedCategoria.id}`,
          { nombre, genero }, // Enviar nombre y género
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setCategorias(
          categorias.map((cat) =>
            cat.id === selectedCategoria.id ? response.data : cat
          )
        );
      }
      handleCloseModal();
    } catch (err) {
      console.error("Error al guardar la categoría:", err);
      setError("No se pudo guardar la categoría.");
    }
  };

  // Eliminar categoría
  const handleDelete = async (id) => {
    const token = localStorage.getItem("token");
    try {
      await axios.delete(`http://localhost:8080/api/categorias/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setCategorias(categorias.filter((cat) => cat.id !== id));
    } catch (err) {
      console.error("Error al eliminar la categoría:", err);
      setError("No se pudo eliminar la categoría.");
    }
  };

  return (
    <div className="admin-page">
      <header className="admin-page__head">
        <div>
          <h1 className="admin-page__title">Categorías</h1>
          <p className="admin-page__meta">
            {categorias.length} categoría{categorias.length === 1 ? "" : "s"} en
            catálogo
          </p>
        </div>
        <button
          type="button"
          className="admin-btn admin-btn--primary"
          onClick={() => handleShowModal("add")}
        >
          <Plus size={18} strokeWidth={1.75} absoluteStrokeWidth aria-hidden="true" />
          Agregar categoría
        </button>
      </header>

      {error && <p className="admin-alert" role="alert">{error}</p>}

      <div className="admin-table-wrap">
        <Table responsive className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Género</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {categorias.map((categoria) => (
              <tr key={categoria.id}>
                <td>{categoria.id}</td>
                <td>{categoria.nombre}</td>
                <td>{categoria.genero}</td>
                <td>
                  <div className="admin-row-actions">
                    <button
                      type="button"
                      className="admin-btn admin-btn--ghost admin-btn--icon"
                      aria-label={`Editar ${categoria.nombre}`}
                      onClick={() => handleShowModal("edit", categoria)}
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
                      aria-label={`Eliminar ${categoria.nombre}`}
                      onClick={() => handleDelete(categoria.id)}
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

      {/* Modal para agregar/editar categoría */}
      <Modal show={showModal} onHide={handleCloseModal} className="admin-modal">
        <Modal.Header closeButton>
          <Modal.Title>
            {modalType === "add" ? "Agregar categoría" : "Editar categoría"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit} className="admin-form">
            <Form.Group controlId="formNombre">
              <Form.Label>Nombre</Form.Label>
              <Form.Control
                type="text"
                placeholder="Ingrese el nombre de la categoría"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </Form.Group>
            <Form.Group controlId="formGenero" className="mt-3">
              <Form.Label>Género</Form.Label>
              <Form.Control
                as="select"
                value={genero}
                onChange={(e) => setGenero(e.target.value)}
                required
              >
                <option value="">Seleccione un género</option>
                <option value="Hombre">Hombre</option>
                <option value="Mujer">Mujer</option>
                <option value="Unisex">Unisex</option>
              </Form.Control>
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

export default CategoriasAdmin;
