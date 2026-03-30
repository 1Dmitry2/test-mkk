<template>
  <div v-if="draft" class="edit">
    <div class="edit__toolbar">
      <div class="edit__toolbar-main">
        <AppButton variant="ghost" to="/">← К списку</AppButton>
        <div class="edit__history">
          <AppButton
            variant="secondary"
            type="button"
            :disabled="!canUndo"
            title="Отменить (Ctrl+Z или ⌘Z)"
            @click="undo"
          >
            Отменить
          </AppButton>
          <AppButton
            variant="secondary"
            type="button"
            :disabled="!canRedo"
            title="Повторить (Ctrl+Shift+Z или ⌘⇧Z)"
            @click="redo"
          >
            Повторить
          </AppButton>
        </div>
      </div>
      <div class="edit__toolbar-actions">
        <AppButton variant="ghost" type="button" @click="askCancel">
          Отменить редактирование
        </AppButton>
        <AppButton variant="danger" type="button" @click="deleteOpen = true">Удалить</AppButton>
        <AppButton variant="primary" type="button" @click="save">Сохранить</AppButton>
      </div>
    </div>

    <p v-if="saveBanner" class="edit__banner" role="status">Изменения сохранены</p>

    <div class="edit__form card-surface">
      <label class="edit__field">
        <span class="edit__label">Название</span>
        <input
          v-model="draft.title"
          class="edit__input"
          type="text"
          placeholder="Заголовок заметки"
          autocomplete="off"
          @blur="commitIfChanged"
        />
      </label>

      <TodoEditorList
        v-model="draft.todos"
        @field-commit="commitIfChanged"
        @structure-change="onTodoStructureChange"
      />
    </div>

    <AppModal
      v-model="cancelOpen"
      title="Отменить редактирование?"
      message="Несохранённые изменения будут потеряны."
      confirm-label="Выйти без сохранения"
      cancel-label="Продолжить"
      danger
      @confirm="confirmCancel"
    />

    <AppModal
      v-model="deleteOpen"
      :title="isNew ? 'Удалить черновик?' : 'Удалить заметку?'"
      :message="
        isNew
          ? 'Несохранённая заметка будет закрыта без сохранения.'
          : 'Заметка будет удалена без возможности восстановления.'
      "
      confirm-label="Удалить"
      cancel-label="Отмена"
      danger
      @confirm="confirmDelete"
    />
  </div>
</template>

<script setup lang="ts">
import type { Note } from '~/types/note'
import { cloneNote } from '~/types/note'

const route = useRoute()
const store = useNotesStore()

const paramId = computed(() => route.params.id as string)
const isNew = computed(() => paramId.value === 'new')

const {
  draft,
  canUndo,
  canRedo,
  resetFrom,
  recordChange,
  undo,
  redo,
  baselineFromCurrent,
  commitIfChanged,
} = useDraftHistory()

const cancelOpen = ref(false)
const deleteOpen = ref(false)
const saveBanner = ref(false)
let saveBannerTimer: ReturnType<typeof setTimeout> | null = null

function initDraft() {
  if (isNew.value) {
    const empty: Note = {
      id: crypto.randomUUID(),
      title: '',
      todos: [],
    }
    resetFrom(empty)
    return
  }
  const n = store.getById(paramId.value)
  if (!n) {
    navigateTo('/')
    return
  }
  resetFrom(cloneNote(n)!)
}

watch(
  () => route.params.id,
  () => {
    initDraft()
  },
  { immediate: true },
)

function onTodoStructureChange() {
  recordChange()
}

function isTextInputTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true
  if (target.isContentEditable) return true
  return false
}

function onGlobalKeydown(e: KeyboardEvent) {
  const mod = e.ctrlKey || e.metaKey
  if (!mod) return
  if (isTextInputTarget(e.target)) return

  if (e.key === 'z' || e.key === 'Z') {
    if (e.shiftKey) {
      e.preventDefault()
      redo()
    } else {
      e.preventDefault()
      undo()
    }
  }
  if (e.key === 'y' && e.ctrlKey && !e.metaKey) {
    e.preventDefault()
    redo()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onGlobalKeydown, true)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onGlobalKeydown, true)
  if (saveBannerTimer) clearTimeout(saveBannerTimer)
})

function flashSaved() {
  saveBanner.value = true
  if (saveBannerTimer) clearTimeout(saveBannerTimer)
  saveBannerTimer = setTimeout(() => {
    saveBanner.value = false
    saveBannerTimer = null
  }, 2200)
}

function save() {
  if (!draft.value) return
  const note = cloneNote(draft.value)!
  if (isNew.value) {
    store.add(note)
    navigateTo(`/note/${note.id}`, { replace: true })
  } else {
    store.update(note.id, note)
  }
  baselineFromCurrent()
  flashSaved()
}

function askCancel() {
  cancelOpen.value = true
}

function confirmCancel() {
  navigateTo('/')
}

function confirmDelete() {
  if (!draft.value) return
  if (!isNew.value) store.remove(draft.value.id)
  navigateTo('/')
}
</script>

<style scoped lang="scss">
.edit__toolbar {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.25rem;

  @media (min-width: $breakpoint-md) {
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
  }
}

.edit__toolbar-main {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  @media (min-width: $breakpoint-md) {
    flex-direction: row;
    align-items: center;
    flex-wrap: wrap;
  }
}

.edit__history {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.edit__toolbar-actions {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  @media (min-width: $breakpoint-md) {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
  }
}

.edit__banner {
  margin: 0 0 1rem;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  color: $color-success;
  background: rgba($color-success, 0.12);
  border-radius: $radius-sm;
  border: 1px solid rgba($color-success, 0.35);
}

.card-surface {
  background: $color-surface;
  border: 1px solid $color-border;
  border-radius: $radius-md;
  padding: 1.25rem;
}

.edit__field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  margin-bottom: 1.25rem;
}

.edit__label {
  font-size: 0.875rem;
  font-weight: 600;
  color: $color-text-muted;
}

.edit__input {
  min-height: 2.75rem;
  padding: 0.5rem 0.75rem;
  border: 1px solid $color-border;
  border-radius: $radius-sm;
  background: $color-bg;
  color: $color-text;

  &::placeholder {
    color: $color-text-muted;
    opacity: 0.7;
  }

  &:focus {
    outline: none;
    border-color: $color-accent;
    box-shadow: 0 0 0 2px rgba($color-accent, 0.2);
  }
}
</style>
