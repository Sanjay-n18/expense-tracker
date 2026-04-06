// Utility functions for working with AsyncStorage for expenses
// Each expense has the shape: { id: string, title: string, amount: number, date: string }

import AsyncStorage from '@react-native-async-storage/async-storage';

const EXPENSES_KEY = '@expenses';

// Load all expenses from AsyncStorage
export const getExpenses = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(EXPENSES_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.warn('Failed to load expenses', e);
    return [];
  }
};

// Save the full expenses array to AsyncStorage
export const saveExpenses = async (expenses) => {
  try {
    const jsonValue = JSON.stringify(expenses);
    await AsyncStorage.setItem(EXPENSES_KEY, jsonValue);
  } catch (e) {
    console.warn('Failed to save expenses', e);
  }
};

// Add a new expense and persist it
export const addExpense = async (expense) => {
  const currentExpenses = await getExpenses();
  const updated = [expense, ...currentExpenses];
  await saveExpenses(updated);
  return updated;
};

// Delete an expense by id and persist the new array
export const deleteExpense = async (id) => {
  const currentExpenses = await getExpenses();
  const updated = currentExpenses.filter((item) => item.id !== id);
  await saveExpenses(updated);
  return updated;
};


