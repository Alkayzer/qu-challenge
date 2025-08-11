<script setup lang="ts">
import type { Joke } from '@/types/joke';
import { useUiStore, type SortKey } from '@/stores/ui';
import RatingStars from '@/components/RatingStars.vue';

const props = defineProps<{ items: Joke[] }>();
const emit = defineEmits<{
  (e: 'delete', id: number): void;
  (e: 'update', payload: { id: number; patch: Partial<Pick<Joke, 'type' | 'setup' | 'punchline'>> }): void;
}>();
const ui = useUiStore();

const toggleSort = (key: SortKey) => {
  if (ui.sortKey === key) ui.sortDir = ui.sortDir === 'asc' ? 'desc' : 'asc';
  else { ui.sortKey = key; ui.sortDir = 'asc'; }
  ui.persist();
};
</script>

<template>
  <div class="overflow-x-auto rounded-lg border bg-white dark:border-gray-700 dark:bg-gray-800">
    <table class="min-w-full text-left text-sm">
      <thead class="sticky top-0 z-10 bg-gray-50 shadow-sm dark:bg-gray-700">
        <tr class="text-gray-700 dark:text-gray-100">
          <th class="px-4 py-3">
            <button class="flex items-center gap-1" @click="toggleSort('id')">ID <span class="text-xs" v-if="ui.sortKey==='id'">{{ ui.sortDir==='asc' ? '▲' : '▼' }}</span></button>
          </th>
          <th class="px-4 py-3">
            <button class="flex items-center gap-1" @click="toggleSort('type')">Type <span class="text-xs" v-if="ui.sortKey==='type'">{{ ui.sortDir==='asc' ? '▲' : '▼' }}</span></button>
          </th>
          <th class="px-4 py-3">
            <button class="flex items-center gap-1" @click="toggleSort('setup')">Setup <span class="text-xs" v-if="ui.sortKey==='setup'">{{ ui.sortDir==='asc' ? '▲' : '▼' }}</span></button>
          </th>
          <th class="px-4 py-3">
            <button class="flex items-center gap-1" @click="toggleSort('punchline')">Punchline <span class="text-xs" v-if="ui.sortKey==='punchline'">{{ ui.sortDir==='asc' ? '▲' : '▼' }}</span></button>
          </th>
          <th class="px-4 py-3">Rating</th>
          <th class="px-4 py-3">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(j, idx) in props.items" :key="j.id" class="border-t hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-700" :class="{ 'bg-gray-50/40 dark:bg-gray-800': idx % 2 === 1 }">
          <td class="px-4 py-3">{{ j.id }}</td>
          <td class="px-4 py-3">
            <input
              :value="j.type"
              :title="String(j.type)"
              @change="emit('update', { id: j.id, patch: { type: ($event.target as HTMLInputElement).value } })"
              class="h-9 w-28 truncate rounded border border-transparent bg-transparent px-2 focus:border-indigo-500 focus:outline-none dark:focus:border-indigo-400"
            />
          </td>
          <td class="px-4 py-3">
            <input
              :value="j.setup"
              :title="j.setup"
              @change="emit('update', { id: j.id, patch: { setup: ($event.target as HTMLInputElement).value } })"
              class="h-9 w-full truncate rounded border border-transparent bg-transparent px-2 focus:border-indigo-500 focus:outline-none dark:focus:border-indigo-400"
            />
          </td>
          <td class="px-4 py-3">
            <input
              :value="j.punchline"
              :title="j.punchline"
              @change="emit('update', { id: j.id, patch: { punchline: ($event.target as HTMLInputElement).value } })"
              class="h-9 w-full truncate rounded border border-transparent bg-transparent px-2 focus:border-indigo-500 focus:outline-none dark:focus:border-indigo-400"
            />
          </td>
          <td class="px-4 py-3"><RatingStars :joke-id="j.id" /></td>
          <td class="px-4 py-3">
            <button class="rounded-md border border-gray-300 bg-white px-2 py-1 text-xs shadow-sm hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100" @click="emit('delete', j.id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template> 