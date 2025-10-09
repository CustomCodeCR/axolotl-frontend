import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ProductoView from '../views/ProductoView.vue'
import ClienteView from '../views/ClienteView.vue'
import PedidoView from '../views/PedidoView.vue'
import InventarioView from '@/views/InventarioView.vue'
import SignUpView from '@/views/SignUpView.vue'
import LoginView from '@/views/LogInView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/productos',
      name: 'productos',
      component: ProductoView,
    },
    {
      path: '/clientes',
      name: 'clientes',
      component: ClienteView,
    },
    {
      path: '/pedidos',
      name: 'pedidos',
      component: PedidoView,
    },
    {
      path: '/inventario',
      name: 'inventario',
      component: InventarioView,
    },
    {
      path: '/signup',
      name: 'signup',
      component: SignUpView,
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
    }
  ],
})

export default router
