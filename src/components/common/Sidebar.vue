<script setup lang="ts">
import { Home, Package, ShoppingCart, Users, Library } from 'lucide-vue-next'
import { RouterLink } from 'vue-router';

//Need to bind my routes dynamically

const navLinks = [
    { name: 'Dashboard', icon: Home, to: '/' },
    { name: 'Productos', icon: Package, to: '/productos' },
    { name: 'Pedidos', icon: ShoppingCart, to: '/pedidos' },
    { name: 'Clientes', icon: Users, to: '/clientes' },
    { name: 'Inventario', icon: Library, to: '/inventario' }
]
</script>

<template>
    <!-- Sidebar -->
    <aside class="bg-white flex min-h-screen w-64 shadow-md border border-gray-200">
        <nav class="p-4 space-y-2">
            <RouterLink v-for="link in navLinks" :key="link.name" :to="link.to"
                class="flex items-center gap-3 px-3 py-2 rounded-lg
                 text-gray-500 hover:bg-blue-50 hover:text-violet-400 
                 transition-colors cursor-pointer">
                
                <component :is="link.icon" class="w-5 h-5" />
                <span class="font-medium">{{ link.name }}</span>
        </RouterLink>
        </nav>
    </aside>
</template>
