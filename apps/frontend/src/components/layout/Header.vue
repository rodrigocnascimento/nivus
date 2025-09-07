<template>
  <header class="sticky top-0 z-50 w-full border-b border-border-light dark:border-border-dark bg-background-light/95 dark:bg-background-dark/95 backdrop-blur supports-[backdrop-filter]:bg-background-light/60 dark:supports-[backdrop-filter]:bg-background-dark/60">
    <div class="container flex h-14 max-w-screen-2xl items-center px-4">
      <div class="mr-4 hidden md:flex">
        <router-link to="/" class="mr-6 flex items-center space-x-2">
          <div class="h-6 w-6 rounded bg-primary"></div>
          <span class="hidden font-bold sm:inline-block">{{ config.appName }}</span>
        </router-link>
      </div>
      
      <div class="flex flex-1 items-center justify-between space-x-2 md:justify-end">
        <div class="w-full flex-1 md:w-auto md:flex-none">
          <!-- Mobile menu button could go here -->
        </div>
        
        <nav class="flex items-center space-x-2">
          <ThemeToggle />
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { config } from '@/lib/config'
import ThemeToggle from './ThemeToggle.vue'
</script>

