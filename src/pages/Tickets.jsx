import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import TicketCard from "../components/TicketCard";
import { loadTickets, createTicket, updateTicket, deleteTicket } from "../lib/tickets";
import { validateTicketPayload, allowedStatuses } from "../lib/validator";

export default function Tickets(){
  const [tickets, setTickets] = useState([]);
  const [form, setForm] = useState({ title: "", status: "open", description: "", priority: "low" });
  const [editing, setEditing] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(()=>{
    try {
      setTickets(loadTickets());
    } catch (e){
      console.error("Error saving ticket:", e);
      toast.error("Failed to load tickets. Please retry.");
    }
  }, []);

  const resetForm = () => {
    setForm({ title: "", status: "open", description: "", priority: "low" });
    setEditing(null);
    setErrors({});
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    const payload = { title: form.title, status: form.status, description: form.description, priority: form.priority };
    const v = validateTicketPayload(payload);
    setErrors(v);
    if(Object.keys(v).length) return;

    try {
      if(editing){
        updateTicket(editing.id, payload);
        setTickets(loadTickets());
        toast.success("Ticket updated.");
      } else {
        createTicket(payload);
        setTickets(loadTickets());
        toast.success("Ticket created.");
      }
      resetForm();
    } catch (err) {
      console.error("Error saving ticket:", err);
      toast.error("Failed to save ticket. Please retry.");
    }
  };

  const onEdit = (t) => {
    setEditing(t);
    setForm({ title: t.title, status: t.status, description: t.description || "", priority: t.priority || "low" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onDelete = (t) => {
    if(!window.confirm(`Delete ticket "${t.title}"? This action cannot be undone.`)) return;
    try {
      deleteTicket(t.id);
      setTickets(loadTickets());
      toast.success("Ticket deleted.");
    } catch (err) {
      console.error("Error saving ticket:", err);
      toast.error("Failed to delete ticket. Please retry.");
    }
  };

  return (
    <div>
      <h1>Ticket Management</h1>

      <div className="card" style={{marginBottom:12}}>
        <h3>{editing ? "Edit ticket" : "Create ticket"}</h3>
        <form onSubmit={onSubmit} aria-label="ticket form">
          <div className="form-row">
            <label htmlFor="title">Title</label>
            <input id="title" className="input" value={form.title} onChange={e=>setForm({...form, title: e.target.value})} placeholder="Enter ticket title" />
            {errors.title && <div className="error" role="alert">{errors.title}</div>}
          </div>

          <div className="form-row">
            <label htmlFor="status">Status</label>
            <select id="status" value={form.status} className="input" onChange={e=>setForm({...form, status: e.target.value})}>
              <option value="">Select status</option>
              {allowedStatuses.map(s => <option key={s} value={s}>{s.replace("_"," ")}</option>)}
            </select>
            {errors.status && <div className="error" role="alert">{errors.status}</div>}
          </div>

          <div className="form-row">
            <label htmlFor="description">Description (optional)</label>
            <textarea id="description" className="input" value={form.description} placeholder="Enter ticket description" onChange={e=>setForm({...form, description:e.target.value})}/>
            {errors.description && <div className="error" role="alert">{errors.description}</div>}
          </div>

          <div className="edit-div">
            <button className="btn" type="submit">{editing ? "Save changes" : "Create ticket"}</button>
            <button type="button" className="btn ghost" onClick={resetForm}>Reset</button>
          </div>
        </form>
      </div>

      <section className="all-tickets">
        <h2 className="all-ticket-heading">All tickets</h2>
        <div className="ticket-list">
          {tickets.length === 0 && <div className="card no-ticket">No tickets found. Create your first ticket above.</div>}
          {tickets.map(t => (
            <TicketCard key={t.id} ticket={t} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </div>
      </section>
    </div>
  );
}
