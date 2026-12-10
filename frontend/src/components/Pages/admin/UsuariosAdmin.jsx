import React, { useState, useEffect } from 'react';
import { Table, Modal, Form } from 'react-bootstrap';
import { Pencil, Plus, Trash2 } from 'lucide-react';

function UsuariosAdmin() {
  const [usuarios, setUsuarios] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [selectedUser, setSelectedUser] = useState(null);
  const [formData, setFormData] = useState({
    username: '',
    nombre: '',
    apellidos: '',
    email: '',
    password: '',
    rol: 'USER'
  });

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const cargarUsuarios = async () => {
    try {
      const response = await fetch('http://localhost:8080/auth/api/usuarios', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setUsuarios(data);
      }
    } catch (error) {
      console.error('Error al cargar usuarios:', error);
    }
  };

  const handleShowModal = (mode, user = null) => {
    setModalMode(mode);
    if (user) {
      setSelectedUser(user);
      setFormData({
        username: user.username,
        nombre: user.nombre,
        apellidos: user.apellidos,
        email: user.email,
        rol: user.rol || 'USER',
        password: ''
      });
    } else {
      setSelectedUser(null);
      setFormData({
        username: '',
        nombre: '',
        apellidos: '',
        email: '',
        password: '',
        rol: 'USER'
      });
    }
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = modalMode === 'add' 
        ? 'http://localhost:8080/auth/api/register'
        : `http://localhost:8080/auth/api/usuarios/actualizar/${selectedUser.id}`;
      
      // Preparar los datos con nombres de propiedades consistentes
      const userData = {
        username: formData.username,
        nombre: formData.nombre,
        apellidos: formData.apellidos,
        email: formData.email,
        password: formData.password,
        rol: formData.rol
      };

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(userData)
      });

      if (response.ok) {
        setShowModal(false);
        cargarUsuarios();
      } else {
        const error = await response.text();
        alert('Error: ' + error);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al procesar la solicitud');
    }
  };

  const handleDelete = async (userId) => {
    if (window.confirm('¿Estás seguro de eliminar este usuario?')) {
      try {
        const response = await fetch(`http://localhost:8080/auth/api/usuarios/${userId}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });

        if (response.ok) {
          cargarUsuarios();
        } else {
          alert('Error al eliminar usuario');
        }
      } catch (error) {
        console.error('Error al eliminar usuario:', error);
        alert('Error al eliminar usuario');
      }
    }
  };

  return (
    <div className="admin-page">
      <header className="admin-page__head">
        <div>
          <h1 className="admin-page__title">Usuarios</h1>
          <p className="admin-page__meta">
            {usuarios.length} usuario{usuarios.length === 1 ? '' : 's'} registrado
            {usuarios.length === 1 ? '' : 's'}
          </p>
        </div>
        <button
          type="button"
          className="admin-btn admin-btn--primary"
          onClick={() => handleShowModal('add')}
        >
          <Plus size={18} strokeWidth={1.75} absoluteStrokeWidth aria-hidden="true" />
          Nuevo usuario
        </button>
      </header>

      <div className="admin-table-wrap">
        <Table responsive className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Username</th>
              <th>Nombre</th>
              <th>Email</th>
              <th>Rol</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map(usuario => (
              <tr key={usuario.id}>
                <td>{usuario.id}</td>
                <td>{usuario.username}</td>
                <td>{usuario.nombre} {usuario.apellidos}</td>
                <td>{usuario.email}</td>
                <td>
                  <span
                    className={`admin-badge ${
                      usuario.rol === 'ADMIN' ? 'admin-badge--admin' : 'admin-badge--user'
                    }`}
                  >
                    {usuario.rol}
                  </span>
                </td>
                <td>
                  <div className="admin-row-actions">
                    <button
                      type="button"
                      className="admin-btn admin-btn--ghost admin-btn--icon"
                      aria-label={`Editar ${usuario.username}`}
                      onClick={() => handleShowModal('edit', usuario)}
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
                      aria-label={`Eliminar ${usuario.username}`}
                      onClick={() => handleDelete(usuario.id)}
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

      <Modal show={showModal} onHide={() => setShowModal(false)} className="admin-modal">
        <Modal.Header closeButton>
          <Modal.Title>
            {modalMode === 'add' ? 'Nuevo usuario' : 'Editar usuario'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit} className="admin-form">
            <Form.Group className="mb-3">
              <Form.Label>Username</Form.Label>
              <Form.Control
                type="text"
                value={formData.username}
                onChange={(e) => setFormData({...formData, username: e.target.value})}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Nombre</Form.Label>
              <Form.Control
                type="text"
                value={formData.nombre}
                onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Apellidos</Form.Label>
              <Form.Control
                type="text"
                value={formData.apellidos}
                onChange={(e) => setFormData({...formData, apellidos: e.target.value})}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>
                Contraseña {modalMode === 'edit' && '(Dejar vacío para mantener)'}
              </Form.Label>
              <Form.Control
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required={modalMode === 'add'}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Rol</Form.Label>
              <Form.Select
                value={formData.rol}
                onChange={(e) => setFormData({...formData, rol: e.target.value})}
              >
                <option value="USER">Usuario</option>
                <option value="ADMIN">Administrador</option>
              </Form.Select>
            </Form.Group>

            <button type="submit" className="admin-btn admin-btn--primary">
              {modalMode === 'add' ? 'Crear usuario' : 'Guardar cambios'}
            </button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default UsuariosAdmin;
