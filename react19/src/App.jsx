import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <section id="center">
        <div className="hero">
          Sri Satchidananda Sadguru Sainath Maharaj Ki Jai!
        </div>
        <div>Sadguru Sri Sainathuni Sarath Babuji Ki Jai!!</div>
      </section>
    </>
  );
}

export default App;
