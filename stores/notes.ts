import { defineStore } from 'pinia'
import type { Note } from '~/types/note'
import { cloneNote } from '~/types/note'

const STORAGE_KEY = 'notes-app-data'

export const useNotesStore = defineStore('notes', () => {
  const notes = ref<Note[]>([])

  const hydrated = ref(false)

  function hydrate() {
    if (!import.meta.client) return
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as Note[]
        if (Array.isArray(parsed)) notes.value = parsed
      }
    } catch {
    }
    hydrated.value = true
  }

  function persist() {
    if (!import.meta.client || !hydrated.value) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes.value))
    } catch {
    }
  }

  watch(
    notes,
    () => {
      persist()
    },
    { deep: true },
  )

  function getById(id: string): Note | undefined {
    return notes.value.find((n) => n.id === id)
  }

  function add(note: Note) {
    notes.value = [cloneNote(note)!, ...notes.value]
  }

  function update(id: string, data: Note) {
    const i = notes.value.findIndex((n) => n.id === id)
    if (i === -1) return
    const copy = [...notes.value]
    copy[i] = cloneNote(data)!
    notes.value = copy
  }

  function remove(id: string) {
    notes.value = notes.value.filter((n) => n.id !== id)
  }

  return {
    notes,
    hydrated,
    hydrate,
    getById,
    add,
    update,
    remove,
  }
})
