<script setup lang="ts">
//Imports
import Table from '@/components/UI/Table.vue'
import Card from '@/components/UI/Card.vue'
import SearchBar from '@/components/UI/SearchBar.vue'

type Row = Record<string, any>;

//Rows
const rows: Row[] = [
    { id: 1, nombre: 'Producto 1', categoriaId: 'Categoría A', precio: 100, impuestoPorc: 15, stock: 50, imagenUrl: 'img1.jpg', status: 'Activo' },
    { id: 2, nombre: 'Producto 2', categoriaId: 'Categoría B', precio: 200, impuestoPorc: 10, stock: 30, imagenUrl: 'img2.jpg', status: 'Inactivo' },
    { id: 3, nombre: 'Producto 3', categoriaId: 'Categoría A', precio: 150, impuestoPorc: 20, stock: 20, imagenUrl: 'img3.jpg', status: 'Activo' },
    { id: 4, nombre: 'Producto 4', categoriaId: 'Categoría C', precio: 250, impuestoPorc: 5, stock: 10, imagenUrl: 'img4.jpg', status: 'Activo' },
    { id: 5, nombre: 'Producto 5', categoriaId: 'Categoría B', precio: 300, impuestoPorc: 12, stock: 0, imagenUrl: 'img5.jpg', status: 'Inactivo' }
];

//Table header data
const columns = [
    { key: 'id', label: 'ID' },
    { key: 'nombre', label: 'Nombre' },
    { key: 'categoriaId', label: 'Categoría' },
    { key: 'precio', label: 'Precio' },
    { key: 'impuestoPorc', label: 'Impuesto %' },
    { key: 'stock', label: 'Stock' },
    {key: 'imagenUrl', label: 'Imágen' },
    {key: 'status', label: 'Estado' }

];

const handleSearch = async (filters: { numFilter: number; textFilter: string }) => {
  console.log('Searching with:', filters)
  // rq to backend end...g...here
}

</script>


<template>
    <section>
        <Card class="p-6">
            <SearchBar @search="handleSearch" />
            <Table :columns="columns" :rows="rows" />
        </Card>
    </section>

</template>