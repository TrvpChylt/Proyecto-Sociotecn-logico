const { loginUsuario } = require("./auth.service");

async function login(req, res, next) {
  try {
    const { cedula, password } = req.body;

    if (!cedula || !password) {
      return res.status(400).json({
        ok: false,
        message: "La cédula y la contraseña son obligatorias.",
      });
    }

    const data = await loginUsuario(cedula, password);
    return res.status(200).json({ ok: true, ...data });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  login,
};