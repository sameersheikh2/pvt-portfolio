import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import ValueProps from "./components/ValueProps";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div>
      <Header />
      <Hero />
      <div className="pt-16 px-6">
        <Services />
        <ValueProps />
        <FAQ />
      </div>
      <CTA />
      <Footer />
    </div>
  );
};

export default App;
