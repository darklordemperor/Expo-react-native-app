import { Ionicons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import OrderCard from '../components/OrderCard';
import SkeletonLoader from '../components/SkeletonLoader';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../constants/theme';
import { useOrders } from '../hooks/useOrders';
import type { Order, OrderStatus } from '../types';

type Filter = 'All' | OrderStatus;

const FILTERS: Filter[] = ['All', 'Pending', 'In Transit', 'Delivered'];

export default function OrdersScreen(): React.JSX.Element {
  const { orders, loading, refreshing, refresh } = useOrders();
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<Filter>('All');

  const filteredOrders = useMemo<Order[]>(() => {
    const searchText = search.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesFilter = activeFilter === 'All' || order.status === activeFilter;
      const matchesSearch =
        searchText.length === 0 ||
        order.id.toLowerCase().includes(searchText) ||
        order.recipient.toLowerCase().includes(searchText);
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, orders, search]);

  return (
    <SafeAreaView style={styles.container}>
      {loading ? (
        <View style={[styles.loadingList, { paddingBottom: insets.bottom + 120 }]}>
          {[0, 1, 2, 3, 4].map((item) => (
            <SkeletonLoader key={item} height={90} style={styles.skeleton} />
          ))}
        </View>
      ) : (
        <>
          <View style={styles.searchRow}>
            <Ionicons name="search" size={20} color={COLORS.textMuted} />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search orders or recipients"
              placeholderTextColor={COLORS.textMuted}
              style={styles.searchInput}
            />
          </View>
          <View style={styles.filters}>
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <TouchableOpacity
                  key={filter}
                  style={[styles.filterPill, isActive ? styles.activePill : styles.inactivePill]}
                  onPress={() => setActiveFilter(filter)}
                >
                  <Text style={[styles.filterText, isActive ? styles.activePillText : styles.inactivePillText]}>
                    {filter}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <FlatList
            data={filteredOrders}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <OrderCard order={item} />}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => void refresh()} />}
            contentContainerStyle={[styles.listContent, { paddingBottom: insets.bottom + 120 }]}
            ListEmptyComponent={<Text style={styles.empty}>No orders found</Text>}
          />
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    flex: 1,
  },
  loadingList: {
    padding: SPACING.md,
  },
  skeleton: {
    marginBottom: 12,
  },
  searchRow: {
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    flexDirection: 'row',
    gap: SPACING.sm,
    margin: SPACING.md,
    paddingHorizontal: SPACING.md,
  },
  searchInput: {
    color: COLORS.text,
    flex: 1,
    fontSize: FONT_SIZE.md,
    paddingVertical: SPACING.md,
  },
  filters: {
    flexDirection: 'row',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.md,
  },
  filterPill: {
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  activePill: {
    backgroundColor: COLORS.primary,
  },
  inactivePill: {
    backgroundColor: COLORS.surface,
  },
  filterText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
  },
  activePillText: {
    color: COLORS.white,
  },
  inactivePillText: {
    color: COLORS.textMuted,
  },
  listContent: {
    paddingHorizontal: SPACING.md,
  },
  empty: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZE.md,
    marginTop: SPACING.xl,
    textAlign: 'center',
  },
});
