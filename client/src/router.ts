import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '@/views/HomeView.vue';
import { useUiStore } from '@/stores/ui';

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
  ],
});

router.afterEach((to) => {
  const ui = useUiStore();
  const { q, type, sort, dir, page, size } = to.query as Record<string, string>;
  if (q !== undefined) ui.search = String(q);
  if (type !== undefined) ui.selectedType = String(type);
  if (sort === 'id' || sort === 'type' || sort === 'setup' || sort === 'punchline') ui.sortKey = sort;
  if (dir === 'asc' || dir === 'desc') ui.sortDir = dir;
  if (page !== undefined) ui.currentPage = Math.max(1, parseInt(String(page)) || 1);
  if (size !== undefined) ui.pageSize = Math.max(1, parseInt(String(size)) || 10);
  ui.persist();
});

let syncTimer: number | undefined;
const scheduleSync = (_: any, ui: ReturnType<typeof useUiStore>) => {
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    const query: Record<string, string> = {
      q: ui.search || '',
      type: ui.selectedType || '',
      sort: ui.sortKey,
      dir: ui.sortDir,
      page: String(ui.currentPage),
      size: String(ui.pageSize),
    };
    Object.keys(query).forEach(k => { if (!query[k]) delete query[k]; });
    if (router.currentRoute.value.name === 'home') router.replace({ name: 'home', query });
  }, 200) as unknown as number;
};

router.afterEach(() => {
  const ui = useUiStore();
  scheduleSync(router.currentRoute.value, ui);
}); 