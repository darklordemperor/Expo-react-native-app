import { useCallback } from 'react';

import { BOT_RESPONSES } from '../services/mockData';
import { useStore } from '../store/useStore';
import type { ChatMessage } from '../types';

interface UseChatResult {
  messages: ChatMessage[];
  isBotTyping: boolean;
  sendMessage: (text: string) => Promise<void>;
}

const buildMessageId = (prefix: string): string => `${prefix}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;

export const useChat = (): UseChatResult => {
  const messages = useStore((state) => state.chatMessages);
  const addChatMessage = useStore((state) => state.addChatMessage);
  const setBotTyping = useStore((state) => state.setBotTyping);
  const isBotTyping = useStore((state) => state.isBotTyping);

  const sendMessage = useCallback(
    async (text: string): Promise<void> => {
      try {
        const trimmedText = text.trim();
        if (trimmedText.length === 0) {
          return;
        }

        const userMessage: ChatMessage = {
          id: buildMessageId('user'),
          text: trimmedText,
          sender: 'user',
          timestamp: new Date().toISOString(),
        };

        addChatMessage(userMessage);
        setBotTyping(true);

        await new Promise<void>((resolve) => {
          setTimeout(resolve, 1000);
        });

        const responseIndex = Math.floor(Math.random() * BOT_RESPONSES.length);
        const botMessage: ChatMessage = {
          id: buildMessageId('bot'),
          text: BOT_RESPONSES[responseIndex],
          sender: 'bot',
          timestamp: new Date().toISOString(),
        };

        addChatMessage(botMessage);
      } catch (error) {
        console.warn('Unable to send chat message', error);
      } finally {
        setBotTyping(false);
      }
    },
    [addChatMessage, setBotTyping],
  );

  return { messages, isBotTyping, sendMessage };
};
