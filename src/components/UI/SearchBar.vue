<template>
    <div
        class="flex flex-wrap md:flex-nowrap items-center gap-3 bg-white p-4 border border-gray-200 rounded-xl shadow-sm mb-4">
        <!-- Select Filter -->
        <div class="w-full md:w-1/3">
            <label for="filter" class="sr-only">Filtro</label>
            <select v-model="selectedFilter" id="filter"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[color:var(--primary)] focus:outline-none text-gray-700">
                <option disabled value="">Seleccionar filtro</option>
                <option v-for="opt in options" :key="opt.value" :value="opt.value">
                    {{ opt.label }}
                </option>
            </select>
        </div>
        <!-- Search Input -->
        <div class="flex w-full md:flex-1 relative">
            <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input v-model="searchText" type="text" placeholder="Buscar..."
                class="w-full pl-10 pr-12 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[color:var(--primary)] focus:outline-none text-gray-700" />
            <button @click="emitSearch"
                class="absolute right-2 top-1/2 -translate-y-1/2 bg-[color:var(--primary)] text-white rounded-md px-3 py-1 hover:bg-[color:var(--primary-dark)] transition-colors">
                Buscar
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Search } from 'lucide-vue-next'

const emit = defineEmits(['search'])

const selectedFilter = ref('')
const searchText = ref('')

// Example filters (adapt as needed for your backend)
const options = [
    { value: 1, label: 'NumFilter' },
    { value: 2, label: 'TextFilter' },
    { value: 3, label: 'Just an example for now' }
]

const emitSearch = () => {
    if (!selectedFilter.value || !searchText.value) return
    emit('search', {
        numFilter: selectedFilter.value,
        textFilter: searchText.value
    })
}
</script>
