import React, { useState } from "react";
import {

View,
Text,
StyleSheet,
Image,
TouchableOpacity,
Switch,
TextInput,
Alert,
ScrollView,
Pressable,
KeyboardAvoidingView,
Platform,
Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
/**
 * Setting screen - clean and simple React Native UI
 * Put this file at: /c:/Users/Sanni/TheBirdThunder/thebluebirdtinder/app/(manager)/setting.js
 *
 * This is a standalone component with minimal dependencies (only react & react-native).
 * Replace placeholder handlers with real navigation / API calls as needed.
 */

export default function SettingScreen() {
// sample user state (replace with your auth/user store)
const [user] = useState({
    name: "Sanni Blue",
    email: "sanni@example.com",
    avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
});

// settings state
const [isPrivate, setIsPrivate] = useState(false);
const [showActivity, setShowActivity] = useState(true);

// feedback modal
const [feedbackModalVisible, setFeedbackModalVisible] = useState(false);
const [feedbackText, setFeedbackText] = useState("");

function handleEditProfile() {
    Alert.alert("Edit Profile", "Navigate to edit profile screen.");
}

function handleItemPress(title) {
    Alert.alert(title, `Open ${title} screen or modal.`);
}

function handleSendFeedback() {
    // TODO: Hook this up to your feedback API
    if (!feedbackText.trim()) {
        Alert.alert("Feedback", "Please enter feedback before sending.");
        return;
    }
    setFeedbackModalVisible(false);
    setFeedbackText("");
    Alert.alert("Thanks!", "Your feedback has been sent.");
}

function handleLogout() {
    Alert.alert("Logout", "Are you sure you want to logout?", [
        { text: "Cancel", style: "cancel" },
        {
            text: "Logout",
            style: "destructive",
            onPress: () => {
                // TODO: perform logout (clear tokens, navigate to auth)
                Alert.alert("Logged out", "You have been logged out.");
            },
        },
    ]);
}

return (
    <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.select({ ios: "padding", android: undefined })}
        >
            <ScrollView
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.header}>
                    <View style={styles.profileRow}>
                        <Image source={{ uri: user.avatar }} style={styles.avatar} />
                        <View style={styles.profileText}>
                            <Text style={styles.name}>{user.name}</Text>
                            <Text style={styles.email}>{user.email}</Text>
                        </View>
                        <TouchableOpacity
                            style={styles.editButton}
                            onPress={handleEditProfile}
                            accessibilityLabel="Edit profile"
                        >
                            <Text style={styles.editText}>Edit</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Account</Text>
                    <Pressable style={styles.row} onPress={() => handleItemPress("Profile")}>
                        <Text style={styles.rowLabel}>Profile</Text>
                        <Text style={styles.rowHint}>View & edit</Text>
                    </Pressable>

                    <Pressable style={styles.row} onPress={() => handleItemPress("Settings")}>
                        <Text style={styles.rowLabel}>Settings</Text>
                        <Text style={styles.rowHint}>General preferences</Text>
                    </Pressable>

                    <View style={styles.row}>
                        <View>
                            <Text style={styles.rowLabel}>Private account</Text>
                            <Text style={styles.rowHint}>Only approved users can follow</Text>
                        </View>
                        <Switch
                            value={isPrivate}
                            onValueChange={setIsPrivate}
                            trackColor={{ true: "#4a90e2", false: "#d1d5db" }}
                            thumbColor={isPrivate ? "#fff" : "#fff"}
                        />
                    </View>

                    <View style={styles.row}>
                        <View>
                            <Text style={styles.rowLabel}>Show activity status</Text>
                            <Text style={styles.rowHint}>Allow others to see when you're active</Text>
                        </View>
                        <Switch
                            value={showActivity}
                            onValueChange={setShowActivity}
                            trackColor={{ true: "#4a90e2", false: "#d1d5db" }}
                            thumbColor={showActivity ? "#fff" : "#fff"}
                        />
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Support</Text>
                    <Pressable style={styles.row} onPress={() => handleItemPress("Privacy")}>
                        <Text style={styles.rowLabel}>Privacy</Text>
                        <Text style={styles.rowHint}>Data & permissions</Text>
                    </Pressable>

                    <Pressable style={styles.row} onPress={() => handleItemPress("Help Center")}>
                        <Text style={styles.rowLabel}>Help</Text>
                        <Text style={styles.rowHint}>FAQ & tips</Text>
                    </Pressable>

                    <Pressable
                        style={styles.row}
                        onPress={() => setFeedbackModalVisible(true)}
                    >
                        <Text style={styles.rowLabel}>Feedback</Text>
                        <Text style={styles.rowHint}>Send us a message</Text>
                    </Pressable>
                </View>

                <View style={styles.footer}>
                    <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                        <Text style={styles.logoutText}>Log out</Text>
                    </TouchableOpacity>
                    <Text style={styles.version}>App version 1.0.0</Text>
                </View>
            </ScrollView>

            {/* Feedback Modal */}
            <Modal
                visible={feedbackModalVisible}
                animationType="slide"
                transparent
                onRequestClose={() => setFeedbackModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Send Feedback</Text>
                        <TextInput
                            style={styles.textArea}
                            placeholder="Tell us what's on your mind..."
                            multiline
                            value={feedbackText}
                            onChangeText={setFeedbackText}
                            textAlignVertical="top"
                        />
                        <View style={styles.modalRow}>
                            <TouchableOpacity
                                style={[styles.modalButton, styles.modalCancel]}
                                onPress={() => {
                                    setFeedbackModalVisible(false);
                                    setFeedbackText("");
                                }}
                            >
                                <Text style={styles.modalCancelText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.modalButton, styles.modalSend]}
                                onPress={handleSendFeedback}
                            >
                                <Text style={styles.modalSendText}>Send</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </KeyboardAvoidingView>
    </SafeAreaView>
);
}

