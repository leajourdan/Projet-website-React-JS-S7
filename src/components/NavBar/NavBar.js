import React from "react";
import NavLink from "../NavLink/NavLink";
import "./NavBar.css";
function NavBar({ setPage }) {
  return (
    <div className="navbar">
      <NavLink className="link" lien="billets" texte={<button>Billets parc</button>} setPage={setPage} />
      <NavLink className="link" lien="liste_attractions" texte={<button>Attractions</button>} setPage={setPage} />
      <NavLink className="link" lien="netflix.com" texte={<button>Restauration</button>} setPage={setPage} />
      <NavLink className="link" lien="coucou.com" texte={<button>Hébergements</button>} setPage={setPage} />
    </div>
  );
}
export default NavBar;
