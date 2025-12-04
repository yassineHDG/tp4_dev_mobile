// Screen/SettingsScreen.js
import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  return (
    <View style={[styles.container, darkMode && styles.containerDark]}>
      <View style={styles.header}>
        <Ionicons
          name="settings-outline"
          size={40}
          color={darkMode ? '#fff' : '#333'}
        />
        <Text style={[styles.title, darkMode && styles.titleDark]}>
          Paramètres
        </Text>
        <Text style={[styles.subtitle, darkMode && styles.subtitleDark]}>
          Configurer l’application de gestion.
        </Text>
      </View>

      <View style={styles.settingRow}>
        <View>
          <Text
            style={[styles.settingLabel, darkMode && styles.settingLabelDark]}
          >
            Mode sombre
          </Text>
          <Text
            style={[styles.settingDesc, darkMode && styles.settingDescDark]}
          >
            Active un thème sombre pour l’interface.
          </Text>
        </View>
        <Switch
          value={darkMode}
          onValueChange={setDarkMode}
          trackColor={{ false: '#ccc', true: '#2ecc71' }}
          thumbColor={darkMode ? '#fff' : '#f4f3f4'}
        />
      </View>

      <View style={styles.settingRow}>
        <View>
          <Text
            style={[styles.settingLabel, darkMode && styles.settingLabelDark]}
          >
            Notifications
          </Text>
          <Text
            style={[styles.settingDesc, darkMode && styles.settingDescDark]}
          >
            Recevoir des alertes (retards, incidents).
          </Text>
        </View>
        <Switch
          value={notifications}
          onValueChange={setNotifications}
          trackColor={{ false: '#ccc', true: '#2ecc71' }}
          thumbColor={notifications ? '#fff' : '#f4f3f4'}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7',
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  containerDark: {
    backgroundColor: '#1E1E1E',
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 8,
    color: '#333',
  },
  titleDark: {
    color: '#fff',
  },
  subtitle: {
    fontSize: 13,
    color: '#555',
  },
  subtitleDark: {
    color: '#ddd',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  settingLabelDark: {
    color: '#fff',
  },
  settingDesc: {
    fontSize: 12,
    color: '#666',
  },
  settingDescDark: {
    color: '#ccc',
  },
});
