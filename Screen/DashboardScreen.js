// Screen/DashboardScreen.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function DashboardScreen() {
  // Données fictives
  const totalContainers = 24;
  const inTransit = 7;
  const atWarehouse = 15;
  const totalDrivers = 10;
  const availableDrivers = 6;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tableau de bord</Text>
      <Text style={styles.subtitle}>
        Vue d’ensemble de votre flotte et des conteneurs.
      </Text>

      <View style={styles.cardsRow}>
        <View style={styles.card}>
          <Ionicons name="cube-outline" size={32} color="#007AFF" />
          <Text style={styles.cardLabel}>Conteneurs</Text>
          <Text style={styles.cardValue}>{totalContainers}</Text>
        </View>

        <View style={styles.card}>
          <Ionicons name="people-outline" size={32} color="#2ecc71" />
          <Text style={styles.cardLabel}>Chauffeurs</Text>
          <Text style={styles.cardValue}>{totalDrivers}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Statut des conteneurs</Text>
        <Text style={styles.sectionText}>En transit : {inTransit}</Text>
        <Text style={styles.sectionText}>Au dépôt : {atWarehouse}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Disponibilité des chauffeurs</Text>
        <Text style={styles.sectionText}>Chauffeurs disponibles : {availableDrivers}</Text>
        <Text style={styles.sectionText}>
          Chauffeurs en mission : {totalDrivers - availableDrivers}
        </Text>
      </View>

      <Text style={styles.footer}>
        Utilisez les onglets en bas pour gérer les conteneurs et les chauffeurs.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F9FF',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: '#555',
    marginBottom: 16,
  },
  cardsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  card: {
    flex: 1,
    marginHorizontal: 4,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    elevation: 3,
  },
  cardLabel: {
    fontSize: 14,
    color: '#555',
    marginTop: 8,
  },
  cardValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 4,
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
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
  footer: {
    marginTop: 10,
    fontSize: 12,
    color: '#777',
    textAlign: 'center',
  },
});
