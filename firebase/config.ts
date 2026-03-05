import { initializeApp } from "firebase/app"
import { getFirestore, Firestore } from "firebase/firestore"
import { myFirebaseConfig } from "../.env/myFirebaseConfig"

const app = initializeApp(myFirebaseConfig)
const firestore: Firestore = getFirestore(app)

export { firestore }