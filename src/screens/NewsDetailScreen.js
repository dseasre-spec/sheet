// ============================================================
//  Ruknia App — NewsDetailScreen
// ============================================================

import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Share,
  Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SPACING, RADIUS } from '../constants/config';

const { width } = Dimensions.get('window');

const NewsDetailScreen = ({ route, navigation }) => {
  const { item } = route.params;
  const insets = useSafeAreaInsets();
  const [imageError, setImageError] = useState(false);

  const hasImage = item.image && item.image.trim() !== '' && !imageError;

  const handleShare = async () => {
    try {
      await Share.share({
        title:   item.title ?? 'Ruknia News',
        message: `${item.title}\n\n${item.content}`,
      });
    } catch (_) {}
  };

  return (
    <View style={styles.container}>
      {/* Custom top bar */}
      <View style={[styles.topBar, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
          <Text style={styles.backLabel}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleShare} style={styles.shareBtn}>
          <Text style={styles.shareIcon}>↑</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + SPACING.xl }}
      >
        {/* Hero image */}
        {hasImage ? (
          <Image
            source={{ uri: item.image }}
            style={styles.heroImage}
            resizeMode="cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <View style={styles.heroPlaceholder}>
            <Text style={styles.heroPlaceholderIcon}>📰</Text>
          </View>
        )}

        {/* Content */}
        <View style={styles.content}>
          {/* Meta row */}
          <View style={styles.metaRow}>
            {item.id ? (
              <View style={styles.idChip}>
                <Text style={styles.idText}>Article #{item.id}</Text>
              </View>
            ) : null}
            <View style={styles.sourceChip}>
              <Text style={styles.sourceText}>Google Sheets</Text>
            </View>
          </View>

          {/* Title */}
          <Text style={styles.title}>{item.title ?? 'Untitled'}</Text>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Body */}
          <Text style={styles.body}>{item.content ?? 'No content available.'}</Text>

          {/* Image URL (debug/info) */}
          {item.image && item.image.trim() !== '' && (
            <View style={styles.metaBox}>
              <Text style={styles.metaLabel}>Image Source</Text>
              <Text style={styles.metaValue} numberOfLines={2}>{item.image}</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.sm,
    backgroundColor: COLORS.primary,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cardBorder,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 6,
  },
  backIcon: {
    color: COLORS.accent,
    fontSize: 20,
    fontWeight: '700',
  },
  backLabel: {
    color: COLORS.accent,
    fontSize: 15,
    fontWeight: '600',
  },
  shareBtn: {
    backgroundColor: COLORS.surface,
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareIcon: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '700',
  },
  heroImage: {
    width,
    height: 260,
    backgroundColor: COLORS.skeleton,
  },
  heroPlaceholder: {
    width,
    height: 200,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroPlaceholderIcon: {
    fontSize: 64,
  },
  content: {
    padding: SPACING.lg,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
    flexWrap: 'wrap',
  },
  idChip: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  idText: {
    color: COLORS.accent,
    fontSize: 12,
    fontWeight: '600',
  },
  sourceChip: {
    backgroundColor: '#1a3a1a',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.success,
  },
  sourceText: {
    color: COLORS.success,
    fontSize: 11,
    fontWeight: '600',
  },
  title: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 30,
    marginBottom: SPACING.md,
  },
  divider: {
    height: 2,
    backgroundColor: COLORS.accent,
    width: 48,
    borderRadius: 2,
    marginBottom: SPACING.lg,
  },
  body: {
    color: COLORS.textMuted,
    fontSize: 15,
    lineHeight: 24,
    marginBottom: SPACING.lg,
  },
  metaBox: {
    backgroundColor: COLORS.secondary,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    marginTop: SPACING.md,
  },
  metaLabel: {
    color: COLORS.textDark,
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  metaValue: {
    color: COLORS.textMuted,
    fontSize: 12,
    lineHeight: 17,
  },
});

export default NewsDetailScreen;
