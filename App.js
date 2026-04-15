import { useState, useEffect } from "react";
import "./App.css";

function App() {

    const [rates, setRates] = useState([]); // (список курсів)
    const [currency, setCurrency] = useState(""); // (валюта)
    const [rate, setRate] = useState(""); // (курс)
    const [amount, setAmount] = useState(""); // (сума для конвертації)
    const [result, setResult] = useState(null); // (результат)

    // (функція отримання даних з API)
    const fetchData = async () => {
        const res = await fetch("http://localhost:5000/rates");
        const data = await res.json();
        setRates(data);
    };

    // (завантаження при старті)
    useEffect(() => {
        fetchData();
    }, []);

    // (додавання нового курсу)
    const addRate = async (e) => {
        e.preventDefault();

        const res = await fetch("http://localhost:5000/rates", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                currency,
                rate: Number(rate)
            })
        });

        if (res.ok) {
            setCurrency("");
            setRate("");
            fetchData(); // (оновлюємо список)
        }
    };

    // (конвертація валюти)
    const convert = () => {
        const found = rates.find(r => r.currency === currency);

        if (found) {
            setResult(amount * found.rate);
        }
    };

    return (
        <div className="container">

            <h2>Курси валют</h2>

            {/* (список курсів) */}
            <ul>
                {rates.map((r, i) => (
                    <li key={i}>
                        {r.currency} - {r.rate}
                    </li>
                ))}
            </ul>

            <h3>Додати курс</h3>

            {/* (форма з контрольованими інпутами) */}
            <form onSubmit={addRate}>

                <input
                    type="text"
                    placeholder="Валюта (USD, EUR)"
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Курс"
                    value={rate}
                    onChange={(e) => setRate(e.target.value)}
                />

                <button type="submit">Додати</button>
            </form>

            <h3>Конвертер</h3>

            <input
                type="number"
                placeholder="Сума"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />

            <input
                type="text"
                placeholder="Валюта (USD/EUR)"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
            />

            <button onClick={convert}>Конвертувати</button>

            {/* (вивід результату) */}
            {result !== null && (
                <p>Результат: {result} грн</p>
            )}

        </div>
    );
}

export default App;