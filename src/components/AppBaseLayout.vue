<!--Here what I'm trying to do is make rehusable components like the navbar and footer :)-->
<template>
    <header class="bg-white">
        <nav class="flex justify-between items-center mx-auto">
            <div>
                <h1 class="text-3xl font-bold p-6 cursor-pointer bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-400">
                    <RouterLink to="/">Pyme Co.</RouterLink>
                </h1>
            </div>
            <div class="flex items-center gap-[4vw] ml-auto">
                <ul class="flex items-center gap-[4vw]">
                    <li><router-link to="/productos" class="hover:text-violet-500">Productos</router-link></li>
                    <li><router-link to="/clientes" class="hover:text-violet-500">Clientes</router-link></li>
                    <li><router-link to="/inventario" class="hover:text-violet-500">Inventario</router-link></li>
                    <li><router-link to="/pedidos" class="hover:text-violet-500">Pedidos</router-link></li>
                </ul>
            </div>
            <div class="flex gap-[2vw] ml-auto">
                <button class="bg-[#2f64be] text-white px-5 py-2 rounded-full hover:bg-[#1E3A8A]">
                    <RouterLink to="/signup">Sign Up</RouterLink>
                </button>
                <button class="bg-[#2f64be] text-white px-5 py-2 rounded-full hover:bg-[#1E3A8A]">
                    <RouterLink to="/login">Log In</RouterLink>
                </button>
            </div>
        </nav>
    </header>
    <div>
        <main class="flex-1 p-4 m-1">
            <slot></slot>
        </main>

    </div>

    <footer class="bg-[#0e2344] text-white p-4 mt-4 fixed bottom-0 w-full">
        <div class="text-center">
            &copy; 2024 Pyme Co. Programación Avanzada - All rights reserved.
        </div>
    </footer>
</template>