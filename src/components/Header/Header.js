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
          lienPage="http://youtube.com"
        />
      </div>
      <NavBar setPage={setPage} />
      <hr />
    </div>
  );
}
export default Header;
