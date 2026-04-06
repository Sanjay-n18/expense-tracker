import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Animated } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export const CustomButton = ({ title, onPress, type = 'primary', style, loading = false }) => {
  const { theme } = useTheme();
  const scaleValue = new Animated.Value(1);

  const styles = StyleSheet.create({
    button: {
      paddingVertical: 14,
      paddingHorizontal: 24,
      borderRadius: 16,
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4
    },
    primary: { backgroundColor: theme.colors.primary },
    secondary: { backgroundColor: 'transparent', borderWidth: 2, borderColor: theme.colors.primary },
    text: { color: theme.colors.white, fontWeight: '700', fontSize: 16 },
    secondaryText: { color: theme.colors.primary },
  });

  const onPressIn = () => {
    Animated.spring(scaleValue, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scaleValue, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        onPress={onPress}
        disabled={loading}
        style={[
          styles.button,
          type === 'secondary' ? styles.secondary : styles.primary,
          style,
        ]}
      >
        <Text style={[styles.text, type === 'secondary' && styles.secondaryText]}>
          {loading ? 'Processing...' : title}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};
