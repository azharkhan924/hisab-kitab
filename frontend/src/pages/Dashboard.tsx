import React, { useState, useEffect, useMemo } from 'react';
import { getTransactions, addTransaction, updateTransaction, deleteTransaction } from '@/services/api';
import Balance from '@/components/Balance';
import AddTransaction from '@/components/AddTransaction';
import TransactionList from '@/components/TransactionList';
import FilterBar from '@/components/FilterBar';
import NavHeader from '@/components/blocks/nav-header';
import { AuroraBackground } from '@/components/ui/aurora-background';
import { useAuth } from '@/context/AuthContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { TrendingUp, TrendingDown, Calendar } from 'lucide-react';

export function Dashboard() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<any[]>([]);
  const [editingTransaction, setEditingTransaction] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTransactions = async (filters = {}) => {
    try {
      setLoading(true);
      setError(null);
      const data = await getTransactions(filters);
      setTransactions(data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch transactions. Is the Java backend running?");
    } finally {
      setLoading(false);
    }
  };

  const chartData = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const categories: Record<string, number> = {};
    expenses.forEach(t => {
      const cat = t.category || 'General';
      categories[cat] = (categories[cat] || 0) + t.amount;
    });
    return Object.keys(categories).map(name => ({ name, value: categories[name] }));
  }, [transactions]);

  const COLORS = ['#6366f1', '#a855f7', '#ec4899', '#f43f5e', '#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16', '#10b981'];

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleAdd = async (payload: any) => {
    try {
      await addTransaction(payload);
      fetchTransactions();
    } catch (err) {
      alert("Failed to add transaction.");
    }
  };

  const handleUpdate = async (id: number, payload: any) => {
    try {
      await updateTransaction(id, payload);
      setEditingTransaction(null);
      fetchTransactions();
    } catch (err) {
      alert("Failed to update transaction.");
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this transaction?")) return;
    try {
      await deleteTransaction(id);
      fetchTransactions();
    } catch (err) {
      alert("Failed to delete transaction.");
    }
  };

  return (
    <AuroraBackground showRadialGradient={true} className="h-auto min-h-screen">
      <div className="z-50 relative w-full pt-8 px-4 sm:px-6 lg:px-8 pb-20">
        <NavHeader />
        
        <div className="max-w-6xl mx-auto mt-12 bg-white/30 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
            <div>
              <h1 className="text-4xl font-extrabold text-gray-900 leading-tight">
                Welcome back, <span className="text-indigo-600">{user?.name}</span>
              </h1>
              <p className="mt-2 text-gray-500 font-medium tracking-wide">Here's your financial overview for this month</p>
            </div>
            <div className="bg-white/50 px-4 py-2 rounded-2xl border border-white/40 flex items-center gap-2 text-sm font-bold text-gray-600">
              <Calendar className="w-4 h-4" /> {new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
            </div>
          </div>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-6">
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="md:col-span-2">
              <Balance transactions={transactions} />
            </div>
            <div className="bg-white/60 p-6 rounded-3xl border border-white/40 shadow-sm flex flex-col justify-center">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Expense Breakdown</h3>
              <div className="h-48 w-full">
                {chartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={70}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-gray-400 text-xs italic">
                    No expense data to visualize
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Sidebar: Add Transaction */}
            <div className="lg:col-span-4 self-start">
              <AddTransaction 
                onAdd={handleAdd} 
                editingTransaction={editingTransaction}
                onUpdate={handleUpdate}
                onCancelEdit={() => setEditingTransaction(null)}
              />
            </div>

            {/* Main Content: Filter & List */}
            <div className="lg:col-span-8 flex flex-col h-full section-fade-in">
              <FilterBar 
                onFilter={(filters: any) => fetchTransactions(filters)} 
                onClear={() => fetchTransactions()}
              />
              
              <div className="flex-1 bg-white/40 backdrop-blur-md rounded-3xl border border-white/40 shadow-xl overflow-hidden min-h-[400px]">
                {loading ? (
                  <div className="h-full flex flex-col items-center justify-center p-10">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
                    <p className="mt-4 text-indigo-600 font-bold animate-pulse">Syncing your records...</p>
                  </div>
                ) : (
                  <TransactionList 
                    transactions={transactions} 
                    onDelete={handleDelete}
                    onEdit={(t: any) => setEditingTransaction(t)}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AuroraBackground>
  );
}

export default Dashboard;
