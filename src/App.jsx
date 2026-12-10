import React from "react";
import { ThemeProvider } from "./context/ThemeContext";
import NavBar from "./components/NavBar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Publications from "./sections/Publications";
import Projects from "./sections/Projects";
import Competitions from "./sections/Competitions";
import Skills from "./sections/Skills";
import Leadership from "./sections/Leadership";
import Education from "./sections/Education";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

const App = () => {
  return (
    <ThemeProvider>
      <div className="min-h-screen theme-bg theme-text-body transition-colors duration-200">
        <NavBar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Publications />
          <Projects />
          <Competitions />
          <Skills />
          <Leadership />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default App;
