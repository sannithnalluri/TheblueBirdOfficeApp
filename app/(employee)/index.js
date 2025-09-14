import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Modal,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from "expo-router"

// --- MOCK DATA ---
const userProfile = {
  name: 'Alex Martin',
  employeeId: 'EMP-407',
  profileImage: "https://randomuser.me/api/portraits/men/32.jpg",
};

const taskPerformance = {
  completed: 28,
  pending: 5,
  overdue: 2,
};

const assignedTasks = [
  { id: '1', title: 'Finalize Q3 sales report', status: 'In Progress' },
  { id: '2', title: 'Update client contact database', status: 'Pending' },
  { id: '3', title: 'Prepare for Friday team meeting', status: 'Completed' },
  { id: '4', title: 'Onboarding documentation for new hire', status: 'In Progress' },
  { id: '5', title: 'Review marketing campaign proofs', status: 'Overdue' },
];

const managers = [
  {
    id: 'mgr1',
    name: 'Sarah Chen',
    title: 'Director of Engineering',
    team: 'Core Platform',
    email: 'sarah.chen@example.com',
    phone: '555-123-4567',
    avatar: 'https://placehold.co/100x100/D4F3E2/4A5568?text=SC',
  },
  {
    id: 'mgr2',
    name: 'David Lee',
    title: 'Product Lead',
    team: 'Mobile Innovations',
    email: 'david.lee@example.com',
    phone: '555-987-6543',
    avatar: 'https://placehold.co/100x100/E2D4F3/4A5568?text=DL',
  },
  {
    id: 'mgr3',
    name: 'Maria Garcia',
    title: 'UX/UI Head',
    team: 'Design Systems',
    email: 'maria.garcia@example.com',
    phone: '555-555-1212',
    avatar: 'https://placehold.co/100x100/F3E2D4/4A5568?text=MG',
  },
  {
    id: 'mgr4',
    name: 'James Brown',
    title: 'QA Manager',
    team: 'Quality Assurance',
    email: 'james.brown@example.com',
    phone: '555-867-5309',
    avatar: 'https://placehold.co/100x100/D4E2F3/4A5568?text=JB',
  },
];


// --- SVG ICONS (As React Native components, you might need react-native-svg) ---
// For simplicity, using text placeholders. In a real app, use a library like react-native-svg
const BellIcon = () => <Text style={styles.iconPlaceholder}>🔔</Text>;
const LogoutIcon = () => <Text style={styles.iconPlaceholder}>🚪</Text>;


// --- Reusable Components ---
const SectionHeader = ({ title }) => (
  <Text style={styles.sectionHeader}>{title}</Text>
);

const TaskPerformanceCard = ({ performance }) => {
  const totalTasks = performance.completed + performance.pending + performance.overdue;
  const completionRate = totalTasks > 0 ? (performance.completed / totalTasks) * 100 : 0;

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Task Performance</Text>
      <View style={styles.performanceMetrics}>
        <View style={styles.metricItem}>
          <Text style={[styles.metricValue, { color: '#38A169' }]}>{performance.completed}</Text>
          <Text style={styles.metricLabel}>Completed</Text>
        </View>
        <View style={styles.metricItem}>
          <Text style={[styles.metricValue, { color: '#DD6B20' }]}>{performance.pending}</Text>
          <Text style={styles.metricLabel}>Pending</Text>
        </View>
        <View style={styles.metricItem}>
          <Text style={[styles.metricValue, { color: '#E53E3E' }]}>{performance.overdue}</Text>
          <Text style={styles.metricLabel}>Overdue</Text>
        </View>
      </View>
      <View style={styles.progressBarContainer}>
        <View style={[styles.progressBar, { width: `${completionRate}%` }]} />
      </View>
      <Text style={styles.progressLabel}>{`${completionRate.toFixed(0)}% Completion Rate`}</Text>
    </View>
  );
};

