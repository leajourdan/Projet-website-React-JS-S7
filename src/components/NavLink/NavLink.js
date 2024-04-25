import { useState } from "react";
import React from "react";
import "./NavLink.css";
function NavLink(props) {
  return (
    <div className="navlink">
      <p onClick={(e) => props.setPage(props.lien)}>{props.texte}</p>
    </div>
  );
}
export default NavLink;
