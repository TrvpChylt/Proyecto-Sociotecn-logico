import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

const MAX_INTENTOS = 3;
const SEGUNDOS_BLOQUEO = 30;

function validarCredenciales(cedulaRaw, password) {
  const cedula = cedulaRaw.trim().toUpperCase();
  const regexCedula = /^(V-|E-)?\d{6,9}$/;

  if (!cedula) {
    return { valido: false, mensaje: "La cédula de identidad es obligatoria." };
  }
  if (!regexCedula.test(cedula)) {
    return {
      valido: false,
      mensaje:
        "Formato de cédula inválido. Usa por ejemplo V-12345678 o 12345678 (6 a 9 dígitos).",
    };
  }
  if (!password) {
    return { valido: false, mensaje: "La contraseña es obligatoria." };
  }
  if (password.length < 6) {
    return {
      valido: false,
      mensaje: "La contraseña debe tener al menos 6 caracteres.",
    };
  }

  return { valido: true, cedulaNormalizada: cedula };
}

export default function LoginPage({ onLoginSuccess }) {
  const navigate = useNavigate();

  const [cedula, setCedula] = useState("");
  const [password, setPassword] = useState("");
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [intentosFallidos, setIntentosFallidos] = useState(0);
  const [segundosBloqueo, setSegundosBloqueo] = useState(0);

  useEffect(() => {
    if (segundosBloqueo <= 0) return;

    const timer = setInterval(() => {
      setSegundosBloqueo((prev) => {
        if (prev <= 1) {
          setIntentosFallidos(0);
          setError("");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [segundosBloqueo]);

  const registrarFallo = (mensajeBase) => {
    const nuevosIntentos = intentosFallidos + 1;
    setIntentosFallidos(nuevosIntentos);

    if (nuevosIntentos >= MAX_INTENTOS) {
      setSegundosBloqueo(SEGUNDOS_BLOQUEO);
      setError(
        `Has excedido el límite de ${MAX_INTENTOS} intentos fallidos. Espera ${SEGUNDOS_BLOQUEO} segundos para reintentar.`
      );
      return;
    }

    const restantes = MAX_INTENTOS - nuevosIntentos;
    setError(
      `${mensajeBase} (${restantes} ${restantes === 1 ? "intento restante" : "intentos restantes"}).`
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (segundosBloqueo > 0) {
      setError(
        `Acceso bloqueado temporalmente. Intenta de nuevo en ${segundosBloqueo} segundos.`
      );
      return;
    }

    const validacion = validarCredenciales(cedula, password);
    if (!validacion.valido) {
      setError(validacion.mensaje);
      return;
    }

    setCargando(true);
    try {
      const { data } = await api.post("/auth/login", {
        cedula: validacion.cedulaNormalizada,
        password,
      });

      if (data?.token) {
        localStorage.setItem("token", data.token);
      }

      setIntentosFallidos(0);
      setSegundosBloqueo(0);

      onLoginSuccess?.(
        data?.user || {
          nombre: "Funcionario PoliChacao",
          cedula: validacion.cedulaNormalizada,
        }
      );

      navigate("/panel");
    } catch (err) {
      const status = err.response?.status;

      // Respaldo de prueba local si el backend aún no expone /api/auth/login o está apagado
      if (status === 404 || err.code === "ERR_NETWORK") {
        setIntentosFallidos(0);
        onLoginSuccess?.({
          nombre: "Funcionario PoliChacao",
          cedula: validacion.cedulaNormalizada,
        });
        navigate("/panel");
        return;
      }

      if (status === 401) {
        registrarFallo(
          err.response?.data?.message || "Cédula o contraseña incorrecta."
        );
      } else if (status === 403 || status === 423) {
        setError(
          err.response?.data?.message ||
            "Usuario inactivo o bloqueado. Contacta a Talento Humano / Soporte."
        );
      } else {
        setError(
          err.response?.data?.message ||
            "Ocurrió un error inesperado al iniciar sesión. Intenta nuevamente."
        );
      }
    } finally {
      setCargando(false);
    }
  };

  const bloqueado = segundosBloqueo > 0 || cargando;

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-between">
      {/* Encabezado superior */}
      <header className="bg-[#0f2342] text-white px-6 py-4 flex items-center justify-between shadow">
        <div>
          <p className="text-xs uppercase tracking-wider text-sky-200">
            Instituto Autónomo Policía Municipal de Chacao
          </p>
          <h1 className="text-base sm:text-lg font-bold">
            Intranet · Talento Humano
          </h1>
        </div>

        <button
          type="button"
          onClick={() => navigate("/")}
          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs sm:text-sm font-medium transition cursor-pointer"
        >
          Volver al Home
        </button>
      </header>

      {/* Formulario de inicio de sesión */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="space-y-1 text-center">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-sky-100 text-[#0f2342]">
              Acceso Institucional
            </span>
            <h2 className="text-2xl font-bold text-[#0f2342]">Iniciar Sesión</h2>
            <p className="text-sm text-slate-600">
              Ingresa con tu cédula de identidad y contraseña para acceder al panel.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {segundosBloqueo > 0 && (
            <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-800 font-medium">
              Bloqueo preventivo activo: {segundosBloqueo}s restantes.
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="cedula"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Cédula de Identidad
              </label>
              <input
                id="cedula"
                type="text"
                disabled={bloqueado}
                placeholder="Ej. 12345678"
                value={cedula}
                onChange={(e) => {
                  setCedula(e.target.value);
                  if (error && segundosBloqueo === 0) setError("");
                }}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0f2342]/30 focus:border-[#0f2342] disabled:bg-slate-100 text-sm"
                autoComplete="username"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Contraseña
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={mostrarPassword ? "text" : "password"}
                  disabled={bloqueado}
                  placeholder="Mínimo 6 caracteres"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error && segundosBloqueo === 0) setError("");
                  }}
                  className="w-full px-3.5 py-2.5 pr-16 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0f2342]/30 focus:border-[#0f2342] disabled:bg-slate-100 text-sm"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  disabled={bloqueado}
                  onClick={() => setMostrarPassword((prev) => !prev)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-600 hover:text-[#0f2342] cursor-pointer"
                >
                  {mostrarPassword ? "Ocultar" : "Mostrar"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={bloqueado}
              className="w-full py-2.5 px-4 rounded-lg bg-[#0f2342] hover:bg-slate-800 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm transition cursor-pointer"
            >
              {segundosBloqueo > 0
                ? `Reintentar en ${segundosBloqueo}s`
                : cargando
                  ? "Validando credenciales..."
                  : "Ingresar"}
            </button>
          </form>
        </div>
      </main>

      <footer className="py-4 text-center text-xs text-slate-500">
        PoliChacao · Sistema de Autogestión (React + Node.js/Express + PostgreSQL)
      </footer>
    </div>
  );
}