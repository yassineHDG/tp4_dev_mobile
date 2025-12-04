// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import AppBar from './Screen/AppBar';
import DashboardScreen from './Screen/DashboardScreen';
import ContainersScreen from './Screen/ContainersScreen';
import ContainerDetailsScreen from './Screen/ContainerDetailsScreen';
import DriversScreen from './Screen/DriversScreen';
import DriverDetailsScreen from './Screen/DriverDetailsScreen';
import SettingsScreen from './Screen/SettingsScreen';
import AssignmentScreen from './Screen/AssignmentScreen'; // <-- Nouvel écran

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Stack pour les conteneurs
function ContainersStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ContainersList" component={ContainersScreen} />
      <Stack.Screen name="ContainerDetails" component={ContainerDetailsScreen} />
    </Stack.Navigator>
  );
}

// Stack pour les chauffeurs
function DriversStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DriversList" component={DriversScreen} />
      <Stack.Screen name="DriverDetails" component={DriverDetailsScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
        <NavigationContainer>
          {/* Barre haute personnalisée */}
          <SafeAreaView style={{ backgroundColor: '#007AFF' }}>
            <AppBar />
          </SafeAreaView>

          <Tab.Navigator
            screenOptions={({ route }) => ({
              headerShown: false,
              tabBarActiveTintColor: 'red',
              tabBarInactiveTintColor: 'black',
              tabBarStyle: { backgroundColor: '#23d35bff' },
              tabBarLabelStyle: { fontSize: 12 },
              tabBarIcon: ({ color, size }) => {
                let iconName = 'home';

                if (route.name === 'Dashboard') {
                  iconName = 'speedometer-outline';
                } else if (route.name === 'Conteneurs') {
                  iconName = 'cube-outline';
                } else if (route.name === 'Chauffeurs') {
                  iconName = 'people-outline';
                } else if (route.name === 'Affectations') {
                  iconName = 'swap-horizontal-outline';
                } else if (route.name === 'Paramètres') {
                  iconName = 'settings-outline';
                }

                return <Ionicons name={iconName} size={size} color={color} />;
              },
            })}
          >
            <Tab.Screen name="Dashboard" component={DashboardScreen} />
            <Tab.Screen name="Conteneurs" component={ContainersStack} />
            <Tab.Screen name="Chauffeurs" component={DriversStack} />
            <Tab.Screen name="Affectations" component={AssignmentScreen} />
            <Tab.Screen name="Paramètres" component={SettingsScreen} />
          </Tab.Navigator>
        </NavigationContainer>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
