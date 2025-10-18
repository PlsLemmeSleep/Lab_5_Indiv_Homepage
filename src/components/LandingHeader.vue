<script setup>
import { ref, computed } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const mobileNav = ref(false)
const toggleMobileNav = () => { mobileNav.value = !mobileNav.value }

const auth = useAuthStore()
const router = useRouter()

const isAuthenticated = computed(() => !!auth.token)

function logout() {
  auth.clearAuth()
  router.push({ name: 'login' })
}

function mobileLogout() {
  toggleMobileNav()
  logout()
}
</script>

<template>
  <div class="container mx-auto px-5">
    <header class="flex justify-between py-6 items-center">
      <div>
        <RouterLink to="/"><img src="/images/logo-bookmark.svg" alt="Site Logo" class="h-8"></RouterLink>
      </div>

      <nav class="flex items-center">
        <!-- Desktop Menu -->
        <ul class="hidden md:flex space-x-6 font-theme-heading items-center">
          <li class="uppercase hover:text-theme-secondary transition duration-200"><RouterLink to="/">Home</RouterLink></li>
          <li v-if="!isAuthenticated" class="uppercase hover:text-theme-secondary transition duration-200"><RouterLink to="/login">Login</RouterLink></li>
          <li v-if="isAuthenticated" class="uppercase hover:text-theme-secondary transition duration-200"><RouterLink to="/dashboard">Dashboard</RouterLink></li>
          <li v-if="isAuthenticated" class="uppercase">
            <button @click="logout" class="bg-transparent border-2 border-theme-secondary text-theme-secondary px-4 py-1 rounded">Logout</button>
          </li>
        </ul>

        <!-- Mobile toggler -->
        <button @click="toggleMobileNav" type="button" class="flex md:hidden focus:outline-none ml-4">
          <svg viewBox="0 0 24 24" class="h-6 w-6 fill-current">
            <path fill-rule="evenodd" d="M4 5h16a1 1 0 0 1 0 2H4a1 1 0 1 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2z"></path>
          </svg>
        </button>
      </nav>
    </header>

    <!-- Mobile Menu -->
    <div v-show="mobileNav" class="md:hidden">
      <div class="absolute inset-0 px-5 py-12 block z-30 top-0 left-0 w-full h-full bg-gradient-to-b from-theme-dark-blue via-theme-dark-blue-tp to-theme-dark-blue">
        <div class="flex justify-between items-center">
          <img src="/images/logo-bookmark-white.svg" alt="Logo" class="h-8" />
          <button @click="toggleMobileNav" type="button" class="focus:outline-none text-white">Close</button>
        </div>
        <ul class="uppercase text-white text-md tracking-widest items-center flex flex-col mt-14">
          <li class="hover:text-theme-secondary transition duration-200 py-4 border-t border-b border-theme-grayish-blue w-full text-center"><RouterLink @click="toggleMobileNav" to="/">Home</RouterLink></li>
          <li v-if="!isAuthenticated" class="hover:text-theme-secondary transition duration-200 py-4 border-b border-theme-grayish-blue w-full text-center"><RouterLink @click="toggleMobileNav" to="/login">Login</RouterLink></li>
          <li v-if="isAuthenticated" class="hover:text-theme-secondary transition duration-200 py-4 border-b border-theme-grayish-blue w-full text-center"><RouterLink @click="toggleMobileNav" to="/dashboard">Dashboard</RouterLink></li>
          <li v-if="isAuthenticated" class="py-4 w-full text-center">
            <button @click="mobileLogout" class="bg-transparent border-2 rounded px-6 py-2 mt-6 w-full text-center cursor-pointer text-white hover:text-theme-secondary transition duration-200">Logout</button>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
