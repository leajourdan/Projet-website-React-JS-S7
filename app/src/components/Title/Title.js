import React from "react";
import "./Title.css";
import NavLink from "../NavLink/NavLink";
function Title({ setPage }) {
  return (
    <div className="Title">
      <h2>
        <NavLink lien="home" texte={<img src="/Images/logo1.png" alt="Disneyland Paris"/>  } setPage={setPage} />
      </h2>
    </div>
  );
}
export default Title;
