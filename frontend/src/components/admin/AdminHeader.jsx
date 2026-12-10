import { LogOut, Menu } from "lucide-react";

function AdminHeader({ toggleSidebar, sidebarOpen }) {
  const handleLogout = () => {
    window.location.href = "/welcome";
  };

  return (
    <header className="admin-header on-dark">
      <div className="admin-header__inner">
        <button
          type="button"
          className="admin-icon-btn"
          onClick={toggleSidebar}
          aria-label="Mostrar u ocultar la navegación"
          aria-controls="admin-navigation"
          aria-expanded={sidebarOpen}
        >
          <Menu size={20} strokeWidth={1.75} absoluteStrokeWidth aria-hidden="true" />
        </button>

        <p className="admin-header__brand">
          Marcos Streetwear <span>Admin</span>
        </p>

        <button type="button" className="admin-header__logout" onClick={handleLogout}>
          <LogOut size={18} strokeWidth={1.75} absoluteStrokeWidth aria-hidden="true" />
          <span>Salir</span>
        </button>
      </div>
    </header>
  );
}

export default AdminHeader;
