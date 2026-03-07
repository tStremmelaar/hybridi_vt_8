export type firebaseConfig = {
  apiKey: string
  authDomain: string
  projectId: string
  storageBucket: string
  messagingSenderId: string
  appId: string
}

export type item = {
  productName: string
  check: boolean
  index?: number
  id?: string
}

export type dimensions = {
  width: number,
  height: number,
}