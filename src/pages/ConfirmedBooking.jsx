import React from "react";
import { useLocation, Link } from "react-router-dom";

function ConfirmedBooking() {
  const { state } = useLocation();

  return (
    <section className="confirmation">
      <h2>Booking Confirmed 🎉</h2>
      <p>Thank you for booking with Little Lemon!</p>
      {state && (
        <div className="details">
          <p><strong>Date:</strong> {state.date}</p>
          <p><strong>Time:</strong> {state.time}</p>
          <p><strong>Guests:</strong> {state.guests}</p>
          <p><strong>Occasion:</strong> {state.occasion}</p>
        </div>
      )}
      <Link to="/" className="home-btn">Go Back Home</Link>
    </section>
  );
}

export default ConfirmedBooking;
