import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { initDatabase } from './src/database/database';
import { AppNavigator } from './src/navigation/AppNavigator';

export default function App() {
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function prepareDatabase() {
      try {
        await initDatabase();
        setIsReady(true);
      } catch (databaseError) {
        console.error(databaseError);
        setError('Nao foi possivel inicializar o banco de dados.');
      }
    }

    prepareDatabase();
  }, []);

  if (error) {
    return (
      <SafeAreaProvider>
        <View style={styles.center}>
          <Text style={styles.errorTitle}>Erro ao abrir o app</Text>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      </SafeAreaProvider>
    );
  }

  if (!isReady) {
    return (
      <SafeAreaProvider>
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#2563eb" />
          <Text style={styles.loadingText}>Preparando galeria...</Text>
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <AppNavigator />
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    flex: 1,
    justifyContent: 'center',
    padding: 24
  },
  errorText: {
    color: '#475569',
    fontSize: 16,
    marginTop: 8,
    textAlign: 'center'
  },
  errorTitle: {
    color: '#991b1b',
    fontSize: 20,
    fontWeight: '700'
  },
  loadingText: {
    color: '#475569',
    fontSize: 15,
    marginTop: 12
  }
});
