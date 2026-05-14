const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

// Configuración
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Rutas
const chatbotRoutes = require("./routes/chatbotRoutes");
app.use("/", chatbotRoutes);

// Servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});