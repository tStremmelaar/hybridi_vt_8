import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { itemAdderProps } from "../types/props";
import { useRef, useState } from "react";

export default function ItemAdder({props}: {props: itemAdderProps}) {
  const [text, setText] = useState<string>('')
  const textInputRef = useRef<TextInput>(null)
  const [amount, setAmount] = useState<string>('')
  const amountInputRef = useRef<TextInput>(null)

  function submit() {
    if (text && text.trim()) {
      if (amount.trim()) {
        props.add({productName: text, amount, check: false})
      } else {
        props.add({productName: text, check: false})
      }
      setText('')
      setAmount('')
    }
  }

  return(
    <View style={styles.line}>
      <TextInput
        ref={textInputRef}
        maxLength={300}
        multiline={true}
        onChangeText={setText}
        onSubmitEditing={() => amountInputRef.current?.focus()}
        placeholder="Product*"
        returnKeyType="next"
        value={text}
        style={styles.textInput}
        submitBehavior="blurAndSubmit"
      />
      <TextInput
        ref={amountInputRef}
        maxLength={100}
        multiline={true}
        onChangeText={setAmount}
        onSubmitEditing={submit}
        placeholder="Amount"
        returnKeyType="done"
        value={amount}
        style={styles.amountInput}
        submitBehavior="blurAndSubmit"
      />
      <Pressable onPress={() => {
        submit()
        textInputRef.current?.blur()
        amountInputRef.current?.blur()
      }}>
        <Text style={styles.button}>Save</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  line: {
    flexDirection: 'row',
    backgroundColor: '#ddd'
  },
  textInput: {
    flex: 3,
    margin: 10,
    fontSize: 20,
    borderWidth: 2,
    borderColor: '#0005',
    borderRadius: 1
  },
  amountInput: {
    flex: 2,
    margin: 10,
    fontSize: 20,
    borderWidth: 2,
    borderColor: '#0005',
    borderRadius: 1
  },
  button: {
    flex: 1,
    margin: 10,
    color: "#08f",
    fontSize: 24,
  },
})