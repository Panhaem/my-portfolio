<script setup>
import { computed } from "vue"
import { profile, experience, projects } from "../data/profile"
import Icon from "./Icon.vue"

const years = computed(() => {
  const ms = Date.now() - new Date(profile.careerStart).getTime()
  return Math.max(1, Math.floor(ms / (365.25 * 24 * 3600 * 1000)))
})
const devRoles = experience.filter((e) => e.role.includes("Developer")).length
const socials = profile.socials.filter((s) => s.url && s.url !== "#")

const stats = computed(() => [
  { value: `${years.value}+`, label: "Years as a developer" },
  { value: `${devRoles}`, label: "Developer roles" },
  { value: `${projects.length}+`, label: "Systems delivered" },
])
</script>

<template>
  <section id="home" class="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
    <!-- Background decoration -->
    <div aria-hidden="true" class="pointer-events-none absolute inset-0 -z-10">
      <div class="absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-brand-500/15 blur-3xl dark:bg-brand-500/20"></div>
      <div class="absolute top-40 -right-24 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl"></div>
      <div class="absolute inset-0 bg-[linear-gradient(to_right,rgba(100,116,139,.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(100,116,139,.08)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]"></div>
    </div>

    <div class="container-page grid items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
      <div class="text-center lg:text-left" data-aos="fade-up">
        <span class="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
          <span class="relative flex h-2 w-2">
            <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60"></span>
            <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
          </span>
          Open to new opportunities
        </span>

        <h1 class="mt-6 font-display text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl dark:text-white">
          Hi, I'm
          <span class="bg-gradient-to-r from-brand-600 via-brand-500 to-cyan-500 bg-clip-text text-transparent dark:from-brand-400 dark:to-cyan-300">Panha Em</span>
        </h1>
        <p class="mt-4 font-display text-xl font-semibold text-slate-700 sm:text-2xl dark:text-slate-200">
          {{ profile.role }}
        </p>
        <p class="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0 dark:text-slate-400">
          {{ profile.summary }}
        </p>

        <div class="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
          <a href="#projects" class="btn-primary">
            View my work <Icon name="arrow" :size="16" />
          </a>
          <a :href="profile.cv" target="_blank" rel="noopener" class="btn-ghost">
            <Icon name="download" :size="16" /> Download CV
          </a>
          <a
            v-for="s in socials"
            :key="s.name"
            :href="s.url"
            target="_blank"
            rel="noopener"
            :aria-label="s.name"
            class="grid h-11 w-11 place-items-center rounded-xl border border-slate-300 bg-white/70 text-slate-700 transition hover:-translate-y-0.5 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:text-brand-400"
          >
            <Icon :name="s.icon" :size="18" />
          </a>
        </div>

        <dl class="mx-auto mt-12 grid max-w-lg grid-cols-3 gap-4 lg:mx-0">
          <div v-for="s in stats" :key="s.label" class="text-center lg:text-left">
            <dt class="sr-only">{{ s.label }}</dt>
            <dd class="font-display text-3xl font-bold text-slate-900 dark:text-white">{{ s.value }}</dd>
            <dd class="mt-1 text-xs text-slate-500 sm:text-sm dark:text-slate-400">{{ s.label }}</dd>
          </div>
        </dl>
      </div>

      <div class="relative mx-auto w-64 sm:w-80 lg:w-full lg:max-w-sm" data-aos="zoom-in" data-aos-delay="150">
        <div class="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br from-brand-500 via-cyan-400 to-emerald-400 opacity-70 blur-2xl"></div>
        <div class="relative overflow-hidden rounded-[2rem] border border-white/60 bg-gradient-to-br from-brand-100 to-cyan-100 shadow-2xl dark:border-slate-700 dark:from-slate-800 dark:to-slate-900">
          <img
            src="@/assets/profile.png"
            alt="Portrait of Panha Em, web developer"
            class="aspect-[4/5] w-full object-cover"
            fetchpriority="high"
          />
        </div>
        <div class="card absolute -bottom-5 -left-4 flex items-center gap-3 px-4 py-3 sm:-left-8">
          <span class="grid h-9 w-9 place-items-center rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400">
            <Icon name="briefcase" :size="18" />
          </span>
          <div class="text-left">
            <p class="text-xs text-slate-500 dark:text-slate-400">Currently at</p>
            <p class="max-w-[13rem] text-sm font-semibold leading-snug text-slate-900 dark:text-white">{{ profile.currentCompany }}</p>
          </div>
        </div>
        <div class="card absolute -top-4 -right-3 flex items-center gap-2 px-3 py-2 sm:-right-6">
          <Icon name="pin" :size="16" class="text-brand-600 dark:text-brand-400" />
          <span class="text-xs font-semibold text-slate-800 dark:text-slate-100">Phnom Penh</span>
        </div>
      </div>
    </div>
  </section>
</template>
