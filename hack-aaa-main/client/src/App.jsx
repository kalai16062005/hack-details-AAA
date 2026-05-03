import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Teams from "./components/Teams";
import Individuals from "./components/Individuals"; // ← NEW
import Departments from "./components/Departments";
import Footer from "./components/Footer";
import Timeline from "./components/Timeline";
import Milestones from "./components/Milestones"; 
import EvaluationCriteria from "./components/EvaluationCriteria"; 
import Judges from "./components/Judges"; 
// import VideoGallery from "./components/VideoGallery"; 
import ScrollToTop from "./components/ScrollToTop"; 

function App() {
  return (
    <div className="relative min-h-screen antialiased selection:bg-blue-500/40 selection:text-white">
      
      {/* 🟢 STEP 1: VIDEO LAYER (Fixed & Sharp) */}
      <div className="fixed inset-0 z-0 w-full h-full overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
        >
          <source src="/videos/animation6.mp4" type="video/mp4" />
        </video>
        
        {/* Light Overlay */}
        <div className="absolute inset-0 bg-white/5 z-0" />
      </div>

      {/* 🔵 STEP 2: CONTENT LAYER */}
      <div className="relative z-10 isolate">
        
        <style dangerouslySetInnerHTML={{ __html: `
          section, main { background-color: transparent !important; }
        ` }} />

        <main className="w-full"> 
          <Navbar />

          <section id="home">
            <Hero />
          </section>

          <section id="about">
            <About />
          </section>

          {/* <section id="highlights">
            <VideoGallery />
          </section> */}
          
          <section id="timeline">
            <Timeline />
          </section>

          <section id="evaluation">
            <EvaluationCriteria />
          </section>
          
          {/* Top 3 Teams */}
          <section id="teams">
            <Teams />
          </section>

          {/* Top 5 Individuals — NEW SECTION */}
          <section id="individuals">
            <Individuals />
          </section>

          <section id="judges">
            <Judges />
          </section>
          
          <section id="departments">
            <Departments />
          </section>

          <section id="milestones">
            <Milestones />
          </section>
        </main>

        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}

export default App;