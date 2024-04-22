import React from "react";
import "./Title.css";
import NavLink from "../NavLink/NavLink";
function Title() {
  return (
    <div className="Title">
      <h1>
        <NavLink lien="https://www.disneyworld.eu" texte="Disney World" />
      </h1>
    </div>
  );
}
export default Title;
