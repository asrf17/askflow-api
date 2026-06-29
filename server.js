const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// RUTA PRINCIPAL (ESTO EVITA "Cannot GET /")
app.get("/", (req, res) => {
    res.send("API TaskFlow funcionando correctamente");
});

// IMPORTAR RUTAS
const routes = require("./routes");
app.use("/", routes);

app.listen(3000, () => {
    console.log("Servidor funcionando en http://localhost:3000");
});