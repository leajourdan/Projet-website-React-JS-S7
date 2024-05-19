import "./Home.css";
import Slider from "../../components/Slider/Slider";
import ModifierInfosParc from "../../components/InfosParcAdmin/ModifierInfosParc";
function Home({ setpage }) {
  return (
    <div className="Home">
      <Slider />
      <div className="Texte">
        <h2> Histoire du parc</h2>
        <p>
          Le 12 avril 1992 marquait l’ouverture historique de Disneyland Paris,
          le royaume du rêve et de la Magie qui continue d’émerveiller petits et
          grands depuis 30 ans. 375 millions de visites plus tard, et au rythme
          des innovations et des nouvelles expériences, Disneyland Paris a créé
          des souvenirs inoubliables en chacun de nous et s’est hissé à la
          première place des destinations touristiques en Europe. De la
          signature de la Convention avec les pouvoirs publics français en 1987
          aux célébrations du 30e anniversaire, en passant par l’ouverture du
          Parc Walt Disney Studios en 2002 ou l’inauguration de la gare TGV en
          1994, retour sur les dates qui ont façonné l’histoire de Disneyland
          Paris.
        </p>
        <h2> Plan du parc</h2>
        <img src="./Images/Parc.webp" alt="Plan du parc" />
        <ModifierInfosParc />
      </div>
    </div>
  );
}

export default Home;
