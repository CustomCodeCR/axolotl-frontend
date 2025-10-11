<script setup lang="ts">
import main from './assets/base.css';
import { PencilIcon, TrashIcon, Eye, PencilLine, EyeIcon } from 'lucide-vue-next';
//Here I'm implementing some logic to reuse the Table component
//First I need variables for columns and rows
type Column = { key: string, label: string, class?: string };
type Row = Record<string, any>;

const props = defineProps<{
    columns?: Column[] //array of Column objects
    rows?: Row[] //array of Row objects
}>()

</script>

<template>
    <div class="w-full overflow-x-auto shadow-md sm:rounded-lg bg-white border-gray-300">
        <table class="min-w-full text-left text-gray-500">
            <thead class="bg-gray-50 text-gray-700">
                <tr>
                    <th class="px-6 py-3 uppercase text-center">Acciones</th>
                    <template v-if="columns && columns.length">
                        <th v-for="c in columns" :key="c.key" class="px-6 py-3 uppercase text-center" scope="col">
                            {{ c.label }}
                        </th>
                    </template>
                </tr>
            </thead>

            <tbody>
                <template v-if="rows && rows.length">
                    <tr v-for="r in rows" :key="r.id" class="bg-white border-b hover:bg-gray-50 border-gray-200">
                        <!-- All icons in one cell -->
                        <td class="px-6 py-4 text-center">
                            <div class="flex items-center justify-center gap-3">
                                <a href="#" class="text-[color:var(--primary)] hover:text-[color:var(--primary-dark)]">
                                    <PencilLine class="w-5 h-5" />
                                </a>
                                <a href="#" class="text-[color:var(--error)] hover:text-red-700">
                                    <TrashIcon class="w-5 h-5" />
                                </a>
                                <a href="#" class="text-[color:var(--secondary)] hover:text-emerald-600">
                                    <EyeIcon class="w-5 h-5" />
                                </a>
                            </div>
                        </td>

                        <template v-for="c in columns" :key="c.key">
                            <td :class="['px-6 py-4 text-center', c.class ? c.class : '']">
                                {{ r[c.key] }}
                            </td>
                        </template>
                    </tr>
                </template>

                <slot v-else></slot>
            </tbody>

        </table>

    </div>

</template>