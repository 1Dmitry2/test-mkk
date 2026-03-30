<template>
  <component
    :is="to ? NuxtLink : 'button'"
    :to="to"
    :type="to ? undefined : type"
    class="btn"
    :class="[`btn--${variant}`, { 'btn--block': block }]"
    v-bind="$attrs"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
import { NuxtLink } from '#components'

withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
    type?: 'button' | 'submit' | 'reset'
    block?: boolean
    to?: string
  }>(),
  {
    variant: 'primary',
    type: 'button',
    block: false,
  },
)

defineOptions({ inheritAttrs: false })
</script>

<style scoped lang="scss">
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  min-height: 2.5rem;
  padding: 0.5rem 1rem;
  border: 1px solid transparent;
  border-radius: $radius-sm;
  font-size: 0.9375rem;
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;
  transition:
    background $transition-fast,
    border-color $transition-fast,
    color $transition-fast,
    box-shadow $transition-fast;

  &:focus-visible {
    @include focus-ring;
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
}

.btn--block {
  width: 100%;
}

.btn--primary {
  background: $color-accent;
  color: #fff;

  &:hover:not(:disabled) {
    background: $color-accent-hover;
  }
}

.btn--secondary {
  background: $color-surface-elevated;
  border-color: $color-border;
  color: $color-text;

  &:hover:not(:disabled) {
    border-color: $color-text-muted;
  }
}

.btn--danger {
  background: $color-danger;
  color: #fff;

  &:hover:not(:disabled) {
    background: $color-danger-hover;
  }
}

.btn--ghost {
  background: transparent;
  color: $color-text-muted;

  &:hover:not(:disabled) {
    color: $color-text;
    background: rgba(255, 255, 255, 0.06);
  }
}
</style>
