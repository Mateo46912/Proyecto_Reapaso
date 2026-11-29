import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useProductosStore = defineStore("productosLocal", () => {
  const URL_API = "http://localhost:3000/productos";

  const productos = ref([]);
  const productos_seleccionados = ref([]);

  const datos_cargados = ref(false);

  const categorias = computed(() => {
    const listado_categorias = productos.value.map((producto) => producto.categoria);

    return [...new Set(listado_categorias)];
  });

  async function ObtenerProductos() {
    if (datos_cargados.value === true) {
      return;
    }

    const respuesta = await fetch(URL_API);

    if (!respuesta.ok) {
      throw new Error("Error al obtener productos");
    }

    productos.value = await respuesta.json();

    datos_cargados.value = true;
  }

  function ObtenerProducto(id) {
    return productos.value.find((producto) => producto.id === id);
  }

  function CrearProducto(nuevo_producto) {
    const producto_creado = {
      ...nuevo_producto,
      id: crypto.randomUUID(),
    };

    productos.value.push(producto_creado);
  }

  function ActualizarProducto(id, producto_editado) {
    const posicion = productos.value.findIndex((producto) => producto.id === id);

    if (posicion !== -1) {
      productos.value[posicion] = {
        ...producto_editado,
        id: id,
      };

      ActualizarSeleccionados();
    }
  }

  function EliminarProducto(id) {
    const posicion = productos.value.findIndex((producto) => producto.id === id);

    if (posicion !== -1) {
      productos.value.splice(posicion, 1);

      QuitarSeleccionado(id);
    }
  }

  function ActualizarProductoParcial(id, campos_editados) {
    const posicion = productos.value.findIndex((producto) => producto.id === id);

    if (posicion !== -1) {
      productos.value[posicion] = {
        ...productos.value[posicion],
        ...campos_editados,
        id: id,
      };

      ActualizarSeleccionados();
    }
  }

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

  function QuitarSeleccionado(id) {
    const posicion = productos_seleccionados.value.findIndex((producto) => producto.id === id);

    if (posicion !== -1) {
      productos_seleccionados.value.splice(posicion, 1);
    }
  }

  function EstaSeleccionado(id) {
    return productos_seleccionados.value.findIndex((producto) => producto.id === id) !== -1;
  }

  function ActualizarSeleccionados() {
    productos_seleccionados.value = productos.value.filter((producto) => EstaSeleccionado(producto.id));
  }

  return {
    productos,
    productos_seleccionados,
    categorias,
    ObtenerProductos,
    ObtenerProducto,
    CrearProducto,
    ActualizarProducto,
    ActualizarProductoParcial,
    EliminarProducto,
    SeleccionarProducto,
    QuitarSeleccionado,
    EstaSeleccionado,
  };
});
