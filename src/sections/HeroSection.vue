<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

// Resolve public asset via Vite to avoid path issues in different environments
const heroImg = new URL('/images/illustration-hero.svg', import.meta.url).href
// features tab image (use this if you want the tab illustration)
const featuresTab3 = new URL('/images/illustration-features-tab-3.svg', import.meta.url).href
// decorative background dots used in the landing hero
const bgDots = new URL('/images/bg-dots.svg', import.meta.url).href

const router = useRouter()
const auth = useAuthStore()

function goToDashboard() {
  const redirect = '/dashboard'
  if (auth.token) {
    router.push(redirect)
  } else {
    router.push({ name: 'login', query: { redirect } })
  }
}
// debug: log the resolved URL so we can confirm what the browser will request
console.log('featuresTab3 ->', featuresTab3)
</script>

<template>
  <section class="container mx-auto px-5 py-20 relative">
    <!-- decorative dots (positioned top-right behind illustration) -->
    <img :src="bgDots" alt="decorative dots" class="hidden lg:block absolute -right-16 -top-10 w-48 opacity-60 pointer-events-none" />

    <div class="grid lg:grid-cols-1 gap-10 items-center">
      <div class="order-2 lg:order-1">
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-theme-heading font-bold mb-6 leading-tight">Bookmark better, browse smarter</h1>
        <p class="text-theme-grayish-blue mb-8 max-w-xl">Save, sync and share your favourite sites — fast and effortlessly. Based on the Bookmark landing template — modified for this Vue demo.</p>
        <div class="flex space-x-4">
          <button @click="goToDashboard" class="font-theme-heading font-medium bg-theme-primary px-6 py-3 text-white rounded shadow-md">Dashboard</button>
          <button @click="goToDashboard" class="font-theme-heading font-medium bg-gray-100 text-gray-500 px-6 py-3 rounded">More info</button>
        </div>
        <!-- debug: show resolved URL so you can copy/paste into the browser -->      </div>
    </div>
  </section>
</template>
