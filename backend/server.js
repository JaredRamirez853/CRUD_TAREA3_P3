const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./config/db");
const gameRoutes = require("./routes/gameRoutes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
    res.json({
        mensaje: "API GameStore funcionando correctamente"
    });
});

// Rutas de videojuegos
app.use("/games", gameRoutes);

// Verificar conexión a la base de datos
db.query("SELECT 1", (err) => {
    if (err) {
        console.error("Error al conectar con la base de datos:", err);
    } else {
        console.log("Base de datos conectada correctamente.");
    }
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});