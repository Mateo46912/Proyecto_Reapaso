<script setup>
import { onMounted, ref, computed } from "vue";
import { useRouter } from "vue-router";
import { useProductosStore } from "../stores/ProductosStoreAPI_CRUD";
import Fila_Productos from "../Components/Fila_Productos.vue";

const store = useProductosStore();
const router = useRouter();

const id_producto = ref(null);
const nombre = ref("");
const categoria = ref("");
const precio = ref(0);
const stock = ref(0);

const tipo_filtro = ref("todos");
const nombre_buscado = ref("");
const categoria_buscada = ref("todas");

const productos_buscados_por_nombre = computed(() => {
  return store.productos.filter((producto) => producto.nombre.toLowerCase().includes(nombre_buscado.value.toLowerCase()));
});

const productos_por_categoria = computed(() => {
  if (categoria_buscada.value === "todas") {
    return store.productos;
  }

  return store.productos.filter((producto) => producto.categoria === categoria_buscada.value);
});

const disponibilidad = ref("todos");

const productos_por_disponibilidad = computed(() => {
  if (disponibilidad.value === "disponibles") {
    return store.productos.filter((producto) => producto.stock > 0);
  }

  if (disponibilidad.value === "agotados") {
    return store.productos.filter((producto) => producto.stock === 0);
  }

  return store.productos;
});

const precio_maximo = ref("");

const productos_por_precio = computed(() => {
  if (precio_maximo.value === "") {
    return store.productos;
  }

  return store.productos.filter((producto) => producto.precio <= precio_maximo.value);
});

const orden = ref("ninguno");

const productos_ordenados = computed(() => {
  let resultado = [...store.productos];

  if (orden.value === "ascendente") {
    resultado.sort((a, b) => a.precio - b.precio);
  }

  if (orden.value === "descendente") {
    resultado.sort((a, b) => b.precio - a.precio);
  }

  if (orden.value === "alfabetico") {
    resultado.sort((a, b) => a.nombre.localeCompare(b.nombre));
  }

  return resultado;
});

const productos_mostrados = computed(() => {
  if (tipo_filtro.value === "nombre") {
    return productos_buscados_por_nombre.value;
  }

  if (tipo_filtro.value === "categoria") {
    return productos_por_categoria.value;
  }

  if (tipo_filtro.value === "disponibilidad") {
    return productos_por_disponibilidad.value;
  }

  if (tipo_filtro.value === "precio") {
    return productos_por_precio.value;
  }

  if (tipo_filtro.value === "orden") {
    return productos_ordenados.value;
  }

  return store.productos;
});

// Obtener los productos al cargar la vista

onMounted(async () => {
  await store.ObtenerProductos();
});

// Abrir dialog de creacion

function AbrirCrear() {
  nombre.value = "";
  categoria.value = "";
  precio.value = 0;
  stock.value = 0;

  document.getElementById("dialog_crear").showModal();
}

// Crear producto

async function CrearProducto() {
  const nuevo_producto = {
    nombre: nombre.value,
    categoria: categoria.value,
    precio: precio.value,
    stock: stock.value,
  };

  await store.CrearProducto(nuevo_producto);

  CerrarDialog("dialog_crear");
}

// Abrir dialog de edicion

function AbrirEditar(producto) {
  id_producto.value = producto.id;
  nombre.value = producto.nombre;
  categoria.value = producto.categoria;
  precio.value = producto.precio;
  stock.value = producto.stock;

  document.getElementById("dialog_editar").showModal();
}

// Actualizar producto

async function ActualizarProducto() {
  const producto_editado = {
    nombre: nombre.value,
    categoria: categoria.value,
    precio: precio.value,
    stock: stock.value,
  };

  await store.ActualizarProducto(id_producto.value, producto_editado);

  CerrarDialog("dialog_editar");
}

// Abrir dialog de eliminacion

function AbrirEliminar(producto) {
  id_producto.value = producto.id;
  nombre.value = producto.nombre;

  document.getElementById("dialog_eliminar").showModal();
}

// Eliminar producto

async function EliminarProducto() {
  await store.EliminarProducto(id_producto.value);

  CerrarDialog("dialog_eliminar");
}

// Cerrar cualquier dialog

function CerrarDialog(id_dialog) {
  document.getElementById(id_dialog).close();
}
</script>

