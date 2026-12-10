import { useState, useEffect } from "react";
import { Row, Col, Table, Form, Modal } from "react-bootstrap";
import { Pencil, Plus, Trash2 } from "lucide-react";

function ProductosAdmin() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [tallas, setTallas] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [productoActual, setProductoActual] = useState(null);
  const [formData, setFormData] = useState({
    nombre: "",
    precio: "",
    descripcion: "",
    imagen: "",
    categoriaId: "",
    tallas: [],
  });

  useEffect(() => {
    cargarDatos();
    // Carga inicial: los cargadores se recrean en cada render y no deben
    // volver a disparar el efecto.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cargarDatos = async () => {
    await Promise.all([cargarProductos(), cargarCategorias(), cargarTallas()]);
  };

  const cargarTallas = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/tallas", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      const data = await response.json();
      setTallas(data);
    } catch (error) {
      console.error("Error al cargar tallas:", error);
    }
  };

  const cargarCategorias = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/categorias", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      const data = await response.json();
      setCategorias(data);
    } catch (error) {
      console.error("Error al cargar categorías:", error);
    }
  };

  const cargarProductos = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/productos", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      const data = await response.json();
      setProductos(data);
    } catch (error) {
      console.error("Error al cargar productos:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = productoActual
        ? `http://localhost:8080/api/productos/${productoActual.id}`
        : "http://localhost:8080/api/productos";

      const productoData = {
        ...formData,
        precio: parseFloat(formData.precio),
        categoriaId: parseInt(formData.categoriaId),
        tallas: formData.tallas.filter((t) => t.stock > 0),
      };

      const response = await fetch(url, {
        method: productoActual ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(productoData),
      });

      if (response.ok) {
        setShowModal(false);
        cargarProductos();
        resetFormData();
      } else {
        const error = await response.text();
        alert("Error: " + error);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error al procesar la solicitud");
    }
  };

  const resetFormData = () => {
    setFormData({
      nombre: "",
      precio: "",
      descripcion: "",
      imagen: "",
      categoriaId: "",
      tallas: tallas.map((t) => ({ tallaId: t.id, stock: 0 })),
    });
  };

  const eliminarProducto = async (id) => {
    if (window.confirm("¿Estás seguro de eliminar este producto?")) {
      try {
        const response = await fetch(
          `http://localhost:8080/api/productos/${id}`,
          {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        if (response.ok) {
          cargarProductos();
        } else {
          alert("Error al eliminar el producto");
        }
      } catch (error) {
        console.error("Error:", error);
        alert("Error al eliminar el producto");
      }
    }
  };

  const handleShowModal = (producto = null) => {
    if (producto) {
      setProductoActual(producto);
      setFormData({
        ...producto,
        categoriaId: producto.categoria?.id,
        tallas: tallas.map((t) => {
          const productoTalla = producto.tallas?.find(
            (pt) => pt.talla.id === t.id
          );
          return {
            tallaId: t.id,
            stock: productoTalla ? productoTalla.stock : 0,
          };
        }),
      });
    } else {
      setProductoActual(null);
      resetFormData();
    }
    setShowModal(true);
  };

  return (
    <div className="admin-page">
      <header className="admin-page__head">
        <div>
          <h1 className="admin-page__title">Productos</h1>
          <p className="admin-page__meta">
            {productos.length} producto{productos.length === 1 ? "" : "s"} en
            catálogo
          </p>
        </div>
        <button
          type="button"
          className="admin-btn admin-btn--primary"
          onClick={() => handleShowModal()}
        >
          <Plus size={18} strokeWidth={1.75} absoluteStrokeWidth aria-hidden="true" />
          Nuevo producto
        </button>
      </header>

      <div className="admin-table-wrap">
        <Table responsive className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Imagen</th>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Categoría</th>
              <th>Stock por talla</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((producto) => (
              <tr key={producto.id}>
                <td>{producto.id}</td>
                <td>
                  <img
                    src={producto.imagen}
                    alt={producto.nombre}
                    className="admin-thumb media-outline"
                  />
                </td>
                <td>{producto.nombre}</td>
                <td>{producto.precio.toFixed(2)}€</td>
                <td>{producto.categoria?.nombre}</td>
                <td>
                  {producto.tallas?.map((t) => (
                    <div key={t.id}>
                      {t.talla?.talla || "N/A"}: {t.stock}
                    </div>
                  ))}
                </td>
                <td>
                  <div className="admin-row-actions">
                    <button
                      type="button"
                      className="admin-btn admin-btn--ghost admin-btn--icon"
                      aria-label={`Editar ${producto.nombre}`}
                      onClick={() => handleShowModal(producto)}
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
                      aria-label={`Eliminar ${producto.nombre}`}
                      onClick={() => eliminarProducto(producto.id)}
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

      <Modal
        show={showModal}
        onHide={() => setShowModal(false)}
        size="lg"
        className="admin-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            {productoActual ? "Editar producto" : "Nuevo producto"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit} className="admin-form">
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Nombre</Form.Label>
                  <Form.Control
                    type="text"
                    value={formData.nombre}
                    onChange={(e) =>
                      setFormData({ ...formData, nombre: e.target.value })
                    }
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Precio</Form.Label>
                  <Form.Control
                    type="number"
                    step="0.01"
                    value={formData.precio}
                    onChange={(e) =>
                      setFormData({ ...formData, precio: e.target.value })
                    }
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Categoría</Form.Label>
                  <Form.Select
                    value={formData.categoriaId}
                    onChange={(e) =>
                      setFormData({ ...formData, categoriaId: e.target.value })
                    }
                    required
                  >
                    <option value="">Seleccionar categoría</option>
                    {categorias.map((categoria) => (
                      <option key={categoria.id} value={categoria.id}>
                        {categoria.nombre}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Stock por talla</Form.Label>
                  <Table size="sm" className="admin-table admin-table--compact">
                    <thead>
                      <tr>
                        <th>Talla</th>
                        <th>Stock</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tallas.map((talla, index) => (
                        <tr key={talla.id}>
                          <td>{talla.talla}</td>
                          <td>
                            <Form.Control
                              type="number"
                              min="0"
                              value={formData.tallas[index]?.stock || 0}
                              onChange={(e) => {
                                const newTallas = [...formData.tallas];
                                newTallas[index] = {
                                  tallaId: talla.id,
                                  stock: parseInt(e.target.value) || 0,
                                };
                                setFormData({ ...formData, tallas: newTallas });
                              }}
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>URL de la imagen</Form.Label>
                  <Form.Control
                    type="url"
                    value={formData.imagen}
                    onChange={(e) =>
                      setFormData({ ...formData, imagen: e.target.value })
                    }
                    required
                  />
                </Form.Group>

                {formData.imagen && (
                  <div className="admin-preview">
                    <img src={formData.imagen} alt="Vista previa" />
                  </div>
                )}

                <Form.Group className="mb-3">
                  <Form.Label>Descripción</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={formData.descripcion}
                    onChange={(e) =>
                      setFormData({ ...formData, descripcion: e.target.value })
                    }
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <button type="submit" className="admin-btn admin-btn--primary">
              {productoActual ? "Actualizar" : "Crear"}
            </button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default ProductosAdmin;
