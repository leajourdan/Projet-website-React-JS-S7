import React from "react";
import "./NavLink.css";
function NavLink(props) {
  return (
    <div>
      <a href={props.lien}> {props.texte}</a>
    </div>
  );
}
export default NavLink;
