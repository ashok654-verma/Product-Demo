/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { QueryProvider } from './src/providers/QueryProvider';
import { ProductListScreen } from './src/screens/ProductListScreen';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <QueryProvider>
        <SafeAreaView style={{ flex: 1 }}>
          <ProductListScreen />
        </SafeAreaView>
      </QueryProvider>
    </SafeAreaProvider>
  );
}

export default App;