const styles = StyleSheet.create({
safe: { flex: 1, backgroundColor: "#f7f8fb" },
container: {
    padding: 20,
    paddingBottom: 40,
},
header: {
    marginBottom: 12,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 2,
},
profileRow: {
    flexDirection: "row",
    alignItems: "center",
},
avatar: {
    width: 72,
    height: 72,
    borderRadius: 18,
    marginRight: 14,
    backgroundColor: "#e6e9ef",
},
profileText: {
    flex: 1,
},
name: {
    fontSize: 18,
    fontWeight: "600",
    color: "#0f172a",
    marginBottom: 2,
},
email: {
    color: "#64748b",
    fontSize: 13,
},
editButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: "#eef2ff",
    borderRadius: 8,
},
editText: {
    color: "#4f46e5",
    fontWeight: "600",
},

section: {
    marginTop: 14,
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingVertical: 6,
    paddingHorizontal: 6,
    shadowColor: "#000",
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 1,
},
sectionTitle: {
    fontSize: 13,
    color: "#64748b",
    marginVertical: 8,
    marginLeft: 8,
    fontWeight: "600",
},
row: {
    flexDirection: "row",
    paddingVertical: 14,
    paddingHorizontal: 12,
    alignItems: "center",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "#f1f5f9",
},
rowLabel: {
    fontSize: 16,
    color: "#0f172a",
    fontWeight: "500",
},
rowHint: {
    color: "#94a3b8",
    fontSize: 13,
},

footer: {
    marginTop: 18,
    alignItems: "center",
},
logoutButton: {
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 30,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#f1f5f9",
},
logoutText: {
    color: "#ef4444",
    fontWeight: "700",
    fontSize: 16,
},
version: {
    color: "#94a3b8",
    marginTop: 10,
    fontSize: 12,
},

// modal
modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(2,6,23,0.5)",
    justifyContent: "center",
    padding: 20,
},
modalContent: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
},
modalTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 8,
    color: "#0f172a",
},
textArea: {
    minHeight: 110,
    borderWidth: 1,
    borderColor: "#e6edf3",
    borderRadius: 8,
    padding: 10,
    backgroundColor: "#fbfdff",
    marginBottom: 12,
},
modalRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 8,
},
modalButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    minWidth: 84,
    alignItems: "center",
},
modalCancel: {
    backgroundColor: "#f1f5f9",
},
modalSend: {
    backgroundColor: "#4f46e5",
},
modalCancelText: {
    color: "#0f172a",
    fontWeight: "600",
},
modalSendText: {
    color: "#fff",
    fontWeight: "700",
},
});