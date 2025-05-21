import React, { use } from "react";
import { AuthContext } from "../Context/AuthCOntext";
import { Navigate } from "react-router";

const PrivateRoute = ({ children }) => {
  const { user } = use(AuthContext);
  console.log(user);
  if (!user) {
    return <Navigate to="/Login"></Navigate>;
  }
  return children;
};

export default PrivateRoute;
