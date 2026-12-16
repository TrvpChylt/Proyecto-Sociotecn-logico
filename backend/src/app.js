const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const env = require("./config/env");
const errorMiddleware = require("./middlewares/error.middleware");

const authRoutes = require("./modules/auth/auth.routes");
const usuariosRoutes = require("./modules/usuarios/usuarios.routes");
const constanciasRoutes = require("./modules/constancias/constancias.routes");
const permisosRoutes = require("./modules/permisos/permisos.routes");
const vacacionesRoutes = require("./modules/vacaciones/vacaciones.routes");

const app = express();

app.use(helmet());
app.use(cors({ origin: env.corsOrigin }));
app.use(morgan("dev"));
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ ok: true, servicio: "intranet-polichacao-backend" });
});

app.use("/api/auth", authRoutes);
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/constancias", constanciasRoutes);
app.use("/api/permisos", permisosRoutes);
app.use("/api/vacaciones", vacacionesRoutes);

app.use(errorMiddleware);

module.exports = app;