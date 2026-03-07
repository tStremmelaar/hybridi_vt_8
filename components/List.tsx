import { FlatList, Pressable, StyleSheet, Text, View } from "react-native"
import Icon from '@react-native-vector-icons/material-design-icons'
import { listProps } from "../types/props"

export default function List({props}: {props: listProps}) {
  return (
    <FlatList
      data={props.list}
      renderItem={({item}) =>
        <View
          style={styles.item}
          key={'item' + item.id}
        >
          <Pressable onPress={() => props.toggleDone(item.id as string)}>
            <View style={[styles.textBlock,
              {width: props.parentDimensions.width - 60},
              (item.check) ? styles.doneBlock : {backgroundColor: '#bbb'}
            ]}>
              <Text style={[styles.text, (item.check) ? styles.doneText : {color: '#000'}]}>
                {item.productName}
              </Text>
            </View>
          </Pressable>
          <View style={styles.buttonBlock}>
          <Pressable onPress={() => props.deleteItem(item.id as string)}>
            <Icon name="delete" color="#f00" style={styles.button}/>
          </Pressable>
          </View>
        </View>
      }
    />
  )
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    padding: 10,
  },
  textBlock: {
    flexGrow: 1,
    minHeight: 30,
  },
  doneBlock: {
    backgroundColor: '#0a0'
  },
  text: {
    marginLeft: 5,
    padding: 5,
    fontSize: 18,
  },
  doneText: {
    textDecorationLine: 'line-through',
    color: '#fff',
  },
  buttonBlock: {
    padding: 10,
  },
  button: {
    padding: 1,
    fontSize: 28,
  },
})