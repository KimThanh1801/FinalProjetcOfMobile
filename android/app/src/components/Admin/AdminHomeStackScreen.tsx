// AppTabsAdmin.tsx
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AppNavigatorProduct from '../AppNavigatorProduct';
import SignupSqlite from '../dbSqlite/SignupSqlite';
import LoginSqlite from '../dbSqlite/LoginSqlite';
import AdminHomeStackScreen from './AdminHomeStackScreen';
import AdminStackScreen from './AdminStack';
import { Text } from 'react-native';
import AdminHomeScreen from './AdminHomeScreen';
import HomeScreen from '../HomeScreen';

export type BottomTabParamListAdmin = {
  AdminHome: undefined;
  // AdminHomeTab: undefined;
  Signup: undefined;
  Login: undefined;
  UserHome: undefined;
};

const Tab = createBottomTabNavigator<BottomTabParamListAdmin>();

export default function AppTabsAdmin() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name="AdminHome"
        component={AdminHomeScreen}
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size, color }}>🏠</Text>
          ),
        }}
      />
      <Tab.Screen
        name="UserHome"
        component={HomeScreen}
        options={{
          title: 'Home User',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size, color }}>🏠</Text>
          ),
        }}
      />
      <Tab.Screen
        name="Signup"
        component={SignupSqlite}
        options={{
          title: 'Signup',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size, color }}>➕</Text>
          ),
        }}
      />
      <Tab.Screen
        name="Login"
        component={LoginSqlite}
        options={{
          title: 'Logout',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size, color }}>🔒</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}
