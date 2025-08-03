import { useState } from "react";
import React, { useRef } from 'react';
import { motion } from "framer-motion";
import { Card } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { BookOpen, ArrowLeft, ArrowRight } from "lucide-react";
import useSound from "use-sound";
import pageFlipSound from "./assets/page-flip.mp3";
import HTMLFlipBook from "react-pageflip";
import About from "./pages/about.jsx";
import Skills from "./pages/skills.jsx";
import Projects from "./pages/project.jsx";
import Experience from "./pages/experience.jsx";
import Contact from "./pages/contact.jsx";
import './App.css'


const pages = [
  { title: "About Me", content: <About /> },
  { title: "Skills", content: <Skills /> },
  { title: "Projects", content: <Projects /> },
  { title: "Experience", content: <Experience /> },
  { title: "Contact", content: <Contact /> },
];

function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const [play] = useSound(pageFlipSound);

    const handleFlip = () => {
    play();  
  };

  const nextPage = () => {
    if (currentPage < pages.length - 1) {
      play();
      setCurrentPage(currentPage + 1);
    }
  };
  
  const prevPage = () => {
    if (currentPage > 0) {
      play();
      setCurrentPage(currentPage - 1);
    }
  };
  return (
    <>
   <div style={{
    
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(to right, #c3aed6, #f6adc6)",
      padding: "20px"
    
    }}>
      <HTMLFlipBook
        width={400}
        height={350}
        size="stretch"
        minWidth={315}
        maxWidth={1000}
        minHeight={400}
        maxHeight={1536}
        maxShadowOpacity={0.5}
        showCover={true}
        mobileScrollSupport={true}
        onFlipStart={handleFlip}
      >
        <div className="demoPage"><About /></div>
        <div className="demoPage"><Skills /></div>
        <div className="demoPage"><Projects /></div>
        <div className="demoPage"><Experience /></div>
        <div className="demoPage"><Contact /></div>
      </HTMLFlipBook>
    </div>
    </>
  )
}

export default App





