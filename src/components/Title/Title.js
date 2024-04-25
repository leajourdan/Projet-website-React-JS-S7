import React from "react";
import "./Title.css";
import NavLink from "../NavLink/NavLink";
function Title({ setPage }) {
  return (
    <div className="Title">
      <h1>
        <NavLink lien="home" texte="Disney World" setPage={setPage} />
      </h1>
    </div>
  );
}
export default Title;
