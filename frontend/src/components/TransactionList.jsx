import React from 'react';
import { 
  Utensils, Car, ShoppingBag, Receipt, Wallet, 
  HeartPulse, GraduationCap, Popcorn, PlusCircle, 
  Trash2, Edit3 
} from 'lucide-react';

const categoryIcons = {
  Food: <Utensils className="w-4 h-4" />,
  Transport: <Car className="w-4 h-4" />,
  Shopping: <ShoppingBag className="w-4 h-4" />,
  Bills: <Receipt className="w-4 h-4" />,
  Salary: <PlusCircle className="w-4 h-4 text-green-500" />,
  Health: <HeartPulse className="w-4 h-4 text-red-500" />,
  Education: <GraduationCap className="w-4 h-4" />,
  Entertainment: <Popcorn className="w-4 h-4" />,
  General: <Wallet className="w-4 h-4" />,
  Others: <PlusCircle className="w-4 h-4" />
};

const TransactionList = ({ transactions, onDelete, onEdit }) => {
  if (transactions.length === 0) {
    return (
      <div className="text-center py-10 bg-white rounded-lg shadow mt-4">
        <p className="text-gray-500">No transactions found. Add one to get started!</p>
      </div>
    );
  }

  return (
    <div className="bg-transparent overflow-hidden">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {transactions.map((t) => (
            <tr key={t.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {t.date}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                {t.description}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  {categoryIcons[t.category] || categoryIcons.General}
                  <span>{t.category || 'General'}</span>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                  t.type === 'income' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {t.type}
                </span>
              </td>
              <td className={`px-6 py-4 whitespace-nowrap text-sm font-bold text-right ${
                t.type === 'income' ? 'text-green-600' : 'text-red-600'
              }`}>
                {t.type === 'income' ? '+' : '-'}₹{t.amount.toFixed(2)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <button 
                  onClick={() => onEdit(t)} 
                  className="text-indigo-600 hover:text-indigo-900 mr-4 inline-flex items-center gap-1"
                >
                  <Edit3 className="w-4 h-4" /> Edit
                </button>
                <button 
                  onClick={() => onDelete(t.id)} 
                  className="text-red-600 hover:text-red-900 inline-flex items-center gap-1"
                >
                  <Trash2 className="w-4 h-4" /> Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionList;
