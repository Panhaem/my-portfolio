<script setup>
import { useDark, useToggle } from "@vueuse/core"
import Icon from "./Icon.vue"

const isDark = useDark()
const toggleDark = useToggle(isDark)
</script>

<template>
  <button
    type="button"
    @click="toggleDark()"
    :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
    class="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white/70 text-slate-700 transition hover:border-slate-300 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:text-brand-400"
  >
    <Icon :name="isDark ? 'sun' : 'moon'" :size="18" />
  </button>
</template>
