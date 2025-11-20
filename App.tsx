// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import AppNavigatorProduct from './android/app/src/components/AppNavigatorProduct'; 

// const App = () => {
//   return (
//     <NavigationContainer>
//       <AppNavigatorProduct />
//     </NavigationContainer>
//   );
// };

// export default App;

// App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppTabs from './android/app/src/components/AppTabs';

export default function App() {
  return (
    <NavigationContainer>
      <AppTabs />
    </NavigationContainer>
  );
}
