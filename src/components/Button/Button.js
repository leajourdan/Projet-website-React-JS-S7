import React, { useState } from "react";
import "./Button.css";

function Button(props) {
  const [active, setActive] = useState(false); // État local pour gérer l'activation du bouton

  // Fonction pour gérer le clic sur le bouton
  const handleClick = () => {
    // Activer le bouton et définir la classe "button activate"
    setActive(true);
    {
      () => (href = props.lienPage);
    }

    // Définir un délai pour désactiver le bouton après 600 ms (0.6 seconde)
    setTimeout(() => {
      setPage("form");
      setActive(false);
    }, 600);
  };

  // Déterminer la classe CSS en fonction de l'état "active"
  const buttonClass = active ? "button animate" : "button";

  return (
    <div className="buttondiv">
      <button className={buttonClass} type={props.type} onClick={handleClick}>
        {props.nom}
      </button>
    </div>
  );
}

export default Button;
