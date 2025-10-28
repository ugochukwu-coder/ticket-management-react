import React, { useEffect, useState } from "react";
import { loadTickets } from "../lib/tickets";

export default function Dashboard(){
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    setTickets(loadTickets());
  }, []);

  const total = tickets.length;
  const open = tickets.filter(t => t.status === "open").length;
  const resolved = tickets.filter(t => t.status === "closed").length;

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <div className="grid cols-3 dashboard-grid">
        <div className="card">
          <h3>Total tickets</h3>
          <div className="dashboard-heading">{total}</div>
        </div>
        <div className="card">
          <h3>Open tickets</h3>
          <div className="dashboard-open">{open}</div>
        </div>
        <div className="card">
          <h3>Resolved</h3>
          <div className="dashboard-close">{resolved}</div>
        </div>
      </div>

      <section className="action">
        <div className="card">
          <h3>Quick actions</h3>
          <p className="action-p">Use the Tickets screen to create, edit, or delete tickets.</p>
        </div>
      </section>
    </div>
  );
}
