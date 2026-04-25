import ReactLogo from "../assets/react.svg";
import { Link, NavLink } from "react-router-dom";

export default function NavBar() {
  function activeLink({ isActive }) {
    return isActive
      ? "bg-blue-700 bg-opacity-60 rounded px-3 py-2"
      : "hover:bg-blue-700 hover:optacity-20 rounded px-3 py-2";
  }

  return (
    <header>
      <div className="flex mr-auto gap-x-2  font-semibold text-2xl">
        <Link to="/" className="flex mr-auto gap-x-2  font-semibold text-2xl">
          <img src={ReactLogo} alt="ReactLogo" />
          React : Todo List
        </Link>
      </div>
      <ul className="hidden md:flex gap-x-6">
        <li>
          <NavLink to="/" className={activeLink}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/About" className={activeLink}>
            About
          </NavLink>
        </li>
      </ul>
    </header>
  );
}
