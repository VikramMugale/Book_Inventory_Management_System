import { Link, NavLink } from "react-router-dom";
import "../styles/main.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2>📚 Book Inventory</h2>
      <div>
        <NavLink 
          to="/" 
          className={({ isActive }) => isActive ? "active-link" : ""}
        >
          Home
        </NavLink>
        <NavLink 
          to="/add" 
          className={({ isActive }) => isActive ? "active-link" : ""}
        >
          Add Book
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
