// Screen/ContainersScreen.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const MOCK_CONTAINERS = [
  { id: 'C-001', status: 'En transit', location: 'Casablanca', driver: 'Ali' },
  { id: 'C-002', status: 'Au dépôt', location: 'Tanger', driver: 'Youssef' },
  { id: 'C-003', status: 'En transit', location: 'Rabat', driver: 'Fatima' },
  { id: 'C-004', status: 'Au dépôt', location: 'Agadir', driver: '—' },
];

export default function ContainersScreen({ navigation }) {
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() =>
        navigation.navigate('ContainerDetails', { container: item })
      }
    >
      <View style={styles.iconContainer}>
        <Ionicons name="cube-outline" size={28} color="#007AFF" />
      </View>
      <View style={styles.info}>
        <Text style={styles.id}>{item.id}</Text>
        <Text style={styles.text}>Statut : {item.status}</Text>
        <Text style={styles.text}>Localisation : {item.location}</Text>
        <Text style={styles.text}>
          Chauffeur : {item.driver || 'Non affecté'}
        </Text>
      </View>
      <Ionicons name="chevron-forward-outline" size={20} color="#999" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Liste des conteneurs</Text>
      <FlatList
        data={MOCK_CONTAINERS}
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
    backgroundColor: '#F0F6FF',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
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
  id: {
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
