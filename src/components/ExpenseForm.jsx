import React, { useState } from "react";

function ExpenseForm({ addExpense }) {
    const [name, setName] = useState("");
    const [date, setDate] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("Food");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!name || !date || !amount) {
            alert("Please fill in all fields");
            return;
        }

        const newExpense = {
            id: Date.now(),
            name,
            date,
            amount,
            category
        };

        addExpense(newExpense);

        // Clear inputs
        setName("");
        setDate("");
        setAmount("");
        setCategory("Food");
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-md mb-6">
            <h2 className="text-xl font-bold mb-4">Add Expense</h2>

            <input
                type="text"
                placeholder="Name"
                className="w-full p-2 border rounded mb-3"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                type="date"
                className="w-full p-2 border rounded mb-3"
                value={date}
                onChange={(e) => setDate(e.target.value)}
            />

            <input
                type="number"
                placeholder="Amount"
                className="w-full p-2 border rounded mb-3"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />

            <select
                className="w-full p-2 border rounded mb-3"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            >
                <option>Food</option>
                <option>Transport</option>
                <option>Entertainment</option>
                <option>Other</option>
            </select>

            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                Add Expense
            </button>
        </form>
    );
}

export default ExpenseForm;