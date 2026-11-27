import { createRouter, createWebHistory } from 'vue-router';
import { useSession } from './stores/session';
import ContactDetail from './views/ContactDetail.vue';
import ContactList from './views/ContactList.vue';
import ContactNew from './views/ContactNew.vue';
import NotFound from './views/NotFound.vue';

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: ContactList },
    { path: '/contacts/new', component: ContactNew, meta: { requiresAuth: true } },
    // props: true passes :id to the component as a prop
    { path: '/contacts/:id', component: ContactDetail, props: true },
    // Loaded only when visited
    { path: '/settings', component: () => import('./views/Settings.vue') },
    { path: '/:pathMatch(.*)*', component: NotFound },
  ],
});

// Guard: return a location to redirect, nothing to continue
router.beforeEach((to) => {
  if (to.meta.requiresAuth && !useSession().signedIn)
    return { path: '/', query: { signin: 'required' } };
});
