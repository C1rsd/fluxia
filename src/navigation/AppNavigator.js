import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import NoticiasScreen from '../screens/NoticiasScreen';
import GuardadosScreen from '../screens/GuardadosScreen';
import BuscarScreen from '../screens/BuscarScreen';
import PerfilScreen from '../screens/PerfilScreen';
import IntroScreen from '../screens/IntroScreen';
import AddonsScreen from '../screens/AddonsScreen';
import { COLORS } from '../theme/colors';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Pestañas principales. Las noticias solo existen en movil;
// en TV y PC esta pestaña se ocultara cuando agreguemos esas plataformas.
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Noticias') {
            iconName = focused ? 'newspaper' : 'newspaper-outline';
          } else if (route.name === 'Guardados') {
            iconName = focused ? 'bookmark' : 'bookmark-outline';
          } else if (route.name === 'Buscar') {
            iconName = focused ? 'search' : 'search-outline';
          } else if (route.name === 'Perfil') {
            iconName = focused ? 'person' : 'person-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.inactive,
        tabBarStyle: {
          backgroundColor: COLORS.background,
          borderTopWidth: StyleSheet.hairlineWidth,
          borderTopColor: '#222222',
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Noticias" component={NoticiasScreen} />
      <Tab.Screen name="Guardados" component={GuardadosScreen} />
      <Tab.Screen name="Buscar" component={BuscarScreen} />
      <Tab.Screen name="Perfil" component={PerfilScreen} />
    </Tab.Navigator>
  );
}

// Stack raiz. La intro solo se muestra la primera vez que se abre la app
// (App.js decide la pantalla inicial leyendo hasSeenIntro en AsyncStorage).
// Pantallas fuera de las tabs: gestion de addons (Parte 4), Player (Parte 9),
// detalle (Parte 8), Publicar (Parte 15).
export default function AppNavigator({ initialRouteName = 'MainTabs' }) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName={initialRouteName}>
      <Stack.Screen name="Intro" component={IntroScreen} />
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="Addons" component={AddonsScreen} />
    </Stack.Navigator>
  );
}
