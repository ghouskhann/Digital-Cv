import React from "react";
import Navbar from "./components/Navbar";
import Intro from "./components/Intro";
import AboutMe from "./components/AboutMe";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Navbar />
      <div className="cv-container">
        <div className="cv-content fade-in">
          <Intro />
          <AboutMe />
          <Skills />
          <Education />
          <Portfolio />
          <footer className="footer">
            <p>© 2025 Muhammad Ghous Khan | All rights reserved.</p>
          </footer>
        </div>
        <div className="download-panel fade-in">
          <h3>Download My CV</h3>
          <p>Click below to get a copy of my professional CV.</p>
          <a href="/cv.pdf" download className="download-btn">
            📄 Download CV
          </a>
         <div>
          <Contact />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
