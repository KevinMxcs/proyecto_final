import { createRouter, createWebHistory } from 'vue-router';
import home from '@/views/home.vue';

const routes = [
  { path: '/',                   name: 'home',          component: home },
  { path: '/productos',          name: 'productos',     component: () => import('@/views/Productos.vue') },
  { path: '/productos/add',      name: 'producto-add',  component: () => import('@/views/ProductoAdd.vue') },
  { path: '/productos/:id/edit', name: 'producto-edit', component: () => import('@/views/ProductoEdit.vue') },
  { path: '/categorias',         name: 'categorias',    component: () => import('@/views/Categorias.vue') },
  { path: '/ordenes',            name: 'ordenes',       component: () => import('@/views/Ordenes.vue') },
  { path: '/ordenes/:id',        name: 'orden-detalle', component: () => import('@/views/OrdenDetalle.vue') },
  { path: '/usuarios',           name: 'usuarios',      component: () => import('@/views/Usuarios.vue') },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

export default router;
