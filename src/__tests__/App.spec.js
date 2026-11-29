import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import { createPinia, setActivePinia } from "pinia";

import Fila_Productos from "../Components/Fila_Productos.vue";
import { useProductosStore } from "../stores/ProductosStoreAPI_Local.js";
import { useProductosStore as useProductosStoreAPI } from "../stores/ProductosStoreAPI_CRUD";

describe("Pruebas de la aplicacion", () => {
  // PRUEBA 1: Comprobar que el componente muestra los datos

  it("Muestra correctamente los datos del producto", () => {
    const producto = {
      id: "1",
      nombre: "Computadora",
      categoria: "Tecnologia",
      precio: 850,
      stock: 10,
    };

    const wrapper = mount(Fila_Productos, {
      props: {
        producto: producto,
      },
    });

    expect(wrapper.text()).toContain("Computadora");
    expect(wrapper.text()).toContain("Tecnologia");
    expect(wrapper.text()).toContain("850");
  });

  // PRUEBA 2: Comprobar que se crea un producto

  it("Crea correctamente un producto", () => {
    setActivePinia(createPinia());

    const store = useProductosStore();

    store.CrearProducto({
      nombre: "Mouse",
      categoria: "Accesorios",
      precio: 20,
      stock: 10,
    });

    expect(store.productos.length).toBe(1);
    expect(store.productos[0].nombre).toBe("Mouse");
  });

  // PRUEBA 3: Comprobar que se selecciona un producto

  it("Selecciona correctamente un producto", () => {
    setActivePinia(createPinia());

    const store = useProductosStore();

    store.productos = [
      {
        id: "1",
        nombre: "Mouse",
        categoria: "Accesorios",
        precio: 20,
        stock: 10,
      },
    ];

    store.SeleccionarProducto("1");

    expect(store.productos_seleccionados.length).toBe(1);
    expect(store.EstaSeleccionado("1")).toBe(true);
  });

  // PRUEBA 4: Comprobar que obtiene productos de la API

  it("Obtiene correctamente los productos de la API", async () => {
    setActivePinia(createPinia());

    const store = useProductosStoreAPI();

    await store.ObtenerProductos();

    expect(store.productos.length).toBeGreaterThan(0);
  });
});
