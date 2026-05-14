const express = require("express");
const router = express.Router();

const chatbotController = require("../controllers/chatbotController");

// Vista principal
router.get("/", chatbotController.home);

//Colocar datos
router.post("/datos", chatbotController.guardarDatos);

// Procesar mensaje
router.post("/chat", chatbotController.procesarMensaje);

// Selección manual del menú
router.post("/seleccion", chatbotController.seleccionOpcion);

// Respuesta asesor
router.post("/asesor", chatbotController.respuestaAsesor);

module.exports = router;