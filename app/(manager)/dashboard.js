import React, { useEffect, useState } from "react";
import {
View,
Text,
StyleSheet,
Image,
FlatList,
TouchableOpacity,
Button,
Alert,
ActivityIndicator,
ScrollView,
} from "react-native";
import { Link, useRouter } from "expo-router";     

export default function Dashboard() {
    const router = useRouter();
const [loading, setLoading] = useState(false);
const [manager, setManager] = useState({
    id: "m1",
    name: "Alex Morgan",
    title: "Engineering Manager",
    avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop",
});
const [employees, setEmployees] = useState([]);

useEffect(() => {
    // Simulate fetching employees; replace with real API call.
    setLoading(true);
    const t = setTimeout(() => {
        setEmployees([
            {
                id: "e1",
                name: "Rita Hayworth",
                role: "Frontend Developer",
                avatar:
                    "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=400&h=400&fit=crop",
                status: "active",
            },
            {
                id: "e2",
                name: "John Doe",
                role: "Backend Developer",
                avatar:
                    "https://images.unsplash.com/photo-1545996124-1b1f9a25d5f9?w=400&h=400&fit=crop",
                status: "bench",
            },
            {
                id: "e3",
                name: "Priya Patel",
                role: "QA Engineer",
                avatar:
                    "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=400&h=400&fit=crop",
                status: "bench",
            },
        ]);
        setLoading(false);
    }, 700);

    return () => clearTimeout(t);
}, []);


function openEmployee(employee) {
  router.push(`/EmployeeProfile/${employee.id}`);
}

function requestEmployee(employee) {
    // Replace with real API request
    Alert.alert(
        "Request Sent",
        `A request for ${employee.name} has been sent to resource manager.`,
        [{ text: "OK" }]
    );

    // Example: optimistic UI update (mark as requested)
    setEmployees((prev) =>
        prev.map((e) => (e.id === employee.id ? { ...e, status: "requested" } : e))
    );
}

function renderEmployee({ item }) {
    const isBench = item.status === "bench";
    const isRequested = item.status === "requested";
    return (
        <TouchableOpacity style={styles.employeeRow} onPress={() => openEmployee(item)}>
            <Image source={{ uri: item.avatar }} style={styles.empAvatar} />
            <View style={styles.empInfo}>
                <Text style={styles.empName}>{item.name}</Text>
                <Text style={styles.empRole}>{item.role} • {item.status}</Text>
            </View>
            <View style={styles.actions}>
                {isBench ? (
                    <Button
                        title={isRequested ? "Requested" : "Request"}
                        onPress={() => requestEmployee(item)}
                        disabled={isRequested}
                    />
                ) : (
                    <Text style={styles.activeTag}>Active</Text>
                )}
            </View>
        </TouchableOpacity>
    );
}

if (loading) {
    return (
        <View style={styles.center}>
            <ActivityIndicator size="large" />
        </View>
    );
}

return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
        <ScrollView
            contentContainerStyle={{ paddingTop: 20, paddingHorizontal: 16, paddingBottom: 40 }}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
        >
    <View style={styles.container}>
        <View style={styles.managerCard}>
            <Image source={{ uri: manager.avatar }} style={styles.managerAvatar} />
            <View style={styles.managerInfo}>
                <Text style={styles.managerName}>{manager.name}</Text>
                <Text style={styles.managerTitle}>{manager.title}</Text>
                <Text style={styles.manageCount}>{employees.length} team members</Text>
            </View>
        </View>

        <Text style={styles.sectionTitle}>Team</Text>

        <FlatList
            data={employees}
            keyExtractor={(item) => item.id}
            renderItem={renderEmployee}
            contentContainerStyle={{ paddingBottom: 32 }}
            ListEmptyComponent={<Text style={styles.empty}>No employees found</Text>}
        />
    </View>
    </ScrollView>
    </SafeAreaView>
);
}

const styles = StyleSheet.create({
container: { flex: 1, padding: 16, backgroundColor: "#fff" },
center: { flex: 1, alignItems: "center", justifyContent: "center" },
managerCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#f5f7fb",
    marginBottom: 12,
},
managerAvatar: { width: 72, height: 72, borderRadius: 36, marginRight: 12 },
managerInfo: { flex: 1 },
managerName: { fontSize: 18, fontWeight: "700" },
managerTitle: { color: "#555", marginTop: 2 },
manageCount: { color: "#777", marginTop: 6 },

sectionTitle: { fontSize: 16, fontWeight: "600", marginVertical: 8 },

employeeRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: "#eee",
},
empAvatar: { width: 52, height: 52, borderRadius: 26, marginRight: 12 },
empInfo: { flex: 1 },
empName: { fontSize: 15, fontWeight: "600" },
empRole: { color: "#666", marginTop: 2 },
actions: { width: 110, alignItems: "flex-end" },
activeTag: {
    color: "#2a9d8f",
    fontWeight: "700",
},
empty: { textAlign: "center", color: "#777", marginTop: 20 },
});