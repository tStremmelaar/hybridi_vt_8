import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { firestore } from './firebase/config';
import { SafeAreaView } from 'react-native-safe-area-context';
import ItemAdder from './components/ItemAdder';
import { dimensions, item } from './types/types';
import { handleAdd, handleDelete, handleFetch, handleToggle } from './firebase/firestoreHandlers';
import List from './components/List';
import { listProps } from './types/props';
import { useEffect, useState } from 'react';

export default function App() {
  const [dimensions, setDimensions] = useState<dimensions>({width: 0, height: 0})
  const [list, setList] = useState<item[]>([])

  const listProps: listProps = {
    list,
    toggleDone: handleToggle,
    deleteItem: handleDelete,
    parentDimensions: dimensions
  }

  useEffect(() => {
    handleFetch(setList)
  }, [])

  return (
    <SafeAreaView
      style={styles.container}
    >
      <ItemAdder props={{ add: handleAdd }} />
      <View
        style={styles.list}
        onLayout={(event) => setDimensions({ width: event.nativeEvent.layout.width, height: event.nativeEvent.layout.height })}
      >
        <List props={listProps} />
      </View>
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
  list: {
    flex: 1,
    width: '100%',
  },
});
