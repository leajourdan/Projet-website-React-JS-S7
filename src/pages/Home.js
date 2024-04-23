import "./Home.css";
import Button from "../components/Button/Button";
import Slider from "../components/Slider/Slider";
import Header from "../components/Header/Header";
function Home() {
  return (
    <div className="Home">
      
      <Slider/>
      <h2> Histoire du parc</h2>
      <p>Blblablabla</p>
      <h2> Plan du parc</h2>
      <img src="" alt="Plan du parc"/>
      
    </div>
  );
}

export default Home;
