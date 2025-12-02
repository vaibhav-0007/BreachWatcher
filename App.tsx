import React from 'react';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './screens/HomeScreen';
import ChoiceScreen from './screens/ChoiceScreen';
import CheckScreen from './screens/CheckScreen';
import ResultsScreen from './screens/ResultsScreen';
import { StatusBar } from 'expo-status-bar';

export type RootStackParamList = {
  Home: undefined;
  Choice: undefined;
  Check: { mode: 'Email' | 'Password' };
  Results: {
    isPwned: boolean;
    data: any;
    mode: 'Email' | 'Password';
  };
};

const Stack = createStackNavigator<RootStackParamList>();

const AppTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: '#00A9A5',
    background: '#121212',
    card: '#1E1E1E',
    text: '#EAEAEA',
    border: '#272727',
  },
};

export default function App() {
  return (
    <NavigationContainer theme={AppTheme}>
      <StatusBar style="light" />
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: AppTheme.colors.card,
          },
          headerTintColor: AppTheme.colors.text,
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Choice"
          component={ChoiceScreen}
          options={{ title: 'Select Check Type' }}
        />
        <Stack.Screen
          name="Check"
          component={CheckScreen}
          options={({ route }: any) => ({ title: `Check Your ${route.params.mode}` })}
        />
        <Stack.Screen
          name="Results"
          component={ResultsScreen}
          options={{ title: 'Breach Results' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}