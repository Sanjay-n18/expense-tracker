import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { useExpenses } from '../context/ExpenseContext';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { CustomButton } from '../components/CustomButton';
import { CustomInput } from '../components/CustomInput';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export const AddExpenseScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const { addExpense } = useExpenses();
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Other');
  const [type, setType] = useState('expense');
  const [loading, setLoading] = useState(false);

  const INCOME_CATS = [
    { name: 'Salary', icon: 'cash-multiple', color: '#22c55e' },
    { name: 'Investment', icon: 'chart-line', color: '#3b82f6' },
    { name: 'Gift', icon: 'gift', color: '#ec4899' },
    { name: 'Other', icon: 'dots-horizontal', color: '#8E8E93' },
  ];

  const EXPENSE_CATS = [
    { name: 'Food', icon: 'food-apple', color: '#FF9500' },
    { name: 'Transport', icon: 'car', color: '#5856D6' },
    { name: 'Shopping', icon: 'shopping', color: '#FF2D55' },
    { name: 'Bills', icon: 'receipt', color: '#AF52DE' },
    { name: 'Entertainment', icon: 'movie-open', color: '#8B5CF6' },
    { name: 'Health', icon: 'medical-bag', color: '#EF4444' },
    { name: 'Other', icon: 'dots-horizontal', color: '#8E8E93' },
  ];

  const categories = type === 'income' ? INCOME_CATS : EXPENSE_CATS;

  const styles = StyleSheet.create({
    header: { 
      flexDirection: 'row', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      paddingHorizontal: 24,
      paddingVertical: 20
    },
    backBtn: { 
      width: 44, 
      height: 44, 
      borderRadius: 12, 
      backgroundColor: theme.colors.surface, 
      justifyContent: 'center', 
      alignItems: 'center',
      shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3
    },
    headerTitle: { fontSize: 24, fontWeight: '800', color: theme.colors.text },
    form: { paddingHorizontal: 24 },
    label: { fontSize: 14, fontWeight: '600', color: theme.colors.text, marginBottom: 12, marginTop: 24 },
    categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
    categoryCard: { 
      width: '31%', 
      backgroundColor: theme.colors.surface, 
      borderRadius: 16, 
      padding: 16, 
      alignItems: 'center', 
      marginBottom: 16,
      borderWidth: 2,
      borderColor: 'transparent',
      shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5, elevation: 2
    },
    iconCircle: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
    categoryName: { fontSize: 12, color: theme.colors.textLight, fontWeight: '500' },
    saveBtn: { marginTop: 32, marginBottom: 50 },
    typeContainer: { 
      flexDirection: 'row', 
      backgroundColor: theme.colors.surface, 
      padding: 6, 
      borderRadius: 16, 
      marginBottom: 24,
      shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4
    },
    typeTab: { 
      flex: 1, 
      flexDirection: 'row', 
      alignItems: 'center', 
      justifyContent: 'center', 
      paddingVertical: 12, 
      borderRadius: 12, 
      borderWidth: 2, 
      borderColor: 'transparent' 
    },
    typeText: { marginLeft: 8, fontSize: 14, color: theme.colors.textLight, fontWeight: '600' },
  });

  const handleSave = async () => {
    if (!title || !amount) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    const result = await addExpense({
      title,
      amount: parseFloat(amount),
      category,
      type,
      date: new Date()
    });
    
    setLoading(false);
    if (result.success) {
      navigation.goBack();
    }
  };

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialCommunityIcons name="chevron-left" size={28} color={theme.colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Transaction</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView style={styles.form} showsVerticalScrollIndicator={false}>
        <View style={styles.typeContainer}>
          <TouchableOpacity 
            style={[
              styles.typeTab, 
              type === 'expense' && { backgroundColor: theme.colors.danger + '15', borderColor: theme.colors.danger }
            ]} 
            onPress={() => {
              setType('expense');
              setCategory('Other');
            }}
          >
            <MaterialCommunityIcons 
              name="arrow-down-circle" 
              size={20} 
              color={type === 'expense' ? theme.colors.danger : theme.colors.textLight} 
            />
            <Text style={[styles.typeText, type === 'expense' && { color: theme.colors.danger, fontWeight: '800' }]}>Expense</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[
              styles.typeTab, 
              type === 'income' && { backgroundColor: theme.colors.success + '15', borderColor: theme.colors.success }
            ]} 
            onPress={() => {
              setType('income');
              setCategory('Other');
            }}
          >
            <MaterialCommunityIcons 
              name="arrow-up-circle" 
              size={20} 
              color={type === 'income' ? theme.colors.success : theme.colors.textLight} 
            />
            <Text style={[styles.typeText, type === 'income' && { color: theme.colors.success, fontWeight: '800' }]}>Income</Text>
          </TouchableOpacity>
        </View>

        <CustomInput
          label={type === 'income' ? "Where did this income come from?" : "What did you spend on?"}
          placeholder={type === 'income' ? "e.g. Monthly Salary" : "e.g. Starbucks Coffee"}
          value={title}
          onChangeText={setTitle}
        />

        <CustomInput
          label="Amount"
          placeholder="0.00"
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
          prefix="₹"
        />

        <Text style={styles.label}>Category</Text>
        <View style={styles.categoryGrid}>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat.name}
              style={[
                styles.categoryCard,
                category === cat.name && { borderColor: cat.color, backgroundColor: `${cat.color}15` }
              ]}
              onPress={() => setCategory(cat.name)}
            >
              <View style={[styles.iconCircle, { backgroundColor: cat.color }]}>
                <MaterialCommunityIcons name={cat.icon} size={22} color={theme.colors.white} />
              </View>
              <Text style={[styles.categoryName, category === cat.name && { color: cat.color, fontWeight: '700' }]}>
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <CustomButton 
          title="Save Transaction" 
          onPress={handleSave} 
          loading={loading}
          style={styles.saveBtn}
        />
      </ScrollView>
    </ScreenWrapper>
  );
};
