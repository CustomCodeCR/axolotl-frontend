<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { Search, Bell, Settings, ChevronDown } from 'lucide-vue-next'


</script>

<template>
    <header class="flex items-center justify-between p-4 bg-white shadow-sm">
        <!-- Left: Logo -->
        <div class="flex items-center gap-2">
            <h1
                class="text-2xl font-bold cursor-pointer bg-clip-text text-transparent bg-gradient-to-r from-[color:var(--primary)] to-purple-400 ml-4">
                <RouterLink to="/">Pyme Co.</RouterLink>
            </h1>
        </div>
        <!-- Center -->
        <div class="flex items-center w-1/3">
            <div class="relative w-full">
                <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input type="text" placeholder="Buscar productos, clientes, pedidos..."
                    class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[color:var(--primary)]" />
            </div>
        </div>

        <!-- Right -->
        <div class="flex items-center gap-4">
            <button class="text-gray-600 hover:text-[color:var(--primary)] transition-colors">
                <Bell class="w-5 h-5" />
            </button>
            <button class="text-gray-600 hover:text-[color:var(--primary)] transition-colors">
                <Settings class="w-5 h-5" />
            </button>
            <div class="w-px h-6 bg-gray-300"></div>
            <div
                class="flex items-center gap-2 cursor-pointer hover:bg-gray-100 rounded-full px-3 py-1 transition-colors">
                <img src="https://ui-avatars.com/api/?name=User&background=2563EB&color=fff" alt="User avatar"
                    class="w-8 h-8 rounded-full" />
                <span class="text-gray-700 font-medium">Admin</span>
                <ChevronDown class="w-4 h-4 text-gray-500" />
            </div>
        </div>
    </header>

</template>
