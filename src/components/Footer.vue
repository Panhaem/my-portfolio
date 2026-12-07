<script setup>
import { profile } from "../data/profile"
import Icon from "./Icon.vue"

const socials = profile.socials.filter((s) => s.url && s.url !== "#")
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-slate-200 py-10 dark:border-slate-800">
    <div class="container-page flex flex-col items-center justify-between gap-4 sm:flex-row">
      <p class="text-sm text-slate-500 dark:text-slate-400">
        © {{ year }} {{ profile.name }}. Built with Vue & Tailwind CSS.
      </p>
      <div class="flex items-center gap-2">
        <a
          v-for="s in socials"
          :key="s.name"
          :href="s.url"
          target="_blank"
          rel="noopener"
          :aria-label="s.name"
          class="grid h-9 w-9 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-brand-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-brand-400"
        >
          <Icon :name="s.icon" :size="16" />
        </a>
        <a
          href="#home"
          aria-label="Back to top"
          class="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-600 transition hover:-translate-y-0.5 hover:text-brand-600 dark:border-slate-700 dark:text-slate-300"
        >
          <Icon name="arrowUp" :size="16" />
        </a>
      </div>
    </div>
  </footer>
</template>
