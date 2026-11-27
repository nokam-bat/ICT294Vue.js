<script setup>
import { courses } from '../courses'
</script>
<template>
  <section>
    <h2>Mes cours</h2>
    <p class="subtitle">
      Sélectionnez un cours pour consulter les détails.
    </p>
    <div class="course-grid">
      <RouterLink
        v-for="course in courses"
        :key="course.id"
        :to="`/cours/${course.id}`"
        class="course-card"
      >
        <div class="course-icon">📚
</div>
        <h3>{{ course.name }}</h3>
        <p>
          Enseignant : {{ course.teacher }}
        </p>
        <p>
          Jour : {{ course.day }}
        </p>
        <span class="card-link">
          Voir les détails →
        </span>
      </RouterLink>
    </div>
  </section>
</template>
