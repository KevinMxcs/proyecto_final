<script setup>
import axios from 'axios';
import { onMounted, reactive } from 'vue';
import { RouterLink } from 'vue-router';
import router from '@/router';
import ProductoForm from '@/components/ProductoForm.vue';

const state = reactive({ categorias: [] });

onMounted(async () => {
  const res = await axios.get('http://localhost:4000/categorias');
  state.categorias = res.data;
});

const guardar = async (form) => {
  const resProd = await axios.get('http://localhost:4000/productos');
  const maxId   = resProd.data.reduce((max, p) => Number(p.id) > max ? Number(p.id) : max, 0);
  await axios.post('http://localhost:4000/productos', {
    id:          maxId + 1,
    nombre:      form.nombre,
    precio:      form.precio,
    stock:       form.stock,
    categoriaId: form.categoriaId
  });
  router.push('/productos');
};
</script>

<template>
  <div class="central-contenedor">
    <RouterLink to="/productos" class="btn btn-green">Volver a Productos</RouterLink>
    <br /><br />
    <h1>Nuevo Producto</h1>
    <br />
    <ProductoForm :categorias="state.categorias" @guardar="guardar" />
  </div>
</template>
