<script setup lang="ts">
import Modal from '@/components/Modal.vue';
import type { Joke } from '@/types/joke';

defineProps<{ open: boolean; items: Joke[]; loading?: boolean }>();
const emit = defineEmits<{ (e: 'close'): void; (e: 'restore', id: number): void }>();
</script>

<template>
  <Modal :open="open" title="Deleted jokes" @close="emit('close')">
    <div v-if="loading" class="space-y-2">
      <div class="h-8 w-48 animate-pulse rounded bg-gray-200 dark:bg-gray-700"></div>
      <div class="h-24 animate-pulse rounded bg-gray-200 dark:bg-gray-700"></div>
    </div>
    <div v-else class="overflow-x-auto rounded-lg border bg-white dark:border-gray-700 dark:bg-gray-800">
      <table class="min-w-full text-left text-sm">
        <thead class="bg-gray-50 dark:bg-gray-700">
          <tr class="text-gray-700 dark:text-gray-100">
            <th class="px-4 py-3">ID</th>
            <th class="px-4 py-3">Type</th>
            <th class="px-4 py-3">Setup</th>
            <th class="px-4 py-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="j in items" :key="j.id" class="border-t dark:border-gray-700">
            <td class="px-4 py-3">{{ j.id }}</td>
            <td class="px-4 py-3">{{ j.type }}</td>
            <td class="px-4 py-3">{{ j.setup }}</td>
            <td class="px-4 py-3">
              <button class="rounded-md bg-indigo-600 px-2 py-1 text-xs font-medium text-white shadow-sm hover:bg-indigo-500" @click="emit('restore', j.id)">Restore</button>
            </td>
          </tr>
          <tr v-if="!items.length">
            <td class="px-4 py-6 text-center text-sm text-gray-500 dark:text-gray-400" colspan="4">No deleted jokes.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </Modal>
</template> 