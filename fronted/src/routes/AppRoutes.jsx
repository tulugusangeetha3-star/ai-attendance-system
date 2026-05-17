import { BrowserRouter, Routes, Route } from "react-router-dom";

import TeacherDashboard from "../pages/teacher/TeacherDashboard";
import StudentDashboard from "../pages/student/StudentDashboard";
import ParentDashboard from "../pages/parent/ParentDashboard";
import LoginPage from "../pages/auth/LoginPage";

export default function AppRoutes() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<LoginPage />} />

        <Route
          path="/teacher"
          element={<TeacherDashboard />}
        />

        <Route
          path="/student"
          element={<StudentDashboard />}
        />

        <Route
          path="/parent"
          element={<ParentDashboard />}
        />

      </Routes>

    </BrowserRouter>
  );
}