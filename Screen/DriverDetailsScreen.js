// Screen/DriverDetailsScreen.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function DriverDetailsScreen({ route, navigation }) {
  const driver = route?.params?.driver;

  if (!driver) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Aucun chauffeur sélectionné.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backRow}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back-outline" size={22} color="#2ecc71" />
        <Text style={styles.backText}>Retour</Text>
      </TouchableOpacity>

      <View style={styles.header}>
        <Ionicons name="person-circle" size={60} color="#2ecc71" />
        <Text style={styles.name}>{driver.name}</Text>
        <Text style={styles.status}>{driver.status}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Informations</Text>
        <Text style={styles.sectionText}>ID chauffeur : {driver.id}</Text>
        <Text style={styles.sectionText}>
          Conteneurs affectés : {driver.assignedContainers}
        </Text>
        <Text style={styles.sectionText}>
          Téléphone : +212 6 00 00 00 00 (exemple)
        </Text>
        <Text style={styles.sectionText}>
          Permis : Poids lourd (exemple)
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Historique (exemple)</Text>
        <Text style={styles.sectionText}>• Mission Casablanca → Tanger</Text>
        <Text style={styles.sectionText}>• Mission Rabat → Agadir</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E9F9F1',
    padding: 16,
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  backText: {
    marginLeft: 6,
    fontSize: 14,
    color: '#2ecc71',
  },
  header: {
    alignItems: 'center',
    marginBottom: 16,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 8,
    color: '#333',
  },
  status: {
    fontSize: 14,
    color: '#555',
    marginTop: 4,
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 6,
    color: '#333',
  },
  sectionText: {
    fontSize: 13,
    color: '#555',
  },
  errorText: {
    flex: 1,
    textAlign: 'center',
    textAlignVertical: 'center',
    color: 'red',
  },
});
