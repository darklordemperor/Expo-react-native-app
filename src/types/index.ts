export type OrderStatus = 'Pending' | 'In Transit' | 'Delivered';
export type MessageSender = 'user' | 'bot';

export interface LatLng {
  latitude: number;
  longitude: number;
}

export interface Order {
  id: string;
  recipient: string;
  address: string;
  status: OrderStatus;
  timestamp: string;
  amount: number;
  trackingCode: string;
}

export interface User {
  name: string;
  email: string;
  token: string;
  avatar?: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: MessageSender;
  timestamp: string;
}

export interface WeeklyDataPoint {
  day: string;
  value: number;
}

export interface StatusDataPoint {
  label: string;
  value: number;
  color: string;
}

export interface AnalyticsData {
  total: number;
  successRate: number;
  avgTime: number;
  revenue: number;
  weeklyData: WeeklyDataPoint[];
  statusData: StatusDataPoint[];
}
