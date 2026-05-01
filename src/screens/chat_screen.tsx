import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

const INITIAL_MESSAGES = [
  { id: '1', text: 'Hey! How are you?', sender: 'other' },
  { id: '2', text: "I'm good! What about you?", sender: 'me' },
  { id: '3', text: 'Doing great. Are we meeting today?', sender: 'other' },
  { id: '4', text: 'Yes, around 6 PM.', sender: 'me' },
];

function MessageBubble({ item }) {
  const isMe = item.sender === 'me';

  return (
    <View style={[styles.messageRow, isMe ? styles.myRow : styles.otherRow]}>
      <View
        style={[styles.bubble, isMe ? styles.myBubble : styles.otherBubble]}
      >
        <Text style={styles.messageText}>{item.text}</Text>
      </View>
    </View>
  );
}

export default function ChatScreen({ route }) {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [text, setText] = useState('');

  const sendMessage = () => {
    if (!text.trim()) return;

    const newMsg = {
      id: Date.now().toString(),
      text: text,
      sender: 'me',
    };

    setMessages([...messages, newMsg]);
    setText('');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}

      <View style={styles.header}>
        <Text style={styles.headerName}>Sarah Reynolds</Text>
      </View>

      {/* MESSAGE LIST */}

      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <MessageBubble item={item} />}
        contentContainerStyle={{ padding: 16 }}
      />

      {/* INPUT */}

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}>
        <View style={styles.inputContainer}>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Message..."
            placeholderTextColor="#666"
            style={styles.input}
          />

          <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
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
    backgroundColor: '#0F0F14',
  },

  header: {
    padding: 18,
    borderBottomWidth: 1,
    borderColor: '#1E1E28',
  },

  headerName: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },

  messageRow: {
    marginBottom: 10,
  },

  myRow: {
    alignItems: 'flex-end',
  },

  otherRow: {
    alignItems: 'flex-start',
  },

  bubble: {
    maxWidth: '75%',
    padding: 12,
    borderRadius: 14,
  },

  myBubble: {
    backgroundColor: '#7B5CE5',
  },

  otherBubble: {
    backgroundColor: '#1A1A24',
  },

  messageText: {
    color: 'white',
    fontSize: 14,
  },

  inputContainer: {
    flexDirection: 'row',
    padding: 12,
    borderTopWidth: 1,
    borderColor: '#1E1E28',
    backgroundColor: '#0F0F14',
  },

  input: {
    flex: 1,
    backgroundColor: '#1A1A24',
    borderRadius: 10,
    paddingHorizontal: 12,
    color: 'white',
    height: 42,
  },

  sendBtn: {
    marginLeft: 10,
    backgroundColor: '#7B5CE5',
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 10,
  },

  sendText: {
    color: 'white',
    fontWeight: '600',
  },
});
