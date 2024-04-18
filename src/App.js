import React from "react";
import "./App.css";
import Button from "./components/Button/Button";
import Slider from "./components/Slider/Slider";
function App() {
  return (
    <div className="App">
      <h1>Hello world !</h1>
      <Slider />
      <Button nom="Billet"/>
    </div>
  );
}

export default App;
