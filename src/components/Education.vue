<script setup>
import { education } from "../data/profile"
import Icon from "./Icon.vue"
</script>

<template>
  <section id="education" class="section">
    <div class="container-page">
      <div class="mx-auto max-w-2xl text-center" data-aos="fade-up">
        <p class="eyebrow">Education</p>
        <h2 class="section-title">Education & training</h2>
      </div>

      <div class="mt-14 grid gap-5 sm:grid-cols-2">
        <div
          v-for="(e, i) in education"
          :key="e.title"
          class="card flex items-start gap-4 p-6"
          data-aos="fade-up"
          :data-aos-delay="i * 80"
        >
          <span
            class="grid h-12 w-12 shrink-0 place-items-center rounded-xl"
            :class="i === 0
              ? 'bg-gradient-to-br from-brand-500 to-cyan-400 text-white shadow-md shadow-brand-500/30'
              : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'"
          >
            <Icon name="cap" :size="22" />
          </span>
          <div>
            <p class="text-xs font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-400">{{ e.period }}</p>
            <h3 class="mt-1 font-display font-bold text-slate-900 dark:text-white">{{ e.title }}</h3>
            <p class="mt-1 text-sm text-slate-600 dark:text-slate-400">{{ e.place }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
