<template>
  <div><FormsSignInForm @submit="login" :backendError="backendError" /></div>
</template>

<script setup lang="ts">
import type { SignInForm } from "~/types/forms";
import type { BackendError } from "~/types/error";
import { FetchError } from "ofetch";
import type { User } from "~/types/user.model";

const backendError = ref("");
const config = useRuntimeConfig();

const login = async (data: SignInForm) => {
  try {
    const url = config.public.backendUrl;
    const userStore = useUserStore();

    await $fetch(`${url}/auth/login`, {
      method: "POST",
      credentials: "include",
      body: data,
    });

    const user = await $fetch<User>(`${url}/auth/me`, {
      credentials: "include",
    });

    userStore.setUser(user);

    navigateTo("/");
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
