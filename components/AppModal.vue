<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="modelValue"
        class="modal"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="titleId"
      >
        <div class="modal__backdrop" @click.self="onCancel" />
        <div class="modal__panel" ref="panelRef">
          <h2 :id="titleId" class="modal__title">{{ title }}</h2>
          <div class="modal__body">
            <slot>{{ message }}</slot>
          </div>
          <div class="modal__actions">
            <AppButton variant="ghost" type="button" @click="onCancel">
              {{ cancelLabel }}
            </AppButton>
            <AppButton
              v-if="confirmLabel"
              :variant="danger ? 'danger' : 'primary'"
              type="button"
              @click="onConfirm"
            >
              {{ confirmLabel }}
            </AppButton>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    modelValue: boolean
    title: string
    message?: string
    confirmLabel?: string
    cancelLabel?: string
    danger?: boolean
  }>(),
  {
    message: '',
    confirmLabel: 'OK',
    cancelLabel: 'Отмена',
    danger: false,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  confirm: []
  cancel: []
}>()

const titleId = `modal-title-${useId()}`
const panelRef = ref<HTMLElement | null>(null)

function onConfirm() {
  emit('confirm')
  emit('update:modelValue', false)
}

function onCancel() {
  emit('cancel')
  emit('update:modelValue', false)
}

function onKeydown(e: KeyboardEvent) {
  if (!props.modelValue) return
  if (e.key === 'Escape') {
    e.preventDefault()
    onCancel()
  }
}

watch(
  () => props.modelValue,
  async (open) => {
    if (!import.meta.client) return
    if (open) {
      window.addEventListener('keydown', onKeydown)
      await nextTick()
      const root = panelRef.value?.querySelector<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      root?.focus()
    } else {
      window.removeEventListener('keydown', onKeydown)
    }
  },
)

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<style scoped lang="scss">
.modal {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

.modal__backdrop {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(4px);
}

.modal__panel {
  position: relative;
  width: min(100%, 400px);
  padding: 1.25rem 1.25rem 1rem;
  background: $color-surface-elevated;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  box-shadow: $shadow-soft;
}

.modal__title {
  margin: 0 0 0.75rem;
  font-size: 1.125rem;
  font-weight: 600;
}

.modal__body {
  margin-bottom: 1.25rem;
  color: $color-text-muted;
  font-size: 0.9375rem;
}

.modal__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: flex-end;
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity $transition-fast;

  .modal__panel {
    transition:
      transform $transition-fast,
      opacity $transition-fast;
  }
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;

  .modal__panel {
    transform: translateY(8px) scale(0.98);
    opacity: 0;
  }
}
</style>
