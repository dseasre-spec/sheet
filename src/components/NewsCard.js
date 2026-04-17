// ============================================================
//  Ruknia App — NewsCard Component
// ============================================================

import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { COLORS, SPACING, RADIUS } from '../constants/config';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - SPACING.md * 2;

const NewsCard = ({ item, onPress, index }) => {
  const [imageError, setImageError] = useState(false);

  const hasImage = item.image && item.image.trim() !== '' && !imageError;

  return (
    <TouchableOpacity
      style={[styles.card, index === 0 && styles.featuredCard]}
      onPress={() => onPress(item)}
      activeOpacity={0.85}
    >
      {/* Image */}
      {hasImage ? (
        <Image
          source={{ uri: item.image }}
          style={[styles.image, index === 0 && styles.featuredImage]}
          resizeMode="cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <View style={[styles.imagePlaceholder, index === 0 && styles.featuredImage]}>
          <Text style={styles.placeholderIcon}>📰</Text>
        </View>
      )}

      {/* Badge for first item */}
      {index === 0 && (
        <View style={styles.featuredBadge}>
          <Text style={styles.featuredBadgeText}>Latest</Text>
        </View>
      )}

      {/* Content */}
      <View style={styles.content}>
        {/* ID chip */}
        {item.id ? (
          <View style={styles.idChip}>
            <Text style={styles.idText}>#{item.id}</Text>
          </View>
        ) : null}

        <Text style={styles.title} numberOfLines={2}>
          {item.title || 'No Title'}
        </Text>

        <Text style={styles.description} numberOfLines={index === 0 ? 3 : 2}>
          {item.content || 'No description available.'}
        </Text>

        <View style={styles.footer}>
          <Text style={styles.readMore}>Read More →</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
  },
  featuredCard: {
    borderColor: COLORS.accent,
    borderWidth: 1.5,
  },
  image: {
    width: '100%',
    height: 180,
    backgroundColor: COLORS.skeleton,
  },
  featuredImage: {
    height: 220,
  },
  imagePlaceholder: {
    width: '100%',
    height: 180,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderIcon: {
    fontSize: 48,
  },
  featuredBadge: {
    position: 'absolute',
    top: SPACING.sm,
    left: SPACING.sm,
    backgroundColor: COLORS.accent,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
  },
  featuredBadgeText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  content: {
    padding: SPACING.md,
  },
  idChip: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    marginBottom: SPACING.xs,
  },
  idText: {
    color: COLORS.accent,
    fontSize: 11,
    fontWeight: '600',
  },
  title: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 22,
    marginBottom: SPACING.xs,
  },
  description: {
    color: COLORS.textMuted,
    fontSize: 13,
    lineHeight: 19,
    marginBottom: SPACING.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  readMore: {
    color: COLORS.accent,
    fontSize: 13,
    fontWeight: '600',
  },
});

export default NewsCard;
