import { addDoc, collection } from "firebase/firestore"
import { firestore, SHOPPING_LIST } from "./config"
import { item } from "../types/types"

export async function handleAdd(newItem: item): Promise<void> {
  try {
    const collectionRef = collection(firestore, SHOPPING_LIST)
    await addDoc(collectionRef, newItem)
  } catch (error) {
    console.error('Failed to save message')
  }
}