<template>
  <div class="space-y-6">
    <div class="text-center">
      <h1 class="text-3xl font-bold tracking-tight text-foreground-light dark:text-foreground-dark">
        Bem-vindo ao {{ config.appName }}
      </h1>
      <p class="mt-2 text-lg text-muted-foreground">
        Seu companheiro para uma vida mais saudável
      </p>
    </div>

    <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <div class="rounded-lg border border-border-light dark:border-border-dark bg-card p-6">
        <div class="flex items-center space-x-2">
          <div class="h-8 w-8 rounded bg-primary/20 flex items-center justify-center">
            <svg class="h-4 w-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 class="text-lg font-semibold">Exercícios</h3>
        </div>
        <p class="mt-2 text-sm text-muted-foreground">
          Acompanhe seus treinos e mantenha-se ativo
        </p>
      </div>

      <div class="rounded-lg border border-border-light dark:border-border-dark bg-card p-6">
        <div class="flex items-center space-x-2">
          <div class="h-8 w-8 rounded bg-secondary/20 flex items-center justify-center">
            <svg class="h-4 w-4 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h3 class="text-lg font-semibold">Saúde</h3>
        </div>
        <p class="mt-2 text-sm text-muted-foreground">
          Monitore sua saúde e bem-estar
        </p>
      </div>

      <div class="rounded-lg border border-border-light dark:border-border-dark bg-card p-6">
        <div class="flex items-center space-x-2">
          <div class="h-8 w-8 rounded bg-accent/20 flex items-center justify-center">
            <svg class="h-4 w-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 class="text-lg font-semibold">Metas</h3>
        </div>
        <p class="mt-2 text-sm text-muted-foreground">
          Defina e alcance seus objetivos
        </p>
      </div>
    </div>

    <div class="text-center">
      <router-link
        to="/dashboard"
        class="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        Começar Agora
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { config } from '@/lib/config'
</script>

