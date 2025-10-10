<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import Topbar from './components/common/Topbar.vue';
import Sidebar from './components/common/Sidebar.vue';
import Footer from './components/common/Footer.vue';

</script>

<template>
  <div class="flex flex-col min-h-screen bg-gray-50">
    <!--First-->
    <Topbar />

    <!--Side to side layout-->
    <div class="flex flex-1">
      <Sidebar />
      <div>
        <main class="flex-1 p-6">
          <RouterView />
        </main>
      </div>
    </div>
    <Footer />
  </div>
</template>
