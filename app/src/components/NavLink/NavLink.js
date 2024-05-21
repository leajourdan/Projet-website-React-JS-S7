import { useState } from "react";
import React from "react";
import "./NavLink.css";

function NavLink(props) {
  // On automatise des balise de changement de pages
  return (
    <div className="navlink">
      <div onClick={(e) => props.setPage(props.lien)}>{props.texte}</div>
    </div>
  );
}
export default NavLink;
