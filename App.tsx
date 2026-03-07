import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { firestore } from './firebase/config';
import { SafeAreaView } from 'react-native-safe-area-context';
import ItemAdder from './components/ItemAdder';
import { item } from './types/types';
import { handleAdd } from './firebase/firestoreHandlers';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <ItemAdder props={{ add: handleAdd }} />
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
});
