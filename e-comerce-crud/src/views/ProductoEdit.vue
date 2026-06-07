<script setup>
import axios from 'axios';
import { onMounted, reactive, ref } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import router from '@/router';
import ProductoForm from '@/components/ProductoForm.vue';

const route = useRoute();
const productoId = route.params.id;

const state = reactive({ categorias: [] });
const producto = ref(null);

onMounted(async () => {
  const resProd = await axios.get(`http://localhost:4000/productos/${productoId}`);
  const resCat  = await axios.get('http://localhost:4000/categorias');
  producto.value   = resProd.data;
  state.categorias = resCat.data;
});

const guardar = async (form) => {
  await axios.put(`http://localhost:4000/productos/${productoId}`, {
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
    <h1>Editar Producto</h1>
    <br />
    <ProductoForm
      v-if="producto"
      :categorias="state.categorias"
      :productoEditar="producto"
      @guardar="guardar"
    />
  </div>
</template>
