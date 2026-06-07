<script setup>
import { reactive, watch } from 'vue';

const props = defineProps({
  usuarioEditar: { default: null }
});

const emit = defineEmits(['guardar', 'cancelar']);

const form = reactive({
  id:       null,
  nombre:   '',
  username: '',
  email:    '',
  rol:      'cliente',
  activo:   true
});

const limpiar = () => {
  form.id       = null;
  form.nombre   = '';
  form.username = '';
  form.email    = '';
  form.rol      = 'cliente';
  form.activo   = true;
};

watch(() => props.usuarioEditar, (nuevo) => {
  if (nuevo) {
    form.id       = nuevo.id;
    form.nombre   = nuevo.nombre;
    form.username = nuevo.username;
    form.email    = nuevo.email;
    form.rol      = nuevo.rol;
    form.activo   = nuevo.activo;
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
    <h2>{{ form.id ? 'Editar Usuario' : 'Nuevo Usuario' }}</h2>
    <br />

    <label for="nombre">Nombre</label>
    <input v-model="form.nombre" type="text" id="nombre" placeholder="Nombre completo" required />

    <label for="username">Username</label>
    <input v-model="form.username" type="text" id="username" placeholder="Nombre de usuario" required />

    <label for="email">Email</label>
    <input v-model="form.email" type="email" id="email" placeholder="correo@ejemplo.com" required />

    <label for="rol">Rol</label>
    <select v-model="form.rol" id="rol">
      <option value="cliente">Cliente</option>
      <option value="administrador">Administrador</option>
    </select>

    <label for="activo">Activo</label>
    <select v-model="form.activo" id="activo">
      <option :value="true">Sí</option>
      <option :value="false">No</option>
    </select>

    <br /><br />
    <button type="submit" class="btn btn-green">
      {{ form.id ? 'Actualizar' : 'Guardar' }}
    </button>
    <button v-if="form.id" type="button" class="btn btn-blue" @click="cancelar">
      Cancelar
    </button>
  </form>
</template>
