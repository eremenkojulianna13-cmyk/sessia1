const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(express.json());

// (дозвіл для React)
app.use(cors({
    origin: "http://localhost:5173"
}));

// (база курсів)
let rates = [
    { currency: "USD", rate: 40 },
    { currency: "EUR", rate: 43 }
];

// (GET - отримати всі курси)
app.get("/rates", (req, res) => {
    res.json(rates);
});

// (POST - додати курс)
app.post("/rates", (req, res) => {
    const { currency, rate } = req.body;

    // (валідація)
    if (!currency || currency.length < 2) {
        return res.status(400).json({ error: "Некоректна валюта" });
    }

    if (typeof rate !== "number" || rate <= 0) {
        return res.status(400).json({ error: "Некоректний курс" });
    }

    rates.push({
        currency: currency.toUpperCase(),
        rate
    });

    res.status(201).json({ currency, rate });
});

// (запуск сервера)
app.listen(PORT, () => {
    console.log("Сервер запущено на http://localhost:" + PORT);
});