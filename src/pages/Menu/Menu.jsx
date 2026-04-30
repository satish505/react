import { NavLink, Outlet } from "react-router-dom";
import "./Menu.css";

export default function Menu() {
  return (
    <div className="menu-container">
      <h2 className="section-title">Our Menu</h2>

      <div className="menu-tabs">
        <NavLink
          to="veg"
          className={({ isActive }) =>
            isActive ? "tab active-tab" : "tab"
          }
        >
           Veg
        </NavLink>

        <NavLink
          to="nonveg"
          className={({ isActive }) =>
            isActive ? "tab active-tab" : "tab"
          }
        >
           Non-Veg
        </NavLink>
      </div>

      <Outlet />
    </div>
  );
}