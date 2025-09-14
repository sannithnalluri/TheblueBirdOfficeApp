import React, { useEffect, useState } from "react";
import {

View,
Text,
TouchableOpacity,
TextInput,
FlatList,
StyleSheet,
KeyboardAvoidingView,
Platform,
Modal,
ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

/*
EmployeeProfile screen (React Native)
- Expects route.params.employeeId (dynamic routing)
- Shows back button (left), employee name/id/team
- Shows assigned task list
- Bottom: assign new task box
- "View Requests" modal to view requests from the employee

Usage: with React Navigation stack:
    <Stack.Screen name="EmployeeProfile" component={EmployeeProfile} />
    navigation.navigate('EmployeeProfile', { employeeId: '123' })
*/

const mockEmployees = {
"1": {
    id: "1",
    name: "Jane Doe",
    team: "Product",
    tasks: [
        { id: "t1", title: "Write product spec", status: "In Progress" },
        { id: "t2", title: "Update roadmap", status: "Pending" },
    ],
    requests: [
        { id: "r1", type: "Time Off", text: "Requesting Aug 21-23 off" },
    ],
},
"2": {
    id: "2",
    name: "John Smith",
    team: "Engineering",
    tasks: [
        { id: "t3", title: "Fix bug #342", status: "In Review" },
        { id: "t4", title: "Refactor auth flow", status: "Pending" },
    ],
    requests: [],
},
};

export default function EmployeeProfile({ navigation, route }) {
const employeeId = route?.params?.employeeId || route?.params?.EmployeeProfile || "1"; // flexible param keys
const [employee, setEmployee] = useState(null);
const [newTaskTitle, setNewTaskTitle] = useState("");
const [requestsVisible, setRequestsVisible] = useState(false);

useEffect(() => {
    // In a real app, fetch employee by id from API
    const load = async () => {
        // Simulate fetch delay
        await new Promise((r) => setTimeout(r, 150));
        const e = mockEmployees[employeeId] || {
            id: employeeId,
            name: "Unknown",
            team: "Unknown",
            tasks: [],
            requests: [],
        };
        setEmployee({ ...e });
    };
    load();
}, [employeeId]);

const handleAssignTask = () => {
    const title = newTaskTitle.trim();
    if (!title) return;
    const newTask = {
        id: `t_${Date.now()}`,
        title,
        status: "Assigned",
    };
    setEmployee((prev) => ({ ...prev, tasks: [newTask, ...(prev?.tasks || [])] }));
    setNewTaskTitle("");
    // TODO: call API to persist assignment
};

const renderTask = ({ item }) => (
    <View style={styles.taskRow}>
        <View style={styles.taskLeft}>
            <Text style={styles.taskTitle}>{item.title}</Text>
            <Text style={styles.taskMeta}>#{item.id} • {item.status}</Text>
        </View>
    </View>
);

if (!employee) {
    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.loadingText}>Loading employee...</Text>
        </SafeAreaView>
    );
}

