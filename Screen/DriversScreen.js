// Screen/DriversScreen.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const MOCK_DRIVERS = [
  { id: 'D-001', name: 'Ali', status: 'Disponible', assignedContainers: 2 },
  { id: 'D-002', name: 'Youssef', status: 'En mission', assignedContainers: 1 },
  { id: 'D-003', name: 'Fatima', status: 'En pause', assignedContainers: 0 },
  { id: 'D-004', name: 'Sara', status: 'Disponible', assignedContainers: 3 },
];

export default function DriversScreen({ navigation }) {
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => navigation.navigate('DriverDetails', { driver: item })}
    >
      <View style={styles.iconContainer}>
        <Ionicons name="person-circle-outline" size={32} color="#2ecc71" />
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.text}>ID : {item.id}</Text>
        <Text style={styles.text}>Statut : {item.status}</Text>
        <Text style={styles.text}>
          Conteneurs affectés : {item.assignedContainers}
        </Text>
      </View>
      <Ionicons name="chevron-forward-outline" size={20} color="#999" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Liste des chauffeurs</Text>
      <FlatList
        data={MOCK_DRIVERS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 16 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E9F9F1',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2ecc71',
    marginBottom: 12,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    elevation: 2,
  },
  iconContainer: {
    marginRight: 10,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  text: {
    fontSize: 12,
    color: '#555',
  },
});
