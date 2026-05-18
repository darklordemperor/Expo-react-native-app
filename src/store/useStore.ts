import { create } from 'zustand';

import { COLORS } from '../constants/theme';
import { INITIAL_CHAT_MESSAGES, MOCK_ORDERS } from '../services/mockData';
import type { AnalyticsData, ChatMessage, LatLng, Order, User } from '../types';

interface StoreState {
  user: User | null;
  orders: Order[];
  activeOrder: Order | null;
  driverLocation: LatLng | null;
  chatMessages: ChatMessage[];
  isBotTyping: boolean;
  analytics: AnalyticsData;

  setDriverLocation: (loc: LatLng) => void;
  setActiveOrderById: (id: string) => void;
  addChatMessage: (message: ChatMessage) => void;
  setBotTyping: (typing: boolean) => void;
  setOrders: (orders: Order[]) => void;
  logout: () => void;
}

export const useStore = create<StoreState>((set, get) => ({
  user: {
    name: 'Ari Delivery',
    email: 'ari@deliverytracker.com',
    token: 'mock-token',
  },
  orders: MOCK_ORDERS,
  activeOrder: MOCK_ORDERS[0],
  driverLocation: null,
  chatMessages: INITIAL_CHAT_MESSAGES,
  isBotTyping: false,
  analytics: {
    total: 248,
    successRate: 96,
    avgTime: 34,
    revenue: 5420,
    weeklyData: [
      { day: 'Mon', value: 30 },
      { day: 'Tue', value: 45 },
      { day: 'Wed', value: 28 },
      { day: 'Thu', value: 60 },
      { day: 'Fri', value: 52 },
      { day: 'Sat', value: 40 },
      { day: 'Sun', value: 55 },
    ],
    statusData: [
      { label: 'Pending', value: 6, color: COLORS.warning },
      { label: 'In Transit', value: 8, color: COLORS.primary },
      { label: 'Delivered', value: 6, color: COLORS.success },
    ],
  },

  setDriverLocation: (loc: LatLng) => set({ driverLocation: loc }),
  setActiveOrderById: (id: string) => {
    const order = get().orders.find((item) => item.id === id) ?? null;
    set({ activeOrder: order });
  },
  addChatMessage: (message: ChatMessage) =>
    set((state) => ({ chatMessages: [...state.chatMessages, message] })),
  setBotTyping: (typing: boolean) => set({ isBotTyping: typing }),
  setOrders: (orders: Order[]) => set({ orders }),
  logout: () => set({ user: null, activeOrder: null }),
}));