return (
    <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                <Text style={styles.backText}>← Back</Text>
            </TouchableOpacity>
            <View style={styles.headerRightSpace} />
        </View>

        {/* Employee Info */}
        <View style={styles.infoCard}>
            <Text style={styles.empName}>{employee.name}</Text>
            <Text style={styles.empMeta}>ID: {employee.id} • Team: {employee.team}</Text>
        </View>

        {/* View Requests Button */}
        <View style={styles.requestsRow}>
            <TouchableOpacity style={styles.requestsButton} onPress={() => setRequestsVisible(true)}>
                <Text style={styles.requestsButtonText}>View Requests ({employee.requests.length})</Text>
            </TouchableOpacity>
        </View>

        {/* Task List */}
        <View style={styles.listWrap}>
            <Text style={styles.sectionTitle}>Assigned Tasks</Text>
            {employee.tasks && employee.tasks.length > 0 ? (
                <FlatList
                    data={employee.tasks}
                    keyExtractor={(item) => item.id}
                    renderItem={renderTask}
                    contentContainerStyle={{ paddingBottom: 20 }}
                    showsVerticalScrollIndicator={false}
                />
            ) : (
                <Text style={styles.emptyText}>No tasks assigned</Text>
            )}
        </View>

        {/* Assign new task - anchored bottom */}
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={90}
        >
            <View style={styles.assignBox}>
                <TextInput
                    value={newTaskTitle}
                    onChangeText={setNewTaskTitle}
                    placeholder="Assign new task to employee..."
                    style={styles.input}
                    returnKeyType="done"
                    onSubmitEditing={handleAssignTask}
                />
                <TouchableOpacity style={styles.assignButton} onPress={handleAssignTask}>
                    <Text style={styles.assignButtonText}>Assign</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>

        {/* Requests Modal */}
        <Modal visible={requestsVisible} animationType="slide" onRequestClose={() => setRequestsVisible(false)}>
            <SafeAreaView style={styles.modalContainer}>
                <View style={styles.modalHeader}>
                    <TouchableOpacity onPress={() => setRequestsVisible(false)}>
                        <Text style={styles.backText}>← Close</Text>
                    </TouchableOpacity>
                    <Text style={styles.modalTitle}>Requests from {employee.name}</Text>
                    <View style={{ width: 48 }} />
                </View>

                <ScrollView contentContainerStyle={styles.requestsList}>
                    {employee.requests && employee.requests.length > 0 ? (
                        employee.requests.map((r) => (
                            <View key={r.id} style={styles.requestCard}>
                                <Text style={styles.requestType}>{r.type}</Text>
                                <Text style={styles.requestText}>{r.text}</Text>
                            </View>
                        ))
                    ) : (
                        <Text style={styles.emptyText}>No requests</Text>
                    )}
                </ScrollView>
            </SafeAreaView>
        </Modal>
    </SafeAreaView>
);
}

const styles = StyleSheet.create({
container: { flex: 1, backgroundColor: "#F7FAFC" },
header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 6,
},
backButton: { padding: 8 },
backText: { fontSize: 16, color: "#1F2937" },
headerRightSpace: { flex: 1 },
infoCard: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
    marginHorizontal: 12,
    borderRadius: 8,
    elevation: 1,
    marginBottom: 10,
},
empName: { fontSize: 20, fontWeight: "700", color: "#111827" },
empMeta: { fontSize: 13, color: "#6B7280", marginTop: 4 },

requestsRow: {
    paddingHorizontal: 12,
    marginBottom: 8,
},
requestsButton: {
    alignSelf: "flex-start",
    backgroundColor: "#EFF6FF",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
},
requestsButtonText: { color: "#1E40AF", fontWeight: "600" },

listWrap: { flex: 1, paddingHorizontal: 12, marginTop: 6 },
sectionTitle: { fontSize: 16, fontWeight: "700", marginBottom: 8, color: "#111827" },
taskRow: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    elevation: 1,
},
taskLeft: {},
taskTitle: { fontSize: 15, fontWeight: "600", color: "#0F172A" },
taskMeta: { fontSize: 12, color: "#6B7280", marginTop: 4 },

emptyText: { color: "#9CA3AF", padding: 12 },

assignBox: {
    flexDirection: "row",
    padding: 12,
    borderTopWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#fff",
    alignItems: "center",
},
input: {
    flex: 1,
    height: 44,
    borderRadius: 8,
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 12,
    marginRight: 8,
},
assignButton: {
    backgroundColor: "#0f172a",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
},
assignButtonText: { color: "#fff", fontWeight: "600" },

modalContainer: { flex: 1, backgroundColor: "#fff" },
modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: "#E5E7EB",
},
modalTitle: { fontSize: 16, fontWeight: "700" },
requestsList: { padding: 12 },
requestCard: {
    backgroundColor: "#F8FAFC",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
},
requestType: { fontWeight: "700", color: "#0F172A" },
requestText: { color: "#374151", marginTop: 6 },
loadingText: { padding: 20, textAlign: "center", color: "#6B7280" },
});