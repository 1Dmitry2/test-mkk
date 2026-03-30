import type { Note } from '~/types/note'
import { cloneNote } from '~/types/note'

export function useDraftHistory() {
  const snapshots = ref<Note[]>([])
  const index = ref(0)
  const draft = ref<Note | null>(null)

  const canUndo = computed(() => index.value > 0)
  const canRedo = computed(() => index.value < snapshots.value.length - 1)

  function resetFrom(note: Note) {
    const base = cloneNote(note)!
    snapshots.value = [base]
    index.value = 0
    draft.value = cloneNote(base)!
  }

  function pushSnapshot() {
    if (!draft.value) return
    const snap = cloneNote(draft.value)!
    snapshots.value = snapshots.value.slice(0, index.value + 1)
    snapshots.value.push(snap)
    index.value = snapshots.value.length - 1
  }

  function undo() {
    if (!canUndo.value || !draft.value) return
    index.value -= 1
    draft.value = cloneNote(snapshots.value[index.value])!
  }

  function redo() {
    if (!canRedo.value || !draft.value) return
    index.value += 1
    draft.value = cloneNote(snapshots.value[index.value])!
  }

  function recordChange() {
    if (!draft.value) return
    pushSnapshot()
  }

  function baselineFromCurrent() {
    if (!draft.value) return
    resetFrom(draft.value)
  }

  function commitIfChanged() {
    if (!draft.value) return
    const cur = JSON.stringify(snapshots.value[index.value])
    const next = JSON.stringify(draft.value)
    if (cur !== next) recordChange()
  }

  return {
    draft,
    canUndo,
    canRedo,
    resetFrom,
    recordChange,
    undo,
    redo,
    baselineFromCurrent,
    commitIfChanged,
  }
}
