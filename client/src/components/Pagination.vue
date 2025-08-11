<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useUiStore } from '@/stores/ui';

const props = defineProps<{ totalPages: number }>();
const ui = useUiStore();
const { currentPage } = storeToRefs(ui);

const prev = () => { if (currentPage.value > 1) ui.setPage(currentPage.value - 1); ui.persist(); };
const next = () => { if (currentPage.value < props.totalPages) ui.setPage(currentPage.value + 1); ui.persist(); };
</script>

<template>
  <div class="mt-4 flex items-center justify-center gap-2">
    <button class="rounded-md border border-gray-300 bg-white px-3 py-1 text-sm shadow-sm hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100" @click="prev">Prev</button>
    <span class="text-sm dark:text-gray-300">Page {{ currentPage }} / {{ props.totalPages }}</span>
    <button class="rounded-md border border-gray-300 bg-white px-3 py-1 text-sm shadow-sm hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100" @click="next">Next</button>
  </div>
</template> 