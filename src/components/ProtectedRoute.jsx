import React from "react";
import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../lib/auth";
import { toast } from "react-toastify";

export default function ProtectedRoute({ children }){
  if(!isAuthenticated()){
    toast.info("Your session has expired — please log in again.");
    return <Navigate to="/auth/login" replace />;
  }
  return children;
}
