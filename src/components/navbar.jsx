import React from "react";

function Navbar() {

  const scrollToFeatures = () => {
    const section = document.getElementById("features");
    section.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToAbout = () => {
    const section = document.getElementById("about");
    section.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    const section = document.getElementById("contact");
    section.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToHome = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav className="navbar">

      <div className="logo" onClick={scrollToHome}>
        <i className="fa-solid fa-shield-halved"></i>
        RakshaAI
      </div>

      <ul className="nav-links">
        <li onClick={scrollToHome}>Home</li>
        <li onClick={scrollToFeatures}>Features</li>
        <li onClick={scrollToAbout}>About</li>
        <li onClick={scrollToContact}>Contact</li>
      </ul>

    </nav>
  );
}

export default Navbar;