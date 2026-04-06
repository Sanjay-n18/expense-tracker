import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, TouchableOpacity } from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import { useExpenses } from '../context/ExpenseContext';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { StatsSkeleton } from '../components/SkeletonLoader';

const screenWidth = Dimensions.get('window').width;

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

export const StatsScreen = ({ navigation }) => {
  const { theme, isDark } = useTheme();
  const { total, fetchStats, stats, loading } = useExpenses();
  const [data, setData] = useState(null);
  const [currentDate, setCurrentDate] = useState(new Date());

  const monthName = currentDate.toLocaleString('default', { month: 'long' });
  const year = currentDate.getFullYear();

  const styles = StyleSheet.create({
    header: { 
      paddingHorizontal: 24, 
      paddingVertical: 20,
      flexDirection: 'row', 
      justifyContent: 'space-between', 
      alignItems: 'center' 
    },
    headerTitle: { fontSize: 28, fontWeight: '800', color: theme.colors.text },
    periodPicker: { 
      flexDirection: 'row', 
      alignItems: 'center', 
      backgroundColor: theme.colors.surface, 
      borderRadius: 12, 
      paddingHorizontal: 8, 
      paddingVertical: 4, 
      shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 
    },
    periodBtn: { padding: 4 },
    periodText: { fontSize: 14, color: theme.colors.text, marginHorizontal: 8, fontWeight: '700' },
    scroll: { paddingHorizontal: 24, paddingBottom: 100 },
    chartCard: { 
      backgroundColor: theme.colors.surface, 
      padding: 20, 
      borderRadius: 24, 
      marginBottom: 24,
      shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 5 
    },
    sectionTitle: { fontSize: 18, fontWeight: '700', color: theme.colors.text, marginBottom: 16 },
    breakdownCard: { 
      backgroundColor: theme.colors.surface, 
      padding: 20, 
      borderRadius: 24, 
      shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 
    },
    breakdownRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
    breakdownLeft: { flexDirection: 'row', alignItems: 'center' },
    dot: { width: 10, height: 10, borderRadius: 5, marginRight: 10 },
    categoryName: { fontSize: 16, color: theme.colors.text, fontWeight: '500' },
    breakdownRight: { alignItems: 'flex-end' },
    categoryAmount: { fontSize: 16, color: theme.colors.text, fontWeight: '700' },
    categoryPercent: { fontSize: 12, color: theme.colors.textLight },
    empty: { height: 200, justifyContent: 'center', alignItems: 'center' },
    emptyText: { fontSize: 14, color: theme.colors.textLight, marginTop: 8 },
  });

  const chartConfig = {
    backgroundColor: theme.colors.surface,
    backgroundGradientFrom: theme.colors.surface,
    backgroundGradientTo: theme.colors.surface,
    color: (opacity = 1) => `rgba(99, 102, 241, ${opacity})`,
    labelColor: (opacity = 1) => theme.colors.text,
    strokeWidth: 2,
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  useEffect(() => {
    const month = currentDate.getMonth() + 1;
    const year = currentDate.getFullYear();
    fetchStats(month, year);
  }, [currentDate]);

  useEffect(() => {
    if (stats.categorySplit.length > 0) {
      const pieData = stats.categorySplit.map((item) => ({
        name: item._id,
        population: item.amount,
        color: CATEGORY_COLORS[item._id] || theme.colors.primary,
        legendFontColor: theme.colors.textLight,
        legendFontSize: 12,
      }));

      setData({ pieData, categorical: stats.categorySplit });
    } else {
      setData({ pieData: [], categorical: [] });
    }
  }, [stats, theme]);

  if (loading && !data) {
    return (
      <ScreenWrapper>
        <StatsSkeleton />
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Analytics</Text>
        <View style={styles.periodPicker}>
          <TouchableOpacity onPress={handlePrevMonth} style={styles.periodBtn}>
            <MaterialCommunityIcons name="chevron-left" size={24} color={theme.colors.primary} />
          </TouchableOpacity>
          <Text style={styles.periodText}>{monthName} {year}</Text>
          <TouchableOpacity onPress={handleNextMonth} style={styles.periodBtn}>
            <MaterialCommunityIcons name="chevron-right" size={24} color={theme.colors.primary} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.chartCard}>
          <Text style={styles.sectionTitle}>Spending Split</Text>
          {data?.pieData.length > 0 ? (
            <PieChart
              data={data.pieData}
              width={screenWidth - 80}
              height={220}
              chartConfig={chartConfig}
              accessor="population"
              backgroundColor="transparent"
              paddingLeft="15"
              absolute
            />
          ) : (
            <View style={styles.empty}>
              <MaterialCommunityIcons name="chart-arc" size={48} color={theme.colors.border} />
              <Text style={styles.emptyText}>No data for this month</Text>
            </View>
          )}
        </View>

        <View style={styles.breakdownCard}>
          <Text style={styles.sectionTitle}>Category Breakdown</Text>
          {data?.categorical.length > 0 ? (
            data.categorical.map((item) => (
              <View key={item._id} style={styles.breakdownRow}>
                <View style={styles.breakdownLeft}>
                  <View style={[styles.dot, { backgroundColor: CATEGORY_COLORS[item._id] || theme.colors.primary }]} />
                  <Text style={styles.categoryName}>{item._id}</Text>
                </View>
                <View style={styles.breakdownRight}>
                  <Text style={styles.categoryAmount}>₹{item.amount.toLocaleString()}</Text>
                  <Text style={styles.categoryPercent}>
                    {((item.amount / (stats.monthlySpent || 1)) * 100).toFixed(0)}%
                  </Text>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.empty}>
               <Text style={styles.emptyText}>No transactions found</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};
