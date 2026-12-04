<script>
import Senior from './components/Senior.vue'
export default {
  data() {
    return {
      prenom: "Noor",
      nom: "Kammoun",
      age: 28,
      formation: "CFC",
      anneeNaissance: 1999,
      anneeSelectionnee: 2026,
    }
  },
  computed: {
    calculage() {
      return new Date().getFullYear() - this.anneeNaissance
    },
    ageSelectionne() {
      return this.anneeSelectionnee - this.anneeNaissance
    }
  }
}

</script>

<template>
  <div>
    <h1> {{ prenom }} {{ nom }}</h1>
    <p>{{ calculage }} ans, études : {{ formation }}</p>
  </div>

  <div>
    <h2>Simulation de carrière</h2>
    <h3>{{ prenom }} {{ nom }}</h3>
    <p>Année de naissance : {{ anneeNaissance }}</p>
    <input type="range" v-model="anneeSelectionnee" max="2064" min="1999"></input>
    <p>Âge de {{ prenom }} {{ nom }} en {{ anneeSelectionnee }} est {{ ageSelectionne }}</p>

    <Senior />
  </div>


</template>

<style></style>