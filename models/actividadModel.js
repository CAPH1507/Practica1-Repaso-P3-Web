const db = require("../config/db");

async function obtenerTodos() {
    const [filas] = await db.query("SELECT * FROM actividad ORDER BY id DESC");
    return filas;
}

async function obtenerPorId(id) {
    const [filas] = await db.query("SELECT * FROM actividad WHERE id = ?", [id]);
    return filas[0];
}

async function crear(actividad) {
    const sql = "INSERT INTO actividad (nombre, materia, estado, prioridad) VALUES (?, ?, ?, ?)";
    const [resultado] = await db.query(sql, [actividad.nombre, actividad.materia, actividad.estado, actividad.prioridad]);
    return resultado.insertId;
}

async function actualizar(id, actividad) {
    const sql = "UPDATE actividad SET nombre = ?, materia = ?, estado = ?, prioridad = ? WHERE id = ?";
    await db.query(sql, [actividad.nombre, actividad.materia, actividad.estado, actividad.prioridad, id]);
}

async function eliminar(id) {
    await db.query("DELETE FROM actividad WHERE id = ?", [id]);
}

module.exports = { obtenerTodos, obtenerPorId, crear, actualizar, eliminar };
