import React, { createContext, useState, useContext, useEffect } from 'react';
import { expenseAPI } from '../services/api';
import Toast from 'react-native-toast-message';

const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {
  const [expenses, setExpenses] = useState([]);
  const [stats, setStats] = useState({
    totalBalance: 0,
    totalIncome: 0,
    totalSpent: 0,
    monthlySpent: 0,
    monthlyIncome: 0,
    yearlySpent: 0,
    monthlyByDay: [],
    categorySplit: []
  });
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);

  const fetchStats = async (month, year) => {
    try {
      const response = await expenseAPI.getStats({ month, year });
      setStats(response.data);
      // Use the actual total balance from the whole history or the monthly one
      setTotal(response.data.totalBalance);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const fetchExpenses = async (month, year) => {
    setLoading(true);
    try {
      const response = await expenseAPI.getExpenses({ month, year });
      setExpenses(response.data);
      await fetchStats(month, year);
    } catch (error) {
      console.error('Error fetching expenses:', error);
      Toast.show({ type: 'error', text1: 'Error', text2: 'Failed to load expenses' });
    } finally {
      setLoading(false);
    }
  };

  const addExpense = async (expenseData) => {
    try {
      await expenseAPI.addExpense(expenseData);
      Toast.show({ type: 'success', text1: 'Success', text2: 'Added successfully' });
      await fetchExpenses();
      return { success: true };
    } catch (error) {
      Toast.show({ type: 'error', text1: 'Error', text2: 'Failed to add' });
      return { success: false, error: error.message };
    }
  };

  const deleteExpense = async (id) => {
    try {
      await expenseAPI.deleteExpense(id);
      Toast.show({ type: 'success', text1: 'Deleted', text2: 'Removed' });
      await fetchExpenses();
      return { success: true };
    } catch (error) {
      Toast.show({ type: 'error', text1: 'Error', text2: 'Failed to delete' });
      return { success: false, error: error.message };
    }
  };

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        stats,
        loading,
        total,
        fetchExpenses,
        fetchStats,
        addExpense,
        deleteExpense,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpenses = () => {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error('useExpenses must be used within an ExpenseProvider');
  }
  return context;
};
