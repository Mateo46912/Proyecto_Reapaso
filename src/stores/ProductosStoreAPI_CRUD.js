import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useProductosStore = defineStore("productosAPI", () => {
  const URL_API = "http://localhost:3000/productos";

  const productos = ref([]);
  const productos_seleccionados = ref([]);

  // GET: Obtener todos los productos
  async function ObtenerProductos() {
    const respuesta = await fetch(URL_API);

    if (!respuesta.ok) {
      throw new Error("Error al obtener los productos");
    }

    productos.value = await respuesta.json();

    productos_seleccionados.value = productos.value.filter((producto) => EstaSeleccionado(producto.id));
  }

  // GET: Obtener un producto por ID
  async function ObtenerProducto(id) {
    const respuesta = await fetch(`${URL_API}/${id}`);

    if (!respuesta.ok) {
      throw new Error("Error al obtener el producto");
    }

    const producto = await respuesta.json();

    return producto;
  }

  // POST: Crear un producto
  async function CrearProducto(nuevo_producto) {
    const respuesta = await fetch(URL_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(nuevo_producto),
    });

    if (!respuesta.ok) {
      throw new Error("Error al crear el producto");
    }

    await ObtenerProductos();
  }

  // PUT: Actualizar completamente un producto
  async function ActualizarProducto(id, producto_editado) {
    const respuesta = await fetch(`${URL_API}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(producto_editado),
    });

    if (!respuesta.ok) {
      throw new Error("Error al actualizar el producto");
    }

    await ObtenerProductos();
  }

  // PATCH: Actualizar parcialmente un producto
  async function ActualizarProductoParcial(id, campos_editados) {
    const respuesta = await fetch(`${URL_API}/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(campos_editados),
    });

    if (!respuesta.ok) {
      throw new Error("Error al actualizar el producto");
    }

    await ObtenerProductos();
  }

  // DELETE: Eliminar un producto
  async function EliminarProducto(id) {
    const respuesta = await fetch(`${URL_API}/${id}`, {
      method: "DELETE",
    });

    if (!respuesta.ok) {
      throw new Error("Error al eliminar el producto");
    }

    await ObtenerProductos();
  }

  // Agregar o quitar un producto de seleccionados
  function SeleccionarProducto(id) {
    const posicion = productos_seleccionados.value.findIndex((producto) => producto.id === id);

    if (posicion !== -1) {
      productos_seleccionados.value.splice(posicion, 1);
    } else {
      const producto_encontrado = productos.value.find((producto) => producto.id === id);

      if (producto_encontrado) {
        productos_seleccionados.value.push(producto_encontrado);
      }
    }
  }

  // Eliminar un producto de seleccionados
  function QuitarSeleccionado(id) {
    const posicion = productos_seleccionados.value.findIndex((producto) => producto.id === id);

    if (posicion !== -1) {
      productos_seleccionados.value.splice(posicion, 1);
    }
  }

  // Comprobar si un producto está seleccionado
  function EstaSeleccionado(id) {
    const posicion = productos_seleccionados.value.findIndex((producto) => producto.id === id);

    return posicion !== -1;
  }


  const categorias = computed(() => {
    const listado_categorias = productos.value.map((producto) => producto.categoria);

    return [...new Set(listado_categorias)];
  });

  return {
    productos,
    productos_seleccionados,
    ObtenerProductos,
    ObtenerProducto,
    CrearProducto,
    ActualizarProducto,
    ActualizarProductoParcial,
    EliminarProducto,
    SeleccionarProducto,
    QuitarSeleccionado,
    EstaSeleccionado,
    categorias,
  };
});
