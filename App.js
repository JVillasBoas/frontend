// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import APOD from './src/components/APOD';
import MarsPhotos from './src/components/MarsPhotos';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'APOD') {
              iconName = focused ? 'planet' : 'planet-outline';
            } else if (route.name === 'Marte') {
              iconName = focused ? 'rocket' : 'rocket-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: 'tomato',
          tabBarInactiveTintColor: 'gray',
        })}
      >
        <Tab.Screen 
          name="APOD" 
          component={APOD} 
          options={{ title: 'Foto do Dia' }}
        />
        <Tab.Screen 
          name="Marte" 
          component={MarsPhotos} 
          options={{ title: 'Fotos de Marte' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}