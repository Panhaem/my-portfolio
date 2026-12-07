<script setup>
import { ref } from "vue"
import { profile } from "../data/profile"
import Icon from "./Icon.vue"

const copied = ref(false)
async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {
    window.location.href = `mailto:${profile.email}`
  }
}
</script>

<template>
  <section id="contact" class="section bg-white dark:bg-slate-900/40">
    <div class="container-page">
      <div
        class="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-14 text-center sm:px-12 sm:py-20 dark:bg-slate-900 dark:ring-1 dark:ring-slate-800"
        data-aos="fade-up"
      >
        <div aria-hidden="true" class="pointer-events-none absolute inset-0">
          <div class="absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-brand-500/30 blur-3xl"></div>
          <div class="absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl"></div>
        </div>

        <div class="relative">
          <p class="eyebrow !text-cyan-300">Contact</p>
          <h2 class="mx-auto max-w-2xl font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Let's build something great together.
          </h2>
          <p class="mx-auto mt-5 max-w-xl text-slate-300">
            I'm open to full-time roles and freelance projects. Drop me a message — I usually reply within a day.
          </p>

          <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a :href="`mailto:${profile.email}`" class="btn bg-white text-slate-900 shadow-lg hover:-translate-y-0.5 hover:bg-slate-100">
              <Icon name="mail" :size="16" /> Say hello
            </a>
            <button type="button" class="btn border border-white/20 text-white hover:-translate-y-0.5 hover:bg-white/10" @click="copyEmail">
              <Icon :name="copied ? 'check' : 'copy'" :size="16" />
              {{ copied ? "Copied!" : profile.email }}
            </button>
          </div>

          <div class="mx-auto mt-12 grid max-w-3xl gap-4 text-left sm:grid-cols-3">
            <a :href="`mailto:${profile.email}`" class="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:bg-white/10">
              <Icon name="mail" :size="20" class="text-cyan-300" />
              <p class="mt-3 text-xs uppercase tracking-wide text-slate-400">Email</p>
              <p class="mt-1 break-all text-sm font-medium text-white">{{ profile.email }}</p>
            </a>
            <div class="rounded-2xl border border-white/10 bg-white/5 p-5">
              <Icon name="phone" :size="20" class="text-cyan-300" />
              <p class="mt-3 text-xs uppercase tracking-wide text-slate-400">Phone</p>
              <a
                v-for="ph in profile.phones"
                :key="ph"
                :href="`tel:${ph.replace(/\s/g, '')}`"
                class="mt-1 block text-sm font-medium text-white hover:text-cyan-300"
              >{{ ph }}</a>
            </div>
            <div class="rounded-2xl border border-white/10 bg-white/5 p-5">
              <Icon name="pin" :size="20" class="text-cyan-300" />
              <p class="mt-3 text-xs uppercase tracking-wide text-slate-400">Location</p>
              <p class="mt-1 text-sm font-medium text-white">{{ profile.location }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
