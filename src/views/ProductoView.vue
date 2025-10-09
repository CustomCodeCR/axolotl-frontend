<template>
    <AppBaseLayout>
        <section>
            <h1 class="text-xl font-semibold mb-6">Gestión de Productos</h1>
            <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
                <div
                    class="flex items-center justify-between flex-column flex-wrap md:flex-row space-y-4 md:space-y-0 pb-4 bg-white ">
                    <div>
                        <button id="dropdownActionButton" data-dropdown-toggle="dropdownAction"
                            class="inline-flex items-center text-gray-500 bg-white border border-gray-300 focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-100 font-medium rounded-lg text-sm px-3 py-1.5"
                            type="button">
                            Acciones
                        </button>

                        <!--Dropdown menu of this action thingy I'm doing-->
                        <div id="dropdownAction"
                            class="z-10 hidden bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44">
                            <ul class="py-1 text-sm text-gray-700 dark:text-gray-200"
                                aria-labelledby="dropdownActionButton">
                                <li>
                                    <a href="#" class="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600">Agregar
                                        Producto</a>
                                </li>
                                <li>
                                    <a href="#"
                                        class="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600">Eliminar
                                        Producto</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div class="">
                        <!--Searchbar-->
                        <label for="table-search" class="sr-only text-black">Buscar</label>
                        <!-- <div class="relative">
                            <div class="absolute inset-y-0 rtl:inset-r-0 start-0 flex items-center ps-3 pointer-events-none">
                                
                            </div>
                        </div> -->
                        <input type="text" id="table-search"
                            class="block p-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500"
                            placeholder="Buscar por nombre o categoría...">
                        </input>
                    </div>
                    <table class="w-full text-sm text-left rtl:text-right text-gray-500">
                        <thead class="text-xs text-gray-700 uppercase bg-gray-50">
                            <tr>
                                <th scope="col" class="px-6 py-3">ID</th>
                                <th scope="col" class="px-6 py-3">Nombre</th>
                                <th scope="col" class="px-6 py-3">Categoría</th>
                                <th scope="col" class="px-6 py-3">Precio</th>
                                <th scope="col" class="px-6 py-3">ImpuestoPorc</th>
                                <th scope="col" class="px-6 py-3">Stock</th>
                                <th scope="col" class="px-6 py-3">Imágen</th>
                                <th scope="col" class="px-6 py-3">Activo</th>
                            </tr>
                        </thead>
                        <tbody>
                            <!-- Aquí irán las filas de productos -->
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    </AppBaseLayout>
</template>

<script setup lang="ts">
import AppBaseLayout from '@/components/AppBaseLayout.vue';
</script>