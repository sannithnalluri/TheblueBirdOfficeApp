import { Link } from "expo-router";
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  const employee = {
    name: "John Doe",
    role: "Software Engineer",
    profileImage: "https://randomuser.me/api/portraits/men/32.jpg",
    email: "johndoe@example.com",
    phone: "+1 234 567 890",
    department: "Mobile Development",
    manager: "Sarah Connor",
    attendance: "95%",
    currentProject: "React Native App Redesign",
    team: "Team Alpha",
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          {/* Profile Header */}
          <View style={styles.profileCard}>
            <Image
              source={{ uri: employee.profileImage }}
              style={styles.profileImage}
            />
            <Text style={styles.name}>{employee.name}</Text>
            <Text style={styles.role}>{employee.role}</Text>
          </View>

          {/* Employee Details */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Employee Details</Text>
            <View style={styles.detailRow}>
              <Text style={styles.icon}>📧</Text>
              <Text style={styles.detail}>{employee.email}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.icon}>📱</Text>
              <Text style={styles.detail}>{employee.phone}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.icon}>🏢</Text>
              <Text style={styles.detail}>{employee.department}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.icon}>👩‍💼</Text>
              <Text style={styles.detail}>Manager: {employee.manager}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.icon}>🕒</Text>
              <Text style={styles.detail}>Attendance: {employee.attendance}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.icon}>📂</Text>
              <Text style={styles.detail}>{employee.currentProject}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.icon}>👥</Text>
              <Text style={styles.detail}>{employee.team}</Text>
            </View>
          </View>

          {/* Logout Button */}
          <TouchableOpacity style={styles.logoutBtn}>
            <Link href={'/login'}>
            <Text style={styles.logoutText}>Logout</Text>
            </Link>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f9fafb", // soft background
  },
  scrollContainer: {
    padding: 20,
    alignItems: "center",
  },
  profileCard: {
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    width: "100%",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  profileImage: {
    width: 110,
    height: 110,
    borderRadius: 55,
    marginBottom: 15,
  },
  name: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111",
    marginBottom: 4,
  },
  role: {
    fontSize: 16,
    color: "#666",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    width: "100%",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#222",
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  icon: {
    fontSize: 18,
    marginRight: 10,
  },
  detail: {
    fontSize: 16,
    color: "#333",
    flexShrink: 1,
  },
  logoutBtn: {
    backgroundColor: "#ef4444",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    width: "100%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
