import React, { useState, useRef } from "react";
import {
  View,
  TextInput,
  FlatList,
  Text,
  StyleSheet,
  TouchableOpacity,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import axios from "axios";

export default function ChatScreen() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const flatListRef = useRef();

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = { role: "user", text: message };

    setMessages((prev) => [...prev, userMessage]);

    Keyboard.dismiss(); // hide keyboard

    try {
      const res = await axios.post("http://192.168.0.175:5000/chat", {
        message,
      });

      const aiMessage = { role: "ai", text: res.data.answer };

      setMessages((prev) => [...prev, aiMessage]);

      setMessage("");
    } catch (err) {
      console.log(err);
    }
  };

  const renderMessage = ({ item }) => {
    const isUser = item.role === "user";

    return (
      <View
        style={[
          styles.messageBubble,
          isUser ? styles.userBubble : styles.aiBubble,
        ]}
      >
        <Text
          style={
            isUser ? { fontSize: 15, color: "#ececec" } : styles.messageText
          }
        >
          {item.text}
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(_, index) => index.toString()}
          renderItem={renderMessage}
          contentContainerStyle={{ paddingBottom: 20, paddingHorizontal: 15 }}
          onContentSizeChange={() =>
            flatListRef.current?.scrollToEnd({ animated: true })
          }
        />

        <View style={styles.inputContainer}>
          <TextInput
            value={message}
            onChangeText={setMessage}
            placeholder="Ask something..."
            style={styles.input}
            returnKeyType="send"
            onSubmitEditing={sendMessage}
          />

          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <Text style={styles.sendText}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F6FA",
  },

  messageBubble: {
    maxWidth: "75%",
    padding: 12,
    borderRadius: 14,
    marginVertical: 6,
  },

  userBubble: {
    alignSelf: "flex-end",
    backgroundColor: "#4F46E5",
  },

  aiBubble: {
    alignSelf: "flex-start",
    backgroundColor: "#E5E7EB",
  },

  messageText: {
    fontSize: 15,
    color: "#111",
  },

  inputContainer: {
    flexDirection: "row",
    padding: 10,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderColor: "#eee",
  },

  input: {
    flex: 1,
    backgroundColor: "#F1F1F1",
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 15,
  },

  sendButton: {
    marginLeft: 10,
    backgroundColor: "#4F46E5",
    paddingHorizontal: 18,
    justifyContent: "center",
    borderRadius: 20,
  },

  sendText: {
    color: "#fff",
    fontWeight: "600",
  },
});
