<script setup>
import { useRouter } from "vue-router";
import { useProductosStore } from "../stores/ProductosStoreAPI_CRUD";
import Fila_Productos from "../Components/Fila_Productos.vue";

const store = useProductosStore();
const router = useRouter();
</script>

<template>
  <h2>Productos seleccionados</h2>

  <p>Total seleccionados: {{ store.productos_seleccionados.length }}</p>
  <button @click="router.push('/')">Regresar</button>
  <table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Nombre</th>
        <th>Categoria</th>
        <th>Precio</th>
        <th>Stock</th>
        <th>Acciones</th>
      </tr>
    </thead>

    <tbody>
      <tr v-for="producto in store.productos_seleccionados" :key="producto.id">
        <Fila_Productos :producto="producto" />

        <td>
          <button @click="router.push(`/detalle/${producto.id}`)">Ver detalle</button>

          <button @click="store.QuitarSeleccionado(producto.id)">Quitar</button>
        </td>
      </tr>
    </tbody>
  </table>
</template>
