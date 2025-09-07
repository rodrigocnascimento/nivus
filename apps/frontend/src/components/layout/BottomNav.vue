<template>
  <nav class="fixed bottom-0 left-0 right-0 z-50 border-t border-border-light dark:border-border-dark bg-background-light/95 dark:bg-background-dark/95 backdrop-blur supports-[backdrop-filter]:bg-background-light/60 dark:supports-[backdrop-filter]:bg-background-dark/60 md:hidden">
    <div class="grid h-16 grid-cols-3">
      <router-link
        to="/"
        class="flex flex-col items-center justify-center space-y-1 text-xs transition-colors hover:bg-accent hover:text-accent-foreground"
        :class="{ 'text-primary': $route.name === 'Home' }"
      >
        <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
        <span>Início</span>
      </router-link>
      
      <router-link
        to="/dashboard"
        class="flex flex-col items-center justify-center space-y-1 text-xs transition-colors hover:bg-accent hover:text-accent-foreground"
        :class="{ 'text-primary': $route.name === 'Dashboard' }"
      >
        <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
        <span>Dashboard</span>
      </router-link>
      
      <router-link
        to="/auth"
        class="flex flex-col items-center justify-center space-y-1 text-xs transition-colors hover:bg-accent hover:text-accent-foreground"
        :class="{ 'text-primary': $route.name === 'Auth' }"
      >
        <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
        <span>Perfil</span>
      </router-link>
    </div>
  </nav>
</template>

<script setup lang="ts">
// No additional logic needed
</script>

