<script setup>
import { onMounted, reactive } from 'vue';
import { RouterLink } from 'vue-router';
import axios from 'axios';
import CategoriaForm from '@/components/CategoriaForm.vue';

const state = reactive({
  categorias: [],
  categoriaSeleccionada: null
});

onMounted(async () => {
  await obtenerCategorias();
});

const obtenerCategorias = async () => {
  const res = await axios.get('http://localhost:4000/categorias');
  state.categorias = res.data;
};

const seleccionarCategoria = (cat) => {
  state.categoriaSeleccionada = { ...cat };
};

const cancelarEdicion = () => {
  state.categoriaSeleccionada = null;
};

const guardarCategoria = async (categoria) => {
  if (categoria.id) {
    await axios.put(`http://localhost:4000/categorias/${categoria.id}`, {
      nombre:      categoria.nombre,
      descripcion: categoria.descripcion
    });
  } else {
    const resCat = await axios.get('http://localhost:4000/categorias');
    const maxId  = resCat.data.reduce((max, c) => Number(c.id) > max ? Number(c.id) : max, 0);
    await axios.post('http://localhost:4000/categorias', {
      id:          maxId + 1,
      nombre:      categoria.nombre,
      descripcion: categoria.descripcion
    });
  }
  state.categoriaSeleccionada = null;
  await obtenerCategorias();
};

const borrarCategoria = async (id) => {
  if (window.confirm('¿Deseas eliminar esta categoría?')) {
    await axios.delete(`http://localhost:4000/categorias/${id}`);
    await obtenerCategorias();
  }
};
</script>

<template>
  <div class="central-contenedor">
    <h1>Categorías</h1>
    <RouterLink to="/" class="btn btn-blue">Inicio</RouterLink>
    <br /><br />

    <CategoriaForm
      :categoriaEditar="state.categoriaSeleccionada"
      @guardar="guardarCategoria"
      @cancelar="cancelarEdicion"
    />

    <br />

    <p v-if="state.categorias.length === 0">No hay categorías registradas.</p>

    <table v-else id="posts">
      <tr>
        <th>ID</th>
        <th>Nombre</th>
        <th>Descripción</th>
        <th>Acción</th>
      </tr>
      <tr v-for="cat in state.categorias" :key="cat.id">
        <td>{{ cat.id }}</td>
        <td>{{ cat.nombre }}</td>
        <td>{{ cat.descripcion }}</td>
        <td>
          <button @click="seleccionarCategoria(cat)" class="btn btn-blue">Editar</button>
          <button @click="borrarCategoria(cat.id)" class="btn btn-red">Eliminar</button>
        </td>
      </tr>
    </table>
  </div>
</template>
