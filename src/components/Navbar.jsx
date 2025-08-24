import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-base-200 shadow-md">
      <div className="container mx-auto flex flex-col lg:flex-row lg:justify-between lg:items-center p-4">
        <div className="flex justify-between items-center">
          {/* Logo con degradado */}
          <a
            href="#"
            className="text-2xl font-bold bg-gradient-to-t from-purple-600 to-fuchsia-900 bg-clip-text text-transparent"
          >
            Veterinaria
          </a>

          {/* Botón hamburguesa */}
          <button
            className="lg:hidden flex flex-col justify-between w-8 h-8 focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span
              className={`block h-1 w-full bg-gradient-to-t from-purple-600 to-fuchsia-900 rounded transform transition duration-300 ${
                menuOpen ? "rotate-45 translate-y-3" : ""
              }`}
            ></span>
            <span
              className={`block h-1 w-full bg-gradient-to-t from-purple-600 to-fuchsia-900 rounded transition duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            ></span>
            <span
              className={`block h-1 w-full bg-gradient-to-t from-purple-600 to-fuchsia-900 rounded transform transition duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-3" : ""
              }`}
            ></span>
          </button>
        </div>

        {/* Menú */}
        <ul
          className={`margin-responsive flex flex-col lg:flex-row lg:space-x-6 overflow-hidden transition-all duration-300 ${
            menuOpen ? "max-h-96 mt-4" : "max-h-0 lg:max-h-full lg:mt-0"
          }`}
        >
          <li className="py-2 lg:py-0 px-4 lg:px-0">
            <a href="#" className="text-white block">
              Inicio
            </a>
          </li>
          <li className="py-2 lg:py-0 px-4 lg:px-0">
            <a href="#" className="text-white block">
              Servicios
            </a>
          </li>
          <li className="py-2 lg:py-0 px-4 lg:px-0">
            <a href="#" className="text-white block">
              Acerca
            </a>
          </li>
          <li className="py-2 lg:py-0 px-4 lg:px-0">
            <a href="#" className="text-white block">
              Contacto
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
