import React from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export const CustomInput = ({ label, error, containerStyle, ...props }) => {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: { marginBottom: 16, width: '100%' },
    label: { fontSize: 14, fontWeight: '600', color: theme.colors.text, marginBottom: 8 },
    inputContainer: {
      backgroundColor: theme.colors.surface,
      borderRadius: 12,
      borderWidth: 1.5,
      borderColor: theme.colors.border,
      paddingHorizontal: 16,
      height: 54,
      justifyContent: 'center',
      shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2
    },
    input: { flex: 1, color: theme.colors.text, fontSize: 16 },
    errorInput: { borderColor: theme.colors.danger },
    errorText: { fontSize: 12, color: theme.colors.danger, marginTop: 4 },
  });

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={[styles.inputContainer, error && styles.errorInput]}>
        <TextInput
          style={styles.input}
          placeholderTextColor={theme.colors.textLight}
          {...props}
        />
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};
