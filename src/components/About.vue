<script setup>
import { profile, languages } from "../data/profile"
import Icon from "./Icon.vue"

const facts = [
  { icon: "cap", label: "Education", value: "B.Sc. Computer Science, RUPP" },
  { icon: "pin", label: "Based in", value: profile.location },
  { icon: "globe", label: "Languages", value: languages.map((l) => `${l.name} (${l.level})`).join(", ") },
  { icon: "briefcase", label: "Focus", value: "Laravel · Vue · React · REST APIs" },
]
</script>

<template>
  <section id="about" class="section">
    <div class="container-page grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      <div data-aos="fade-up">
        <p class="eyebrow">About me</p>
        <h2 class="section-title">Building software that makes everyday work easier.</h2>
      </div>
      <div data-aos="fade-up" data-aos-delay="100">
        <p v-for="(p, i) in profile.about" :key="i" class="mb-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
          {{ p }}
        </p>
        <div class="mt-8 grid gap-4 sm:grid-cols-2">
          <div v-for="f in facts" :key="f.label" class="card flex items-start gap-3 p-4">
            <span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
              <Icon :name="f.icon" :size="18" />
            </span>
            <div>
              <p class="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-500">{{ f.label }}</p>
              <p class="mt-0.5 text-sm font-semibold text-slate-800 dark:text-slate-100">{{ f.value }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
