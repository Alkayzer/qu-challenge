<script setup lang="ts">
import Modal from '@/components/Modal.vue';
import type { Joke } from '@/types/joke';

defineProps<{ open: boolean; joke: Joke | null; loading?: boolean }>();
const emit = defineEmits<{ (e: 'close'): void; (e: 'another'): void; (e: 'rate', rating: number): void }>();
</script>

<template>
  <Modal :open="open" title="Random joke" @close="emit('close')">
    <div class="space-y-4">
      <div class="flex items-start justify-between gap-4">
        <div class="min-w-0">
          <div class="text-sm text-gray-600 dark:text-gray-300">{{ joke?.type }}</div>
          <div class="text-base font-medium dark:text-gray-100">{{ joke?.setup }}</div>
          <div class="text-base dark:text-gray-100">{{ joke?.punchline }}</div>
        </div>
        <button class="h-9 rounded-md border border-gray-300 bg-white px-3 text-sm shadow-sm hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100" :disabled="loading" @click="emit('another')">{{ loading ? 'Loading…' : 'Another' }}</button>
      </div>
      <div v-if="joke" class="flex items-center gap-2">
        <span class="text-sm text-gray-600 dark:text-gray-300">Rate:</span>
        <div class="flex gap-1">
          <button v-for="n in 5" :key="n" class="text-xl text-yellow-500" :aria-label="`rate ${n}`" @click="emit('rate', n)">{{ n <= (joke?.rating ?? 0) ? '★' : '☆' }}</button>
          <button class="ml-1 text-xs text-gray-500 underline" @click="emit('rate', 0)">Clear</button>
        </div>
      </div>
    </div>
  </Modal>
</template> 