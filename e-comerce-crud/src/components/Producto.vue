<script setup>
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import axios from 'axios';

const props = defineProps({
  producto: Object,
  categorias: Array
});

const emit = defineEmits(['eliminado']);

const categoriaNombre = computed(() =>
  props.categorias.find(c => Number(c.id) === Number(props.producto.categoriaId))?.nombre ?? '-'
);

const eliminar = async (id) => {
  const confirmar = window.confirm('¿Deseas eliminar este producto?');
  if (confirmar) {
    await axios.delete(`http://localhost:4000/productos/${id}`);
    emit('eliminado');
  }
};
</script>

<template>
  <tr>
    <td>{{ producto.id }}</td>
    <td>{{ producto.nombre }}</td>
    <td>{{ categoriaNombre }}</td>
    <td>${{ producto.precio.toFixed(2) }}</td>
    <td>{{ producto.stock }}</td>
    <td>
      <RouterLink :to="`/productos/${producto.id}/edit`" class="btn btn-blue">Editar</RouterLink>
      <button @click="eliminar(producto.id)" class="btn btn-red">Eliminar</button>
    </td>
  </tr>
</template>
