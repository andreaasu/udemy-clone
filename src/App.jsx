import React from "react";
import PromoBar from "./components/PromoBar.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Categories from "./components/Categories.jsx";
import AiEra from "./components/AiEra.jsx";
import Skills from "./components/Skills.jsx";
import Trusted from "./components/Trusted.jsx";

function App() {
  return (
    <div className="app">
      <PromoBar />
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <AiEra />
        <Skills />
        <Trusted />
      </main>
    </div>
  );
}

export default App;
