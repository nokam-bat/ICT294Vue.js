<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { courses } from '../courses'
// Récupérer l'URL actuelle
const route = useRoute()
// Récupérer l'identifiant dans l'URL
const courseId = Number(route.params.id)
// Trouver le cours correspondant
const course = computed(() => {
return courses.find(c => c.id === courseId)
})
</script>
<template>
<section v-if="course">
<RouterLink to="/" class="back-link">
← Retour aux cours
</RouterLink>

 <div class="detail-header">
      <div>
        <span class="category">DÉTAIL DU COURS</span>
        <h2>{{ course.name }}</h2>
        <p>{{ course.description }}</p>
      </div>
      <div class="course-icon large">
        📚      </div>
    </div>
    <div class="detail-grid">
      <div class="info-card">
        <span class="info-icon">📅
</span>
        <h3>Horaire</h3>
        <p>{{ course.day }}</p>
        <p>{{ course.time }}</p>
      </div>
      <div class="info-card">
        <span class="info-icon">👨‍🏫
</span>
        <h3>Enseignant</h3>
        <p>{{ course.teacher }}</p>
      </div>
      <div class="info-card">
        <span class="info-icon">📍
</span>
        <h3>Salle</h3>
        <p>{{ course.room }}</p>
      </div>
    </div>
    <div class="assessment-section">
      <h3>Évaluations</h3>
       <p class="subtitle">
        Voici les évaluations prévues pour ce cours.
      </p>
      <div
        v-for="(assessment, index) in course.assessments"
        :key="index"
        class="assessment-card"
      >
        <div>
          <strong>{{ assessment.name }}</strong>
          <p>{{ assessment.type }}</p>
        </div>
        <span class="assessment-date">
          {{ assessment.date }}
        </span>
      </div>
      <p v-if="course.assessments.length === 0">
        Aucune évaluation prévue.
      </p>
    </div>
  </section>
  <section v-else>
    <h2>Cours introuvable</h2>
    <p>Ce cours n'existe pas.</p>
    <RouterLink to="/" class="back-link">
      Retour à la liste
    </RouterLink>
  </section>
</template>

