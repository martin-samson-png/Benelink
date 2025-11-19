<template>
  <div class="flex items-center justify-center bg-gray-50 px-4 py-8">
    <div class="w-full max-w-md bg-white rounded-xl shadow-md p-8">
      <h1 class="text-2xl font-semibold text-gray-900 mb-6 text-center">
        Créer un compte
      </h1>

      <form @submit.prevent="submit">
        <FormsSignUpFields v-model="form" />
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
          {{ loading ? "Création..." : "Créer mon compte" }}
        </button>
      </form>

      <p class="text-sm text-gray-600 mt-6 text-center">
        Déjà inscrit ?
        <NuxtLink to="/login" class="text-blue-600 hover:underline font-medium"
          >Se connecter</NuxtLink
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

const form = reactive({
  firstname: "",
  lastname: "",
  email: "",
  password: "",
  confirmPassword: "",
  phone: "",
  terms: false,
});

const regexPhone =
  /^(0|\+33)[\s.-]?[6-7][0-9]{2}[\s.-]?[0-9]{2}[\s.-]?[0-9]{2}[\s.-]?[0-9]{2}$/;

const validate = () => {
  if (
    !form.firstname.trim() ||
    !form.lastname.trim() ||
    !form.email.trim() ||
    !form.password.trim()
  )
    return "Champs manquants.";

  if (form.password.length < 8) return "Mot de passe trop court.";

  if (form.phone.trim() && !regexPhone.test(form.phone.trim()))
    return "Numéro de téléphone invalide.";

  if (form.confirmPassword.trim() !== form.password.trim())
    return "Les mots de passe ne correspondent pas.";

  if (!form.terms) return "Vous devez accepter les conditions.";
};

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

  const err = validate();
  if (err) {
    error.value = err;
    loading.value = false;
    return;
  }

  const { confirmPassword, terms, ...fields } = data;
  loading.value = false;

  emit("submit", fields);
};
</script>
