<template>
  <header>
    <nav>
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/projects">Projects</RouterLink>
      <!-- <RouterLink to="/projects/43">Project 43</RouterLink> -->
      <RouterLink :to="{ name: 'single-project', params: { id: 43 } }">Project 43</RouterLink>
    </nav>
  </header>

  <RouterView />
</template>

<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<style scoped></style>
