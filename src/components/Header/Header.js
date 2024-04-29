import React, { useState } from "react";
import "./Header.css";
import Title from "../Title/Title";
import Button from "../Button/Button";
import NavLink from "../NavLink/NavLink";
import NavBar from "../NavBar/NavBar";
function Header({ setPage }) {
  return (
    <div className="App">
      <div className="hautHeader">
        <Title setPage={setPage} />
        <Button
          nom="Mon Compte"
          className="buttonHeader"
          lien="form"
          setPage={setPage}
        />
      </div>
      <NavBar setPage={setPage} />
      <hr />
    </div>
  );
}
export default Header;
