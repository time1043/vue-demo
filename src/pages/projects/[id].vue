<template>
  <div>
    <!-- {{ $route.params?.id }} -->
    {{ route.params?.id }}
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute('/projects/[id]')
</script>

<style scoped></style>
