import React from "react";

import "./Header.css";
import Title from "../Title/Title";
import Button from "../Button/Button";
import NavLink from "../NavLink/NavLink";
import NavBar from "../NavBar/NavBar";
function Header() {
  return (
    <div className="App">
      <div className="salut">
        <Title />
        <Button nom="Mon Compte" className="button" />
      </div>
      <NavBar />
      <hr />
    </div>
  );
}
export default Header;
