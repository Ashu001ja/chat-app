import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

const CHATS = [
  {
    id: '1',
    name: 'Sarah Reynolds',
    initials: 'SR',
    preview: 'Are you coming tonight?',
    time: 'now',
    unread: 3,
  },
  {
    id: '2',
    name: 'Marcus Johnson',
    initials: 'MJ',
    preview: 'Sent the project files 📎',
    time: '2m',
    unread: 1,
  },
  {
    id: '3',
    name: 'Lisa Park',
    initials: 'LP',
    preview: 'Thanks for your help 😊',
    time: '14m',
    unread: 0,
  },
  {
    id: '4',
    name: 'David Kim',
    initials: 'DK',
    preview: "Let's reschedule the meeting",
    time: '1h',
    unread: 2,
  },
  {
    id: '5',
    name: 'Priya Sharma',
    initials: 'PS',
    preview: 'Designs look amazing!',
    time: '3h',
    unread: 0,
  },
];

const COLORS = ['#7B5CE5', '#FF6B6B', '#4ECDC4', '#FFD166', '#2EC4B6'];

/* ---------------- CHAT ITEM ---------------- */

function ChatItem({ item, navigation }) {
  return (
    <TouchableOpacity
      style={styles.chatItem}
      onPress={() => navigation.navigate('Chat', { user: item })}
    >
      <View
        style={[
          styles.avatar,
          { backgroundColor: COLORS[item.id % COLORS.length] },
        ]}
      >
        <Text style={styles.avatarText}>{item.initials}</Text>
      </View>

      <View style={{ flex: 1 }}>
        <View style={styles.chatTop}>
          <Text style={styles.chatName}>{item.name}</Text>
          <Text style={styles.time}>{item.time}</Text>
        </View>

        <View style={styles.chatBottom}>
          <Text style={styles.preview} numberOfLines={1}>
            {item.preview}
          </Text>

          {item.unread > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{item.unread}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

/* ---------------- HOME SCREEN ---------------- */

export default function HomeScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState('chats');

  const filtered = CHATS.filter(
    c =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.preview.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <SafeAreaView style={styles.container}>
      {tab === 'chats' ? (
        <>
          {/* HEADER */}
          <View style={styles.header}>
            <Text style={styles.heading}>Messages</Text>
          </View>

          {/* SEARCH */}
          <View style={styles.searchWrap}>
            <TextInput
              style={styles.search}
              placeholder="Search..."
              placeholderTextColor="#666"
              value={query}
              onChangeText={setQuery}
            />
          </View>

          {/* CHAT LIST */}
          <FlatList
            data={filtered}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <ChatItem item={item} navigation={navigation} />
            )}
            contentContainerStyle={{ paddingBottom: 120 }}
          />
        </>
      ) : (
        /* PROFILE TAB */

        <View style={styles.profile}>
          <View style={styles.profileAvatar}>
            <Text style={{ color: 'white', fontSize: 28 }}>A</Text>
          </View>

          <Text style={styles.profileName}>Alex Morgan</Text>
          <Text style={styles.profileEmail}>alex@email.com</Text>

          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* BOTTOM NAVIGATION */}

      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.tab} onPress={() => setTab('chats')}>
          <Text style={[styles.tabText, tab === 'chats' && styles.activeTab]}>
            Chats
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tab} onPress={() => setTab('profile')}>
          <Text style={[styles.tabText, tab === 'profile' && styles.activeTab]}>
            Profile
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F14',
  },

  header: {
    padding: 20,
  },

  heading: {
    color: '#F0EEF8',
    fontSize: 26,
    fontWeight: '700',
  },

  searchWrap: {
    paddingHorizontal: 20,
    marginBottom: 10,
  },

  search: {
    backgroundColor: '#1A1A24',
    height: 40,
    borderRadius: 10,
    paddingHorizontal: 12,
    color: 'white',
  },

  chatItem: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  avatarText: {
    color: 'white',
    fontWeight: '700',
  },

  chatTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  chatName: {
    color: 'white',
    fontWeight: '600',
    fontSize: 15,
  },

  time: {
    color: '#777',
    fontSize: 12,
  },

  chatBottom: {
    flexDirection: 'row',
    marginTop: 4,
    alignItems: 'center',
  },

  preview: {
    color: '#999',
    flex: 1,
  },

  badge: {
    backgroundColor: '#7B5CE5',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 10,
  },

  badgeText: {
    color: 'white',
    fontSize: 11,
    fontWeight: '600',
  },

  bottomNav: {
    position: 'absolute',
    bottom: 0,
    flexDirection: 'row',
    width: '100%',
    backgroundColor: '#14141B',
    borderTopWidth: 1,
    borderColor: '#1E1E28',
  },

  tab: {
    flex: 1,
    padding: 16,
    alignItems: 'center',
  },

  tabText: {
    color: '#666',
    fontSize: 14,
  },

  activeTab: {
    color: '#7B5CE5',
    fontWeight: '600',
  },

  profile: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  profileAvatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#7B5CE5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },

  profileName: {
    color: 'white',
    fontSize: 20,
    fontWeight: '600',
  },

  profileEmail: {
    color: '#777',
    marginBottom: 20,
  },

  button: {
    backgroundColor: '#7B5CE5',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },

  buttonText: {
    color: 'white',
    fontWeight: '600',
  },
});
