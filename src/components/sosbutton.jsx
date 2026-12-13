import React, { useState, useRef } from "react";

function SOSButton() {
  const [location, setLocation] = useState(null);
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const [tracking, setTracking] = useState(false);
  const [trackingMsg, setTrackingMsg] = useState("");
  const trackInterval = useRef(null);

  const handleSOS = async () => {
    setSending(true);
    setMessage("");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const loc = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };
        setLocation(loc);

        try {
          const response = await fetch("/api/send-sos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(loc),
          });

          const data = await response.json();
          if (data.success) {
            const d = data.details;
            const parts = [];
            if (d.smsSentTo?.length) parts.push(`📱 SMS → ${d.smsSentTo.join(", ")}`);
            if (d.callMadeTo?.length) parts.push(`📞 Called → ${d.callMadeTo.join(", ")}`);
            if (d.emailSentTo?.length) parts.push(`📧 Email → ${d.emailSentTo.join(", ")}`);
            setMessage("🚨 SOS Sent!\n" + (parts.length ? parts.join("\n") : "Help is on the way."));
          } else {
            setMessage("❌ Error: " + data.message);
          }
        } catch (err) {
          setMessage("❌ Network error. Is the backend running?");
          console.error(err);
        } finally {
          setSending(false);
        }
      },
      () => {
        setMessage("❌ Location permission denied. Please allow location access.");
        setSending(false);
      }
    );
  };

  // ── Live location tracking ──────────────────────────────────────────────────
  const startTracking = () => {
    setTracking(true);
    setTrackingMsg("📡 Live tracking active...");

    trackInterval.current = setInterval(() => {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const loc = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          };
          setLocation(loc);
          try {
            await fetch("/api/update-location", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(loc),
            });
            setTrackingMsg(`📡 Live: ${loc.latitude.toFixed(5)}, ${loc.longitude.toFixed(5)}`);
          } catch (e) {
            console.error("Tracking update failed:", e);
          }
        },
        () => setTrackingMsg("⚠️ Location access needed for tracking")
      );
    }, 5000); // update every 5 seconds
  };

  const stopTracking = () => {
    clearInterval(trackInterval.current);
    setTracking(false);
    setTrackingMsg("🛑 Live tracking stopped.");
  };

  return (
    <div className="sos-wrapper">
      <button
        className="sos-button"
        onClick={handleSOS}
        disabled={sending}
        style={{ opacity: sending ? 0.7 : 1 }}
      >
        {sending ? "SENDING..." : "SOS"}
      </button>

      {location && (
        <p className="location-text">
          📍 {location.latitude.toFixed(5)}, {location.longitude.toFixed(5)} &nbsp;
          <a
            href={`https://www.google.com/maps?q=${location.latitude},${location.longitude}`}
            target="_blank"
            rel="noreferrer"
            style={{ color: "#e74c3c" }}
          >
            Open Map ↗
          </a>
        </p>
      )}

      {message && (
        <p style={{ whiteSpace: "pre-line", marginTop: "10px", color: message.startsWith("🚨") ? "green" : "red" }}>
          {message}
        </p>
      )}

      <div style={{ marginTop: "16px" }}>
        {!tracking ? (
          <button
            onClick={startTracking}
            style={{ background: "#2980b9", color: "white", border: "none",
              borderRadius: "6px", padding: "8px 16px", cursor: "pointer", fontSize: "14px" }}
          >
            📡 Start Live Tracking
          </button>
        ) : (
          <button
            onClick={stopTracking}
            style={{ background: "#e74c3c", color: "white", border: "none",
              borderRadius: "6px", padding: "8px 16px", cursor: "pointer", fontSize: "14px" }}
          >
            🛑 Stop Tracking
          </button>
        )}
        {trackingMsg && <p style={{ marginTop: "8px", fontSize: "13px", color: "#555" }}>{trackingMsg}</p>}
      </div>
    </div>
  );
}

export default SOSButton;
