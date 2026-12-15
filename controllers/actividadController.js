const Actividad = require("../models/actividadModel");

function validar(datos) {
    const estadosValidos = ["Pendiente", "Proceso", "Completada"];
    const prioridadesValidas = ["Baja", "Media", "Alta"];
    if (!datos.nombre || !datos.nombre.trim()) return "Escribe el nombre";
    if (!datos.materia || !datos.materia.trim()) return "Escribe la materia";
    if (datos.estado !== undefined && !estadosValidos.includes(datos.estado)) return "Selecciona un estado válido";
    if (!prioridadesValidas.includes(datos.prioridad)) return "Selecciona una prioridad válida";
    return "";
}

async function listar(req, res) {
    try { res.json(await Actividad.obtenerTodos()); }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al leer las actividades" });
    }
}

async function obtener(req, res) {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id)) return res.status(400).json({ error: "Id inválido" });

        const actividad = await Actividad.obtenerPorId(id);
        if (!actividad) return res.status(404).json({ error: "Actividad no encontrada" });
        res.json(actividad);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al leer la actividad" });
    }
}

async function crear(req, res) {
    try {
        const datos = req.body || {};
        const error = validar(datos);
        if (error) return res.status(400).json({ error });
        const id = await Actividad.crear({ nombre: datos.nombre.trim(), materia: datos.materia.trim(), estado: "Pendiente", prioridad: datos.prioridad });
        res.status(201).json({ mensaje: "Actividad guardada", id });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al guardar la actividad" });
    }
}

async function actualizar(req, res) {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id)) return res.status(400).json({ error: "Id inválido" });

        const existe = await Actividad.obtenerPorId(id);
        if (!existe) {
            return res.status(404).json({ error: "Actividad no encontrada" });
        }

        const datos = req.body || {};
        const error = validar(datos);
        if (error) {
            return res.status(400).json({ error });
        }

        const estado = datos.estado || existe.estado;

        await Actividad.actualizar(id, {
            nombre: datos.nombre.trim(),
            materia: datos.materia.trim(),
            estado: estado,
            prioridad: datos.prioridad
        });

        res.json({ mensaje: "Actividad modificada", id });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al modificar la actividad" });
    }
}

async function eliminar(req, res) {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id)) return res.status(400).json({ error: "Id inválido" });

        const existe = await Actividad.obtenerPorId(id);
        if (!existe) return res.status(404).json({ error: "Actividad no encontrada" });
        await Actividad.eliminar(id);
        res.json({ mensaje: "Actividad eliminada" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al eliminar la actividad" });
    }
}

module.exports = { listar, obtener, crear, actualizar, eliminar };