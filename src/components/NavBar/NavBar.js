import React from "react";
import NavLink from "../NavLink/NavLink";
import "./NavBar.css";
function NavBar() {
  return (
    <div className="coucou">
      <NavLink lien="amazon.com" texte="Billets parc" />
      <NavLink lien="./Attractions.js" texte="Attractions" />
      <NavLink lien="netflix.com" texte="Restaurations" />
      <NavLink lien="coucou.com" texte="hébergements" />
    </div>
  );
}
export default NavBar;
