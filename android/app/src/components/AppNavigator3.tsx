import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import AppTabs from './AppTabs';
// import AccessoryScreen from './AccessoryScreen';
// import FashionScreen from './FashionScreen';
import DetailsScreen from './DetailsScreen';

import { HomeStackParamList } from './types';
import AppNavigatorProduct from './AppNavigatorProduct';
const Stack = createNativeStackNavigator<HomeStackParamList>(); // ✅ Thêm kiểu dữ liệu

const AppNavigator3 = () => {
  return (
    <NavigationContainer>
      <AppTabs />
    </NavigationContainer>
  );
};

export default AppNavigator3;