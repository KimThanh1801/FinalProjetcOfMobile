// // RootNavigator.tsx
// import React from 'react';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import LoginSqlite from '../dbSqlite/LoginSqlite';
// import AdminStackScreen from './AdminStack';
// import { User } from '../database';
// import AppTabs from '../AppTabs'; // user tabs

// export type RootStackParamList = {
//   Login: undefined;
//   AdminStack: { currentUser: User };
//   AppTabs: { currentUser: User };
//   SignupSqlite: undefined;

// };

// const RootStack = createNativeStackNavigator<RootStackParamList>();

// export default function RootNavigator() {
//   return (
//     <RootStack.Navigator screenOptions={{ headerShown: false }}>
//       <RootStack.Screen name="Login" component={LoginSqlite} />
//       <RootStack.Screen name="AdminStack" component={AdminStackScreen} />
//       <RootStack.Screen name="AppTabs" component={AppTabs} />
//     </RootStack.Navigator>
//   );
// }


import React, { useContext, useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginSqlite from '../dbSqlite/LoginSqlite';
import AdminStackScreen from './AdminStack';
import AppTabs from '../AppTabs';
import { UserContext } from '../Cart/UserContext';
import { User } from '../database';

export type RootStackParamList = {
  Login: undefined;
  AdminStack: { currentUser: User };
  AppTabs: { currentUser: User };
  SignupSqlite: undefined;
};

const RootStack = createNativeStackNavigator<RootStackParamList>();
export default function RootNavigator() {
  const { currentUser, setCurrentUser } = useContext(UserContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Nếu muốn user phải login mới mua được, bỏ phần set guest
    setLoading(false);
  }, []);


  if (loading) return null;

  return (
    <RootStack.Navigator
      initialRouteName="AppTabs"
      screenOptions={{ headerShown: false }}
    >
      <RootStack.Screen name="Login" component={LoginSqlite} />
      <RootStack.Screen name="SignupSqlite" component={LoginSqlite} />
      <RootStack.Screen name="AdminStack" component={AdminStackScreen} />
      <RootStack.Screen name="AppTabs" component={AppTabs} />
    </RootStack.Navigator>
  );
}

