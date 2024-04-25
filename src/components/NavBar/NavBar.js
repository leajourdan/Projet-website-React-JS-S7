import React from "react";
import NavLink from "../NavLink/NavLink";
import "./NavBar.css";
function NavBar({ setPage }) {
  return (
    <div className="navbar">
      <NavLink lien="billets" texte="Billets parc" setPage={setPage} />
      <NavLink lien="liste_attractions" texte="Attractions" setPage={setPage} />
      <NavLink lien="netflix.com" texte="Restaurations" setPage={setPage} />
      <NavLink lien="coucou.com" texte="hébergements" setPage={setPage} />
    </div>
  );
}
export default NavBar;
