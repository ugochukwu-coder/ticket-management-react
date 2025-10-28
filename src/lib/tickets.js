import { toast } from "react-toastify";
// ticket localStorage store
const KEY = "ticketapp_tickets_v1";

export function loadTickets(){
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error("Failed to save tickets:", e);
    toast.error("Unable to save tickets. Please retry.");
  }
}

export function saveTickets(list){
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function createTicket(ticket){
  const list = loadTickets();
  const id = Date.now().toString();
  const t = { ...ticket, id, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
  list.unshift(t);
  saveTickets(list);
  return t;
}

export function updateTicket(id, patch){
  const list = loadTickets().map(t=> t.id===id ? {...t, ...patch, updatedAt: new Date().toISOString()} : t);
  saveTickets(list);
  return list.find(x=> x.id === id);
}

export function deleteTicket(id){
  const list = loadTickets().filter(t => t.id !== id);
  saveTickets(list);
}
