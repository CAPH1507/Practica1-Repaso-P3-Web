const db = require("../config/db");

async function obtenerPorUsuario(usuario) {
    const [filas] = await db.query("SELECT * FROM usuario WHERE usuario = ?", [usuario]);
    return filas[0];
}

async function crear(usuario, passwordHash) {
    const [resultado] = await db.query(
        "INSERT INTO usuario (usuario, password) VALUES (?, ?)",
        [usuario, passwordHash]
    );
    return resultado.insertId;
}

module.exports = { obtenerPorUsuario, crear };