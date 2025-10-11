<template>
  <div class="min-h-full mt-10 flex items-center justify-center bg-gray-50">
    <div class="bg-white shadow-md p-10 w-full max-w-2x1 md:max-w-lg lg:max-w-xl rounded-xl">
      <h2 class="text-2xl font-semibold text-center text-[color:var(--primary)] mb-6">
        Crea tu cuenta
      </h2>

      <form @submit.prevent="handleSubmit" class="px-6 py-4 space-y-4">
        <div>
          <label for="nombre" class="block text-sm font-medium text-gray-700 mb-1">
            Nombre Completo
          </label>
          <input
            v-model="form.nombre"
            type="text"
            id="nombre"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-[color:var(--primary)] focus:outline-none"
            placeholder="Patito"
          />
        </div>

        <div>
          <label for="email" class="block text-sm font-medium text-gray-700 mb-1">
            Correo Electrónico
          </label>
          <input
            v-model="form.correo"
            type="email"
            id="correo"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-[color:var(--primary)] focus:outline-none"
            placeholder="tu@example.com"
          />
        </div>

        <div>
          <label for="password" class="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <input
            v-model="form.password"
            type="password"
            id="password"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-[color:var(--primary)] focus:outline-none"
            placeholder="********"
          />
        </div>

        <button
          type="submit"
          class="w-full py-2.5 bg-[color:var(--primary)] text-white font-semibold rounded-full hover:bg-[color:var(--primary-dark)] transition-colors"
        >
          Sign Up
        </button>
      </form>

      <p class="text-sm text-center text-gray-600 mt-6">
        Ya tienes una cuenta?
        <RouterLink
          to="/login"
          class="text-[color:var(--primary)] font-medium hover:underline"
        >
          Log in
        </RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'

const form = reactive({
  nombre: '',
  correo: '',
  password: ''
})

const handleSubmit = () => {
  console.log('Form submitted:', form)
  // Handle your signup logic here
}
</script>
