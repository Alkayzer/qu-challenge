<script setup lang="ts">
import { computed, watch, ref } from 'vue';
import { useQuery, useQueryClient, useMutation } from '@tanstack/vue-query';
import { fetchAllJokes, restoreJoke, fetchDeletedJokes, fetchRandomJoke, setRating, fetchRating, deleteJoke, updateJoke } from '@/api/jokes';
import type { Joke } from '@/types/joke';
import FiltersBar from '@/components/FiltersBar.vue';
import Pagination from '@/components/Pagination.vue';
import CreateJokeForm from '@/components/CreateJokeForm.vue';
import { useUiStore } from '@/stores/ui';
import JokesTable from '@/components/JokesTable.vue';
import DeletedModal from '@/components/DeletedModal.vue';
import RandomJokeModal from '@/components/RandomJokeModal.vue';
import Modal from '@/components/Modal.vue';

const ui = useUiStore();
ui.load();

const showDeleted = ref(false);
const qc = useQueryClient();

const { data: jokesData, isLoading, isError, refetch } = useQuery({
  queryKey: ['jokes-all', showDeleted],
  queryFn: () => fetchAllJokes(showDeleted.value),
  staleTime: 30_000,
  refetchOnWindowFocus: false,
  refetchOnReconnect: false,
});

const { data: deletedData, isFetching: isFetchingDeleted, refetch: refetchDeleted } = useQuery({
  queryKey: ['jokes-deleted'],
  queryFn: () => fetchDeletedJokes(),
  staleTime: 30_000,
  refetchOnWindowFocus: false,
  refetchOnReconnect: false,
});

const lastError = ref<string | null>(null);

 const invalidateJokes = () => {
  qc.invalidateQueries({ predicate: q => Array.isArray(q.queryKey) && (q.queryKey[0] === 'jokes-all' || q.queryKey[0] === 'jokes-deleted') });
};

const mRestore = useMutation({
  mutationFn: (id: number) => restoreJoke(id),
  onSuccess: async () => { invalidateJokes(); },
  onError: (e: any) => { lastError.value = e?.message || 'Restore failed'; },
});

const mDelete = useMutation({
  mutationFn: (id: number) => deleteJoke(id),
  onSuccess: async () => { invalidateJokes(); },
  onError: (e: any) => { lastError.value = e?.message || 'Delete failed'; },
});

const isDeleting = computed(() => mDelete.isPending.value);

const mUpdate = useMutation({
  mutationFn: (p: { id: number; patch: Partial<Pick<Joke, 'type' | 'setup' | 'punchline'>> }) => updateJoke(p.id, p.patch),
  onSuccess: async () => { invalidateJokes(); },
  onError: (e: any) => { lastError.value = e?.message || 'Update failed'; },
});

type UpdatePayload = { id: number; patch: Partial<Pick<Joke, 'type' | 'setup' | 'punchline'>> };
const onUpdate = (payload: UpdatePayload) => {
  mUpdate.mutate(payload);
};

// Delete confirmation modal state
const openConfirmDelete = ref(false);
const pendingDeleteId = ref<number | null>(null);

const requestDelete = (id: number) => {
  lastError.value = null;
  pendingDeleteId.value = id;
  openConfirmDelete.value = true;
};

const confirmDelete = () => {
  if (pendingDeleteId.value == null) return;
  mDelete.mutate(pendingDeleteId.value, {
    onSuccess: () => {
      openConfirmDelete.value = false;
      pendingDeleteId.value = null;
    },
  });
};

const filtered = computed<Joke[]>(() => {
  const list = jokesData?.value ?? [];
  const byType = ui.selectedType ? list.filter(j => j.type === ui.selectedType) : list;
  const q = ui.search.trim().toLowerCase();
  if (!q) return byType;
  return byType.filter(j => `${j.setup} ${j.punchline}`.toLowerCase().includes(q));
});

const sorted = computed<Joke[]>(() => {
  const list = [...filtered.value];
  const key = ui.sortKey;
  const dir = ui.sortDir === 'asc' ? 1 : -1;
  return list.sort((a, b) => {
    const va = (a[key] as unknown) as string | number;
    const vb = (b[key] as unknown) as string | number;
    if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * dir;
    return String(va).localeCompare(String(vb)) * dir;
  });
});

const totalPages = computed(() => Math.max(1, Math.ceil(sorted.value.length / ui.pageSize)));
const pageItems = computed<Joke[]>(() => {
  const start = (ui.currentPage - 1) * ui.pageSize;
  return sorted.value.slice(start, start + ui.pageSize);
});

watch([filtered, () => ui.pageSize], () => { ui.currentPage = 1; ui.persist(); });

