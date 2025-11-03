// // App.js
// import * as React from 'react';
// import { Provider as PaperProvider } from 'react-native-paper';
// import ProductList from './Products/Product';

// export default function App() {
//   return (
//     <PaperProvider>
//       <ProductList />
//     </PaperProvider>
//   );
// }


// =============================
// App.js  (BottomNavigation for Q5)
// =============================
// import * as React from 'react';
// import { Provider as PaperProvider, MD3LightTheme as DefaultTheme } from 'react-native-paper';
// import { SafeAreaProvider } from 'react-native-safe-area-context';

// import ProductList from './Products/Product';
// import Product_Add from './Products/Product_Add';
// import Product_Search from './Products/Product_Search';
// import Product_Detail from './Products/Product_Detail';
// import { BottomNavigation } from 'react-native-paper';

// export default function App() {
//   const [index, setIndex] = React.useState(0);
//   const [routes] = React.useState([
//     { key: 'list', title: 'List', icon: 'format-list-bulleted' },
//     { key: 'add', title: 'Add', icon: 'plus-box' },
//     { key: 'search', title: 'Search', icon: 'magnify' },
//     { key: 'detail', title: 'Detail', icon: 'information-outline' },
//   ]);

//   const renderScene = BottomNavigation.SceneMap({
//     list: ProductList,
//     add: Product_Add,
//     search: Product_Search,
//     detail: Product_Detail,
//   });

//   return (
//     <SafeAreaProvider>
//       <PaperProvider theme={DefaultTheme}>
//         <BottomNavigation
//           navigationState={{ index, routes }}
//           onIndexChange={setIndex}
//           renderScene={renderScene}
//           sceneAnimationEnabled
//         />
//       </PaperProvider>
//     </SafeAreaProvider>
//   );
// }


// import * as React from 'react';
// import { Provider as PaperProvider, BottomNavigation } from 'react-native-paper';
// import { SafeAreaProvider } from 'react-native-safe-area-context';

// import ProductList from './Products/Product';
// import Product_Add from './Products/Product_Add';
// import Product_Search from './Products/Product_Search';
// import Product_Detail from './Products/Product_Detail';

// export default function App() {
//   const [index, setIndex] = React.useState(0);
//   const [routes] = React.useState([
//     { key: 'list', title: 'List', icon: 'format-list-bulleted' },
//     { key: 'add', title: 'Add', icon: 'plus-box' },
//     { key: 'search', title: 'Search', icon: 'magnify' },
//     { key: 'detail', title: 'Detail', icon: 'information-outline' },
//   ]);

//   const renderScene = BottomNavigation.SceneMap({
//     list: ProductList,
//     add: Product_Add,
//     search: Product_Search,
//     detail: Product_Detail,
//   });

//   return (
//     <SafeAreaProvider>
//       <PaperProvider>
//         <BottomNavigation
//           navigationState={{ index, routes }}
//           onIndexChange={setIndex}
//           renderScene={renderScene}
//           labeled={true} // hiển thị cả icon và text
//           sceneAnimationEnabled={true}
//           shifting={false}
//         />
//       </PaperProvider>
//     </SafeAreaProvider>
//   );
// }

// App.tsx
import * as React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider as PaperProvider, BottomNavigation } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import ProductList from './Products/Product';
import Product_Add from './Products/Product_Add';
import Product_Search from './Products/Product_Search';
import Product_Detail from './Products/Product_Detail';

type RouteKey = 'list' | 'add' | 'search' | 'detail';

export default function App() {
  const [index, setIndex] = React.useState(0);

  const [routes] = React.useState([
    { key: 'list', title: 'List' },
    { key: 'add', title: 'Add' },
    { key: 'search', title: 'Search' },
    { key: 'detail', title: 'Detail' },
  ]);

  const renderScene = BottomNavigation.SceneMap({
    list: ProductList,
    add: Product_Add,
    search: Product_Search,
    detail: Product_Detail,
  });

  // 🔹 Khai báo type-safe icon map
  const ICONS: Record<RouteKey, string> = {
    list: 'format-list-bulleted',
    add: 'plus-box',
    search: 'magnify',
    detail: 'information-outline',
  };

  return (
    <SafeAreaProvider>
      <PaperProvider>
        <BottomNavigation
          navigationState={{ index, routes }}
          onIndexChange={setIndex}
          renderScene={renderScene}
          labeled
          shifting={false}
          sceneAnimationEnabled
          renderIcon={({ route, color }) => (
            <MaterialCommunityIcons
              name={ICONS[route.key as RouteKey]}
              size={24}
              color={color}
            />
          )}
        />
      </PaperProvider>
    </SafeAreaProvider>
  );
}

