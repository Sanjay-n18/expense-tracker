import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Toast from 'react-native-toast-message';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { CustomButton } from '../components/CustomButton';
import { CustomInput } from '../components/CustomInput';

export const SignupScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signup } = useAuth();
  const [loading, setLoading] = useState(false);

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.background },
    gradient: { flex: 1 },
    flex: { flex: 1 },
    scrollContainer: { flexGrow: 1, padding: 24, justifyContent: 'center' },
    header: { marginBottom: 32, alignItems: 'center' },
    logoCircle: { 
      width: 70, 
      height: 70, 
      borderRadius: 35, 
      backgroundColor: 'rgba(255,255,255,0.2)', 
      justifyContent: 'center', 
      alignItems: 'center',
      marginBottom: 16,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.3)'
    },
    logoText: { fontSize: 32, color: '#fff', fontWeight: 'bold' },
    title: { fontSize: 32, fontWeight: '800', color: '#fff', textAlign: 'center' },
    subtitle: { fontSize: 16, color: 'rgba(255,255,255,0.7)', marginTop: 8, textAlign: 'center' },
    card: { 
      backgroundColor: theme.colors.surface, 
      borderRadius: 32, 
      padding: 24,
      shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.1, shadowRadius: 20, elevation: 8
    },
    input: { marginBottom: 16 },
    button: { height: 56, borderRadius: 16, marginTop: 8 },
    footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
    footerText: { color: theme.colors.textLight, fontSize: 15 },
    link: { color: theme.colors.primary, fontSize: 15, fontWeight: '700' },
  });

  const validateEmail = (email) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  };

  const handleSignup = async () => {
    if (!name || !email || !password) {
      Toast.show({ type: 'error', text1: 'Error', text2: 'Please fill all fields' });
      return;
    }
    if (!validateEmail(email)) {
      Toast.show({ type: 'error', text1: 'Invalid Email', text2: 'Please enter a valid email address' });
      return;
    }
    setLoading(true);
    const result = await signup(name, email, password);
    setLoading(false);
    if (!result.success) {
      Toast.show({ type: 'error', text1: 'Signup Failed', text2: result.error });
    } else {
      Toast.show({ type: 'success', text1: 'Verified!', text2: 'Account created successfully' });
      navigation.navigate('Login');
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[theme.colors.primary, '#4f46e5', '#1e1b4b']}
        style={styles.gradient}
      >
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
          style={styles.flex}
        >
          <ScrollView 
            contentContainerStyle={styles.scrollContainer} 
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.header}>
              <View style={styles.logoCircle}>
                <Text style={styles.logoText}>₹</Text>
              </View>
              <Text style={styles.title}>Join Us</Text>
              <Text style={styles.subtitle}>Start tracking your expenses today</Text>
            </View>
            
            <View style={styles.card}>
              <CustomInput
                label="Full Name"
                placeholder="John Doe"
                value={name}
                onChangeText={setName}
                containerStyle={styles.input}
              />
              <CustomInput
                label="Email Address"
                placeholder="name@example.com"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                containerStyle={styles.input}
              />
              <CustomInput
                label="Password"
                placeholder="••••••••"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                containerStyle={styles.input}
              />

              <CustomButton 
                title="Create Account" 
                onPress={handleSignup} 
                loading={loading}
                style={styles.button}
              />

              <View style={styles.footer}>
                <Text style={styles.footerText}>Found your account? </Text>
                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                  <Text style={styles.link}>Sign In</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </View>
  );
};
