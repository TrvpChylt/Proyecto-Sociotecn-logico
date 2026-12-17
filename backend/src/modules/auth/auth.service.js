const jwt = require("jsonwebtoken");
const pool = require("../../config/db");
const env = require("../../config/env");
const { comparePassword } = require("../../utils/hash.util");

const MAX_INTENTOS = 3;
const SEGUNDOS_BLOQUEO = 30;

async function loginUsuario(cedulaRaw, password) {
  const cedula = String(cedulaRaw || "").trim().toUpperCase().replace(/^[VE]-/, "");

  const result = await pool.query(
    `SELECT id, cedula, nombre_completo, correo, password_hash, rol, activo,
            intentos_fallidos, bloqueado_hasta
     FROM usuarios
     WHERE cedula = $1`,
    [cedula]
  );

  if (result.rowCount === 0) {
    const err = new Error("Cédula o contraseña incorrecta.");
    err.status = 401;
    throw err;
  }

  const usuario = result.rows[0];

  if (!usuario.activo) {
    const err = new Error("Usuario inactivo. Contacta a Talento Humano / Soporte.");
    err.status = 403;
    throw err;
  }

  if (usuario.bloqueado_hasta && new Date(usuario.bloqueado_hasta) > new Date()) {
    const segundosRestantes = Math.ceil(
      (new Date(usuario.bloqueado_hasta).getTime() - Date.now()) / 1000
    );
    const err = new Error(
      `Acceso bloqueado temporalmente. Intenta de nuevo en ${segundosRestantes} segundos.`
    );
    err.status = 423;
    throw err;
  }

  const passwordValida = await comparePassword(password, usuario.password_hash);

  if (!passwordValida) {
    const nuevosIntentos = (usuario.intentos_fallidos || 0) + 1;

    if (nuevosIntentos >= MAX_INTENTOS) {
      await pool.query(
        `UPDATE usuarios
         SET intentos_fallidos = $1,
             bloqueado_hasta = NOW() + ($2 || ' seconds')::INTERVAL,
             actualizado_en = NOW()
         WHERE id = $3`,
        [nuevosIntentos, String(SEGUNDOS_BLOQUEO), usuario.id]
      );

      const err = new Error(
        `Has excedido el límite de ${MAX_INTENTOS} intentos fallidos. Espera ${SEGUNDOS_BLOQUEO} segundos.`
      );
      err.status = 423;
      throw err;
    }

    await pool.query(
      `UPDATE usuarios
       SET intentos_fallidos = $1,
           actualizado_en = NOW()
       WHERE id = $2`,
      [nuevosIntentos, usuario.id]
    );

    const err = new Error("Cédula o contraseña incorrecta.");
    err.status = 401;
    throw err;
  }

  await pool.query(
    `UPDATE usuarios
     SET intentos_fallidos = 0,
         bloqueado_hasta = NULL,
         actualizado_en = NOW()
     WHERE id = $1`,
    [usuario.id]
  );

  const token = jwt.sign(
    { id: usuario.id, cedula: usuario.cedula, rol: usuario.rol },
    env.jwt.secret,
    { expiresIn: env.jwt.expiresIn }
  );

  return {
    token,
    user: {
      id: usuario.id,
      cedula: usuario.cedula,
      nombre: usuario.nombre_completo,
      correo: usuario.correo,
      rol: usuario.rol,
    },
  };
}

module.exports = {
  loginUsuario,
};