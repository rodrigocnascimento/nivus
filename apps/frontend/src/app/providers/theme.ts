import { ref, watch } from 'vue'

type Theme = 'light' | 'dark'

const THEME_STORAGE_KEY = 'nivus-theme'

export const useTheme = () => {
  const theme = ref<Theme>('light')

  // Carregar tema do localStorage
  const loadTheme = () => {
    const stored = localStorage.getItem(THEME_STORAGE_KEY) as Theme
    if (stored && (stored === 'light' || stored === 'dark')) {
      theme.value = stored
    } else {
      // Detectar preferência do sistema
      theme.value = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }
    applyTheme()
  }

  // Aplicar tema ao DOM
  const applyTheme = () => {
    const root = document.documentElement
    if (theme.value === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }

  // Toggle do tema
  const toggleTheme = () => {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  // Salvar tema no localStorage
  watch(theme, (newTheme) => {
    localStorage.setItem(THEME_STORAGE_KEY, newTheme)
    applyTheme()
  })

  // Inicializar tema
  loadTheme()

  return {
    theme,
    toggleTheme,
    isDark: () => theme.value === 'dark',
    isLight: () => theme.value === 'light',
  }
}

