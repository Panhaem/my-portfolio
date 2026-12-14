<script setup>
import { projects } from "../data/profile"
</script>

<template>
  <section id="projects" class="section bg-white dark:bg-slate-900/40">
    <div class="container-page">
      <div class="max-w-2xl" data-aos="fade-up">
        <p class="eyebrow">Projects</p>
        <h2 class="section-title">Selected work</h2>
        <p class="mt-4 text-slate-600 dark:text-slate-400">
          Business systems I've built and maintained for companies and government clients.
        </p>
      </div>

      <div class="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="(p, i) in projects"
          :key="p.title"
          class="card group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          data-aos="fade-up"
          :data-aos-delay="(i % 3) * 80"
        >
          <div class="relative h-36 overflow-hidden bg-gradient-to-br" :class="p.accent">
            <template v-if="p.image">
              <img
                :src="p.image"
                :alt="`${p.title} screenshot`"
                loading="lazy"
                class="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </template>
            <div v-else class="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.35),transparent_55%)]"></div>
            <span v-if="!p.image" class="absolute bottom-4 left-5 font-display text-5xl font-extrabold text-white/25 transition duration-300 group-hover:scale-110">
              {{ String(i + 1).padStart(2, "0") }}
            </span>
            <span :class="p.image ? 'bg-black/50' : 'bg-white/20'" class="absolute right-4 top-4 rounded-full px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
              {{ p.company }}
            </span>
          </div>
          <div class="flex flex-1 flex-col p-6">
            <h3 class="font-display text-lg font-bold text-slate-900 dark:text-white">{{ p.title }}</h3>
            <p class="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{{ p.description }}</p>
            <div class="mt-5 flex flex-wrap gap-2">
              <span v-for="t in p.tags" :key="t" class="chip">{{ t }}</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
