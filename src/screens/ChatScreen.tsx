import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import ChatBubble from "../components/ChatBubble";
import TypingIndicator from "../components/TypingIndicator";
import { COLORS, FONT_SIZE, RADIUS, SPACING } from "../constants/theme";
import { useChat } from "../hooks/useChat";

export default function ChatScreen(): React.JSX.Element {
  const scrollViewRef = useRef<ScrollView | null>(null);
  const insets = useSafeAreaInsets();
  const { messages, isBotTyping, sendMessage } = useChat();
  const [input, setInput] = useState<string>("");
  const canSend = input.trim().length > 0;

  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [messages, isBotTyping]);

  const handleSend = async (): Promise<void> => {
    try {
      if (!canSend) return;
      const nextMessage = input;
      setInput("");
      await sendMessage(nextMessage);
    } catch (error) {
      console.warn("Chat send failed", error);
    }
  };

  return (
    // ✅ Fix 1: only apply 'padding' behavior on iOS; Android handles it via windowSoftInputMode
    <KeyboardAvoidingView
      style={styles.keyboard}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {/* ✅ Fix 2: exclude bottom from SafeAreaView — we handle it manually below */}
      <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
        <View style={styles.header}>
          <Text style={styles.title}>Delivery Support</Text>
          <View style={styles.subtitleRow}>
            <View style={styles.onlineDot} />
            <Text style={styles.subtitle}>Typically replies instantly</Text>
          </View>
        </View>

        <ScrollView
          ref={scrollViewRef}
          contentContainerStyle={[
            styles.messages,
            { paddingBottom: insets.bottom + 104 },
          ]}
        >
          {messages.map((message) => (
            <ChatBubble key={message.id} message={message} />
          ))}
          <TypingIndicator isBotTyping={isBotTyping} />
        </ScrollView>

        <View
          style={[
            styles.inputRow,
            // ✅ Fix 4: now that SafeAreaView excludes bottom, add inset here once — clean and correct
            { paddingBottom: insets.bottom + 20 },
          ]}
        >
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Type a message..."
            placeholderTextColor={COLORS.textMuted}
            multiline={false}
            style={styles.input}
          />
          <TouchableOpacity
            disabled={!canSend}
            onPress={() => void handleSend()}
            style={[styles.sendButton, !canSend && styles.sendButtonDisabled]}
          >
            <Ionicons name="send" size={18} color={COLORS.white} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboard: {
    flex: 1,
  },
  container: {
    backgroundColor: COLORS.background,
    flex: 1,
  },
  header: {
    borderBottomColor: COLORS.border,
    borderBottomWidth: 0.5,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
  },
  title: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xl,
    fontWeight: "700",
  },
  subtitleRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
  onlineDot: {
    backgroundColor: COLORS.success,
    borderRadius: RADIUS.full,
    height: SPACING.sm,
    width: SPACING.sm,
  },
  subtitle: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZE.sm,
  },
  messages: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
  },
  inputRow: {
    alignItems: "center",
    borderTopColor: COLORS.border,
    borderTopWidth: 0.5,
    flexDirection: "row",
    gap: SPACING.sm,
    padding: SPACING.md,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.full,
    color: COLORS.text,
    flex: 1,
    fontSize: FONT_SIZE.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  sendButton: {
    alignItems: "center",
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.full,
    height: 40,
    justifyContent: "center",
    width: 40,
  },
  sendButtonDisabled: {
    opacity: 0.5,
  },
});
