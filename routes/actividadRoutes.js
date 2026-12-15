const express = require("express");
const router = express.Router();
const controlador = require("../controllers/actividadController");

router.get("/", controlador.listar);    //Consulta todos
router.get("/:id", controlador.obtener);    //Consulta 1
router.post("/", controlador.crear);    //crea uno
router.put("/:id", controlador.actualizar);     //Actualiza uno
router.delete("/:id", controlador.eliminar);    //elimina |1

module.exports = router;
