<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRatingsStore } from '@/stores/ratings';
import { fetchRating, setRating } from '@/api/jokes';

const props = defineProps<{ jokeId: number }>();
const ratings = useRatingsStore();
ratings.load();

const serverValue = ref<number | null>(null);
const loading = ref(false);

onMounted(async () => {
  try {
    serverValue.value = await fetchRating(props.jokeId);
  } catch {
    serverValue.value = ratings.getRating(props.jokeId);
  }
});

const value = computed({
  get: () => (serverValue.value ?? ratings.getRating(props.jokeId)),
  set: async (v: number) => {
    const prev = value.value;
    serverValue.value = v; // optimistic
    try {
      loading.value = true;
      const saved = await setRating(props.jokeId, v);
      serverValue.value = saved;
      ratings.rate(props.jokeId, saved); // keep local in sync
    } catch {
      // rollback to previous & persist locally
      serverValue.value = prev;
      ratings.rate(props.jokeId, v);
    } finally {
      loading.value = false;
    }
  },
});

const stars = [1,2,3,4,5];
</script>

<template>
  <div class="flex items-center gap-1">
    <button v-for="s in stars" :key="s" class="text-yellow-500 disabled:opacity-50" @click="value = s" :disabled="loading" :aria-pressed="value>=s">
      <span v-if="value>=s">★</span><span v-else>☆</span>
    </button>
    <button class="ml-1 text-xs text-gray-500 underline disabled:opacity-50" @click="value = 0" :disabled="loading">Clear</button>
  </div>
</template> 