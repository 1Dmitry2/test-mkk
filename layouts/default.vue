<template>
  <div class="layout">
    <header class="layout__header">
      <NuxtLink to="/" class="layout__brand">Заметки</NuxtLink>
    </header>
    <main class="layout__main">
      <slot />
    </main>
  </div>
</template>

<style scoped lang="scss">
.layout {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
}

.layout__header {
  position: sticky;
  top: 0;
  z-index: 10;
  padding: 1rem 1.25rem;
  background: rgba($color-surface, 0.85);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid $color-border;
}

.layout__brand {
  font-size: 1.125rem;
  font-weight: 700;
  color: $color-text;
  text-decoration: none;
  letter-spacing: -0.02em;

  &:hover {
    color: $color-accent-hover;
    text-decoration: none;
  }
}

.layout__main {
  flex: 1;
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
  padding: 1.25rem 1.25rem 2.5rem;
}
</style>
