<script setup>
import { RouterLink } from 'vue-router';
</script>

<template>
  <nav class="navbar">
    <span>E-Commerce</span>
    <div>
      <RouterLink to="/">Inicio</RouterLink>
      <RouterLink to="/productos">Productos</RouterLink>
      <RouterLink to="/categorias">Categorías</RouterLink>
      <RouterLink to="/ordenes">Órdenes</RouterLink>
      <RouterLink to="/usuarios">Usuarios</RouterLink>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  background: #2c3e50;
  padding: 12px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.navbar span {
  color: white;
  font-weight: 700;
}

.navbar a {
  color: #ccc;
  text-decoration: none;
  margin-left: 20px;
}

.navbar a:hover,
.navbar a.router-link-active {
  color: white;
}
</style>
