import { NavLink, Outlet } from "react-router";
import './MainLayout.scss';

export function MainLayout() {
  return (
    <>
      <div className="main-layout">
        <nav className="nav">
          <NavLink 
            to="/" 
            className={({ isActive }) => isActive ? 'nav__link--active' : 'nav__link'}
          >
            Orders
          </NavLink>
          
          <NavLink 
            to="/counterparties"
            className={({ isActive }) => isActive ? 'nav__link--active' : 'nav__link'}
          >
            Counterparties
          </NavLink>
        </nav>
        <Outlet />
      </div>
    </>
  );
}