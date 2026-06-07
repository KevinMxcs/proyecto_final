<script setup>
import { onMounted, reactive } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import axios from 'axios';

const route = useRoute();
const ordenId = route.params.id;

const state = reactive({
  orden: null,
  detalles: [],
  productos: [],
  usuario: null
});

onMounted(async () => {
  const resOrden    = await axios.get(`http://localhost:4000/ordenes/${ordenId}`);
  const resDetalles = await axios.get(`http://localhost:4000/orden_detalles?ordenId=${ordenId}`);
  const resProd     = await axios.get('http://localhost:4000/productos');

  state.orden    = resOrden.data;
  state.detalles = resDetalles.data;
  state.productos = resProd.data;

  const resUsr = await axios.get(`http://localhost:4000/usuarios/${state.orden.usuarioId}`);
  state.usuario = resUsr.data;
});

const getNombreProducto = (productoId) => {
  const prod = state.productos.find(p => Number(p.id) === Number(productoId));
  return prod ? prod.nombre : 'Desconocido';
};

const formatFecha = (fecha) =>
  new Date(fecha).toLocaleDateString('es-ES', {
    year: 'numeric', month: 'short', day: 'numeric'
  });
</script>

<template>
  <div class="central-contenedor">
    <RouterLink to="/ordenes" class="btn btn-blue">Volver a Órdenes</RouterLink>
    <br /><br />

    <div v-if="state.orden">
      <h1>Orden {{ state.orden.id }}</h1>
      <br />

      <p><strong>Cliente:</strong> {{ state.usuario ? state.usuario.nombre : state.orden.usuarioId }}</p>
      <p><strong>Fecha:</strong> {{ formatFecha(state.orden.fecha) }}</p>
      <p><strong>Estado:</strong> {{ state.orden.estado }}</p>
      <p><strong>Total:</strong> ${{ state.orden.total.toFixed(2) }}</p>

      <br />
      <h2>Productos de la orden</h2>

      <p v-if="state.detalles.length === 0">No hay detalles para esta orden.</p>

      <table v-else id="posts">
        <tr>
          <th>Producto</th>
          <th>Cantidad</th>
          <th>Precio unitario</th>
          <th>Subtotal</th>
        </tr>
        <tr v-for="detalle in state.detalles" :key="detalle.id">
          <td>{{ getNombreProducto(detalle.productoId) }}</td>
          <td>{{ detalle.cantidad }}</td>
          <td>${{ detalle.precioUnitario.toFixed(2) }}</td>
          <td>${{ (detalle.cantidad * detalle.precioUnitario).toFixed(2) }}</td>
        </tr>
      </table>
    </div>

    <p v-else>Cargando orden...</p>
  </div>
</template>
