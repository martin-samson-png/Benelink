<template>
  <div class="space-y-5">
    <FormsFormInput
      id="firstname"
      label="Prénom"
      placeholder="Jean"
      v-model="model.firstname"
    />
    <FormsFormInput
      id="lastname"
      label="Nom"
      placeholder="Dupont"
      v-model="model.lastname"
    />
    <FormsFormInput
      id="email"
      label="Adresse e-mail"
      type="email"
      placeholder="exemple@gmail.com"
      v-model="model.email"
    />
    <FormsFormInput
      id="phone"
      label="Téléphone *"
      placeholder="0607080910"
      v-model="model.phone"
    />
    <FormsFormInput
      id="password"
      label="Mot de passe"
      type="password"
      placeholder="***********"
      hint="8 caractères minimum"
      v-model="model.password"
    />
    <FormsFormInput
      id="confirmPassword"
      label="Confirmer le mot de passe"
      type="password"
      placeholder="***********"
      hint="8 caractères minimum"
      v-model="model.confirmPassword"
    />

    <div class="flex items-start pb-5">
      <input
        id="terms"
        type="checkbox"
        v-model="model.terms"
        class="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
      />
      <label for="terms" class="ml-2 text-sm text-gray-600">
        J’accepte les
        <a href="#" class="text-blue-600 hover:underline"
          >conditions d’utilisation</a
        >
      </label>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { SignUpForm } from "~/types/forms";

const props = defineProps<{ modelValue: SignUpForm }>();
const emit = defineEmits(["update:modelValue"]);
const model = computed<SignUpForm>({
  get: () => props.modelValue,
  set: (v) => emit("update:modelValue", v),
});
</script>