const TaskItem = ({ task }) => {
    const getStatusStyle = (status) => {
        switch(status) {
            case 'Completed': return { backgroundColor: '#C6F6D5', color: '#2F855A'};
            case 'In Progress': return { backgroundColor: '#BEE3F8', color: '#2B6CB0'};
            case 'Pending': return { backgroundColor: '#FEFCBF', color: '#B7791F'};
            case 'Overdue': return { backgroundColor: '#FED7D7', color: '#C53030'};
            default: return { backgroundColor: '#E2E8F0', color: '#4A5568'};
        }
    };
    const statusStyle = getStatusStyle(task.status);

    return (
        <View style={styles.taskItem}>
            <Text style={styles.taskTitle}>{task.title}</Text>
            <View style={[styles.statusBadge, {backgroundColor: statusStyle.backgroundColor}]}>
                <Text style={[styles.statusText, {color: statusStyle.color}]}>{task.status}</Text>
            </View>
        </View>
    );
};

const ManagerDetailModal = ({ manager, visible, onClose }) => {
  if (!manager) return null;

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
             <Text style={styles.closeButtonText}>×</Text>
          </TouchableOpacity>
          <Image source={{ uri: manager.avatar }} style={styles.modalAvatar} />
          <Text style={styles.modalManagerName}>{manager.name}</Text>
          <Text style={styles.modalManagerTitle}>{manager.title}</Text>
          <Text style={styles.modalManagerTeam}>{manager.team}</Text>
          
          <View style={styles.modalContactInfo}>
             <Text style={styles.modalInfoItem}>Email: {manager.email}</Text>
             <Text style={styles.modalInfoItem}>Phone: {manager.phone}</Text>
          </View>
        </View>
      </View>
    </Modal>
  );
};


// --- MAIN APP COMPONENT ---
export default function EmployeeDashboard() {
  const [selectedManagers, setSelectedManagers] = useState([]);
  const [viewManager, setViewManager] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleSelectManager = (manager) => {
    if (selectedManagers.find(m => m.id === manager.id)) {
      setSelectedManagers(selectedManagers.filter(m => m.id !== manager.id));
    } else if (selectedManagers.length < 3) {
      setSelectedManagers([...selectedManagers, manager]);
    } else {
      // Optional: show an alert or message that max selection is reached
      console.log("Maximum 3 managers can be selected.");
    }
  };

  const handleViewManagerDetails = (manager) => {
    setViewManager(manager);
    setIsModalVisible(true);
  };

  const router = useRouter();
  
  return (
    <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />
        <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
            {/* --- Header --- */}
            <View style={styles.header}>
              <TouchableOpacity onPress={() => { router.push("/(employee)/profile") }} activeOpacity={0.7}>
                <View style={styles.userInfo}>
                    <Image source={{ uri: userProfile.profileImage }} style={styles.profileImage} />
                    <View>
                        <Text style={styles.userName}>{userProfile.name}</Text>
                        <Text style={styles.employeeId}>{userProfile.employeeId}</Text>
                    </View>
                </View>

              </TouchableOpacity>
                
                <View style={styles.headerIcons}>
                    <TouchableOpacity onPress={() => { router.push('/notifications') }} style={{ marginLeft: 16 }}>
                        <BellIcon />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={()=>{ router.replace('(auth)/login')}} style={{ marginLeft: 16 }} >
                        <LogoutIcon />
                    </TouchableOpacity>
                </View>
            </View>

            {/* --- Task Performance --- */}
            <SectionHeader title="Your Performance" />
            <TaskPerformanceCard performance={taskPerformance} />

            {/* --- Assigned Tasks --- */}
            <SectionHeader title="Assigned Tasks" />
            {assignedTasks.map(task => <TaskItem key={task.id} task={task} />)}

            {/* --- Select Managers --- */}
            <SectionHeader title="Connect with Managers" />
            <Text style={styles.subHeader}>You can select up to 3 managers.</Text>
            {managers.map(manager => {
                const isSelected = selectedManagers.some(m => m.id === manager.id);
                return (
                    <TouchableOpacity key={manager.id} onPress={() => handleSelectManager(manager)} activeOpacity={0.7}>
                        <View style={[styles.managerCard, isSelected && styles.managerCardSelected]}>
                            <Image source={{ uri: manager.avatar }} style={styles.managerAvatar} />
                            <View style={styles.managerInfo}>
                                <Text style={styles.managerName}>{manager.name}</Text>
                                <Text style={styles.managerTitle}>{manager.title}</Text>
                            </View>
                            <View style={styles.managerActions}>
                                <TouchableOpacity onPress={() => handleViewManagerDetails(manager)}>
                                    <Text style={styles.viewDetailsText}>Details</Text>
                                </TouchableOpacity>
                                <View style={styles.checkbox}>
                                    {isSelected && <View style={styles.checkboxSelected} />}
                                </View>
                            </View>
                        </View>
                    </TouchableOpacity>
                );
            })}

        </ScrollView>
        {/* --- Request Button --- */}
        <View style={styles.requestButtonContainer}>
            <TouchableOpacity style={[styles.requestButton, selectedManagers.length === 0 && styles.disabledButton]} disabled={selectedManagers.length === 0}>
                <Text style={styles.requestButtonText}>
                    Request to {selectedManagers.length} Manager{selectedManagers.length !== 1 ? 's' : ''}
                </Text>
            </TouchableOpacity>
        </View>

        {/* --- Manager Detail Modal --- */}
        <ManagerDetailModal 
            manager={viewManager}
            visible={isModalVisible}
            onClose={() => setIsModalVisible(false)}
        />
    </SafeAreaView>
  );
}


