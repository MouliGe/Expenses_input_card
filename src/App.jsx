import React, { useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseCard from "./components/ExpenseCard";
import JokeCard from "./components/jokecard.jsx";

function App() {
    const [expenses, setExpenses] = useState([]);

    const addExpense = (expense) => {
        setExpenses([...expenses, expense]);
    };

    return (
        <>
        <div className="flex justify-center items-center h-screen bg-gray-100">
            <JokeCard />
        </div>
        <div className="min-h-screen bg-gray-100 p-6">
            <h1 className="text-3xl font-bold text-center mb-6">
                Expense Tracker
            </h1>

            <ExpenseForm addExpense={addExpense} />

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {expenses.map((exp) => (
                    <ExpenseCard
                        key={exp.id}
                        name={exp.name}
                        date={exp.date}
                        amount={exp.amount}
                        category={exp.category}
                    />
                ))}
            </div>
        </div>
        </>
        
    );
}

export default App;