import { item } from "./types"

export type itemAdderProps = {
  add: (newItem: item) => void
}

export type listProps = {
  list: item[]
  toggleDone: (index: number) => void
  deleteItem: (index: number) => void
  parentWidth: number
}