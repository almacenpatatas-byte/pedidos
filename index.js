const express = require("express");
const app = express();

app.use(express.json());

app.post("/", (req, res) => {
    console.log("Pedido recibido:");
    console.log(req.body);

    // Aquí más adelante enviaremos el pedido a IntegraQS
    res.send("OK");
});

app.get("/", (req, res) => {
    res.send("Bot funcionando correctamente");
});

const port = process.env.PORT || 10000;
app.listen(port, () => console.log("Servidor escuchando en puerto " + port));

