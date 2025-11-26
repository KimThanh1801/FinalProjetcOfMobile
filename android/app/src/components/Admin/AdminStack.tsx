// AdminStackScreen.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AppTabsAdmin from './AdminHomeStackScreen';
import UserManagementScreen from './UserManagementScreen';
import ProductManagementScreen from './Product/ProductManagementScreen';
import { User } from '../database';
import ProductAdminScreen from './Product/ProductAdminScreen';
import AddProductScreen from './Product/AddProductScreen';
import EditProductScreen from './Product/EditProductScreen';
import AdminOrderScreen from './Order/AdminOrderScreen';

export type AdminStackParamList = {
  AdminHome: { currentUser: User };
  UserManagement: undefined;
  ProductManager: { currentUser: User };
  ProductManagementScreen: undefined;
  AddProduct: undefined;
  EditProduct: { productId: number };
  OrderManager: undefined;
};

type Props = { route: { params: { currentUser: User } } };

const AdminStack = createNativeStackNavigator<AdminStackParamList>();

export default function AdminStackScreen({ route }: Props) {
  const { currentUser } = route.params;

  return (
    <AdminStack.Navigator screenOptions={{ headerShown: false }}>
      <AdminStack.Screen name="AdminHome" component={AppTabsAdmin} />
      <AdminStack.Screen name="UserManagement" component={UserManagementScreen} />
      <AdminStack.Screen name="ProductManagementScreen">
        {props => <ProductManagementScreen {...props} currentUser={currentUser} />}
      </AdminStack.Screen>
      <AdminStack.Screen name="ProductManager">
        {props => <ProductAdminScreen {...props} currentUser={currentUser} />}
      </AdminStack.Screen>
      <AdminStack.Screen name="AddProduct">
        {props => <AddProductScreen {...props} currentUser={currentUser} />}
      </AdminStack.Screen>
      <AdminStack.Screen name="EditProduct">
        {props => <EditProductScreen {...props} currentUser={currentUser} />}
      </AdminStack.Screen>
      <AdminStack.Screen name="OrderManager">
        {props => <AdminOrderScreen {...props} currentUser={currentUser} />}
      </AdminStack.Screen>

    </AdminStack.Navigator>
  );
}
