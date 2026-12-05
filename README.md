# API Juego de Adivinanzas

API hecha con Node.js y Express para registrar partidas de un juego donde hay que adivinar un numero del 1 al 10.

## Como correrlo

```
npm install
npm start
```

Corre en http://localhost:3000

## Rutas

- `POST /partidas` - registra una partida. Body: `{ "jugador": "Emilio" }`
- `GET /partidas` - muestra todas las partidas
- `POST /partidas/:id/adivinar` - intenta adivinar el numero. Body: `{ "numero": 5 }`
