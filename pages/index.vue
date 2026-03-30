<template>
  <div class="home">
    <div class="home__head">
      <h1 class="home__title">Все заметки</h1>
      <AppButton to="/note/new" variant="primary">Новая заметка</AppButton>
    </div>

    <p v-if="!store.hydrated" class="home__hint" aria-live="polite">Загрузка…</p>

    <ul v-else-if="store.notes.length" class="home__grid" role="list">
      <li v-for="note in store.notes" :key="note.id" role="listitem">
        <NoteListCard :note="note" @delete="openDelete" />
      </li>
    </ul>

    <div v-else class="home__empty">
      <p>Пока нет заметок. Создайте первую.</p>
      <AppButton to="/note/new" variant="secondary">Создать заметку</AppButton>
    </div>

    <AppModal
      v-model="deleteOpen"
      title="Удалить заметку?"
      message="Это действие нельзя отменить. Заметка будет удалена из списка и из локального хранилища."
      confirm-label="Удалить"
      cancel-label="Отмена"
      danger
      @confirm="confirmDelete"
      @cancel="pendingDeleteId = null"
    />
  </div>
</template>

<script setup lang="ts">
const store = useNotesStore()

const deleteOpen = ref(false)
const pendingDeleteId = ref<string | null>(null)

function openDelete(id: string) {
  pendingDeleteId.value = id
  deleteOpen.value = true
}

function confirmDelete() {
  if (pendingDeleteId.value) store.remove(pendingDeleteId.value)
  pendingDeleteId.value = null
}
</script>

<style scoped lang="scss">
.home__head {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 1rem;
  margin-bottom: 1.5rem;

  @media (min-width: $breakpoint-md) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.home__title {
  margin: 0;
  font-size: clamp(1.5rem, 4vw, 1.75rem);
  font-weight: 700;
  letter-spacing: -0.03em;
}

.home__hint {
  color: $color-text-muted;
  margin: 0;
}

.home__grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 1rem;

  @media (min-width: $breakpoint-md) {
    grid-template-columns: repeat(2, 1fr);
  }
}

.home__empty {
  text-align: center;
  padding: 2.5rem 1rem;
  background: $color-surface;
  border: 1px dashed $color-border;
  border-radius: $radius-md;
  color: $color-text-muted;

  p {
    margin: 0 0 1rem;
  }
}
</style>
