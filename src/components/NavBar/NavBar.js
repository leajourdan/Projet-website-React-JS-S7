import React from "react";
import NavLink from "../NavLink/NavLink";
import "./NavBar.css";
function NavBar({ setPage }) {
  return (
    <div className="navbar">
      <NavLink className="link" lien="billets" texte="Billets parc" setPage={setPage} />
      <NavLink className="link" lien="liste_attractions" texte="Attractions" setPage={setPage} />
      <NavLink className="link" lien="netflix.com" texte="Restauration" setPage={setPage} />
      <NavLink className="link" lien="coucou.com" texte="Hébergements" setPage={setPage} />
    </div>
  );
}
export default NavBar;
