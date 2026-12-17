const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const env = require("./config/env");
const errorMiddleware = require("./middlewares/error.middleware");

const authRoutes = require("./modules/auth/auth.routes");

const app = express();

app.use(helmet());
app.use(cors({ origin: env.corsOrigin }));
app.use(morgan("dev"));
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ ok: true, servicio: "intranet-polichacao-backend" });
});

app.use("/api/auth", authRoutes);

// Los demás módulos se irán activando a medida que los vayamos armando:
// app.use("/api/usuarios", require("./modules/usuarios/usuarios.routes"));
// app.use("/api/constancias", require("./modules/constancias/constancias.routes"));
// app.use("/api/permisos", require("./modules/permisos/permisos.routes"));
// app.use("/api/vacaciones", require("./modules/vacaciones/vacaciones.routes"));

app.use(errorMiddleware);

module.exports = app;