import React from "react";

function badgeClass(status){
  if(status === "open") return "badge open";
  if(status === "in_progress") return "badge in_progress";
  return "badge closed";
}

export default function TicketCard({ ticket, onEdit, onDelete }){
  return (
    <div className="card" role="article" aria-labelledby={`ticket-${ticket.id}`}>
      <div className="ticket-row">
        <div className="ticket-left">
          <h3 id={`ticket-${ticket.id}`}>{ticket.title}</h3>
          <p style={{color:"#6b7280",margin:6}}>{ticket.description || "No description"}</p>
          <div style={{fontSize:12,color:"#9ca3af"}}>Created: {new Date(ticket.createdAt).toLocaleString()}</div>
        </div>
        <div className="ticket-right">
          <div style={{marginBottom:8}}>
            <span className={badgeClass(ticket.status)}>{ticket.status.replace("_"," ")}</span>
          </div>
          <div style={{display:"flex",justifyContent:"flex-end",gap:8}}>
            <button className="btn ghost" onClick={()=>onEdit(ticket)}>Edit</button>
            <button className="btn danger" onClick={()=>onDelete(ticket)}>Delete</button>
          </div>
        </div>
      </div>
    </div>
  );
}
