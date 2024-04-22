import "./Home.css";
import Button from "../components/Button/Button";
import Slider from "../components/Slider/Slider";
function Home() {
  return (
    <div className="Home">
      <h1>Hello world !</h1>
      <Slider/>
      <h2> Histoire du parc</h2>
      <p>Blblablabla</p>
      <h2> Plan du parc</h2>
      <img src="" alt="Plan du parc"/>
      
    </div>
  );
}

export default Home;
