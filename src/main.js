import { createApp } from "vue"
import App from "./App.vue"
import "./assets/main.css"

import AOS from "aos"
import "aos/dist/aos.css"

createApp(App).mount("#app")

AOS.init({
  duration: 700,
  offset: 60,
  easing: "ease-out-cubic",
  once: true,
  disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
})
