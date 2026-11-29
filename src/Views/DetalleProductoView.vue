<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useProductosStore } from "../stores/ProductosStoreAPI_CRUD";
import Fila_Productos from "../Components/Fila_Productos.vue";

const store = useProductosStore();
const route = useRoute();
const router = useRouter();

const id_producto = route.params.id;
const producto = ref(null);

onMounted(async () => {
  producto.value = await store.ObtenerProducto(id_producto);
});

async function EliminarProducto() {
  await store.EliminarProducto(id_producto);
  router.push("/");
}
</script>

<template>
  <h2>Detalle del producto</h2>
  <button @click="router.push('/')">Regresar</button>
  <div v-if="producto">
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Categoria</th>
          <th>Precio</th>
          <th>Stock</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <Fila_Productos :producto="producto" />
        </tr>
      </tbody>
    </table>

    <button @click="EliminarProducto">Eliminar producto</button>
  </div>
</template>
