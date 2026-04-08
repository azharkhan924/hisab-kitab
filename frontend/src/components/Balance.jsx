import React from 'react';

const Balance = ({ transactions }) => {
  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const expense = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const balance = income - expense;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-gray-500 text-sm font-medium uppercase">Total Balance</h3>
        <p className={`text-3xl font-bold mt-2 ${balance >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
          ₹{balance.toFixed(2)}
        </p>
      </div>
      
      <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
        <h3 className="text-gray-500 text-sm font-medium uppercase">Income</h3>
        <p className="text-2xl font-bold mt-2 text-green-600">
          ₹{income.toFixed(2)}
        </p>
      </div>

      <div className="bg-white rounded-lg shadow p-6 border-l-4 border-red-500">
        <h3 className="text-gray-500 text-sm font-medium uppercase">Expenses</h3>
        <p className="text-2xl font-bold mt-2 text-red-600">
          ₹{expense.toFixed(2)}
        </p>
      </div>
    </div>
  );
};

export default Balance;
