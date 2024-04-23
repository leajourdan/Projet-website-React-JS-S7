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

function App() {
 const [page, setPage] = useState('home');
 return (
   <div>
    <Header/>
     
   </div>
 );
}
export default App;

