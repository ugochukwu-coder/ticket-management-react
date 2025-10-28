import { toast } from "react-toastify";
// auth helpers
export const SESSION_KEY = "ticketapp_session";

export function getSession(){
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch (err) {
  console.error(err);
  toast.error("Failed to load tickets. Please retry.");
  return [];
}
}

export function isAuthenticated(){ return !!getSession(); }

export function signIn(user){ // user: {name, email}
  const token = btoa(user.email + ":" + Date.now());
  const payload = { user: { name: user.name, email: user.email }, token };
  localStorage.setItem(SESSION_KEY, JSON.stringify(payload));
  return payload;
}

export function signOut(){
  localStorage.removeItem(SESSION_KEY);
}
