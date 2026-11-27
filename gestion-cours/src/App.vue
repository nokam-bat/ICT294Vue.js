<script setup>
import HelloWorld from './components/HelloWorld.vue'
</script>

<template>
  <div>
    <header class="header">
      <h1>CFC Courses</h1>
      <p>Gestion des cours</p>
    </header>

    <main class="container">
      <RouterView />
    </main>
  </div>
</template>
