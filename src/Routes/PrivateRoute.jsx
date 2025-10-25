import React, { use } from "react";
import { AuthContex } from "../contex/AuthContex/AuthContex";
import { Navigate, useLocation } from "react-router";

const PrivateRoute = ({ children }) => {
  const { user, loading } = use(AuthContex);
  const location = useLocation();

  console.log(location);

  if (loading) {
    return <span className="loading loading-spinner text-warning"></span>;
  }
  if (user) {
    return children;
  }
  return <Navigate state={location?.pathname} to="/login"></Navigate>;
};

export default PrivateRoute;
