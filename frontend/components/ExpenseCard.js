import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const CATEGORY_ICONS = {
  Food: 'food-apple',
  Transport: 'car',
  Shopping: 'shopping',
  Bills: 'receipt',
  Salary: 'cash-multiple',
  Investment: 'chart-line',
  Gift: 'gift',
  Other: 'dots-horizontal',
};

const CATEGORY_COLORS = {
  Food: '#FF9500',
  Transport: '#5856D6',
  Shopping: '#FF2D55',
  Bills: '#AF52DE',
  Salary: '#22c55e',
  Investment: '#3b82f6',
  Gift: '#ec4899',
  Other: '#8E8E93',
};

export const ExpenseCard = ({ item, onDelete }) => {
  const { theme } = useTheme();
  
  return (
    <View style={[styles.card, { backgroundColor: theme.colors.surface }]}>
      <View style={[styles.iconContainer, { backgroundColor: CATEGORY_COLORS[item.category] || theme.colors.primary }]}>
        <MaterialCommunityIcons name={CATEGORY_ICONS[item.category] || 'cash'} size={24} color={theme.colors.white} />
      </View>
      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.colors.text }]}>{item.title}</Text>
        <Text style={[styles.date, { color: theme.colors.textLight }]}>{new Date(item.date).toLocaleDateString()}</Text>
      </View>
      <View style={styles.rightSide}>
        <Text style={[
          styles.amount, 
          item.type === 'income' ? { color: theme.colors.success } : { color: theme.colors.text }
        ]}>
          {item.type === 'income' ? '+' : '-'}₹{item.amount.toFixed(2)}
        </Text>
        <TouchableOpacity onPress={() => onDelete(item._id)} style={styles.deleteBtn}>
          <MaterialCommunityIcons name="delete-outline" color={theme.colors.danger} size={20} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 16, // using hardcoded spacing for simplicity or pull from theme
    borderRadius: 20,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: { flex: 1, marginLeft: 16 },
  title: { fontSize: 16, fontWeight: '700' },
  date: { fontSize: 12, marginTop: 2 },
  rightSide: { alignItems: 'flex-end', justifyContent: 'space-between' },
  amount: { fontSize: 18, fontWeight: '800' },
  deleteBtn: { marginTop: 4 },
});
