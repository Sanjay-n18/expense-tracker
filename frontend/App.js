// Root entry point for the Expense Tracker app.
// It simply renders the navigation stack.
import React from 'react';
import { AuthProvider } from './context/AuthContext';
import { ExpenseProvider } from './context/ExpenseContext';
import AppNavigator from './navigation/AppNavigator';
import Toast from 'react-native-toast-message';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from './context/ThemeContext';

export default function App() {
  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <AuthProvider>
          <ExpenseProvider>
            <AppNavigator />
          </ExpenseProvider>
        </AuthProvider>
        <Toast topOffset={60} />
      </SafeAreaProvider>
    </ThemeProvider>
  );
}
