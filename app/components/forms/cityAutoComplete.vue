<template>
  <div class="relative">
    <label for="city" class="block text-sm font-medium text-gray-800 mb-1">
      Ville
    </label>
    <input
      id="city"
      type="text"
      placeholder="Entrer votre ville"
      class="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
      autocomplete="off"
      v-model="query"
    />
    <ul
      v-if="suggestions.length && showSuggestions"
      class="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto"
    >
      <li
        v-for="city in suggestions"
        :key="city.code"
        @click="selectCity(city)"
        class="px-3 py-2 hover:bg-blue-50 cursor-pointer text-gray-800"
      >
        {{ city.nom }}
        <span class="text-gray-500 text-sm">({{ city.codesPostaux[0] }})</span>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";

const query = ref("");
const suggestions = ref<any[]>([]);
const showSuggestions = ref(false);
let timeout: ReturnType<typeof setTimeout> | null = null;

watch(query, (newVal) => {
  showSuggestions.value = true;

  if (newVal.length < 2) {
    suggestions.value = [];
    return;
  }

  if (timeout) clearTimeout(timeout);

  timeout = setTimeout(async () => {
    const url = `https://geo.api.gouv.fr/communes?nom=${encodeURIComponent(
      newVal
    )}&fields=nom,codesPostaux,code&limit=10`;
    const { data, error } = await useFetch(url);

    if (!error.value && data.value) {
      suggestions.value = data.value as any[];
    }
  }, 300);
});

const selectCity = (city: any) => {
  query.value = city.nom;
  showSuggestions.value = false;
  suggestions.value = [];
};
</script>
