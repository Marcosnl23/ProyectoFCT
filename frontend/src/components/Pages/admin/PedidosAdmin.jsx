import React, { useState, useEffect } from 'react';
import { Table, Modal } from 'react-bootstrap';
import { Eye } from 'lucide-react';

// La API todavía no expone un campo de estado; se usa si llega y, si no,
// el pedido se muestra como pendiente.
const estadoPedido = (estado) => {
  const valor = String(estado || 'PENDIENTE').toUpperCase();

  if (valor.includes('ENTREG')) {
    return { texto: 'Entregado', clase: 'admin-status--delivered' };
  }
  if (valor.includes('ENVI')) {
    return { texto: 'Enviado', clase: 'admin-status--shipped' };
  }
  return { texto: 'Pendiente', clase: 'admin-status--pending' };
};

function PedidosAdmin() {
  const [pedidos, setPedidos] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [pedidoSeleccionado, setPedidoSeleccionado] = useState(null);

  useEffect(() => {
    cargarPedidos();
  }, []);

  const cargarPedidos = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/pedidos/all', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setPedidos(data);
      }
    } catch (error) {
      console.error('Error al cargar pedidos:', error);
    }
  };

  const verDetalles = (pedido) => {
    setPedidoSeleccionado(pedido);
    setShowModal(true);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="admin-page">
      <header className="admin-page__head">
        <div>
          <h1 className="admin-page__title">Pedidos</h1>
          <p className="admin-page__meta">
            {pedidos.length} pedido{pedidos.length === 1 ? '' : 's'} registrado
            {pedidos.length === 1 ? '' : 's'}
          </p>
        </div>
      </header>

      <div className="admin-table-wrap">
        <Table responsive className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Usuario</th>
              <th>Fecha</th>
              <th>Total</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {pedidos.map(pedido => {
              const estado = estadoPedido(pedido.estado);

              return (
                <tr key={pedido.id}>
                  <td>{pedido.id}</td>
                  <td>{pedido.usuario?.username}</td>
                  <td>{formatDate(pedido.fecha)}</td>
                  <td>{pedido.total.toFixed(2)}€</td>
                  <td>
                    <span className={`admin-status ${estado.clase}`}>
                      {estado.texto}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="admin-btn admin-btn--ghost"
                      onClick={() => verDetalles(pedido)}
                    >
                      <Eye
                        size={18}
                        strokeWidth={1.75}
                        absoluteStrokeWidth
                        aria-hidden="true"
                      />
                      Ver detalles
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      </div>

      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" className="admin-modal">
        <Modal.Header closeButton>
          <Modal.Title>Detalles del pedido #{pedidoSeleccionado?.id}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {pedidoSeleccionado && (
            <>
              <p><strong>Usuario:</strong> {pedidoSeleccionado.usuario?.username}</p>
              <p><strong>Fecha:</strong> {formatDate(pedidoSeleccionado.fecha)}</p>
              <p><strong>Total:</strong> {pedidoSeleccionado.total.toFixed(2)}€</p>
              
              <h2 className="admin-modal__subtitle">Productos</h2>
              <div className="admin-table-wrap">
                <Table responsive className="admin-table admin-table--compact">
                  <thead>
                    <tr>
                      <th>Producto</th>
                      <th>Cantidad</th>
                      <th>Precio unitario</th>
                      <th>Subtotal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pedidoSeleccionado.detalles?.map((detalle, index) => (
                      <tr key={index}>
                        <td>{detalle.producto?.nombre}</td>
                        <td>{detalle.cantidad}</td>
                        <td>{detalle.precio}€</td>
                        <td>{(detalle.cantidad * detalle.precio).toFixed(2)}€</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <button
            type="button"
            className="admin-btn admin-btn--ghost"
            onClick={() => setShowModal(false)}
          >
            Cerrar
          </button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default PedidosAdmin;
