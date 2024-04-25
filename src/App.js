import React, { useState } from "react";
import "./App.css";
import Button from "./components/Button/Button";
import Slider from "./components/Slider/Slider";
import Form from "./components/Form/Form";
import Register from "./components/Register/Register";
import Header from "./components/Header/Header";
import NavBar from "./components/NavBar/NavBar";
import NavLink from "./components/NavLink/NavLink";
import Title from "./components/Title/Title";
import Home from "./pages/Home";
import Billets from "./pages/Billets";
import Liste_Attraction from "./pages/Liste_Attractions/Liste_Attractions";

function App() {
  const [page, setPage] = useState("home");
  return (
    <div className="site">
      <div className="header">
        <Header setPage={setPage} />
      </div>
      <div className="corpus">
        {page === "home" && <Home setPage={setPage} />}
        {page === "billets" && <Billets setPage={setPage} />}
        {page === "liste_attractions" && <Liste_Attraction setPage={setPage} />}
      </div>
    </div>
  );
}
export default App;
