<script setup lang="ts">
import { RouterLink } from 'vue-router';


</script>

<template>
    <header class="flex items-center justify-between p-4 bg-white shadow-sm">
        <h1
            class="text-2xl p-2 font-bold cursor-pointer bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-400">
            <RouterLink to="/">Pyme Co.</RouterLink>
        </h1>
        <div class="">
            <button class="bg-[#2f64be] text-white px-5 py-2 rounded-full hover:bg-[#1E3A8A] mr-4">
                <RouterLink to="/signup">Sign Up</RouterLink>
            </button>
            <button class="bg-[#2f64be] text-white px-5 py-2 rounded-full hover:bg-[#1E3A8A] mr-4">
                <RouterLink to="/login">Log In</RouterLink>
            </button>
        </div>
    </header>

</template>
