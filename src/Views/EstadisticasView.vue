<script setup>
import { computed, onMounted } from "vue";
import { useProductosStore } from "../stores/ProductosStoreAPI_CRUD";

const store = useProductosStore();

onMounted(async () => {
  await store.ObtenerProductos();
});

// Total de productos disponibles

const total_disponibles = computed(() => {
  return store.productos.filter((producto) => producto.stock > 0).length;
});

// Total de productos agotados

const total_agotados = computed(() => {
  return store.productos.filter((producto) => producto.stock === 0).length;
});

// Total de unidades en stock

const total_stock = computed(() => {
  return store.productos.reduce((acumulador, producto) => acumulador + producto.stock, 0);
});

// Suma de precios

const suma_precios = computed(() => {
  return store.productos.reduce((acumulador, producto) => acumulador + producto.precio, 0);
});

// Precio promedio

const precio_promedio = computed(() => {
  if (store.productos.length === 0) {
    return 0;
  }

  return suma_precios.value / store.productos.length;
});

// Valor total del inventario

const valor_inventario = computed(() => {
  return store.productos.reduce((acumulador, producto) => acumulador + producto.precio * producto.stock, 0);
});

// Precio maximo

const precio_maximo = computed(() => {
  if (store.productos.length === 0) {
    return 0;
  }

  return Math.max(...store.productos.map((producto) => producto.precio));
});

// Precio minimo

const precio_minimo = computed(() => {
  if (store.productos.length === 0) {
    return 0;
  }

  return Math.min(...store.productos.map((producto) => producto.precio));
});
</script>


<template>
  <h2>Estadisticas de productos</h2>

  <p>Total de productos: {{ store.productos.length }}</p>

  <p>Total seleccionados: {{ store.productos_seleccionados.length }}</p>

  <p>Productos disponibles: {{ total_disponibles }}</p>

  <p>Productos agotados: {{ total_agotados }}</p>

  <p>Total unidades en stock: {{ total_stock }}</p>

  <p>Suma de precios: ${{ suma_precios.toFixed(2) }}</p>

  <p>Precio promedio: ${{ precio_promedio.toFixed(2) }}</p>

  <p>Valor del inventario: ${{ valor_inventario.toFixed(2) }}</p>

  <p>Precio maximo: ${{ precio_maximo.toFixed(2) }}</p>

  <p>Precio minimo: ${{ precio_minimo.toFixed(2) }}</p>
</template>