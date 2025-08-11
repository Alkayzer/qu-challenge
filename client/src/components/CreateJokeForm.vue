<script setup lang="ts">
import { reactive, ref } from 'vue';
import { useMutation } from '@tanstack/vue-query';
import { createJoke } from '@/api/jokes';

const emit = defineEmits<{ (e: 'created'): void; (e: 'cancel'): void }>();
const creating = reactive({ type: 'general', setup: '', punchline: '' });
const isSubmitting = ref(false);
const errorMsg = ref<string | null>(null);

const mCreate = useMutation({
  mutationFn: () => createJoke({ type: creating.type.trim(), setup: creating.setup.trim(), punchline: creating.punchline.trim() }),
});

const onSubmit = async () => {
  errorMsg.value = null;
  if (!creating.type.trim() || !creating.setup.trim() || !creating.punchline.trim()) return;
  try {
    isSubmitting.value = true;
    await mCreate.mutateAsync();
    creating.type = 'general'; creating.setup = creating.punchline = '';
    emit('created');
  } catch (e: any) {
    errorMsg.value = e?.message || 'Failed to create';
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<template>
  <form class="space-y-3" @submit.prevent="onSubmit">
    <div class="grid grid-cols-1 gap-2 md:grid-cols-3">
      <select v-model="creating.type" class="h-10 rounded-md border border-gray-300 px-3 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100">
        <option value="general">general</option>
        <option value="knock-knock">knock-knock</option>
        <option value="programming">programming</option>
        <option value="dad">dad</option>
      </select>
      <input v-model="creating.setup" placeholder="setup" class="h-10 rounded-md border border-gray-300 px-3 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100" />
      <input v-model="creating.punchline" placeholder="punchline" class="h-10 rounded-md border border-gray-300 px-3 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100" />
    </div>
    <div v-if="errorMsg" class="rounded-md border border-red-200 bg-red-50 p-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-200">{{ errorMsg }}</div>
    <div class="flex justify-end gap-2">
      <button type="button" class="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100" @click="emit('cancel')">Cancel</button>
      <button type="submit" class="rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-500 disabled:opacity-50" :disabled="isSubmitting || !creating.type.trim() || !creating.setup.trim() || !creating.punchline.trim()" :aria-busy="isSubmitting">
        <span v-if="isSubmitting">Creating…</span>
        <span v-else>Create</span>
      </button>
    </div>
  </form>
</template> 