import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { CustomInput } from '../components/CustomInput';
import { CustomButton } from '../components/CustomButton';
import Toast from 'react-native-toast-message';

export const ChangePasswordScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const { changePassword } = useAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      Toast.show({ type: 'error', text1: 'Error', text2: 'Please fill all fields' });
      return;
    }

    if (newPassword !== confirmPassword) {
      Toast.show({ type: 'error', text1: 'Error', text2: 'New passwords do not match' });
      return;
    }

    if (newPassword.length < 6) {
      Toast.show({ type: 'error', text1: 'Error', text2: 'New password must be at least 6 characters' });
      return;
    }

    setLoading(true);
    const result = await changePassword(currentPassword, newPassword);
    setLoading(false);

    if (result.success) {
      Toast.show({ type: 'success', text1: 'Success', text2: 'Password changed successfully' });
      navigation.goBack();
    } else {
      Toast.show({ type: 'error', text1: 'Failed', text2: result.error });
    }
  };

  const styles = StyleSheet.create({
    header: { 
      flexDirection: 'row', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      paddingHorizontal: 24, 
      paddingVertical: 20 
    },
    backBtn: { 
      backgroundColor: theme.colors.surface, 
      padding: 8, 
      borderRadius: 12, 
      shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 
    },
    headerTitle: { fontSize: 20, fontWeight: '700', color: theme.colors.text },
    content: { padding: 24 },
    infoText: { 
      fontSize: 14, 
      color: theme.colors.textLight, 
      marginBottom: 32, 
      lineHeight: 20 
    },
    inputGroup: { marginBottom: 20 },
    submitBtn: { marginTop: 20 }
  });

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialCommunityIcons name="chevron-left" size={28} color={theme.colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Change Password</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.infoText}>
          Ensure your new password is at least 6 characters long and includes a mix of characters for better security.
        </Text>

        <View style={styles.inputGroup}>
          <CustomInput
            label="Current Password"
            placeholder="Enter current password"
            value={currentPassword}
            onChangeText={setCurrentPassword}
            secureTextEntry
          />
        </View>

        <View style={styles.inputGroup}>
          <CustomInput
            label="New Password"
            placeholder="Enter new password"
            value={newPassword}
            onChangeText={setNewPassword}
            secureTextEntry
          />
        </View>

        <View style={styles.inputGroup}>
          <CustomInput
            label="Confirm New Password"
            placeholder="Repeat new password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
          />
        </View>

        <CustomButton
          title="Update Password"
          onPress={handleChangePassword}
          loading={loading}
          style={styles.submitBtn}
        />
      </ScrollView>
    </ScreenWrapper>
  );
};
