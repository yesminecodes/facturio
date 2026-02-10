import logo from "../assets/facturio.png";
import { Link } from "react-router-dom";
import { useState } from "react"; /*gérer l'état*/
import { useEffect } from "react";

export default function Header() {
  const [user, setUser] = useState(null);

  useEffect(() => { /*Ce code s’exécute une seule fois au chargement du composant*/
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser)); /*transforme le texte en objet JS*/
  }, []);

  const isLoggedIn = !!user; /*convertir valeur user en boolean*/
  const nom = user?.nom;
  const prenom = user?.prenom;
  const navLinks = [
    { label: "Accueil", url: "/" },
    { label: "Fonctionnalités", url: "#features", isAnchor: true }, /*indique un scroll vers une section de la page*/
    { label: "Contact", url: "#footer", isAnchor: true },
  ];

  const handleAnchorClick = (e, anchor) => {
    e.preventDefault();
    document.querySelector(anchor)?.scrollIntoView({ behavior: "smooth" });
  };

  const linkClass =
    "relative text-[#2C3E50] transition-colors hover:text-[#2C3E50] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#2C3E50] after:transition-all hover:after:w-full";

  return (
    <header className="fixed top-0 left-0 w-full flex items-center h-[80px] px-8 md:px-20 bg-white/80 backdrop-blur-md z-[1000] border-b border-gray-100 transition-all">
      <Link to="/" className="flex items-center group">
        <img
          src={logo}
          alt="Logo"
          className="h-10 w-10 transition-transform group-hover:scale-105"
        />
        <h3
          className="text-[#2C3E50] font-bold text-[24px] ml-3 tracking-tighter"
          style={{ fontFamily: "Instrument Sans" }}
        >
          Facturio
        </h3>
      </Link>

      <nav className="ml-auto flex items-center gap-10">
        <ul
          className="hidden md:flex gap-10 text-[15px] font-semibold text-gray-500 m-0 p-0"
          style={{ fontFamily: "Inter" }}
        >
          {navLinks.map((item, i) => (
            <li key={i}>
              {item.isAnchor ? (
                <a
                  href={item.url}
                  onClick={(e) => handleAnchorClick(e, item.url)}
                  className={linkClass}
                >
                  {item.label}
                </a>
              ) : (
                <Link to={item.url} className={linkClass}>
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center border-l border-gray-200 pl-10 ml-2">
          {!isLoggedIn ? (
            <Link
              to="/signin"
              className="bg-black text-white px-5 py-2 text-md font-bold rounded-2xl shadow-xl hover:bg-indigo-600 hover:text-white hover:-translate-y-1 transition-all duration-300 focus:outline-0"
            >
              Connexion
            </Link>
          ) : (
            <section>
              <Link to="/profile">
              <div className="hidden sm:block text-left">
                <p className="text-xs font-bold text-[#2C3E50] leading-tight">
                  {nom} {prenom}
                </p>
                <p className="text-[10px] text-gray-400 font-medium">
                  Connecté
                </p>
              </div>
              </Link>
            </section>
          )}
        </div>
      </nav>
    </header>
  );
}
