<script setup>
import { experience } from "../data/profile"
import Icon from "./Icon.vue"
</script>

<template>
  <section id="experience" class="section bg-white dark:bg-slate-900/40">
    <div class="container-page">
      <div class="max-w-2xl" data-aos="fade-up">
        <p class="eyebrow">Experience</p>
        <h2 class="section-title">Where I've worked</h2>
        <p class="mt-4 text-slate-600 dark:text-slate-400">
          From customer service to IT support to full-stack development — every role taught me how to build things people rely on.
        </p>
      </div>

      <ol class="relative mt-14 space-y-8 border-l border-slate-200 pl-6 sm:pl-10 dark:border-slate-800">
        <li v-for="(job, i) in experience" :key="job.company" class="relative" data-aos="fade-up" :data-aos-delay="i * 60">
          <span
            class="absolute -left-[31px] top-6 flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-white sm:-left-[47px] dark:ring-slate-950"
            :class="job.current ? 'bg-brand-500' : 'bg-slate-300 dark:bg-slate-600'"
          >
            <span v-if="job.current" class="absolute h-full w-full animate-ping rounded-full bg-brand-500 opacity-50"></span>
          </span>

          <article class="card group p-6 transition hover:-translate-y-0.5 hover:border-brand-500/40 sm:p-7">
            <div class="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 class="font-display text-lg font-bold text-slate-900 sm:text-xl dark:text-white">{{ job.role }}</h3>
                <p class="mt-0.5 font-medium text-brand-600 dark:text-brand-400">{{ job.company }}</p>
              </div>
              <span
                class="inline-flex w-fit shrink-0 items-center rounded-full px-3 py-1 text-xs font-semibold"
                :class="job.current
                  ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'"
              >{{ job.period }}</span>
            </div>

            <ul class="mt-4 space-y-2">
              <li v-for="p in job.points" :key="p" class="flex gap-3 text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-400">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-600"></span>
                {{ p }}
              </li>
            </ul>

            <div
              v-if="job.image"
              class="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/40"
            >
              <img
                :src="job.image"
                :alt="job.imageAlt || job.company"
                loading="lazy"
                class="h-auto max-h-[28rem] w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
              />
            </div>

            <div v-if="job.achievements" class="mt-5 rounded-xl bg-brand-50/70 p-4 dark:bg-brand-500/5">
              <p class="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-400">
                <Icon name="star" :size="14" /> Key achievements
              </p>
              <ul class="space-y-1.5">
                <li v-for="a in job.achievements" :key="a" class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{{ a }}</li>
              </ul>
            </div>

            <div class="mt-5 flex flex-wrap gap-2">
              <span v-for="t in job.tags" :key="t" class="chip">{{ t }}</span>
            </div>
          </article>
        </li>
      </ol>
    </div>
  </section>
</template>
