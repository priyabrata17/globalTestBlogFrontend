import type { INavLinks } from "../../types/type";
import { NavLink, useLocation } from "react-router-dom";
import { TfiMenuAlt, TfiClose } from "react-icons/tfi";
import { useState, useEffect } from "react";
import Logout from "../../components/Logout";
import { DiBingSmall } from "react-icons/di";

const navLinksPublic: INavLinks[] = [
  { name: "Home", path: "/" },
  { name: "Signup", path: "/register" },
  { name: "Login", path: "/login" },
];

const navLinksPrivate: INavLinks[] = [
  { name: "Home", path: "/" },
  { name: "Dashboard", path: "/dashboard" },
  { name: "Create Blog", path: "/create/blog" },
];

export default function Header() {
  const [tokenData, setTokenData] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      setTokenData(token);
    } else {
      setTokenData("");
    }
  }, [location.pathname]);

  const navLinks = tokenData ? navLinksPrivate : navLinksPublic;

  return (
    <header className="sticky top-0 z-10 backdrop-blur-lg bg-gray-900 border-b border-gray-800 shadow-lg">
      <nav className="max-w-7xl mx-auto px-5 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <NavLink
            to="/"
            className="flex items-center gap-3 text-2xl font-bold tracking-wide"
          >
            <span className="text-cyan-400 text-3xl">
              <DiBingSmall />
            </span>

            <div className="flex items-center gap-2">
              <span className="text-white">Blog</span>
              <span className="text-cyan-400">App</span>
            </div>
          </NavLink>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8 text-[16px] font-medium">
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `transition-all duration-300 hover:text-cyan-400 ${
                      isActive ? "text-cyan-400" : "text-gray-300"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}

            {tokenData && <Logout />}
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-2xl text-cyan-400"
          >
            {isOpen ? <TfiClose /> : <TfiMenuAlt />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`overflow-hidden transition-all duration-300 ${
            isOpen ? "max-h-96 mt-6" : "max-h-0"
          }`}
        >
          <ul className="flex flex-col gap-5 bg-[#0f0f0f] border border-gray-800 rounded-2xl p-5">
            <li className="text-cyan-400 font-bold text-lg border-b border-gray-800 pb-2">
              Menu
            </li>

            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `block transition-all duration-300 ${
                      isActive
                        ? "text-cyan-400"
                        : "text-gray-300 hover:text-cyan-400"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}

            {tokenData && <Logout />}
          </ul>
        </div>
      </nav>
    </header>
  );
}
