<script setup lang="ts">
import { Home, Package, ShoppingCart, Users, Library } from 'lucide-vue-next'
import { RouterLink } from 'vue-router';

//Logic links 

const navLinks = [
    { name: 'Dashboard', icon: Home, href: '#' },
    { name: 'Productos', icon: Package, href: '#' },
    { name: 'Pedidos', icon: ShoppingCart, href: '#' },
    { name: 'Ordenes', icon: Users, href: '#' },
    { name: 'Inventario', icon: Library }
]
</script>

<template>
    <!-- Sidebar -->
    <aside class="bg-white flex min-h-screen w-64 shadow-md border border-gray-200">
        <nav class="p-4 space-y-2">
            <a v-for="link in navLinks" :key="link.name" :href="link.href"
                class="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-500 hover:bg-blue-50 hover:text-violet-400 transition-colors">
                <component :is="link.icon" class="w-5 h-5" />
                <span class="font-medium">{{ link.name }}</span>
            </a>
        </nav>
    </aside>
</template>
