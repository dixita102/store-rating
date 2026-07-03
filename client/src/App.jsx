import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import OwnerDashboard from "./pages/OwnerDashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />

      <Route path="/login" element={<Login />} />

      <Route path="/admin" element={<AdminDashboard />} />

      <Route path="/user" element={<UserDashboard />} />

      <Route path="/owner" element={<OwnerDashboard />} />
    </Routes>
  );
}

export default App;