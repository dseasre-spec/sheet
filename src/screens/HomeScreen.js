// ============================================================
//  Ruknia App — HomeScreen
//  Fetches and displays latest news from Google Sheets (v1.7)
// ============================================================

import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  FlatList,
  Text,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { fetchNews } from '../services/sheetsService';
import NewsCard      from '../components/NewsCard';
import SkeletonLoader from '../components/SkeletonLoader';
import ErrorView      from '../components/ErrorView';
import Header         from '../components/Header';
import { COLORS, SPACING } from '../constants/config';

const HomeScreen = ({ navigation }) => {
  const [news,        setNews]        = useState([]);
  const [loading,     setLoading]     = useState(true);
  const [refreshing,  setRefreshing]  = useState(false);
  const [error,       setError]       = useState(null);

  // ── Load data ─────────────────────────────────────────────
  const loadNews = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else           setLoading(true);

    setError(null);

    try {
      const data = await fetchNews();
      setNews(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { loadNews(); }, []);

  // ── Handlers ──────────────────────────────────────────────
  const handleCardPress = (item) => {
    navigation.navigate('NewsDetail', { item });
  };

  // ── Render helpers ────────────────────────────────────────
  const renderItem = ({ item, index }) => (
    <NewsCard item={item} onPress={handleCardPress} index={index} />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>📭</Text>
      <Text style={styles.emptyTitle}>No News Found</Text>
      <Text style={styles.emptyText}>
        The Google Sheet appears to be empty.{'\n'}
        Add rows to see them appear here.
      </Text>
    </View>
  );

  const renderHeader = () => (
    <View style={styles.listHeader}>
      <View style={styles.liveChip}>
        <View style={styles.liveDot} />
        <Text style={styles.liveText}>LIVE FROM SHEETS</Text>
      </View>
      <Text style={styles.countText}>
        {news.length} {news.length === 1 ? 'article' : 'articles'}
      </Text>
    </View>
  );

  // ── Main render ───────────────────────────────────────────
  return (
    <View style={styles.container}>
      <Header
        title="Ruknia"
        subtitle="Latest News"
      />

      {loading ? (
        <View style={{ flex: 1 }}>
          {renderHeader()}
          <SkeletonLoader count={4} />
        </View>
      ) : error ? (
        <ErrorView message={error} onRetry={() => loadNews()} />
      ) : (
        <FlatList
          data={news}
          keyExtractor={(item, index) => String(item.id ?? index)}
          renderItem={renderItem}
          ListHeaderComponent={renderHeader}
          ListEmptyComponent={renderEmptyState}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => loadNews(true)}
              tintColor={COLORS.accent}
              colors={[COLORS.accent]}
            />
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  listContent: {
    paddingBottom: SPACING.xl,
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
  },
  liveChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: 20,
    gap: 5,
  },
  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.success,
  },
  liveText: {
    color: COLORS.success,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  countText: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: SPACING.xxl,
    padding: SPACING.xl,
  },
  emptyIcon: {
    fontSize: 56,
    marginBottom: SPACING.md,
  },
  emptyTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: SPACING.sm,
  },
  emptyText: {
    color: COLORS.textMuted,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 21,
  },
});

export default HomeScreen;
