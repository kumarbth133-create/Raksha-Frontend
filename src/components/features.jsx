import React from "react";

function Features() {
  return (
    <section className="features">

      <div className="feature-card">

        <div className="feature-icon">
          <i className="fa-solid fa-brain"></i>
        </div>

        <h3>AI Emergency Detection</h3>

        <p>
          Automatically detects irregular patterns and danger signals.
        </p>

      </div>

      <div className="feature-card">

        <div className="feature-icon">
          <i className="fa-solid fa-location-crosshairs"></i>
        </div>

        <h3>Live Location Tracking</h3>

        <p>
          Share accurate GPS coordinates with trusted contacts.
        </p>

      </div>

      <div className="feature-card">

        <div className="feature-icon">
          <i className="fa-solid fa-user-shield"></i>
        </div>

        <h3>Trusted Contacts</h3>

        <p>
          Instant alerts to family members and nearby police.
        </p>

      </div>

    </section>
  );
}

export default Features;