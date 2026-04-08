import React, { useState, useEffect } from 'react';

const AddTransaction = ({ onAdd, editingTransaction, onUpdate, onCancelEdit }) => {
  const [formData, setFormData] = useState({
    amount: '',
    type: 'expense',
    description: '',
    category: 'General',
    date: new Date().toISOString().split('T')[0] // default today
  });

  const categories = [
    "General", "Food", "Transport", "Shopping", "Bills", "Salary", "Health", "Education", "Entertainment", "Others"
  ];

  useEffect(() => {
    if (editingTransaction) {
      setFormData({
        amount: editingTransaction.amount,
        type: editingTransaction.type,
        description: editingTransaction.description,
        category: editingTransaction.category || 'General',
        date: editingTransaction.date
      });
    } else {
      setFormData({
        amount: '',
        type: 'expense',
        description: '',
        category: 'General',
        date: new Date().toISOString().split('T')[0]
      });
    }
  }, [editingTransaction]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.amount || !formData.description || !formData.date) return;

    const payload = {
      ...formData,
      amount: parseFloat(formData.amount)
    };

    if (editingTransaction) {
      onUpdate(editingTransaction.id, payload);
    } else {
      onAdd(payload);
    }

    setFormData({
      amount: '',
      type: 'expense',
      description: '',
      category: 'General',
      date: new Date().toISOString().split('T')[0]
    });
  };

  return (
    <div className="bg-white/60 backdrop-blur-md rounded-3xl shadow-lg p-8 border border-white/40">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">{editingTransaction ? 'Edit Transaction' : 'New Transaction'}</h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Description</label>
          <input 
            type="text" 
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="e.g. Salary, Groceries..." 
            className="w-full bg-white/50 border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-sm"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Amount</label>
            <input 
              type="number" 
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="0.00" 
              step="0.01"
              min="0"
              className="w-full bg-white/50 border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-sm"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Type</label>
            <select 
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full bg-white/50 border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-sm"
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Category</label>
            <select 
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full bg-white/50 border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-sm"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Date</label>
            <input 
              type="date" 
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full bg-white/50 border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-sm"
              required
            />
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <button 
            type="submit" 
            className="flex-1 bg-indigo-600 text-white px-6 py-3 rounded-2xl hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 text-sm font-bold shadow-md shadow-indigo-600/20 transition-all"
          >
            {editingTransaction ? 'Update Entry' : 'Add Entry'}
          </button>
          
          {editingTransaction && (
            <button 
              type="button" 
              onClick={onCancelEdit}
              className="flex-1 bg-gray-100 text-gray-600 px-6 py-3 rounded-2xl hover:bg-gray-200 focus:outline-none text-sm font-bold transition-all"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default AddTransaction;
