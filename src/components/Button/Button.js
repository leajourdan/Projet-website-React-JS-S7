import React from "react";
import "./Button.css";
function Button(props){
      const button = document.querySelector(".button");
  function activate(e){
    e.preventDefault
    button.classList.add("animate");
    setTimeout(() => {
      button.classList.remove("animate");
    }, 600);
  }
      
  
  
  return (<button className="button" onClick={activate}>{props.nom}</button>)

};
export default Button;