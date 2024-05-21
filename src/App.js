import React, { useState, useEffect } from "react";
import "./App.css";
import Form from "./pages/Form/Form";
import Register from "./pages/Register/Register";
import Header from "./components/Header/Header";
import Home from "./pages/Home/Home";
import Billets from "./pages/Billets/Billets";
import Liste_Attraction from "./pages/Liste_Attractions/Liste_Attractions";
import Admin from "./pages/Admin/Admin";
import ModifierAttraction from "./pages/ModifierAttraction/ModifierAttraction";
import ModifierTarif from "./pages/ModifierTarif/ModifierTarif";
import Parcours from "./pages/Parcours/Parcours";
import Footer from "./components/Footer/Footer";
function App() {
  const [page, setPage] = useState("home");
  useEffect(() => {
    // Vérifier si le token utilisateur est présent dans le stockage local
    const userToken = localStorage.getItem("usertoken");

    if (userToken) {
      // Supprimer le token utilisateur du stockage local
      localStorage.removeItem("usertoken"); // On supprime le token à l'ouverture du site pour se déconnecter
      localStorage.removeItem("ADMIN"); //Même chose pour le booléen Admin
    }
  }, []);
  return (
    // Les différentes pages sont gérées par la fonction setPage
    <div className="site">
      <div className="header">
        <Header setPage={setPage} />
      </div>
      <div className="corpus">
        {page === "home" && <Home setPage={setPage} />}
        {page === "billets" && <Billets setPage={setPage} />}
        {page === "liste_attractions" && <Liste_Attraction setPage={setPage} />}
        {page === "form" && <Form setPage={setPage} />}
        {page === "register" && <Register setPage={setPage} />}
        {page === "admin" && <Admin setPage={setPage} />}
        {page === "ModifierAttraction" && (
          <ModifierAttraction setPage={setPage} />
        )}
        {page === "ModifierTarif" && <ModifierTarif setPage={setPage} />}
        {page === "ModifierTarif" && <ModifierTarif setPage={setPage} />}
        {page === "Parcours" && <Parcours setPage={setPage} />}
      </div>
      <Footer setPage={setPage} />
    </div>
  );
}
export default App;
