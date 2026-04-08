import React, { useState } from 'react';

const FilterBar = ({ onFilter, onClear }) => {
  const [filterType, setFilterType] = useState('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const handleApply = () => {
    onFilter({ type: filterType, startDate, endDate });
  };

  const handleClear = () => {
    setFilterType('all');
    setStartDate('');
    setEndDate('');
    onClear();
  };

  return (
    <div className="bg-white/40 backdrop-blur-md p-6 rounded-3xl flex flex-wrap gap-4 items-end mb-8 border border-white/40 shadow-sm">
      <div className="flex-1 min-w-[150px]">
        <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-widest">Filter By Type</label>
        <select 
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="w-full bg-white/50 border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-sm shadow-indigo-100/50"
        >
          <option value="all">Check All</option>
          <option value="income">Income Only</option>
          <option value="expense">Expense Only</option>
        </select>
      </div>

      <div className="flex-1 min-w-[150px]">
        <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-widest">Start Date</label>
        <input 
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="w-full bg-white/50 border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-sm shadow-indigo-100/50"
        />
      </div>

      <div className="flex-1 min-w-[150px]">
        <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-widest">End Date</label>
        <input 
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          className="w-full bg-white/50 border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-sm shadow-indigo-100/50"
        />
      </div>

      <div className="flex gap-2">
        <button 
          onClick={handleApply}
          className="bg-gray-900 text-white px-6 py-3 rounded-2xl hover:bg-black focus:outline-none focus:ring-4 focus:ring-black/10 text-sm font-bold transition-all shadow-md shadow-black/10"
        >
          Filter
        </button>
        <button 
          onClick={handleClear}
          className="bg-white text-gray-600 border border-gray-200 px-6 py-3 rounded-2xl hover:bg-gray-50 focus:outline-none text-sm font-bold transition-all shadow-sm"
        >
          Clear
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
