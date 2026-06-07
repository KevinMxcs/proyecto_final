<script setup>
import { onMounted, reactive, ref, computed } from 'vue';
import { RouterLink } from 'vue-router';
import axios from 'axios';
import Producto from '@/components/Producto.vue';

const state = reactive({
  productos: [],
  categorias: []
});

const busqueda = ref('');

const productosFiltrados = computed(() =>
  state.productos.filter(p =>
    p.nombre.toLowerCase().includes(busqueda.value.toLowerCase())
  )
);

const obtenerProductos = async () => {
  const resProd = await axios.get('http://localhost:4000/productos');
  const resCat  = await axios.get('http://localhost:4000/categorias');
  state.productos  = resProd.data;
  state.categorias = resCat.data;
};

onMounted(async () => {
  await obtenerProductos();
});
</script>

<template>
  <div class="central-contenedor">
    <h1>Productos</h1>
    <RouterLink to="/" class="btn btn-blue">Inicio</RouterLink>
    <RouterLink to="/productos/add" class="btn btn-green">Añadir Producto</RouterLink>
    <br /><br />

    <input v-model="busqueda" type="text" placeholder="Buscar producto..." />
    <br /><br />

    <p v-if="productosFiltrados.length === 0">No se encontraron productos.</p>

    <table v-else id="posts">
      <tr>
        <th>ID</th>
        <th>Nombre</th>
        <th>Categoría</th>
        <th>Precio</th>
        <th>Stock</th>
        <th>Acción</th>
      </tr>
      <Producto
        v-for="p in productosFiltrados"
        :key="p.id"
        :producto="p"
        :categorias="state.categorias"
        @eliminado="obtenerProductos"
      />
    </table>
  </div>
</template>