const refreshing = ref(false);
const onRefresh = async () => {
  lastError.value = null;
  refreshing.value = true;
  const minDelay = new Promise(resolve => setTimeout(resolve, 700));
  await Promise.all([refetch(), minDelay]);
  refreshing.value = false;
};

// Modals
const openCreate = ref(false);
const openDeleted = ref(false);

// Random joke modal state
const openRandom = ref(false);
const randomJoke = ref<Joke | null>(null);
const loadingRandom = ref(false);

const loadRandom = async () => {
  loadingRandom.value = true;
  try {
    const j = await fetchRandomJoke();
    const r = await fetchRating(j.id);
    randomJoke.value = { ...j, rating: r } as Joke;
  } catch (e: any) {
    lastError.value = e?.message || 'Failed to fetch random joke';
  } finally {
    loadingRandom.value = false;
  }
};

const mSetRating = useMutation({
  mutationFn: async (p: { id: number; rating: number }) => setRating(p.id, p.rating),
  onSuccess: () => { invalidateJokes(); },
});
const setRandomRating = (n: number) => {
  if (!randomJoke.value) return;
  randomJoke.value = { ...randomJoke.value, rating: n } as Joke;
  mSetRating.mutate({ id: randomJoke.value.id, rating: n });
};
</script>

<template>
  <section>
    <div class="mb-4">
      <FiltersBar @refresh="onRefresh">
        <template #actions-right>
          <button class="h-10 rounded-md border border-dashed border-gray-300 bg-white px-3 text-sm shadow-sm hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100" @click="openCreate = true">+ New joke</button>
          <button class="h-10 rounded-md border border-gray-300 bg-white px-3 text-sm shadow-sm hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100" @click="openDeleted = true; refetchDeleted()">View deleted</button>
          <button class="h-10 rounded-md bg-indigo-600 px-3 text-sm font-medium text-white shadow-sm hover:bg-indigo-500" @click="openRandom=true; loadRandom()">Random joke</button>
        </template>
      </FiltersBar>
    </div>

    <div v-if="lastError" class="mb-3 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-200">{{ lastError }}</div>

    <div v-if="isLoading || refreshing" class="space-y-2">
      <div class="h-8 w-48 animate-pulse rounded bg-gray-200 dark:bg-gray-700"></div>
      <div class="overflow-hidden rounded-lg border bg-white dark:border-gray-700 dark:bg-gray-800">
        <div class="h-10 animate-pulse bg-gray-100 dark:bg-gray-700"></div>
        <div class="h-24 animate-pulse bg-gray-50 dark:bg-gray-800"></div>
      </div>
    </div>

    <div v-else-if="isError" class="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-gray-800 dark:bg-red-900/20 dark:text-red-200">Failed to load jokes.</div>

    <template v-else>
      <div v-if="pageItems.length === 0" class="rounded-md border bg-white p-6 text-center text-gray-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300">No jokes found. Try adjusting filters.</div>

      <div v-else>
        <JokesTable :items="pageItems" @delete="requestDelete" @update="onUpdate" />
      </div>

      <Pagination :total-pages="totalPages" />
    </template>

    <!-- Create Modal -->
    <Modal :open="openCreate" title="Create joke" @close="openCreate=false">
      <CreateJokeForm @created="openCreate=false; invalidateJokes()" @cancel="openCreate=false" />
    </Modal>

    <!-- Deleted history Modal -->
    <DeletedModal :open="openDeleted" :items="(deletedData ?? []).filter((j: Joke) => j.deleted_at)" :loading="isFetchingDeleted" @close="openDeleted=false" @restore="(id: number) => mRestore.mutate(id)" />

    <!-- Random joke Modal -->
    <RandomJokeModal :open="openRandom" :joke="randomJoke" :loading="loadingRandom" @close="openRandom=false" @another="loadRandom" @rate="setRandomRating" />

    <!-- Confirm delete Modal -->
    <Modal :open="openConfirmDelete" title="Confirm delete" @close="openConfirmDelete=false">
      <div class="space-y-4">
        <p class="text-sm text-gray-700 dark:text-gray-200">Are you sure you want to delete this joke? You can restore it later from Deleted jokes.</p>
        <div class="flex justify-end gap-2">
          <button type="button" class="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100" @click="openConfirmDelete=false">Cancel</button>
          <button type="button" class="rounded-md bg-red-600 px-3 py-2 text-sm font-medium text-white shadow-sm hover:bg-red-500 disabled:opacity-50" :disabled="isDeleting" :aria-busy="isDeleting ? 'true' : undefined" @click="confirmDelete">Delete</button>
        </div>
      </div>
    </Modal>
  </section>
</template> 