import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions, Alert } from 'react-native';
import Toast from 'react-native-toast-message';
import { useAuth } from '../context/AuthContext';
import { useExpenses } from '../context/ExpenseContext';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { ExpenseCard } from '../components/ExpenseCard';
import { useTheme } from '../context/ThemeContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { BarChart } from 'react-native-chart-kit';
import { DashboardSkeleton, SkeletonLoader } from '../components/SkeletonLoader';

export const DashboardScreen = ({ navigation }) => {
  const { user } = useAuth();
  const { theme, isDark } = useTheme();
  const { expenses, loading, total, fetchExpenses, deleteExpense, stats, fetchStats } = useExpenses();
  const [currentDate, setCurrentDate] = useState(new Date());

  const monthName = currentDate.toLocaleString('default', { month: 'long' });
  const year = currentDate.getFullYear();

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      const month = currentDate.getMonth() + 1;
      const year = currentDate.getFullYear();
      fetchExpenses(month, year);
      fetchStats(month, year);
    });
    return unsubscribe;
  }, [navigation, currentDate]);

  useEffect(() => {
    const month = currentDate.getMonth() + 1;
    const year = currentDate.getFullYear();
    fetchExpenses(month, year);
    fetchStats(month, year);
  }, [currentDate]);

  const handleDelete = (id) => {
    Alert.alert(
      'Delete Expense',
      'Are you sure you want to remove this transaction?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteExpense(id) },
      ]
    );
  };

  const styles = StyleSheet.create({
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 24,
      paddingTop: 10,
      paddingBottom: 20
    },
    welcome: { fontSize: 24, fontWeight: '700', color: theme.colors.text },
    subtitle: { fontSize: 14, color: theme.colors.textLight, marginTop: 4 },
    profileBtn: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: theme.colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: theme.colors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 5
    },
    avatarText: { color: '#fff', fontWeight: 'bold' },
    balanceCard: {
      backgroundColor: theme.colors.primary,
      marginHorizontal: 24,
      borderRadius: 32,
      padding: 24,
      shadowColor: theme.colors.primary,
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.3,
      shadowRadius: 20,
      elevation: 10
    },
    balanceHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
    balanceLabel: { fontSize: 14, color: 'rgba(255,255,255,0.8)', fontWeight: '500' },
    periodBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: 'rgba(255,255,255,0.15)',
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 20
    },
    periodText: { color: '#fff', fontSize: 12, fontWeight: '600', marginLeft: 4 },
    balanceAmount: { fontSize: 36, fontWeight: '800', color: '#fff', marginBottom: 24 },
    statsRow: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 24, padding: 16 },
    statItem: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
    statDivider: { width: 1, height: 24, backgroundColor: 'rgba(255,255,255,0.2)' },
    statIcon: { width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center', marginRight: 8 },
    statLabel: { fontSize: 12, color: 'rgba(255,255,255,0.7)', fontWeight: '500' },
    statValue: { fontSize: 14, color: '#fff', fontWeight: '700' },
    chartSection: { marginTop: 32, paddingHorizontal: 24 },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
    sectionTitle: { fontSize: 18, fontWeight: '700', color: theme.colors.text },
    seeAll: { fontSize: 14, color: theme.colors.primary, fontWeight: '600' },
    chartContainer: {
      backgroundColor: theme.colors.surface,
      padding: 16,
      borderRadius: 24,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 10,
      elevation: 5
    },
    fab: {
      position: 'absolute',
      right: 24,
      bottom: 24,
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: theme.colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: theme.colors.primary,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.4,
      shadowRadius: 12,
      elevation: 8
    },
    centered: { flex: 1, justifyContent: 'center', alignItems: 'center' }
  });

  const chartConfig = {
    backgroundColor: theme.colors.surface,
    backgroundGradientFrom: theme.colors.surface,
    backgroundGradientTo: theme.colors.surface,
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(99, 102, 241, ${opacity})`,
    labelColor: (opacity = 1) => theme.colors.textLight,
    style: { borderRadius: 16 },
    propsForDots: { r: "4", strokeWidth: "2", stroke: theme.colors.primary }
  };

  const chartData = {
    labels: stats.monthlyByDay.length > 0 ? stats.monthlyByDay.slice(-7).map(d => `${d._id}`) : [],
    datasets: [{
      data: stats.monthlyByDay.length > 0 ? stats.monthlyByDay.slice(-7).map(d => d.amount) : [0]
    }]
  };

  if (loading && expenses.length === 0) {
    return (
      <ScreenWrapper>
        <DashboardSkeleton />
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <View>
          <Text style={styles.welcome}>Hello, {user?.name.split(' ')[0]}</Text>
          <Text style={styles.subtitle}>Your financial summary</Text>
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate('Profile')}
          style={styles.profileBtn}
        >
          <Text style={styles.avatarText}>{user?.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'U'}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={styles.balanceCard}>
          <View style={styles.balanceHeader}>
            <Text style={styles.balanceLabel}>Current Balance</Text>
            <View style={styles.periodBadge}>
              <MaterialCommunityIcons name="calendar" size={14} color="#fff" />
              <Text style={styles.periodText}>{monthName} {year}</Text>
            </View>
          </View>
          <Text style={styles.balanceAmount}>₹{total.toLocaleString()}</Text>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <View style={styles.statIcon}>
                <MaterialCommunityIcons name="arrow-down-bold" size={16} color={theme.colors.danger} />
              </View>
              <View>
                <Text style={styles.statLabel}>Spent</Text>
                <Text style={styles.statValue}>₹{stats.monthlySpent ? stats.monthlySpent.toLocaleString() : 0}</Text>
              </View>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <View style={styles.statIcon}>
                <MaterialCommunityIcons name="arrow-up-bold" size={16} color={theme.colors.success} />
              </View>
              <View>
                <Text style={styles.statLabel}>Earned</Text>
                <Text style={styles.statValue}>₹{stats.monthlyIncome ? stats.monthlyIncome.toLocaleString() : 0}</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.chartSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Spending Trend ({monthName})</Text>
          </View>

          <View style={styles.chartContainer}>
            {loading ? (
              <SkeletonLoader height={180} borderRadius={16} />
            ) : chartData.labels.length > 0 ? (
              <BarChart
                data={chartData}
                width={Dimensions.get('window').width - 80}
                height={180}
                yAxisLabel="₹"
                chartConfig={chartConfig}
                verticalLabelRotation={0}
                style={{ marginVertical: 8, borderRadius: 16 }}
                fromZero
              />
            ) : (
              <View style={{ height: 180, justifyContent: 'center', alignItems: 'center' }}>
                <MaterialCommunityIcons name="chart-bar-stacked" size={48} color={theme.colors.border} />
                <Text style={{ color: theme.colors.textLight, marginTop: 8 }}>No data to display</Text>
              </View>
            )}
          </View>
        </View>

        <View style={{ marginTop: 32 }}>
          <View style={[styles.sectionHeader, { paddingHorizontal: 24, marginVertical: 0, marginBottom: 16 }]}>
            <Text style={styles.sectionTitle}>Recent Transactions</Text>
            <TouchableOpacity onPress={() => navigation.navigate('History')}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>

          {expenses.slice(0, 5).map(item => (
            <View key={item._id} style={{ paddingHorizontal: 24 }}>
              <ExpenseCard item={item} onDelete={handleDelete} />
            </View>
          ))}
        </View>
      </ScrollView>

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddExpense')}
      >
        <MaterialCommunityIcons name="plus" size={32} color="#fff" />
      </TouchableOpacity>
    </ScreenWrapper>
  );
};
