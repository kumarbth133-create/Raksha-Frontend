import React from "react";
import Navbar from "./components/navbar.jsx";
import Hero from "./components/hero.jsx";
import Features from "./components/features.jsx";
import LocationTracker from "./components/locationtracker.jsx";
import EmergencyForm from "./components/EmergencyForm.jsx";
import SOSButton from "./components/sosbutton.jsx";
import Feedback from "./components/Feedback.jsx";
import About from "./components/About.jsx";
function App() {
  return (
    <>
      <Navbar />

      <Hero />

      <div className="sos-section">
        <SOSButton />

        {/* <div className="alert-bar">
          Tap SOS if you feel unsafe. Location will be shared instantly.
        </div> */}
      </div>

      {/* EMERGENCY SETUP FIRST */}
      <section className="setup" id="setup">

        <h2>Emergency Setup</h2>

        <div className="setup-grid">
          <LocationTracker />
          <EmergencyForm />
        </div>
        
        <div className="voic">
        <h2>VoiceTracker </h2>
        <img src="https://tse2.mm.bing.net/th/id/OIP.I_24Dr350SK7qmuHKYe09wHaHa?pid=Api&P=0&h=180" />
        </div>
        
        <div className="setup-grid">
          <voiceTracker/>
          <voicetracker From/>

        </div>

      </section>

      <section id="features">
        
      </section>

      {/* FEATURES AFTER SETUP */}
      <section id="features">
        <Features />
      </section>

      <section id="about">
      <About />
      </section>

       <div className="cont">
        <h2>Contact</h2>
        <img src="https://tse2.mm.bing.net/th/id/OIP.LGqNgrRS7rRBPQ6uGYvYNQHaHa?pid=Api&P=0&h=180" />
        </div>

      <section id="contact">
      <div className="feed df">
        <Feedback />
      </div>
      </section>
    </>
  );
}

export default App;