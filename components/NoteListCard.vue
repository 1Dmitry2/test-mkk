<template>
  <article class="card">
    <NuxtLink :to="`/note/${note.id}`" class="card__link">
      <h2 class="card__title">{{ note.title || 'Без названия' }}</h2>
      <TodoPreviewList :todos="note.todos" />
    </NuxtLink>
    <div class="card__actions">
      <AppButton variant="secondary" :to="`/note/${note.id}`">Изменить</AppButton>
      <AppButton variant="ghost" type="button" @click="$emit('delete', note.id)">
        Удалить
      </AppButton>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Note } from '~/types/note'

defineProps<{
  note: Note
}>()

defineEmits<{
  delete: [id: string]
}>()
</script>

<style scoped lang="scss">
.card {
  display: flex;
  flex-direction: column;
  background: $color-surface;
  border: 1px solid $color-border;
  border-radius: $radius-md;
  overflow: hidden;
  transition:
    border-color $transition-fast,
    box-shadow $transition-fast;

  &:hover {
    border-color: rgba($color-accent, 0.35);
    box-shadow: 0 0 0 1px rgba($color-accent, 0.12);
  }
}

.card__link {
  display: block;
  padding: 1rem 1rem 0.75rem;
  color: inherit;
  text-decoration: none;

  &:hover .card__title {
    color: $color-accent-hover;
  }

  &:focus-visible {
    @include focus-ring;
    outline-offset: -2px;
  }
}

.card__title {
  margin: 0 0 0.75rem;
  font-size: 1.0625rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  transition: color $transition-fast;
}

.card__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding: 0.75rem 1rem 1rem;
  border-top: 1px solid $color-border;
  background: rgba(0, 0, 0, 0.15);
}
</style>
