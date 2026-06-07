<script setup>
import { onMounted, reactive } from 'vue';
import { RouterLink } from 'vue-router';
import axios from 'axios';

const state = reactive({
  ordenes: [],
  usuarios: []
});

onMounted(async () => {
  const resOrd = await axios.get('http://localhost:4000/ordenes');
  const resUsr = await axios.get('http://localhost:4000/usuarios');
  state.ordenes  = resOrd.data;
  state.usuarios = resUsr.data;
});

const getNombreCliente = (usuarioId) => {
  const usuario = state.usuarios.find(u => Number(u.id) === Number(usuarioId));
  return usuario ? usuario.nombre : 'Desconocido';
};

const formatFecha = (fecha) =>
  new Date(fecha).toLocaleDateString('es-ES', {
    year: 'numeric', month: 'short', day: 'numeric'
  });
</script>

<template>
  <div class="central-contenedor">
    <h1>Órdenes</h1>
    <RouterLink to="/" class="btn btn-blue">Inicio</RouterLink>
    <br /><br />

    <p v-if="state.ordenes.length === 0">No hay órdenes registradas.</p>

    <table v-else id="posts">
      <tr>
        <th>ID</th>
        <th>Cliente</th>
        <th>Fecha</th>
        <th>Total</th>
        <th>Estado</th>
        <th>Acción</th>
      </tr>
      <tr v-for="orden in state.ordenes" :key="orden.id">
        <td>{{ orden.id }}</td>
        <td>{{ getNombreCliente(orden.usuarioId) }}</td>
        <td>{{ formatFecha(orden.fecha) }}</td>
        <td>${{ orden.total.toFixed(2) }}</td>
        <td>{{ orden.estado }}</td>
        <td>
          <RouterLink :to="`/ordenes/${orden.id}`" class="btn btn-blue">Ver Detalle</RouterLink>
        </td>
      </tr>
    </table>
  </div>
</template>
