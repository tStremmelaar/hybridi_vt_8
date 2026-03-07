import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { firestore } from './firebase/config';
import { SafeAreaView } from 'react-native-safe-area-context';
import ItemAdder from './components/ItemAdder';
import { item } from './types/types';
import { handleAdd, handleDelete, handleFetch, handleToggle } from './firebase/firestoreHandlers';
import List from './components/List';
import { listProps } from './types/props';
import { useEffect, useState } from 'react';

export default function App() {
  const [width, setWidth] = useState<number>(0)
  const [list, setList] = useState<item[]>([])

  const listProps: listProps = {
    list,
    toggleDone: handleToggle,
    deleteItem: handleDelete,
    parentWidth: width
  }

  useEffect(() => {
    handleFetch(setList)
  }, [])

  return (
    <SafeAreaView
      style={styles.container}
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
    >
      <ItemAdder props={{ add: handleAdd }} />
      <List props={listProps} />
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
