// ============================================================
//  Ruknia App — SplashScreen
// ============================================================

import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import { COLORS, SPACING } from '../constants/config';

const SplashScreen = ({ onFinish }) => {
  const logoOpacity  = useRef(new Animated.Value(0)).current;
  const logoScale    = useRef(new Animated.Value(0.6)).current;
  const textOpacity  = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(logoOpacity, { toValue: 1,   duration: 600, useNativeDriver: true }),
        Animated.spring(logoScale,   { toValue: 1,   tension: 80, friction: 8, useNativeDriver: true }),
      ]),
      Animated.timing(textOpacity, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.delay(800),
      Animated.parallel([
        Animated.timing(logoOpacity, { toValue: 0, duration: 400, useNativeDriver: true }),
        Animated.timing(textOpacity, { toValue: 0, duration: 400, useNativeDriver: true }),
      ]),
    ]).start(() => onFinish?.());
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.logo, { opacity: logoOpacity, transform: [{ scale: logoScale }] }]}>
        <Text style={styles.logoText}>R</Text>
      </Animated.View>
      <Animated.Text style={[styles.appName, { opacity: textOpacity }]}>
        Ruknia
      </Animated.Text>
      <Animated.Text style={[styles.tagline, { opacity: textOpacity }]}>
        Your News, Your Way
      </Animated.Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 28,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.lg,
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 12,
  },
  logoText: {
    color: COLORS.white,
    fontSize: 52,
    fontWeight: '900',
  },
  appName: {
    color: COLORS.text,
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: 2,
  },
  tagline: {
    color: COLORS.textMuted,
    fontSize: 14,
    marginTop: SPACING.xs,
    letterSpacing: 0.5,
  },
});

export default SplashScreen;
