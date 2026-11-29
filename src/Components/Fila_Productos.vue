<script setup>

defineProps(['producto'])

</script>

<template>

    <td>{{ producto.id }}</td>

    <td>{{ producto.nombre }}</td>

    <td>{{ producto.categoria }}</td>

    <td>${{ producto.precio }}</td>

    <td>{{ producto.stock }}</td>

</template>