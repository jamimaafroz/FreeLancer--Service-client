import React from "react";
import { AuthContext } from "./AuthCOntext";

const AuthProvider = () => {
  const userInfo = {
    email: "asack@gamil.com",
  };
  return <AuthContext value={userInfo}></AuthContext>;
};

export default AuthProvider;
