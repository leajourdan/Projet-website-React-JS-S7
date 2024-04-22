import React from "react";
import "./App.css";
import Button from "./components/Button/Button";
import Slider from "./components/Slider/Slider";
import Form from "./components/Form/Form";
import Register from "./components/Register/Register";
import Home from "./pages/Home";
import Liste_Attraction from "./pages/Liste_Attractions/Liste_Attractions";
function App() {
  return (
    <div className="App">
      <Liste_Attraction/>
    </div>
  );
}

export default App;
