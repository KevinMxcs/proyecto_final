<script setup>
import { RouterLink } from 'vue-router';
</script>

<template>
  <div class="central-contenedor">
    <h1>E-Commerce</h1>
    <p>Selecciona una sección:</p>
    <br />
    <RouterLink to="/productos"  class="btn btn-blue">Productos</RouterLink>
    <RouterLink to="/categorias" class="btn btn-green">Categorías</RouterLink>
    <RouterLink to="/ordenes"    class="btn btn-blue">Órdenes</RouterLink>
    <RouterLink to="/usuarios"   class="btn btn-green">Usuarios</RouterLink>
  </div>
</template>
