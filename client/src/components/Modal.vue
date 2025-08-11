<script setup lang="ts">
defineProps<{ open: boolean; title?: string }>();
const emit = defineEmits<{ (e: 'close'): void }>();
</script>

<template>
  <teleport to="body">
    <transition
      enter-active-class="transition ease-out duration-200"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition ease-in duration-150"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="open" class="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" @click.self="emit('close')">
        <div class="w-full max-w-3xl rounded-md border bg-white shadow-xl dark:border-gray-700 dark:bg-gray-800">
          <div class="flex items-center justify-between border-b px-4 py-2 dark:border-gray-700">
            <h3 class="text-sm font-medium">{{ title }}</h3>
            <button class="rounded px-2 py-1 text-sm text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700" @click="emit('close')">Close</button>
          </div>
          <div class="p-4">
            <slot />
          </div>
        </div>
      </div>
    </transition>
  </teleport>
</template> 