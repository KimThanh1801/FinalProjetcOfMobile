// // App.tsx
// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import AppTabs from './android/app/src/components/AppTabs';

// export default function App() {
//   return (
//     <NavigationContainer>
//       <AppTabs />
//     </NavigationContainer>
//   );
// }

// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import RootNavigator from './android/app/src/components/Admin/RootNavigator';

// export default function App() {
//   return (
//     <NavigationContainer>
//       <RootNavigator />
//     </NavigationContainer>
//   );
// }


import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './android/app/src/components/Admin/RootNavigator';
import { UserProvider } from './android/app/src/components/Cart/UserContext';
import { CartProvider } from './android/app/src/components/Cart/CartContext';

export default function App() {
  return (
    <NavigationContainer>
      <UserProvider>
        <CartProvider>
          <RootNavigator />
        </CartProvider>
      </UserProvider>
    </NavigationContainer>
  );
}
