// Screen/ContainerDetailsScreen.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function ContainerDetailsScreen({ route, navigation }) {
  const container = route?.params?.container;

  if (!container) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>
          Aucun conteneur sélectionné.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backRow}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back-outline" size={22} color="#007AFF" />
        <Text style={styles.backText}>Retour</Text>
      </TouchableOpacity>

      <View style={styles.header}>
        <Ionicons name="cube" size={50} color="#007AFF" />
        <Text style={styles.id}>{container.id}</Text>
        <Text style={styles.status}>{container.status}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Détails</Text>
        <Text style={styles.sectionText}>Localisation : {container.location}</Text>
        <Text style={styles.sectionText}>
          Chauffeur : {container.driver || 'Non affecté'}
        </Text>
        <Text style={styles.sectionText}>
          Type : Conteneur standard (simulation)
        </Text>
        <Text style={styles.sectionText}>
          Poids max : 24 tonnes (simulation)
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Historique (exemple)</Text>
        <Text style={styles.sectionText}>• Chargé au dépôt</Text>
        <Text style={styles.sectionText}>• En route vers le client</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F9FF',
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
    color: '#007AFF',
  },
  header: {
    alignItems: 'center',
    marginBottom: 16,
  },
  id: {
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
