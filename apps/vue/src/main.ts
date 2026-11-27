import { createPinia } from 'pinia';
import { createApp } from 'vue';
import { startMockApi } from '../../shared/mocks';
import App from './App.vue';
import { router } from './router';
import '../../shared/app.css';

await startMockApi(); // mock the API before the first request

const app = createApp(App);
app.use(createPinia()); // before the router, so guards can use stores
app.use(router);
app.mount('#app');
