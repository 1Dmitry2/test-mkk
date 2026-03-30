<template>
  <ul v-if="items.length" class="preview" aria-label="Задачи">
    <li
      v-for="todo in visible"
      :key="todo.id"
      class="preview__item"
      :class="{ 'preview__item--done': todo.done }"
    >
      <span class="preview__check" aria-hidden="true" />
      <span class="preview__text">{{ todo.text || 'Пустой пункт' }}</span>
    </li>
    <li v-if="hiddenCount > 0" class="preview__more">
      и ещё {{ hiddenCount }}
      {{ plural(hiddenCount, 'пункт', 'пункта', 'пунктов') }}
    </li>
  </ul>
  <p v-else class="preview__empty">Нет задач</p>
</template>

<script setup lang="ts">
import type { TodoItem } from '~/types/note'

const props = withDefaults(
  defineProps<{
    todos: TodoItem[]
    maxVisible?: number
  }>(),
  { maxVisible: 4 },
)

const items = computed(() => props.todos ?? [])

const visible = computed(() => items.value.slice(0, props.maxVisible))

const hiddenCount = computed(() =>
  Math.max(0, items.value.length - props.maxVisible),
)

function plural(n: number, one: string, few: string, many: string) {
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod10 === 1 && mod100 !== 11) return one
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few
  return many
}
</script>

<style scoped lang="scss">
.preview {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.preview__item {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: $color-text-muted;
}

.preview__item--done .preview__text {
  text-decoration: line-through;
  opacity: 0.65;
}

.preview__check {
  flex-shrink: 0;
  width: 1rem;
  height: 1rem;
  margin-top: 0.15rem;
  border: 2px solid $color-border;
  border-radius: 4px;
  background: $color-bg;
}

.preview__item--done .preview__check {
  border-color: $color-success;
  background: rgba($color-success, 0.2);
  position: relative;

  &::after {
    content: '';
    position: absolute;
    left: 2px;
    top: 1px;
    width: 5px;
    height: 8px;
    border: solid $color-success;
    border-width: 0 2px 2px 0;
    transform: rotate(45deg);
  }
}

.preview__text {
  word-break: break-word;
}

.preview__more {
  font-size: 0.8125rem;
  color: $color-text-muted;
  opacity: 0.85;
  padding-left: 1.5rem;
}

.preview__empty {
  margin: 0;
  font-size: 0.875rem;
  color: $color-text-muted;
  font-style: italic;
}
</style>
