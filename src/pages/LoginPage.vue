<template>
  <div class="flex items-center justify-center min-h-[60vh] px-4">
    <div class="w-full max-w-md bg-white dark:bg-[#0f1724] rounded-lg shadow-md p-6">
      <h1 class="text-2xl font-semibold mb-4">Sign in</h1>
      <form @submit.prevent="onSubmit">
        <div class="mb-4">
          <label class="block text-sm font-medium mb-1">Username</label>
          <input v-model.trim="username" type="text" placeholder="username" required
            class="w-full border border-gray-200 dark:border-gray-700 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-theme-primary" />
        </div>
        <div class="mb-4">
          <label class="block text-sm font-medium mb-1">Password</label>
          <input v-model.trim="password" type="password" placeholder="password" required
            class="w-full border border-gray-200 dark:border-gray-700 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-theme-primary" />
        </div>

        <button type="submit" :disabled="loading" class="w-full bg-theme-primary text-white py-2 rounded flex items-center justify-center disabled:opacity-60">
          <svg v-if="loading" class="w-4 h-4 mr-2 animate-spin text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
          </svg>
          Login
        </button>

        <p v-if="error" class="text-red-500 mt-3 text-sm">{{ error }}</p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { http } from '../api/http'
const username = ref(''); const password = ref(''); const loading = ref(false); const error = ref('');
const auth = useAuthStore(); const router = useRouter(); const route = useRoute();

async function onSubmit(){
  error.value = ''; loading.value = true
  try {
    console.log('Attempting login with:', { username: username.value, password: password.value })
    const { data } = await http.post('/auth/login', { username: username.value, password: password.value })
    console.log('Login response:', data)
    // DummyJSON returns accessToken & many user fields in one object
    const user = {
      id: data.id,
      username: data.username,
      email: data.email,
      name: [data.firstName, data.lastName].filter(Boolean).join(' ')
    }
    auth.setAuth({ token: data.accessToken, user })
    router.push(route.query.redirect || '/dashboard')
  } catch (e) { 
    console.error('Login error:', e)
    console.error('Error response:', e.response?.data)
    console.error('Error status:', e.response?.status)
    error.value = `Login failed: ${e.response?.data?.message || e.response?.statusText || e.message || 'Invalid credentials or server error.'}`
  }
  finally { loading.value = false }
}
</script>