<template>
  <h2>Listado de productos</h2>

  <button @click="AbrirCrear">Nuevo producto</button>

  <p>Total de productos: {{ store.productos.length }}</p>

  <p>
    Total productos Seleccionados:
    {{ store.productos_seleccionados.length }}
  </p>

  <label for="tipo_filtro">Filtrar por:</label>

  <select id="tipo_filtro" v-model="tipo_filtro">
    <option value="todos">Todos los productos</option>
    <option value="nombre">Buscar por nombre</option>
    <option value="categoria">Filtrar por categoria</option>
    <option value="disponibilidad">Filtrar por disponibilidad</option>
    <option value="precio">Filtrar por precio</option>
    <option value="orden">Ordenar productos</option>
  </select>

  <!-- BUSQUEDA POR NOMBRE -->

  <div v-if="tipo_filtro === 'nombre'">
    <label for="buscar_nombre">Nombre:</label>

    <input id="buscar_nombre" type="text" v-model="nombre_buscado" placeholder="Ingrese el nombre" />
  </div>

  <!-- FILTRO POR CATEGORIA -->

  <div v-if="tipo_filtro === 'categoria'">
    <label for="buscar_categoria">Categoria:</label>

    <select id="buscar_categoria" v-model="categoria_buscada">
      <option value="todas">Todas</option>

      <option v-for="categoria in store.categorias" :key="categoria" :value="categoria">
        {{ categoria }}
      </option>
    </select>
  </div>

  <p>Productos encontrados: {{ productos_mostrados.length }}</p>

  <!-- FILTRO POR DISPONIBILIDAD -->

  <div v-if="tipo_filtro === 'disponibilidad'">
    <label for="disponibilidad">Disponibilidad:</label>

    <select id="disponibilidad" v-model="disponibilidad">
      <option value="todos">Todos</option>
      <option value="disponibles">Disponibles</option>
      <option value="agotados">Agotados</option>
    </select>
  </div>

  <!-- FILTRO POR PRECIO MAXIMO -->

  <div v-if="tipo_filtro === 'precio'">
    <label for="precio_maximo">Precio maximo:</label>

    <input id="precio_maximo" type="number" v-model="precio_maximo" placeholder="Ingrese el precio maximo" step="0.01" />
  </div>

  <!-- ORDENAR PRODUCTOS -->

  <div v-if="tipo_filtro === 'orden'">
    <label for="orden">Ordenar por:</label>

    <select id="orden" v-model="orden">
      <option value="ninguno">Sin ordenar</option>
      <option value="ascendente">Menor a mayor precio</option>
      <option value="descendente">Mayor a menor precio</option>
      <option value="alfabetico">Nombre A-Z</option>
    </select>
  </div>

  <!-- TABLA DE PRODUCTOS -->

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
      <tr v-for="producto in productos_mostrados" :key="producto.id">
        <Fila_Productos :producto="producto" />

        <td>
          <button @click="router.push(`/detalle/${producto.id}`)">Ver Detalle</button>

          <button @click="store.SeleccionarProducto(producto.id)">
            {{ store.EstaSeleccionado(producto.id) ? "Quitar" : "Seleccionar" }}
          </button>

          <button @click="AbrirEditar(producto)">Editar</button>

          <button @click="AbrirEliminar(producto)">Eliminar</button>
        </td>
      </tr>
    </tbody>
  </table>

  <!-- DIALOG CREAR PRODUCTO -->

  <dialog id="dialog_crear">
    <h2>Nuevo producto</h2>

    <form @submit.prevent="CrearProducto">
      <label for="crear_nombre">Nombre:</label>
      <input id="crear_nombre" type="text" v-model="nombre" placeholder="Ingrese el nombre" pattern="[A-Za-zÁÉÍÓÚáéíóúÑñ0-9 ]+" required />

      <label for="crear_categoria">Categoria:</label>
      <input id="crear_categoria" type="text" v-model="categoria" placeholder="Ingrese la categoria" pattern="[A-Za-zÁÉÍÓÚáéíóúÑñ ]+" required />

      <label for="crear_precio">Precio:</label>
      <input id="crear_precio" type="number" v-model="precio" placeholder="Ingrese el precio" step="0.01" required />

      <label for="crear_stock">Stock:</label>
      <input id="crear_stock" type="number" v-model="stock" placeholder="Ingrese el stock" step="1" required />

      <button type="submit">Registrar</button>

      <button type="button" @click="CerrarDialog('dialog_crear')">Cancelar</button>
    </form>
  </dialog>

  <!-- DIALOG EDITAR PRODUCTO -->

  <dialog id="dialog_editar">
    <h2>Editar producto</h2>

    <form @submit.prevent="ActualizarProducto">
      <label for="editar_nombre">Nombre:</label>
      <input id="editar_nombre" type="text" v-model="nombre" placeholder="Ingrese el nombre" pattern="[A-Za-zÁÉÍÓÚáéíóúÑñ0-9 ]+" required />

      <label for="editar_categoria">Categoria:</label>
      <input id="editar_categoria" type="text" v-model="categoria" placeholder="Ingrese la categoria" pattern="[A-Za-zÁÉÍÓÚáéíóúÑñ ]+" required />

      <label for="editar_precio">Precio:</label>
      <input id="editar_precio" type="number" v-model="precio" placeholder="Ingrese el precio" step="0.01" required />

      <label for="editar_stock">Stock:</label>
      <input id="editar_stock" type="number" v-model="stock" placeholder="Ingrese el stock" step="1" required />

      <button type="submit">Actualizar</button>

      <button type="button" @click="CerrarDialog('dialog_editar')">Cancelar</button>
    </form>
  </dialog>

  <!-- DIALOG ELIMINAR PRODUCTO -->

  <dialog id="dialog_eliminar">
    <h2>Eliminar producto</h2>

    <p>¿Deseas eliminar el producto {{ nombre }}?</p>

    <button @click="EliminarProducto">Confirmar eliminacion</button>

    <button @click="CerrarDialog('dialog_eliminar')">Cancelar</button>
  </dialog>
</template>
