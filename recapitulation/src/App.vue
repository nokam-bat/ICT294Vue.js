<script>
export default {
  data() {
    return {
      prenom: "Noor",
      nom: "Kammoun",
      age: 28,
      formation: "CFC",
      anneeNaissance: 1999,
      anneeSelectionee: true
    }
  },
  computed: {
    calculage() {
      return new Date().getFullYear() - this.anneeNaissance
    }
  }
}

</script>

<template>
  <h1> {{ prenom }} {{ nom }}</h1>
  <p>{{ calculage }} ans, études : {{ formation }}</p>

</template>

<style>
</style>