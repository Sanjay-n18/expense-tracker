// Home screen: shows total expenses and the list of all expense items.
import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import { getExpenses, deleteExpense } from '../services/api';
import ExpenseItem from '../components/ExpenseItem';

export default function HomeScreen({ navigation }) {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load expenses from Backend API
  const loadExpenses = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getExpenses();
      setExpenses(data);
    } catch (err) {
      setError('Failed to load expenses. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  // Reload when screen comes back into focus
  useFocusEffect(
    useCallback(() => {
      loadExpenses();
    }, [])
  );

  const totalAmount = expenses.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  );

  const handleDelete = async (id) => {
    try {
      await deleteExpense(id);
      setExpenses(expenses.filter(e => e._id !== id));
    } catch (err) {
      alert('Failed to delete expense');
    }
  };

  const renderItem = ({ item }) => (
    <ExpenseItem
      title={item.title}
      amount={Number(item.amount)}
      date={item.date}
      category={item.category}
      onDelete={() => handleDelete(item._id)}
    />
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.headerCard}>
          <Text style={styles.headerLabel}>Total Spent</Text>
          <Text style={styles.headerAmount}>₹{totalAmount.toFixed(2)}</Text>
        </View>

        <View style={styles.listContainer}>
          <Text style={styles.sectionTitle}>Expenses</Text>
          {loading ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>Loading...</Text>
            </View>
          ) : error ? (
            <View style={styles.emptyState}>
              <Text style={styles.errorText}>{error}</Text>
              <TouchableOpacity onPress={loadExpenses} style={styles.retryButton}>
                <Text style={styles.retryText}>Retry</Text>
              </TouchableOpacity>
            </View>
          ) : expenses.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>
                No expenses yet. Tap + to add one.
              </Text>
            </View>
          ) : (
            <FlatList
              data={expenses}
              keyExtractor={(item) => item._id}
              renderItem={renderItem}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
            />
          )}
        </View>

        {/* Floating Action Button */}
        <TouchableOpacity
          style={styles.fab}
          onPress={() => navigation.navigate('AddExpense')}
        >
          <Text style={styles.fabText}>+</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#020617',
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  headerCard: {
    padding: 20,
    borderRadius: 16,
    backgroundColor: '#1f2937',
    marginBottom: 16,
  },
  headerLabel: {
    fontSize: 14,
    color: '#9ca3af',
    marginBottom: 8,
  },
  headerAmount: {
    fontSize: 28,
    fontWeight: '700',
    color: '#f9fafb',
  },
  listContainer: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#f9fafb',
    marginBottom: 12,
  },
  listContent: {
    paddingBottom: 80,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#6b7280',
  },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 32,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#22c55e',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  fabText: {
    fontSize: 30,
    color: '#022c22',
    fontWeight: '700',
    marginTop: -2,
  },
  errorText: {
    color: '#ef4444',
    marginBottom: 16,
    textAlign: 'center',
  },
  retryButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#374151',
    borderRadius: 8,
  },
  retryText: {
    color: '#f9fafb',
    fontWeight: '600',
  },
});


