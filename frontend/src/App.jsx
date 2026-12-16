import React from "react";
import { BrowserRouter, Navigate, Route, Routes, useNavigate } from "react-router-dom";
import HomePage from "./modules/home/HomePage";
import LoginPage from "./modules/auth/LoginPage";
import ExpedientePage from "./modules/expediente/ExpedientePage";
import ConstanciasPage from "./modules/constancias/ConstanciasPage";
import PermisosPage from "./modules/permisos/PermisosPage";
import VacacionesPage from "./modules/vacaciones/VacacionesPage";

function HomeRoute() {
  const navigate = useNavigate();
  return <HomePage onGoTalentoHumano={() => navigate("/login")} />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeRoute />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/expediente" element={<ExpedientePage />} />
        <Route path="/constancias" element={<ConstanciasPage />} />
        <Route path="/permisos" element={<PermisosPage />} />
        <Route path="/vacaciones" element={<VacacionesPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}