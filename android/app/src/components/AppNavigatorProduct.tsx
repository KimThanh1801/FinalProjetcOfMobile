import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './HomeScreen';
import Sanpham3Sqlite from './Sanpham3Sqlite';
import ProductDetailScreen from './ProductDetailScreen';
import AboutScreen from './AboutScreen';
import ProductsByCategoryScreen from './ProductsByCategoryScreen';
import { Product, User } from './database';
import RestoreAdminScreen from './Admin/RestoreAdminScreen';
import CartScreen from './Cart/CartScreen';
export type RootStackParamList = {
  HomeTab: { user: User } | undefined;
  AdminHomeTab: undefined;
  Sanpham3Sqlite: undefined;
  About: undefined;
  ProductDetail: { product: Product };
  Details: { product: Product };
  ProductsByCategory: { categoryId: number; categoryName?: string };
  RestoreAdmin: undefined;
  Cart: { product: Product } | undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigatorProduct() {
  return (
    <Stack.Navigator initialRouteName="HomeTab" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeTab" component={HomeScreen} />
      <Stack.Screen name="About" component={AboutScreen} />
      <Stack.Screen name="Sanpham3Sqlite" component={Sanpham3Sqlite} />
      <Stack.Screen name="Details" component={ProductDetailScreen} />
      <Stack.Screen name="ProductsByCategory" component={ProductsByCategoryScreen} />
      <Stack.Screen name="Cart" component={CartScreen} />
    </Stack.Navigator>

  );
}
