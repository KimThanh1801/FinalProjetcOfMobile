import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './HomeScreen';
import { HomeStackParamList } from './types';
import ProductDetailScreen from './ProductDetailScreen';
import ProductsByCategoryScreen from './ProductsByCategoryScreen';
// import AdminDashboard from './admin/AdminDashboard';

const Stack = createNativeStackNavigator<HomeStackParamList>();

const HomeStackScreen = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Home">
      <Stack.Screen name="Home" component={HomeScreen} />
     <Stack.Screen name="Details" component={ProductDetailScreen} />
<Stack.Screen name="ProductsByCategory" component={ProductsByCategoryScreen} />

      {/* <Stack.Screen name="AdminDashboard" component={AdminDashboard} /> */}
    </Stack.Navigator>
  );
};

export default HomeStackScreen;