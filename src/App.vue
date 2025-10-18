
<script setup>
import LandingHeader from './components/LandingHeader.vue'
</script>

<template>
  <div>
    <LandingHeader />
    <main class="container mx-auto px-5 py-8">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
