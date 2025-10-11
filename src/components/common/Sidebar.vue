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
  <aside class="bg-white flex flex-col min-h-screen w-64 shadow-md border border-gray-200">
    <nav class="p-4 space-y-2 flex-1">
      <!-- Navigation Links -->
      <RouterLink
        v-for="link in navLinks"
        :key="link.name"
        :to="link.to"
        class="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-500 hover:bg-blue-50 hover:text-[color:var(--primary)] transition-colors cursor-pointer"
      >
        <component :is="link.icon" class="w-5 h-5" />
        <span class="font-medium">{{ link.name }}</span>
      </RouterLink>

      <!-- Auth Buttons -->
      <div class="mt-8 flex flex-col gap-3">
        <RouterLink
          to="/signup"
          class="bg-[color:var(--primary)] text-white text-center px-4 py-2 rounded-full hover:bg-[color:var(--primary-dark)] transition-colors"
        >
          Sign Up
        </RouterLink>

        <RouterLink
          to="/login"
          class="bg-white border border-[color:var(--primary)] text-[color:var(--primary)] text-center px-4 py-2 rounded-full hover:bg-blue-50 transition-colors"
        >
          Log In
        </RouterLink>
      </div>
    </nav>
  </aside>
</template>
