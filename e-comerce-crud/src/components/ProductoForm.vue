<script setup>
import { reactive, watch } from 'vue';

const props = defineProps({
  categorias:     { type: Array, default: () => [] },
  productoEditar: { default: null }
});

const emit = defineEmits(['guardar']);

const form = reactive({
  nombre:      '',
  precio:      null,
  stock:       null,
  categoriaId: null
});

watch(() => props.productoEditar, (nuevo) => {
  if (nuevo) {
    form.nombre      = nuevo.nombre;
    form.precio      = nuevo.precio;
    form.stock       = nuevo.stock;
    form.categoriaId = Number(nuevo.categoriaId);
  }
}, { immediate: true });

const enviar = () => {
  emit('guardar', { ...form });
};
</script>

<template>
  <form @submit.prevent="enviar">
    <label for="nombre">Nombre</label>
    <input
      v-model="form.nombre"
      type="text"
      id="nombre"
      placeholder="Nombre del producto"
      required
    />

    <label for="precio">Precio ($)</label>
    <input
      v-model.number="form.precio"
      type="number"
      step="0.01"
      id="precio"
      placeholder="0.00"
      required
    />

    <label for="stock">Stock</label>
    <input
      v-model.number="form.stock"
      type="number"
      id="stock"
      placeholder="0"
      required
    />

    <label for="categoriaId">Categoría</label>
    <select v-model.number="form.categoriaId" id="categoriaId" required>
      <option :value="null" disabled>Selecciona una categoría</option>
      <option v-for="cat in categorias" :key="cat.id" :value="Number(cat.id)">
        {{ cat.nombre }}
      </option>
    </select>

    <br /><br />
    <button type="submit" class="btn btn-green">
      {{ productoEditar ? 'Actualizar' : 'Guardar' }}
    </button>
  </form>
</template>
