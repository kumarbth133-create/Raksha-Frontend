import React, { useState } from "react";

function LocationTracker() {

  const [location, setLocation] = useState(null);

  const getLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      () => alert("Location permission denied")
    );
  };

  return (
    <div className="card">

      <div className="feature-icon large-icon">
        <i className="fa-solid fa-location-dot"></i>
      </div>

      <h3>Location Tracker</h3>

      <button className="primary-btn" onClick={getLocation}>
        Get Location
      </button>

      {location && (
        <div className="map-info">

          <p>Latitude: {location.lat}</p>
          <p>Longitude: {location.lng}</p>

          <a
            href={`https://www.google.com/maps?q=${location.lat},${location.lng}`}
            target="_blank"
          >
            Open in Maps
          </a>

        </div>
      )}

    </div>
  );
}

export default LocationTracker;