<script setup lang="ts">
//Imports
import Card from '@/components/UI/Card.vue'
import Table from '@/components/UI/Table.vue'

type Row = Record<string, any>;

//Table header data
const columns = [
    {key:'id', label: 'ID'},
    {key:'pedidoId', label: 'Pedido ID'},
    {key:'productoId', label: 'Producto ID'},
    {key:'cantidad', label: 'Cantidad'},
    {key:'precioUnit', label: 'Precio Unitario'},
    {key:'impuestoPorc', label: 'Impuesto %'},
    {key: 'total', label: 'Total'},
    {key: 'estado', label: 'Estado'},



];

</script>


<template>
    <section>
        <Card class="p-6">
            <Table :columns="columns" />
        </Card>
    </section>
</template>