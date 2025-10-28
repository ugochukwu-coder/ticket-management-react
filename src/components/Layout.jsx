import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { getSession, signOut } from "../lib/auth";

export default function Layout({ children }){
  const session = getSession();
  const navigate = useNavigate();

  const logout = () => {
    signOut();
    navigate("/");
  };

  return (
    <div className="layout-container">
      <header className="header">
        <div className="container inner" >
          <div>
            <Link to="/" aria-label="Home"><strong>Home</strong></Link>
          </div>
          <nav>
            {session ? (
              <>
                <Link to="/dashboard" className="router-link">Dashboard</Link>
                <Link to="/tickets" className="router-link">Tickets</Link>
                <button className="btn ghost" onClick={logout}>Logout</button>
              </>
            ) : (
              <>
                <Link to="/auth/login" className="router-link">Login</Link>
                <Link to="/auth/signup" className="btn">Get Started</Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="layout-main container" style={{paddingTop:20}}>
        {children}
      </main>

      <footer className="footer">
        <div className="container">
          <div>© {new Date().getFullYear()} Gentletech Designed for multi-framework.</div>
        </div>
      </footer>
    </div>
  );
}
