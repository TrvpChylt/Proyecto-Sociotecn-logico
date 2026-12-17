import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";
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

function PanelFuncionario({ funcionario, onLogout }) {
  const navigate = useNavigate();
  const [seccionActiva, setSeccionActiva] = useState("expediente");

  const modulos = [
    {
      id: "expediente",
      titulo: "Expediente Personal",
      descripcion: "Consulta de ficha básica, datos personales y adscripción.",
      tentativo: false,
      componente: <ExpedientePage funcionario={funcionario} />,
    },
    {
      id: "constancias",
      titulo: "Constancia de Trabajo",
      descripcion: "Solicitud y generación de constancia laboral en PDF.",
      tentativo: false,
      componente: <ConstanciasPage funcionario={funcionario} />,
    },
    {
      id: "permisos",
      titulo: "Solicitud de Permiso",
      descripcion: "Registro y seguimiento de permisos administrativos.",
      tentativo: false,
      componente: <PermisosPage funcionario={funcionario} />,
    },
    {
      id: "vacaciones",
      titulo: "Vacaciones",
      descripcion: "Flujo de solicitud y control de saldo vacacional.",
      tentativo: true,
      componente: <VacacionesPage funcionario={funcionario} />,
    },
  ];

  const moduloActual = modulos.find((m) => m.id === seccionActiva) || modulos[0];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-[#0f2342] text-white px-6 py-4 shadow flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-sky-200">
            PoliChacao · Talento Humano
          </p>
          <h1 className="text-lg font-bold">Panel del Funcionario</h1>
        </div>

        <div className="flex items-center gap-4 text-sm">
          <div className="text-right">
            <p className="font-semibold">
              {funcionario?.nombre || "Funcionario de Prueba"}
            </p>
            <p className="text-xs text-sky-200">
              C.I.: {funcionario?.cedula || "V-00.000.000"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="px-3 py-1.5 rounded bg-slate-700 hover:bg-slate-600 text-xs font-medium cursor-pointer"
          >
            Inicio (Home)
          </button>
          <button
            type="button"
            onClick={() => {
              onLogout();
              navigate("/login");
            }}
            className="px-3 py-1.5 rounded bg-red-600 hover:bg-red-500 text-xs font-medium cursor-pointer"
          >
            Cerrar sesión
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6 space-y-6">
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {modulos.map((mod) => {
            const activo = mod.id === seccionActiva;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setSeccionActiva(mod.id)}
                className={`text-left p-4 rounded-xl border transition cursor-pointer ${
                  activo
                    ? "bg-white border-[#0f2342] ring-2 ring-[#0f2342]/20 shadow-sm"
                    : "bg-white/80 border-slate-200 hover:bg-white"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-semibold text-[#0f2342]">{mod.titulo}</span>
                  {mod.tentativo && (
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-medium">
                      Tentativo
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600">{mod.descripcion}</p>
              </button>
            );
          })}
        </section>

        <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          {moduloActual.componente}
        </section>
      </main>
    </div>
  );
}

function RutaProtegida({ autenticado, children }) {
  if (!autenticado) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  const [funcionario, setFuncionario] = useState(null);

  const handleLoginSuccess = (datosUsuario) => {
    setFuncionario(datosUsuario || { nombre: "Funcionario", cedula: "V-00.000.000" });
  };

  const handleLogout = () => {
    setFuncionario(null);
    localStorage.removeItem("token");
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeRoute />} />
        <Route
          path="/login"
          element={<LoginPage onLoginSuccess={handleLoginSuccess} />}
        />
        <Route
          path="/panel"
          element={
            <RutaProtegida autenticado={Boolean(funcionario || localStorage.getItem("token"))}>
              <PanelFuncionario funcionario={funcionario} onLogout={handleLogout} />
            </RutaProtegida>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}