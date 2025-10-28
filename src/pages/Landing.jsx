import React from "react";
import Hero from "../components/Hero";

export default function Landing(){
  return (
    <div>
      <Hero />
      <section className="track-ticket">
        <div className="grid cols-3">
          <div className="card">
            <h3>Track Tickets</h3>
            <p className="muted">Create, update and resolve tickets with ease.</p>
          </div>
          <div className="card">
            <h3>Collaborate</h3>
            <p className="muted">Assign, comment, and follow progress.</p>
          </div>
          <div className="card">
            <h3>Responsive</h3>
            <p className="muted">Accessible on all devices with keyboard navigation.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
