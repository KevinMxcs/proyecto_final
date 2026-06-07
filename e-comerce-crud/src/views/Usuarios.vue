<script setup>
import { onMounted, reactive } from 'vue';
import { RouterLink } from 'vue-router';
import axios from 'axios';
import UsuarioForm from '@/components/UsuarioForm.vue';

const state = reactive({
  usuarios: [],
  usuarioSeleccionado: null
});

onMounted(async () => {
  await obtenerUsuarios();
});

const obtenerUsuarios = async () => {
  const res = await axios.get('http://localhost:4000/usuarios');
  state.usuarios = res.data;
};

const seleccionarUsuario = (usr) => {
  state.usuarioSeleccionado = { ...usr };
};

const cancelarEdicion = () => {
  state.usuarioSeleccionado = null;
};

const guardarUsuario = async (usuario) => {
  if (usuario.id) {
    await axios.put(`http://localhost:4000/usuarios/${usuario.id}`, {
      nombre:   usuario.nombre,
      username: usuario.username,
      email:    usuario.email,
      rol:      usuario.rol,
      activo:   usuario.activo
    });
  } else {
    const resUsr = await axios.get('http://localhost:4000/usuarios');
    const maxId  = resUsr.data.reduce((max, u) => Number(u.id) > max ? Number(u.id) : max, 0);
    await axios.post('http://localhost:4000/usuarios', {
      id:       maxId + 1,
      nombre:   usuario.nombre,
      username: usuario.username,
      email:    usuario.email,
      rol:      usuario.rol,
      activo:   usuario.activo
    });
  }
  state.usuarioSeleccionado = null;
  await obtenerUsuarios();
};

const borrarUsuario = async (id) => {
  if (window.confirm('¿Deseas eliminar este usuario?')) {
    await axios.delete(`http://localhost:4000/usuarios/${id}`);
    await obtenerUsuarios();
  }
};
</script>

<template>
  <div class="central-contenedor">
    <h1>Usuarios</h1>
    <RouterLink to="/" class="btn btn-blue">Inicio</RouterLink>
    <br /><br />

    <UsuarioForm
      :usuarioEditar="state.usuarioSeleccionado"
      @guardar="guardarUsuario"
      @cancelar="cancelarEdicion"
    />

    <br />

    <p v-if="state.usuarios.length === 0">No hay usuarios registrados.</p>

    <table v-else id="posts">
      <tr>
        <th>ID</th>
        <th>Nombre</th>
        <th>Username</th>
        <th>Email</th>
        <th>Rol</th>
        <th>Activo</th>
        <th>Acción</th>
      </tr>
      <tr v-for="usr in state.usuarios" :key="usr.id">
        <td>{{ usr.id }}</td>
        <td>{{ usr.nombre }}</td>
        <td>{{ usr.username }}</td>
        <td>{{ usr.email }}</td>
        <td>{{ usr.rol }}</td>
        <td>{{ usr.activo ? 'Sí' : 'No' }}</td>
        <td>
          <button @click="seleccionarUsuario(usr)" class="btn btn-blue">Editar</button>
          <button @click="borrarUsuario(usr.id)" class="btn btn-red">Eliminar</button>
        </td>
      </tr>
    </table>
  </div>
</template>
