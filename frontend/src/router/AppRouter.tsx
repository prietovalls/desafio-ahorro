import { BrowserRouter, Routes, Route } from "react-router-dom";

import Welcome from "../pages/welcome/Welcome";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Dashboard from "../pages/dashboard/Dashboard";
import Expenses from "../pages/expenses/Expenses";
import Income from "../pages/income/Income";
import Goals from "../pages/goals/Goals";
import Profile from "../pages/profile/Profile";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Pantalla de bienvenida */}
        <Route path="/" element={<Welcome />} />

        {/* Autenticación */}
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Register />} />

        {/* Aplicación */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/gastos" element={<Expenses />} />
        <Route path="/ingresos" element={<Income />} />
        <Route path="/objetivos" element={<Goals />} />
        <Route path="/perfil" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}