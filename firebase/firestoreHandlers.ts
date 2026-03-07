import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, limit, onSnapshot, orderBy, query, updateDoc } from "firebase/firestore"
import { firestore, SHOPPING_LIST } from "./config"
import { item } from "../types/types"

const collectionRef = collection(firestore, SHOPPING_LIST)

export async function handleAdd(newItem: item): Promise<void> {
  try {
    const q  = query(collectionRef, orderBy('index', 'desc'), limit(1))
    const querySnapshot = await getDocs(q)
    const index: number = (querySnapshot.size !== 0) ? querySnapshot.docs[0].data().index + 1 : 0
    await addDoc(collectionRef, { ...newItem, index })
  } catch (error) {
    console.error('Failed to save message')
  }
}

export function handleFetch(setList: (newList: item[]) => void): void {
  const q = query(collectionRef, orderBy('index', 'desc'))
  onSnapshot(q, (querySnapshot) => {
    const newList: item[] = querySnapshot.docs.map( d => {
      return {...(d.data() as item), id: d.id}
    })
    setList(newList)
  }, (error) => {
    console.error('onSnapshot error', error)
  })
}

export async function handleToggle(id: string) {
  const docRef = doc(collectionRef, id)
  const docSnapshot = await getDoc(docRef)
  await updateDoc(docRef, {
    check: !(docSnapshot.data()?.check)
  })
}

export async function handleDelete(id: string) {
  await deleteDoc(doc(collectionRef, id))
}
