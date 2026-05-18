import { COLORS } from '../constants/theme';
import type { ChatMessage, LatLng, Order } from '../types';

const timestampFromDaysAgo = (daysAgo: number): string => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  date.setHours(9 + daysAgo, 15 + daysAgo, 0, 0);
  return date.toISOString();
};

export const MOCK_ORDERS: Order[] = [
  { id: 'ORD-0001', recipient: 'Somsak Chaiyaporn', address: 'Sukhumvit Road, Khlong Toei, Bangkok', status: 'Pending', timestamp: timestampFromDaysAgo(0), amount: 450, trackingCode: 'TH1029384756' },
  { id: 'ORD-0002', recipient: 'Nattaya Wongsa', address: 'Soi Thong Lo 10, Watthana, Bangkok', status: 'In Transit', timestamp: timestampFromDaysAgo(1), amount: 1290, trackingCode: 'TH5647382910' },
  { id: 'ORD-0003', recipient: 'Michael Turner', address: 'Soi Ekkamai 12, Watthana, Bangkok', status: 'Delivered', timestamp: timestampFromDaysAgo(2), amount: 780, trackingCode: 'TH9081726354' },
  { id: 'ORD-0004', recipient: 'Kanya Srisuwan', address: 'Asok Montri Road, Watthana, Bangkok', status: 'In Transit', timestamp: timestampFromDaysAgo(3), amount: 2150, trackingCode: 'TH6758493021' },
  { id: 'ORD-0005', recipient: 'Anan Phromchai', address: 'Rama IV Road, Khlong Toei, Bangkok', status: 'Pending', timestamp: timestampFromDaysAgo(4), amount: 320, trackingCode: 'TH3847561029' },
  { id: 'ORD-0006', recipient: 'Emily Carter', address: 'Soi Sukhumvit 24, Khlong Toei, Bangkok', status: 'Delivered', timestamp: timestampFromDaysAgo(5), amount: 1690, trackingCode: 'TH8372619450' },
  { id: 'ORD-0007', recipient: 'Prasert Boonmee', address: 'Phrom Phong, Watthana, Bangkok', status: 'In Transit', timestamp: timestampFromDaysAgo(6), amount: 980, trackingCode: 'TH4512098763' },
  { id: 'ORD-0008', recipient: 'Siriporn Kittikul', address: 'Soi Sukhumvit 31, Watthana, Bangkok', status: 'Delivered', timestamp: timestampFromDaysAgo(1), amount: 2400, trackingCode: 'TH7192038465' },
  { id: 'ORD-0009', recipient: 'David Nguyen', address: 'Soi Sukhumvit 39, Watthana, Bangkok', status: 'Pending', timestamp: timestampFromDaysAgo(2), amount: 560, trackingCode: 'TH2309485761' },
  { id: 'ORD-0010', recipient: 'Chanida Rattanakul', address: 'Queen Sirikit National Convention Centre, Khlong Toei, Bangkok', status: 'In Transit', timestamp: timestampFromDaysAgo(3), amount: 875, trackingCode: 'TH9483726150' },
  { id: 'ORD-0011', recipient: 'Preecha Kaewmanee', address: 'Benchasiri Park, Khlong Toei, Bangkok', status: 'Delivered', timestamp: timestampFromDaysAgo(4), amount: 150, trackingCode: 'TH6172839405' },
  { id: 'ORD-0012', recipient: 'Laura Wilson', address: 'Soi Sukhumvit 49, Watthana, Bangkok', status: 'In Transit', timestamp: timestampFromDaysAgo(5), amount: 1325, trackingCode: 'TH5061728394' },
  { id: 'ORD-0013', recipient: 'Patcharin Maneerat', address: 'Phetchaburi Road, Huai Khwang, Bangkok', status: 'Pending', timestamp: timestampFromDaysAgo(6), amount: 620, trackingCode: 'TH8293047561' },
  { id: 'ORD-0014', recipient: 'Thanakorn Jitdee', address: 'Soi Nana Nuea, Watthana, Bangkok', status: 'Delivered', timestamp: timestampFromDaysAgo(0), amount: 1990, trackingCode: 'TH3948571026' },
  { id: 'ORD-0015', recipient: 'Aisha Patel', address: 'Soi Sukhumvit 11, Watthana, Bangkok', status: 'In Transit', timestamp: timestampFromDaysAgo(1), amount: 710, trackingCode: 'TH1028475639' },
  { id: 'ORD-0016', recipient: 'Warunee Panyasiri', address: 'Phloen Chit Road, Pathum Wan, Bangkok', status: 'Pending', timestamp: timestampFromDaysAgo(2), amount: 1880, trackingCode: 'TH6759301824' },
  { id: 'ORD-0017', recipient: 'James Anderson', address: 'Lang Suan Road, Pathum Wan, Bangkok', status: 'In Transit', timestamp: timestampFromDaysAgo(3), amount: 1590, trackingCode: 'TH8574639201' },
  { id: 'ORD-0018', recipient: 'Duangkamol Saengdao', address: 'Wireless Road, Lumphini, Bangkok', status: 'Delivered', timestamp: timestampFromDaysAgo(4), amount: 430, trackingCode: 'TH2910384756' },
  { id: 'ORD-0019', recipient: 'Somchai Mekhala', address: 'Soi Sukhumvit 63, Watthana, Bangkok', status: 'Pending', timestamp: timestampFromDaysAgo(5), amount: 1120, trackingCode: 'TH7462519038' },
  { id: 'ORD-0020', recipient: 'Hannah Schmidt', address: 'Soi Sukhumvit 55, Watthana, Bangkok', status: 'In Transit', timestamp: timestampFromDaysAgo(6), amount: 2240, trackingCode: 'TH5029381746' },
];

export const MOCK_ROUTE: LatLng[] = [
  { latitude: 13.7563, longitude: 100.5018 },
  { latitude: 13.7489, longitude: 100.5167 },
  { latitude: 13.7424, longitude: 100.5336 },
  { latitude: 13.7378, longitude: 100.5496 },
  { latitude: 13.7338, longitude: 100.5604 },
  { latitude: 13.7308, longitude: 100.5699 },
  { latitude: 13.7257, longitude: 100.5772 },
  { latitude: 13.7224, longitude: 100.5843 },
  { latitude: 13.7195, longitude: 100.5916 },
  { latitude: 13.7241, longitude: 100.5993 },
  { latitude: 13.7312, longitude: 100.6029 },
  { latitude: 13.7375, longitude: 100.6048 },
];

export const BOT_RESPONSES: string[] = [
  'Your order ORD-0042 is currently 2.3km away. Estimated arrival in 12 minutes.',
  'The driver has picked up your parcel and is heading your way!',
  'There seems to be a slight delay due to traffic. We apologize for the inconvenience.',
  'Your delivery was completed at 14:32. Thank you for using DeliveryTracker!',
  'I can help you track your order, report an issue, or reschedule a delivery. What do you need?',
  'Please rate your delivery experience from 1 to 5 stars. Your feedback helps us improve!',
];

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'chat-0001',
    text: 'Welcome to DeliveryTracker support! How can I help you today?',
    sender: 'bot',
    timestamp: new Date().toISOString(),
  },
  {
    id: 'chat-0002',
    text: 'You can ask me about your order status, delivery time, or any issues.',
    sender: 'bot',
    timestamp: new Date().toISOString(),
  },
];

export const STATUS_COLORS = {
  pending: COLORS.warning,
  inTransit: COLORS.primary,
  delivered: COLORS.success,
};
