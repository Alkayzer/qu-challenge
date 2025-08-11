import { createApp } from 'vue';
import './style.css';
import App from './App.vue';
import { router } from './router';
import { createPinia } from 'pinia';
import { VueQueryPlugin, type VueQueryPluginOptions } from '@tanstack/vue-query';
import { initTheme } from '@/lib/theme';

initTheme();

const app = createApp(App);

app.use(router);
app.use(createPinia());

const vueQueryOptions: VueQueryPluginOptions = {
  queryClientConfig: {
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        retry: 1,
      },
    },
  },
};

app.use(VueQueryPlugin, vueQueryOptions);

app.mount('#app');
