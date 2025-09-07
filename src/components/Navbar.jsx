import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const linkClasses = ({ isActive }) =>
    `px-4 py-2 rounded-lg transition ${
      isActive
        ? "bg-blue-600 text-white shadow"
        : "text-gray-700 hover:bg-gray-200"
    }`;

  return (
    <div className="flex justify-center mt-6 mb-6">
    <nav className=" rounded-xl w-full max-w-4xl bg-white shadow-md px-6 py-3 flex items-center justify-between">
      {/* Logo / Brand */}
      <div className="text-xl font-bold text-blue-600">PasteApp</div>

      {/* Navigation Links */}
      <div className="flex flex-row gap-4">
        <NavLink to="/" className={linkClasses}>
          Home
        </NavLink>
        <NavLink to="/pastes" className={linkClasses}>
          Pastes
        </NavLink>
      </div>
    </nav>
    </div>
  );
};

export default Navbar;
