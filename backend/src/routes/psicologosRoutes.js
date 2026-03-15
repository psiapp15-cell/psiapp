const express = require("express");
const router = express.Router();

const { 
    cadastrarPsicologo,
    listarPsicologos,
    buscarPorEspecialidade
 } = require("../controllers/psicologosController");

router.post("/psicologos", cadastrarPsicologo);
router.get("/psicologos", listarPsicologos);
router.get("/psicologos/buscar", buscarPorEspecialidade);

module.exports = router;