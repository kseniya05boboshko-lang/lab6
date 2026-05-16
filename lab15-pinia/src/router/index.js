import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AddView from '../views/AddView.vue'
import TaskView from '../views/TaskView.vue'
import CompleteView from '../views/CompleteView.vue'
import DeleteView from '../views/DeleteView.vue'
import AboutView from '../views/AboutView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: HomeView },
    { path: '/add', component: AddView },
    { path: '/task/:id', component: TaskView },
    { path: '/task/:id/complete', component: CompleteView },
    { path: '/task/:id/delete', component: DeleteView },
    { path: '/about', component: AboutView }
  ]
})

export default router