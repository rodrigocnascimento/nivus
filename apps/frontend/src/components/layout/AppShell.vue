<template>
  <div class="min-h-screen bg-background-light dark:bg-background-dark">
    <Header />
    
    <main class="container mx-auto px-4 py-6 pb-20 md:pb-6">
      <router-view />
    </main>
    
    <BottomNav />
  </div>
</template>

<script setup lang="ts">
import Header from './Header.vue'
import BottomNav from './BottomNav.vue'
</script>

