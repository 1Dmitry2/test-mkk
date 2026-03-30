<template>
  <div class="editor">
    <p class="editor__label" id="todo-list-label">Список задач</p>
    <ul class="editor__list" role="list" aria-labelledby="todo-list-label">
      <li v-for="(todo, idx) in model" :key="todo.id" class="editor__row">
        <label class="editor__check-wrap">
          <input
            class="editor__checkbox"
            type="checkbox"
            :checked="todo.done"
            @change="toggle(idx, ($event.target as HTMLInputElement).checked)"
          />
          <span class="sr-only">Выполнено</span>
        </label>
        <input
          v-model="todo.text"
          class="editor__input"
          type="text"
          placeholder="Текст задачи"
          @blur="emit('fieldCommit')"
        />
        <button
          type="button"
          class="editor__remove"
          aria-label="Удалить задачу"
          @click="removeAt(idx)"
        >
          ×
        </button>
      </li>
    </ul>
    <AppButton variant="secondary" type="button" class="editor__add" @click="add">
      + Добавить задачу
    </AppButton>
  </div>
</template>

<script setup lang="ts">
import type { TodoItem } from '~/types/note'
import { createEmptyTodo } from '~/types/note'

const model = defineModel<TodoItem[]>({ required: true })

const emit = defineEmits<{
  fieldCommit: []
  structureChange: []
}>()

function toggle(i: number, done: boolean) {
  const t = model.value[i]
  if (!t) return
  t.done = done
  emit('structureChange')
}

function removeAt(i: number) {
  model.value = model.value.filter((_, j) => j !== i)
  emit('structureChange')
}

function add() {
  model.value = [...model.value, createEmptyTodo()]
  emit('structureChange')
}
</script>

<style scoped lang="scss">
.editor__label {
  margin: 0 0 0.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: $color-text-muted;
}

.editor__list {
  list-style: none;
  margin: 0 0 0.75rem;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.editor__row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.editor__check-wrap {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  cursor: pointer;
}

.editor__checkbox {
  width: 1.125rem;
  height: 1.125rem;
  accent-color: $color-accent;
  cursor: pointer;
}

.editor__input {
  flex: 1;
  min-width: 0;
  min-height: 2.5rem;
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

.editor__remove {
  flex-shrink: 0;
  width: 2.25rem;
  height: 2.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: $radius-sm;
  background: transparent;
  color: $color-text-muted;
  font-size: 1.25rem;
  line-height: 1;
  cursor: pointer;
  transition:
    background $transition-fast,
    color $transition-fast;

  &:hover {
    background: rgba($color-danger, 0.15);
    color: $color-danger;
  }

  &:focus-visible {
    @include focus-ring;
  }
}

.editor__add {
  width: 100%;

  @media (min-width: $breakpoint-md) {
    width: auto;
  }
}
</style>
