import React from "react";

function About() {
  return (
    <section className="about" id="about">
      <h2>About Us</h2>

      <div className="about-container">
        <div className="about-card">
          <h3>🚨 Our Mission</h3>
          <p>
            Our goal is to provide instant emergency support through a single tap.
            This platform is designed to help users quickly alert their trusted
            contacts and share their location during critical situations.
          </p>
        </div>

        <div className="about-card">
          <h3>📍 What We Do</h3>
          <p>
            We combine real-time location tracking, SOS alerts, and quick contact
            access to ensure your safety is always just one click away.
          </p>
        </div>

        <div className="about-card">
          <h3>⚡ Why It Matters</h3>
          <p>
            In emergencies, every second counts. Our system reduces response time
            and ensures that help reaches you faster when you need it most.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;