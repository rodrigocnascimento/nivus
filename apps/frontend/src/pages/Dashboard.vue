<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold tracking-tight">Dashboard</h1>
      <p class="text-muted-foreground">
        Acompanhe seu progresso e atividades
      </p>
    </div>

    <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <div class="rounded-lg border border-border-light dark:border-border-dark bg-card p-6">
        <div class="flex items-center space-x-2">
          <div class="h-8 w-8 rounded bg-primary/20 flex items-center justify-center">
            <svg class="h-4 w-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <p class="text-sm font-medium text-muted-foreground">Exercícios Hoje</p>
            <p class="text-2xl font-bold">0</p>
          </div>
        </div>
      </div>

      <div class="rounded-lg border border-border-light dark:border-border-dark bg-card p-6">
        <div class="flex items-center space-x-2">
          <div class="h-8 w-8 rounded bg-secondary/20 flex items-center justify-center">
            <svg class="h-4 w-4 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p class="text-sm font-medium text-muted-foreground">Tempo Ativo</p>
            <p class="text-2xl font-bold">0 min</p>
          </div>
        </div>
      </div>

      <div class="rounded-lg border border-border-light dark:border-border-dark bg-card p-6">
        <div class="flex items-center space-x-2">
          <div class="h-8 w-8 rounded bg-accent/20 flex items-center justify-center">
            <svg class="h-4 w-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <div>
            <p class="text-sm font-medium text-muted-foreground">Calorias</p>
            <p class="text-2xl font-bold">0</p>
          </div>
        </div>
      </div>

      <div class="rounded-lg border border-border-light dark:border-border-dark bg-card p-6">
        <div class="flex items-center space-x-2">
          <div class="h-8 w-8 rounded bg-green-500/20 flex items-center justify-center">
            <svg class="h-4 w-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p class="text-sm font-medium text-muted-foreground">Metas</p>
            <p class="text-2xl font-bold">0/0</p>
          </div>
        </div>
      </div>
    </div>

    <div class="grid gap-4 md:grid-cols-2">
      <div class="rounded-lg border border-border-light dark:border-border-dark bg-card p-6">
        <h3 class="text-lg font-semibold mb-4">Atividades Recentes</h3>
        <div class="space-y-3">
          <div class="flex items-center space-x-3 text-sm">
            <div class="h-2 w-2 rounded-full bg-primary"></div>
            <span class="text-muted-foreground">Nenhuma atividade recente</span>
          </div>
        </div>
      </div>

      <div class="rounded-lg border border-border-light dark:border-border-dark bg-card p-6">
        <h3 class="text-lg font-semibold mb-4">Próximas Metas</h3>
        <div class="space-y-3">
          <div class="flex items-center space-x-3 text-sm">
            <div class="h-2 w-2 rounded-full bg-accent"></div>
            <span class="text-muted-foreground">Nenhuma meta definida</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Placeholder - sem lógica de dashboard real
</script>

