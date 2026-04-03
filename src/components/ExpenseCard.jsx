import React from "react";

function ExpenseCard({ name, date, amount, category }) {
    return (
        <div className="bg-white shadow-md rounded-2xl p-4 hover:shadow-xl transition">
            <h2 className="text-xl font-bold text-gray-800">{name}</h2>
            <p className="text-sm text-gray-500">{date}</p>
            <p className="text-sm text-gray-600">{category}</p>
            <p className="text-lg font-semibold text-blue-600 mt-2">
                {amount} RWF
            </p>
        </div>
    );
}

export default ExpenseCard;