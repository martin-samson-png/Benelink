<template>
  <div><FormsSignUpForm @submit="register" :backendError="backendError" /></div>
</template>

<script setup lang="ts">
import type { SignUpForm } from "~/types/forms";
import type { BackendError } from "~/types/error";
import type { FetchError } from "ofetch";

const backendError = ref("");
const config = useRuntimeConfig();

const register = async (data: Omit<SignUpForm, "confirmPassword">) => {
  try {
    const url = config.public.backendUrl;

    await $fetch(`${url}/auth/register`, {
      method: "POST",
      body: data,
    });

    navigateTo("/login");
  } catch (err: unknown) {
    if (err && typeof err === "object" && "data" in err) {
      const backendErr = (err as FetchError<BackendError>).data;
      backendError.value = backendErr?.error ?? "Erreur inconnue";
    } else {
      backendError.value = "Erreur inconnue";
    }
  }
};
</script>
