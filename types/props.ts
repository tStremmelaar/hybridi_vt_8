import { dimensions, item } from "./types"

export type itemAdderProps = {
  add: (newItem: item) => void
}

export type listProps = {
  list: item[]
  toggleDone: (id: string) => void
  deleteItem: (id: string) => void
  parentDimensions: dimensions
}