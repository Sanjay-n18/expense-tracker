import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, RefreshControl, Alert } from 'react-native';
import { useExpenses } from '../context/ExpenseContext';
import { useTheme } from '../context/ThemeContext';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { ExpenseCard } from '../components/ExpenseCard';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { HistorySkeleton } from '../components/SkeletonLoader';

export const HistoryScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const { expenses, loading, fetchExpenses, deleteExpense } = useExpenses();
  const [refreshing, setRefreshing] = useState(false);

  const styles = StyleSheet.create({
    header: { 
      flexDirection: 'row', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      paddingHorizontal: 24,
      paddingVertical: 20
    },
    title: { fontSize: 28, fontWeight: '800', color: theme.colors.text },
    filterBtn: { 
      width: 44, 
      height: 44, 
      borderRadius: 12, 
      backgroundColor: theme.colors.surface, 
      justifyContent: 'center', 
      alignItems: 'center',
      shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3
    },
    centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    emptyContainer: { 
      flex: 1, 
      justifyContent: 'center', 
      alignItems: 'center', 
      paddingHorizontal: 40,
      marginTop: 60
    },
    emptyText: { fontSize: 16, color: theme.colors.textLight, textAlign: 'center', marginTop: 12 },
  });

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchExpenses();
    setRefreshing(false);
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchExpenses();
    });
    return unsubscribe;
  }, [navigation, fetchExpenses]);

  const handleDelete = async (id) => {
    Alert.alert(
      'Delete Expense',
      'Are you sure you want to remove this transaction?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteExpense(id) },
      ]
    );
  };

  if (loading && !refreshing) {
    return (
      <ScreenWrapper>
        <HistorySkeleton />
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <Text style={styles.title}>History</Text>
        <TouchableOpacity style={styles.filterBtn}>
          <MaterialCommunityIcons name="filter-variant" size={24} color={theme.colors.primary} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={expenses}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={{ paddingHorizontal: 24 }}>
            <ExpenseCard item={item} onDelete={handleDelete} />
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[theme.colors.primary]} tintColor={theme.colors.primary} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialCommunityIcons name="receipt" size={64} color={theme.colors.border} />
            <Text style={styles.emptyText}>No transactions found</Text>
          </View>
        }
      />
    </ScreenWrapper>
  );
};
