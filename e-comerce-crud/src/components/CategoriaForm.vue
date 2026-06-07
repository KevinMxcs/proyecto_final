<script setup>
import { reactive, watch } from 'vue';

const props = defineProps({
  categoriaEditar: { default: null }
});

const emit = defineEmits(['guardar', 'cancelar']);

const form = reactive({
  id:          null,
  nombre:      '',
  descripcion: ''
});

const limpiar = () => {
  form.id          = null;
  form.nombre      = '';
  form.descripcion = '';
};

watch(() => props.categoriaEditar, (nueva) => {
  if (nueva) {
    form.id          = nueva.id;
    form.nombre      = nueva.nombre;
    form.descripcion = nueva.descripcion || '';
  } else {
    limpiar();
  }
}, { immediate: true });

const enviar = () => {
  emit('guardar', { ...form });
};

const cancelar = () => {
  limpiar();
  emit('cancelar');
};
</script>

<template>
  <form @submit.prevent="enviar">
    <h2>{{ form.id ? 'Editar Categoría' : 'Nueva Categoría' }}</h2>
    <br />
    <label for="nombre">Nombre</label>
    <input
      v-model="form.nombre"
      type="text"
      id="nombre"
      placeholder="Nombre de la categoría"
      required
    />

    <label for="descripcion">Descripción</label>
    <textarea
      v-model="form.descripcion"
      id="descripcion"
      placeholder="Descripción de la categoría"
      rows="2"
    ></textarea>

    <br /><br />
    <button type="submit" class="btn btn-green">
      {{ form.id ? 'Actualizar' : 'Guardar' }}
    </button>
    <button v-if="form.id" type="button" class="btn btn-blue" @click="cancelar">
      Cancelar
    </button>
  </form>
</template>
