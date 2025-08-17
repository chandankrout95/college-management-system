import { Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";

import StudentDashBoard from "../pages/dashboard/StudentDashBoard";
import PrincipalDashBoard from "../pages/dashboard/PrincipalDashBoard";
import FacultyDashBoard from "../pages/dashboard/FacultyDashBoard";

import useAuthCheck from "../hooks/useAuthCheck";
import { getDashboardData } from "../apis/dashboardApi";
import { useEffect, useState } from "react";

export default function MainRoute() {

  const { role, authChecked } = useAuthCheck();

  if (!authChecked) {
    return null;
  }

  let Dashboard;
  if (role === "faculty") {
    Dashboard = FacultyDashBoard;
  } else if (role === "principal") {
    Dashboard = PrincipalDashBoard;
  } else {
    Dashboard = StudentDashBoard;
  }

  return (
    <>
      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<Dashboard />} />
      </Route>
    </>
  );
}
