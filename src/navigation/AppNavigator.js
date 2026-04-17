// ============================================================
//  Ruknia App — Navigation Setup
// ============================================================

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen      from '../screens/HomeScreen';
import NewsDetailScreen from '../screens/NewsDetailScreen';
import { COLORS } from '../constants/config';

const Stack = createNativeStackNavigator();

const AppNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: COLORS.primary },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="Home"       component={HomeScreen} />
      <Stack.Screen name="NewsDetail" component={NewsDetailScreen} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default AppNavigator;
