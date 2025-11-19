<template>
  <div class="flex items-center justify-center bg-gray-50 px-4 py-8">
    <div class="w-full max-w-md bg-white rounded-xl shadow-md p-8">
      <h1 class="text-2xl font-semibold text-gray-900 mb-6 text-center">
        Se connecter
      </h1>

      <form @submit.prevent="submit">
        <FormsSignInFields v-model="form" />
        <p v-if="error || backendError" class="text-red-600 text-sm pb-5">
          {{ error || backendError }}
        </p>

        <button
          :disabled="loading"
          type="submit"
          :class="[
            'w-full font-medium py-2.5 rounded-lg shadow-sm transition-colors',
            loading
              ? 'bg-blue-400 cursor-not-allowed opacity-70'
              : 'bg-blue-600 hover:bg-blue-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
          ]"
        >
          {{ loading ? "Connection..." : "Se connecter" }}
        </button>
      </form>

      <p class="text-sm text-gray-600 mt-6 text-center">
        Pas encore inscrit ?
        <NuxtLink
          to="/register"
          class="text-blue-600 hover:underline font-medium"
          >S'inscrire</NuxtLink
        >
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ backendError?: string }>();
const emit = defineEmits(["submit"]);
const error = ref("");
const loading = ref(false);
const form = reactive({ email: "", password: "" });

const submit = () => {
  loading.value = true;
  error.value = "";
  const data = form as Record<string, any>;

  for (const key in data) {
    const value = data[key];
    if (typeof value === "string") {
      data[key] = value.trim();
    }
  }

  if (!form.email.trim() || !form.password.trim()) {
    error.value = "Champs manquant";
    loading.value = false;
    return;
  }
  emit("submit", form);
  loading.value = false;
};
</script>
