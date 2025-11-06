import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../../Firebase/firebase.init";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const { user } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    signOut(auth).catch((err) => console.log(err));
  };

  const baseLinks = [
    { name: "Home", to: "/" },
    { name: "All Products", to: "/allProducts" },
  ];

  const extraLinks = user
    ? [
        { name: "My Products", to: "/my-products" },
        { name: "My Bids", to: "/my-bids" },
      ]
    : [];

  return (
    <nav className="bg-base-100 p-4 shadow-md flex items-center justify-between relative">
      {/* 🟣 Left side: Hamburger + Logo */}
      <div className="flex items-center gap-2">
        {/* Hamburger menu for mobile (now left side) */}
        <div className="md:hidden">
          <button
            className="btn btn-square btn-ghost"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Logo */}
        <NavLink to="/" className="text-xl font-bold ml-2">
          Logo
        </NavLink>
      </div>

      {/* Centered links (desktop only) */}
      <div className="hidden md:flex gap-6">
        {[...baseLinks, ...extraLinks].map((link) => (
          <NavLink
            key={link.name}
            to={link.to}
            className={({ isActive }) =>
              `link link-hover transition-all duration-200 ${
                isActive
                  ? "text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2] font-semibold"
                  : "hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#632EE3] hover:to-[#9F62F2]"
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </div>

      {/* Right: Login/Register or Logout */}
      <div className="flex items-center gap-2">
        {!user ? (
          <>
            <NavLink to="/login">
              <button className="btn btn-neutral">Login</button>
            </NavLink>
            <NavLink to="/register">
              <button className="btn btn-primary text-white border-none">
                Register
              </button>
            </NavLink>
          </>
        ) : (
          <div className="flex items-center gap-2">
            {user.photoURL && (
              <img
                src={user.photoURL}
                alt="User"
                className="w-8 h-8 rounded-full"
              />
            )}
            <span>{user.displayName || user.email}</span>
            <button onClick={handleLogout} className="btn btn-primary ml-2">
              Logout
            </button>
          </div>
        )}
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <ul className="absolute top-full left-0 bg-base-100 w-48 shadow-md md:hidden flex flex-col transition-all duration-300">
          {[...baseLinks, ...extraLinks].map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `block px-4 py-2 transition-colors duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white"
                      : "hover:bg-gray-100"
                  }`
                }
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </NavLink>
            </li>
          ))}

          {!user ? (
            <>
              <li>
                <NavLink
                  to="/login"
                  className="block px-4 py-2 hover:bg-gray-100"
                  onClick={() => setMenuOpen(false)}
                >
                  Login
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/register"
                  className="btn btn-primary block mx-2 my-1 text-white border-none"
                  onClick={() => setMenuOpen(false)}
                >
                  Register
                </NavLink>
              </li>
            </>
          ) : (
            <li>
              <button
                className="block px-4 py-2 hover:bg-gray-100 w-full text-left"
                onClick={() => {
                  handleLogout();
                  setMenuOpen(false);
                }}
              >
                Logout
              </button>
            </li>
          )}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
