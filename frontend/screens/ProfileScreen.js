import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { useTheme } from '../context/ThemeContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export const ProfileScreen = ({ navigation }) => {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme, theme } = useTheme();
  const [showSupport, setShowSupport] = useState(false);

  const userInitials = user?.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'U';

  const styles = StyleSheet.create({
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: theme.spacing.lg },
    backBtn: { backgroundColor: theme.colors.surface, padding: theme.spacing.xs, borderRadius: theme.roundness.md, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
    headerTitle: { ...theme.typography.h3, color: theme.colors.text },
    profileCard: { alignItems: 'center', marginTop: 20 },
    avatarContainer: { 
      width: 100, 
      height: 100, 
      borderRadius: 50, 
      backgroundColor: theme.colors.primary, 
      justifyContent: 'center', 
      alignItems: 'center',
      shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 5,
      marginBottom: 16
    },
    avatarText: { fontSize: 36, color: '#fff', fontWeight: 'bold' },
    userName: { ...theme.typography.h2, color: theme.colors.text },
    userEmail: { ...theme.typography.body, color: theme.colors.textLight, marginTop: 4 },
    menu: { marginHorizontal: theme.spacing.lg, marginTop: 30, paddingBottom: 40 },
    sectionTitle: { 
      ...theme.typography.caption, 
      color: theme.colors.textLight, 
      fontWeight: '700', 
      textTransform: 'uppercase',
      letterSpacing: 1,
      marginBottom: 12,
      marginTop: 24,
      marginLeft: 4
    },
    menuItem: { 
      flexDirection: 'row', 
      alignItems: 'center', 
      backgroundColor: theme.colors.surface, 
      padding: 12, 
      borderRadius: 16,
      marginBottom: 8,
      shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3,
    },
    iconContainer: {
      width: 40,
      height: 40,
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
    },
    menuText: { flex: 1, marginLeft: 12, ...theme.typography.body, color: theme.colors.text, fontWeight: '600' },
    supportCard: {
      backgroundColor: theme.colors.surface,
      borderRadius: 16,
      padding: 16,
      shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3,
      marginBottom: 8
    },
    supportItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
    },
    supportText: {
      marginLeft: 12,
      ...theme.typography.body,
      color: theme.colors.text,
      fontSize: 15
    },
  });

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialCommunityIcons name="chevron-left" size={28} color={theme.colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>{userInitials}</Text>
          </View>
          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
        </View>


        <View style={styles.menu}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={toggleTheme}
          >
            <View style={[styles.iconContainer, { backgroundColor: 'rgba(99, 102, 241, 0.1)' }]}>
              <MaterialCommunityIcons name={isDark ? "weather-sunny" : "weather-night"} size={22} color={theme.colors.primary} />
            </View>
            <Text style={styles.menuText}>{isDark ? "Light Mode" : "Dark Mode"}</Text>
            <MaterialCommunityIcons name="chevron-right" size={24} color={theme.colors.border} />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.menuItem}>
            <View style={[styles.iconContainer, { backgroundColor: 'rgba(16, 185, 129, 0.1)' }]}>
              <MaterialCommunityIcons name="bell" size={22} color={theme.colors.success} />
            </View>
            <Text style={styles.menuText}>Notifications</Text>
            <MaterialCommunityIcons name="chevron-right" size={24} color={theme.colors.border} />
          </TouchableOpacity>

          <Text style={styles.sectionTitle}>Security</Text>
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => navigation.navigate('ChangePassword')}
          >
            <View style={[styles.iconContainer, { backgroundColor: 'rgba(245, 158, 11, 0.1)' }]}>
              <MaterialCommunityIcons name="lock" size={22} color={theme.colors.warning} />
            </View>
            <Text style={styles.menuText}>Change Password</Text>
            <MaterialCommunityIcons name="chevron-right" size={24} color={theme.colors.border} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem}>
            <View style={[styles.iconContainer, { backgroundColor: 'rgba(99, 102, 241, 0.1)' }]}>
              <MaterialCommunityIcons name="shield-check" size={22} color={theme.colors.primary} />
            </View>
            <Text style={styles.menuText}>Privacy & Security</Text>
            <MaterialCommunityIcons name="chevron-right" size={24} color={theme.colors.border} />
          </TouchableOpacity>
          
          <Text style={styles.sectionTitle}>Help & Support</Text>
          <TouchableOpacity 
            style={styles.menuItem} 
            onPress={() => setShowSupport(!showSupport)}
          >
            <View style={[styles.iconContainer, { backgroundColor: 'rgba(99, 102, 241, 0.1)' }]}>
              <MaterialCommunityIcons name="help-circle" size={22} color={theme.colors.primary} />
            </View>
            <Text style={styles.menuText}>Contact Support</Text>
            <MaterialCommunityIcons 
              name={showSupport ? "chevron-down" : "chevron-right"} 
              size={24} 
              color={theme.colors.border} 
            />
          </TouchableOpacity>
          
          {showSupport && (
            <View style={styles.supportCard}>
              <View style={styles.supportItem}>
                <MaterialCommunityIcons name="phone" size={20} color={theme.colors.primary} />
                <Text style={styles.supportText}>8197982474</Text>
              </View>
              <View style={styles.supportItem}>
                <MaterialCommunityIcons name="email" size={20} color={theme.colors.primary} />
                <Text style={styles.supportText}>sanjay4518n@gmail.com</Text>
              </View>
            </View>
          )}

          <Text style={styles.sectionTitle}>Account</Text>
          <TouchableOpacity onPress={logout} style={styles.menuItem}>
            <View style={[styles.iconContainer, { backgroundColor: 'rgba(244, 63, 94, 0.1)' }]}>
              <MaterialCommunityIcons name="logout" size={22} color={theme.colors.danger} />
            </View>
            <Text style={[styles.menuText, { color: theme.colors.danger }]}>Logout</Text>
            <MaterialCommunityIcons name="chevron-right" size={24} color={theme.colors.border} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};
