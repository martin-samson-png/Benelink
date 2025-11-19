<template>
  <div class="space-y-5 pb-5">
    <FormsFormInput
      id="email"
      label="Adresse e-mail"
      type="email"
      placeholder="exemple@gmail.com"
      v-model="model.email"
    />
    <FormsFormInput
      id="password"
      label="Mot de passe"
      type="password"
      placeholder="***********"
      v-model="model.password"
    />
  </div>
</template>

<script setup lang="ts">
import type { SignInForm } from "~/types/forms";

const props = defineProps<{ modelValue: SignInForm }>();
const emit = defineEmits(["update:modelValue"]);
const model = computed<SignInForm>({
  get: () => props.modelValue,
  set: (v) => emit("update:modelValue", v),
});
</script>
