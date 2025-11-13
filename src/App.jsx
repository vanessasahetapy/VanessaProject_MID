import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function App() {
  return (
    <div className="bg-white min-h-screen text-black">
      <Navbar />
      <Hero />
      <Stats />
      <Projects />
      <Contact />
    </div>
  );
}
