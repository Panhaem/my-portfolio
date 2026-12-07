<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue"
import DarkToggle from "./DarkToggle.vue"
import Icon from "./Icon.vue"

const links = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
]

const menuOpen = ref(false)
const scrolled = ref(false)
const active = ref("")
let observer

function onScroll() {
  scrolled.value = window.scrollY > 12
}

onMounted(() => {
  onScroll()
  window.addEventListener("scroll", onScroll, { passive: true })
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) active.value = e.target.id
      })
    },
    { rootMargin: "-45% 0px -50% 0px" }
  )
  ;["home", ...links.map((l) => l.id)].forEach((id) => {
    const el = document.getElementById(id)
    if (el) observer.observe(el)
  })
})

onBeforeUnmount(() => {
  window.removeEventListener("scroll", onScroll)
  observer?.disconnect()
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-all duration-300"
    :class="scrolled
      ? 'border-b border-slate-200/70 bg-white/75 backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-950/75'
      : 'border-b border-transparent'"
  >
    <nav class="container-page flex h-16 items-center justify-between">
      <a href="#home" class="flex items-center gap-2.5" aria-label="Panha Em — home">
        <span class="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-cyan-400 font-display text-sm font-bold text-white shadow-md shadow-brand-500/30">PE</span>
        <span class="font-display text-base font-bold text-slate-900 dark:text-white">Panha Em</span>
      </a>

      <ul class="hidden items-center gap-1 md:flex">
        <li v-for="l in links" :key="l.id">
          <a
            :href="`#${l.id}`"
            class="rounded-lg px-3 py-2 text-sm font-medium transition"
            :class="active === l.id
              ? 'text-brand-600 dark:text-brand-400'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'"
          >{{ l.label }}</a>
        </li>
      </ul>

      <div class="flex items-center gap-2">
        <DarkToggle />
        <button
          type="button"
          class="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white/70 text-slate-700 md:hidden dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200"
          :aria-expanded="menuOpen"
          aria-label="Toggle menu"
          @click="menuOpen = !menuOpen"
        >
          <Icon :name="menuOpen ? 'close' : 'menu'" :size="18" />
        </button>
      </div>
    </nav>

    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div v-if="menuOpen" class="container-page pb-4 md:hidden">
        <div class="card p-2">
          <a
            v-for="l in links"
            :key="l.id"
            :href="`#${l.id}`"
            class="block rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
            @click="menuOpen = false"
          >{{ l.label }}</a>
        </div>
      </div>
    </transition>
  </header>
</template>
