// Importaciones necesarias
import { useState } from "react"; // Para manejar el estado del sidebar
import { Outlet } from "react-router-dom"; // Para renderizar rutas anidadas
import Sidebar from "./Sidebar"; // Barra lateral de navegación
import AdminHeader from "./AdminHeader"; // Cabecera del panel admin
import "../../css/admin.css"; // Estilos del panel (ahora sí se importan)

function AdminLayout() {
  // Estado para controlar la visibilidad del sidebar
  const [showSidebar, setShowSidebar] = useState(true);

  return (
    <div className="admin-wrapper">
      {/* Cabecera con función para alternar sidebar */}
      <AdminHeader
        toggleSidebar={() => setShowSidebar(!showSidebar)}
        sidebarOpen={showSidebar}
      />

      <div className={`admin-shell ${showSidebar ? "" : "admin-shell--full"}`}>
        {showSidebar && <Sidebar />}

        <main className="admin-main">
          {/* Outlet renderiza las rutas hijas */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
