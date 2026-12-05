const express = require('express');
const app = express();

app.use(express.json());

// lista que simula la base de datos
const partidas = [
    {
        id: 1,
        jugador: "Carlos",
        numeroSecreto: 7,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    },
    {
        id: 2,
        jugador: "Ana",
        numeroSecreto: 3,
        intentos: 2,
        estado: "FINALIZADA",
        ganado: true
    }
];

let siguienteId = 3;

// registrar partida
app.post('/partidas', (req, res) => {
    const jugador = req.body.jugador;

    if (!jugador) {
        return res.status(400).json({ mensaje: "Falta el nombre del jugador" });
    }

    const partida = {
        id: siguienteId,
        jugador: jugador,
        numeroSecreto: Math.floor(Math.random() * 10) + 1,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    };
    siguienteId++;

    partidas.push(partida);
    res.status(201).json(partida);
});

// consultar partidas
app.get('/partidas', (req, res) => {
    res.json(partidas);
});

// adivinar numero
app.post('/partidas/:id/adivinar', (req, res) => {
    const id = parseInt(req.params.id);
    const numero = req.body.numero;

    const partida = partidas.find(p => p.id === id);

    if (!partida) {
        return res.status(404).json({ mensaje: "No existe la partida" });
    }

    if (partida.estado === "FINALIZADA") {
        return res.status(400).json({ mensaje: "La partida ya termino" });
    }

    if (numero === undefined) {
        return res.status(400).json({ mensaje: "Falta el numero" });
    }

    partida.intentos++;

    if (numero < partida.numeroSecreto) {
        res.json({ mensaje: "El número secreto es mayor", intentos: partida.intentos });
    } else if (numero > partida.numeroSecreto) {
        res.json({ mensaje: "El número secreto es menor", intentos: partida.intentos });
    } else {
        partida.estado = "FINALIZADA";
        partida.ganado = true;
        res.json({ mensaje: "Adivinaste el numero", intentos: partida.intentos });
    }
});

app.listen(3000, () => {
    console.log('Servidor en el puerto 3000');
});
