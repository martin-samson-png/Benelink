<template>
  <div class="px-15 py-10 flex gap-5 pt-4">
    <div class="flex flex-col items-center gap-10 w-2/5 px-2">
      <h1 class="w-fit text-5xl font-semibold text-center">
        Trouvez une mission bénévole près de vous
      </h1>
      <div class="flex h-10 rounded-lg">
        <select
          name=""
          id=""
          class="w-full border-1 border-blue-700 rounded-l-lg p-2 text-center"
          v-model="city"
        >
          <option value="">-- Selectionner votre ville --</option>
          <option value="Bordeaux">Bordeaux</option>
          <option value="Nantes">Nantes</option>
          <option value="Paris">Paris</option>
        </select>
        <select
          name=""
          id=""
          v-model="categorie"
          class="text-center border-y-1 border-blue-700 py-2 px-4"
        >
          <option value="">-- Categories --</option>
          <option value="sport">Sport</option>
          <option value="caca">Caca</option>
          <option value="pipi">Pipi</option>
        </select>
        <button
          class="border border-blue-700 p-2 px-4 font-semibold text-white bg-blue-600 rounded-r-lg hover:bg-blue-700 hover:scale-105 hover:shadow-lg transition-all duration-300 ease-in-out cursor-pointer"
        >
          Rechercher
        </button>
      </div>
      <div>
        <h2 class="text-3xl font-semibold">{{ cityMessage }}</h2>
      </div>
    </div>
    <div class="w-3/5">
      <div class="bg-yellow-200 h-70">Maps</div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
const city = ref("");
const categorie = ref("");

const cityMessage = computed(() => {
  return city.value
    ? `Dernière minute près de ${city.value}`
    : "Choisissez une ville pour voir les missions";
});
</script>
