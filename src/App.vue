<script setup>

import { useRouter, RouterView } from 'vue-router'

const router = useRouter()

</script>

<template>

    <header>

        <h1>Gestion de productos</h1>

        <nav>

            <button @click="router.push('/')">
                Productos
            </button>

            <button @click="router.push('/seleccionados')">
                Seleccionados
            </button>

            <button @click="router.push('/estadisticas')">
                Estadisticas
            </button>

        </nav>

    </header>

    <main>

        <RouterView />

    </main>

</template>