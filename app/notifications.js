import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Sample data
const notifications = [
  {
    id: "1",
    message: "Your leave request has been approved ✅",
    time: "2 mins ago",
  },
  {
    id: "2",
    message: "New project assigned: React Native App Redesign 🚀",
    time: "1 hour ago",
  },
  {
    id: "3",
    message: "Team meeting scheduled for tomorrow 📅",
    time: "Yesterday",
  },
  {
    id: "4",
    message: "Attendance updated: 95% this month 🕒",
    time: "2 days ago",
  },
];

export default function NotificationsScreen() {
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.message}>{item.message}</Text>
      <Text style={styles.timestamp}>{item.time}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <Text style={styles.header}>Notifications</Text>
      <FlatList
        data={notifications}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f9fafb",
    paddingHorizontal: 16,
  },
  header: {
    fontSize: 22,
    fontWeight: "700",
    marginVertical: 16,
    textAlign: "center",
    color: "#111",
  },
  list: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  message: {
    fontSize: 16,
    color: "#333",
    marginBottom: 6,
  },
  timestamp: {
    fontSize: 13,
    color: "#888",
    textAlign: "right",
  },
});
