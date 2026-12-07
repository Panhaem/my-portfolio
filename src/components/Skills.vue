<script setup>
import { skills } from "../data/profile"
</script>

<template>
  <section id="skills" class="section">
    <div class="container-page">
      <div class="mx-auto max-w-2xl text-center" data-aos="fade-up">
        <p class="eyebrow">Skills</p>
        <h2 class="section-title">My toolkit</h2>
        <p class="mt-4 text-slate-600 dark:text-slate-400">The technologies and habits I use to ship reliable software.</p>
      </div>

      <div class="mt-14 grid gap-6 sm:grid-cols-2">
        <div
          v-for="(group, i) in skills"
          :key="group.title"
          class="card p-6 sm:p-7"
          data-aos="fade-up"
          :data-aos-delay="i * 80"
        >
          <h3 class="font-display text-lg font-bold text-slate-900 dark:text-white">{{ group.title }}</h3>
          <div class="mt-4 flex flex-wrap gap-2">
            <span
              v-for="s in group.items"
              :key="s"
              class="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-brand-500/50 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-200 dark:hover:text-brand-400"
            >{{ s }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
