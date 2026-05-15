
import { NavLink } from "react-router";

function Header() {
  return (
    <nav className="flex justify-end text-3xl p-7 bg-red-200 text-white gap-6">
      <NavLink to="" className={({ isActive }) => (isActive ? "text-red-400" : "")}>
        Home
      </NavLink>
      <NavLink to="create-emp" className={({ isActive }) => (isActive ? "text-red-400" : "")}>
        CreateEmp
      </NavLink>
      <NavLink to="list" className={({ isActive }) => (isActive ? "text-red-400" : "")}>
        Employees
      </NavLink>
    </nav>
  );
}

export default Header;
