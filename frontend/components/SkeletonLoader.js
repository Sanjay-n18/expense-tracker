import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, Dimensions } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const { width } = Dimensions.get('window');

export const SkeletonLoader = ({ style, width: w, height: h, borderRadius: r }) => {
  const { theme } = useTheme();
  const shimmerValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const shimmerAnimation = Animated.loop(
      Animated.timing(shimmerValue, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      })
    );
    shimmerAnimation.start();
    return () => shimmerAnimation.stop();
  }, [shimmerValue]);

  const translateX = shimmerValue.interpolate({
    inputRange: [0, 1],
    outputRange: [-width, width],
  });

  return (
    <View 
      style={[
        styles.container, 
        { 
          backgroundColor: theme.dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
          width: w || '100%',
          height: h || 20,
          borderRadius: r || 8,
          overflow: 'hidden'
        }, 
        style
      ]}
    >
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          {
            transform: [{ translateX }],
          },
        ]}
      >
        <View 
          style={{
            flex: 1,
            width: '100%',
            backgroundColor: theme.dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
            opacity: 0.5,
          }} 
        />
      </Animated.View>
    </View>
  );
};

export const DashboardSkeleton = () => {
  return (
    <View style={{ padding: 24 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 32 }}>
        <View>
          <SkeletonLoader width={150} height={30} />
          <SkeletonLoader width={100} height={15} style={{ marginTop: 8 }} />
        </View>
        <SkeletonLoader width={44} height={44} borderRadius={22} />
      </View>
      
      <SkeletonLoader height={200} borderRadius={32} style={{ marginBottom: 32 }} />
      
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
        <SkeletonLoader width={120} height={20} />
        <SkeletonLoader width={60} height={20} />
      </View>
      
      {[1, 2, 3].map(i => (
        <SkeletonLoader key={i} height={80} borderRadius={20} style={{ marginBottom: 16 }} />
      ))}
    </View>
  );
};

export const StatsSkeleton = () => {
  return (
    <View style={{ padding: 24 }}>
      <SkeletonLoader width={150} height={35} style={{ marginBottom: 32 }} />
      
      <SkeletonLoader height={250} borderRadius={24} style={{ marginBottom: 24 }} />
      
      <SkeletonLoader height={250} borderRadius={24} />
    </View>
  );
};

export const HistorySkeleton = () => {
  return (
    <View style={{ padding: 24 }}>
      <SkeletonLoader width={150} height={35} style={{ marginBottom: 32 }} />
      {[1, 2, 3, 4, 5].map(i => (
        <SkeletonLoader key={i} height={80} borderRadius={20} style={{ marginBottom: 16 }} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
});