// --- STYLESHEET ---
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  container: {
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  userName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
  },
  employeeId: {
    fontSize: 14,
    color: '#64748b',
  },
  headerIcons: {
    flexDirection: 'row',
  },
  iconPlaceholder: {
    fontSize: 24,
  },
  sectionHeader: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
    marginTop: 24,
    marginBottom: 8,
  },
  subHeader: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#334155',
  },
  performanceMetrics: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
  },
  metricItem: {
    alignItems: 'center',
  },
  metricValue: {
    fontSize: 24,
    fontWeight: '700',
  },
  metricLabel: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: '#e2e8f0',
    borderRadius: 4,
    marginTop: 20,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#48bb78',
    borderRadius: 4,
  },
  progressLabel: {
    textAlign: 'right',
    fontSize: 12,
    color: '#4a5568',
    marginTop: 4,
  },
  taskItem: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  taskTitle: {
    fontSize: 15,
    color: '#334155',
    flex: 1,
    marginRight: 8,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  managerCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  managerCardSelected: {
    borderColor: '#3b82f6',
    backgroundColor: '#eff6ff',
  },
  managerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  managerInfo: {
    flex: 1,
  },
  managerName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
  },
  managerTitle: {
    fontSize: 14,
    color: '#64748b',
  },
  managerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewDetailsText: {
    color: '#3b82f6',
    fontWeight: '600',
    marginRight: 16,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#94a3b8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#3b82f6',
  },
  requestButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: '#f8fafc',
    borderTopWidth: 1,
    borderColor: '#e2e8f0',
  },
  requestButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#94a3b8',
  },
  requestButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  // Modal Styles
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    width: '90%',
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 15,
  },
  closeButtonText: {
    fontSize: 30,
    color: '#9ca3af',
  },
  modalAvatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 15,
  },
  modalManagerName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
  },
  modalManagerTitle: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 4,
  },
  modalManagerTeam: {
    fontSize: 14,
    color: '#6b7280',
    fontStyle: 'italic',
    marginBottom: 20,
  },
  modalContactInfo: {
    alignSelf: 'flex-start',
    marginTop: 10,
    width: '100%',
  },
  modalInfoItem: {
    fontSize: 16,
    color: '#374151',
    marginBottom: 8,
  },
});


