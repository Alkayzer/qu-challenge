<script setup lang="ts">
import { isDark, toggleTheme } from '@/lib/theme';
</script>

<template>
  <div class="mx-auto max-w-6xl p-6">
    <header class="mb-6 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="grid h-10 w-10 place-items-center rounded-lg bg-indigo-600 text-white dark:bg-indigo-500">😄</div>
        <div>
          <h1 class="text-2xl font-semibold dark:text-gray-100">Jokes App</h1>
          <p class="text-sm text-gray-600 dark:text-gray-400">Browse, filter, sort and rate your favorite jokes</p>
        </div>
      </div>
      <button
        class="inline-flex h-9 w-9 items-center justify-center rounded-md border border-gray-300 bg-white text-lg shadow-sm hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700"
        :aria-pressed="isDark"
        :title="isDark ? 'Switch to light' : 'Switch to dark'"
        @click="toggleTheme()"
      >
        <span v-if="isDark">☀️</span>
        <span v-else>🌙</span>
      </button>
    </header>
    <main class="dark:text-gray-100">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
