<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useUiStore } from '@/stores/ui';

const ui = useUiStore();
ui.load();
const { search, selectedType, pageSize, sortDir } = storeToRefs(ui);

const TYPES = ['general','knock-knock','programming','dad'] as const;
const emit = defineEmits<{ (e: 'refresh'): void }>();
</script>

<template>
  <div class="mb-4 grid gap-3">
    <div class="flex flex-col gap-3 md:flex-row md:items-center">
      <div class="order-2 w-full md:order-1 md:flex-1">
        <div class="relative w-full">
          <input
            v-model="search"
            type="text"
            placeholder="Search jokes..."
            class="h-10 w-full rounded-md border border-gray-300 px-3 pl-9 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
            @input="ui.persist()"
          />
          <span class="pointer-events-none absolute left-2 top-2.5 text-gray-400">🔎</span>
        </div>
      </div>
      <div class="order-1 flex flex-wrap items-center gap-2 md:order-2 md:ml-auto md:justify-end">
        <slot name="actions-right" />
      </div>
    </div>

    <div class="flex flex-wrap items-center gap-4">
      <select
        v-model="selectedType"
        class="h-10 rounded-md border border-gray-300 px-3 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
        @change="ui.resetPage(); ui.persist()"
      >
        <option value="">All types</option>
        <option v-for="t in TYPES" :key="t" :value="t">{{ t }}</option>
      </select>

      <div class="flex h-10 items-center gap-2">
        <span class="text-sm text-gray-600 dark:text-gray-300">Sort:</span>
        <select
          v-model="sortDir"
          class="h-10 rounded-md border border-gray-300 px-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
          @change="ui.sortKey='id'; ui.resetPage(); ui.persist()"
        >
          <option value="asc">ID ↑</option>
          <option value="desc">ID ↓</option>
        </select>
      </div>

      <div class="flex h-10 items-center gap-2">
        <span class="text-sm text-gray-600 dark:text-gray-300">Page size:</span>
        <select
          v-model.number="pageSize"
          class="h-10 rounded-md border border-gray-300 px-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
          @change="ui.resetPage(); ui.persist()"
        >
          <option :value="5">5</option>
          <option :value="10">10</option>
          <option :value="20">20</option>
          <option :value="50">50</option>
        </select>
      </div>

      <button
        class="h-10 rounded-md bg-indigo-600 px-3 font-medium text-white shadow-sm hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400"
        @click="emit('refresh')"
      >
        Refresh
      </button>
    </div>
  </div>
</template> 