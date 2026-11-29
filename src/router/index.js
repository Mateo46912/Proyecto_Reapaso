import { createRouter, createWebHistory } from 'vue-router'

import ProductosView from '../Views/ProductosView.vue'
import DetalleProductoView from '../Views/DetalleProductoView.vue'
import SeleccionadosView from '../Views/SeleccionadosView.vue'
import EstadisticasView from '../Views/EstadisticasView.vue'

const router = createRouter({

    history: createWebHistory(import.meta.env.BASE_URL),

    routes: [
        {
            path: '/',
            component: ProductosView
        },
        {
            path: '/detalle/:id',
            component: DetalleProductoView
        },
        {
            path: '/seleccionados',
            component: SeleccionadosView
        },
        {
            path: '/estadisticas',
            component: EstadisticasView
        }
    ]

})

export default router