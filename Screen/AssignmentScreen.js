// Screen/AssignmentScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

// Données fictives (mêmes esprits que les autres écrans)
const MOCK_CONTAINERS = [
  { id: 'C-001', location: 'Casablanca' },
  { id: 'C-002', location: 'Tanger' },
  { id: 'C-003', location: 'Rabat' },
  { id: 'C-004', location: 'Agadir' },
];

const MOCK_DRIVERS = [
  { id: 'D-001', name: 'Ali' },
  { id: 'D-002', name: 'Youssef' },
  { id: 'D-003', name: 'Fatima' },
  { id: 'D-004', name: 'Sara' },
];

export default function AssignmentScreen() {
  const [selectedContainerId, setSelectedContainerId] = useState(null);
  const [selectedDriverId, setSelectedDriverId] = useState(null);
  const [assignments, setAssignments] = useState([]);

  const onAssign = () => {
    if (!selectedContainerId || !selectedDriverId) return;

    const container = MOCK_CONTAINERS.find(c => c.id === selectedContainerId);
    const driver = MOCK_DRIVERS.find(d => d.id === selectedDriverId);

    const newAssignment = {
      id: `${selectedContainerId}-${selectedDriverId}-${Date.now()}`,
      containerId: container.id,
      containerLocation: container.location,
      driverId: driver.id,
      driverName: driver.name,
      date: new Date().toLocaleString(),
    };

    setAssignments(prev => [newAssignment, ...prev]);
  };

  const isAssignDisabled = !selectedContainerId || !selectedDriverId;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 20 }}>
      <Text style={styles.title}>Affectation conteneur ↔ chauffeur</Text>
      <Text style={styles.subtitle}>
        Sélectionnez un conteneur et un chauffeur, puis validez l’affectation.
      </Text>

      {/* Sélection conteneur */}
      <Text style={styles.sectionTitle}>1. Choisir un conteneur</Text>
      <View style={styles.listContainer}>
        {MOCK_CONTAINERS.map(container => {
          const isSelected = container.id === selectedContainerId;
          return (
            <TouchableOpacity
              key={container.id}
              style={[styles.item, isSelected && styles.itemSelected]}
              onPress={() => setSelectedContainerId(container.id)}
            >
              <Ionicons
                name="cube-outline"
                size={22}
                color={isSelected ? '#fff' : '#007AFF'}
              />
              <View style={styles.itemInfo}>
                <Text style={[styles.itemTitle, isSelected && styles.itemTitleSelected]}>
                  {container.id}
                </Text>
                <Text style={[styles.itemText, isSelected && styles.itemTextSelected]}>
                  Localisation : {container.location}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Sélection chauffeur */}
      <Text style={styles.sectionTitle}>2. Choisir un chauffeur</Text>
      <View style={styles.listContainer}>
        {MOCK_DRIVERS.map(driver => {
          const isSelected = driver.id === selectedDriverId;
          return (
            <TouchableOpacity
              key={driver.id}
              style={[styles.item, isSelected && styles.itemSelectedDriver]}
              onPress={() => setSelectedDriverId(driver.id)}
            >
              <Ionicons
                name="person-circle-outline"
                size={24}
                color={isSelected ? '#fff' : '#2ecc71'}
              />
              <View style={styles.itemInfo}>
                <Text style={[styles.itemTitle, isSelected && styles.itemTitleSelectedDriver]}>
                  {driver.name}
                </Text>
                <Text style={[styles.itemText, isSelected && styles.itemTextSelectedDriver]}>
                  ID : {driver.id}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Bouton d'affectation */}
      <TouchableOpacity
        style={[styles.assignButton, isAssignDisabled && styles.assignButtonDisabled]}
        onPress={onAssign}
        disabled={isAssignDisabled}
      >
        <Ionicons name="swap-horizontal-outline" size={20} color="#fff" />
        <Text style={styles.assignButtonText}>Assigner le conteneur au chauffeur</Text>
      </TouchableOpacity>

      {/* Historique des affectations */}
      <Text style={styles.sectionTitle}>3. Historique des affectations</Text>
      {assignments.length === 0 ? (
        <Text style={styles.emptyText}>
          Aucune affectation pour le moment.
        </Text>
      ) : (
        assignments.map(a => (
          <View key={a.id} style={styles.assignmentCard}>
            <View style={styles.assignmentRow}>
              <Ionicons name="cube" size={18} color="#007AFF" />
              <Text style={styles.assignmentText}>
                {a.containerId} ({a.containerLocation})
              </Text>
            </View>
            <View style={styles.assignmentRow}>
              <Ionicons name="person" size={18} color="#2ecc71" />
              <Text style={styles.assignmentText}>
                {a.driverName} ({a.driverId})
              </Text>
            </View>
            <Text style={styles.assignmentDate}>Assigné le : {a.date}</Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F9FF',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: '#555',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 6,
    color: '#333',
  },
  listContainer: {
    marginBottom: 8,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 10,
    marginBottom: 6,
    elevation: 2,
  },
  itemSelected: {
    backgroundColor: '#007AFF',
  },
  itemSelectedDriver: {
    backgroundColor: '#2ecc71',
  },
  itemInfo: {
    marginLeft: 10,
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  itemTitleSelected: {
    color: '#fff',
  },
  itemTitleSelectedDriver: {
    color: '#fff',
  },
  itemText: {
    fontSize: 12,
    color: '#555',
  },
  itemTextSelected: {
    color: '#e6f0ff',
  },
  itemTextSelectedDriver: {
    color: '#e6ffe6',
  },
  assignButton: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#007AFF',
    paddingVertical: 10,
    borderRadius: 20,
  },
  assignButtonDisabled: {
    opacity: 0.5,
  },
  assignButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 8,
    fontSize: 13,
  },
  emptyText: {
    fontSize: 13,
    color: '#777',
    fontStyle: 'italic',
    marginTop: 6,
  },
  assignmentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 10,
    marginTop: 6,
    elevation: 2,
  },
  assignmentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  assignmentText: {
    marginLeft: 6,
    fontSize: 13,
    color: '#333',
  },
  assignmentDate: {
    marginTop: 4,
    fontSize: 11,
    color: '#777',
  },
});
