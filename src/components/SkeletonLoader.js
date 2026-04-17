// ============================================================
//  Ruknia App — SkeletonLoader Component
// ============================================================

import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { COLORS, SPACING, RADIUS } from '../constants/config';

const SkeletonBox = ({ width, height, style }) => {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1,   duration: 800, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.3, duration: 800, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <Animated.View
      style={[
        { width, height, backgroundColor: COLORS.skeleton, borderRadius: RADIUS.sm, opacity },
        style,
      ]}
    />
  );
};

const SkeletonCard = () => (
  <View style={styles.card}>
    <SkeletonBox width="100%" height={180} style={{ borderRadius: 0 }} />
    <View style={styles.content}>
      <SkeletonBox width={60}  height={14} style={{ marginBottom: SPACING.sm }} />
      <SkeletonBox width="90%" height={18} style={{ marginBottom: SPACING.xs }} />
      <SkeletonBox width="70%" height={18} style={{ marginBottom: SPACING.sm }} />
      <SkeletonBox width="100%" height={13} style={{ marginBottom: 4 }} />
      <SkeletonBox width="80%"  height={13} style={{ marginBottom: 4 }} />
      <SkeletonBox width="60%"  height={13} style={{ marginBottom: SPACING.sm }} />
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
        <SkeletonBox width={80} height={13} />
      </View>
    </View>
  </View>
);

const SkeletonLoader = ({ count = 3 }) => (
  <View>
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  content: {
    padding: SPACING.md,
  },
});

export default SkeletonLoader;
