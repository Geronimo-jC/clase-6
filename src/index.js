const express = require("express");
const cors = require("cors")
const app = express();

app.use(express.json());
app.use(cors());

app.get("/",(req,res)=>{
    res.json(db);
    console.log("Se enviaron datos");
});

app.post("/",(req,res)=>{
    let data = req.body;

    res.send("Datos recibidos");
    db.push(data);
});

app.listen(3000,()=>{
    console.log("Servidor escuchando en el puerto 3000");
});