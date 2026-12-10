import { NavLink } from "react-router-dom";
import {
  FolderTree,
  LayoutDashboard,
  Package,
  Ruler,
  ShoppingCart,
  Users,
} from "lucide-react";

// Navegación del panel: una sola librería de iconos (Lucide)
const enlaces = [
  { to: "/admin", texto: "Dashboard", Icono: LayoutDashboard, exacto: true },
  { to: "/admin/productos", texto: "Productos", Icono: Package },
  { to: "/admin/usuarios", texto: "Usuarios", Icono: Users },
  { to: "/admin/pedidos", texto: "Pedidos", Icono: ShoppingCart },
  { to: "/admin/categorias", texto: "Categorías", Icono: FolderTree },
  { to: "/admin/tallas", texto: "Tallas", Icono: Ruler },
];

function Sidebar() {
  return (
    <aside className="admin-sidebar on-dark">
      <p className="admin-sidebar__title">Panel</p>

      <nav
        id="admin-navigation"
        className="admin-nav"
        aria-label="Navegación de administración"
      >
        {enlaces.map((enlace) => {
          const Icono = enlace.Icono;
          return (
            <NavLink
              key={enlace.to}
              to={enlace.to}
              end={enlace.exacto}
              className={({ isActive }) =>
                `admin-nav__link ${isActive ? "is-active" : ""}`
              }
            >
              <Icono
                size={18}
                strokeWidth={1.75}
                absoluteStrokeWidth
                aria-hidden="true"
              />
              <span>{enlace.texto}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
