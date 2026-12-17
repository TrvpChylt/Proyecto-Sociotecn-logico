const dotenv = require("dotenv");

dotenv.config();

const env = {
  port: Number(process.env.PORT) || 4000,
  nodeEnv: process.env.NODE_ENV || "development",
  corsOrigin: process.env.CORS_ORIGIN || "http://localhost:5173",
  db: {
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME || "intranet_polichacao",
    user: process.env.DB_USER || "postgres",
    password: String(process.env.DB_PASSWORD || ""),
  },
  jwt: {
    secret: process.env.JWT_SECRET || "clave_temporal_polichacao_2026",
    expiresIn: process.env.JWT_EXPIRES_IN || "8h",
  },
};

module.exports = env;