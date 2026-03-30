export interface TodoItem {
  id: string
  text: string
  done: boolean
}

export interface Note {
  id: string
  title: string
  todos: TodoItem[]
}

export function createEmptyTodo(): TodoItem {
  return {
    id: crypto.randomUUID(),
    text: '',
    done: false,
  }
}

export function cloneNote<T extends Note | null>(note: T): T {
  if (note === null) return note
  return JSON.parse(JSON.stringify(note)) as T
}
