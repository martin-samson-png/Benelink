<template>
  <div class="flex items-center justify-between text-2xl px-15 py-6 border-b">
    <div class="w-1/4">
      <NuxtLink to="/"
        ><h1
          class="relative inline-block text-4xl text-gray-800 font-bold after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full hover:text-blue-600 hover:cursor-pointer"
        >
          Bénélink
        </h1></NuxtLink
      >
    </div>
    <nav class="w-3/4 flex gap-40">
      <NuxtLink
        to="/discover"
        class="relative inline-block text-gray-700 font-medium after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full hover:text-blue-600 hover:cursor-pointer"
      >
        Découvrir</NuxtLink
      >
      <NuxtLink
        to="/asso"
        class="relative inline-block text-gray-700 font-medium after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full hover:text-blue-600 hover:cursor-pointer"
      >
        Associations
      </NuxtLink>
      <NuxtLink
        to="/about"
        class="relative inline-block text-gray-700 font-medium after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full hover:text-blue-600 hover:cursor-pointer"
      >
        A propos
      </NuxtLink>
    </nav>
    <div
      class="flex justify-end gap-18 absolute right-15"
      v-if="!userStore.isLoggedIn"
    >
      <NuxtLink to="/login"
        ><button
          class="relative inline-block px-4 py-2 rounded-lg font-medium text-gray-700 bg-white shadow-sm border border-gray-200 transition-all duration-300 ease-in-out hover:bg-blue-100 hover:text-blue-700 hover:-translate-y-0.5 after:absolute after:left-1/2 after:bottom-1.5 after:h-[2px] after:w-0 after:bg-current after:transition-all after:duration-300 after:-translate-x-1/2 hover:after:w-3/4 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 hover:cursor-pointer"
        >
          Se connecter
        </button></NuxtLink
      ><NuxtLink to="/register"
        ><button
          class="relative inline-block px-4 py-2 rounded-lg font-medium bg-white shadow-sm border border-gray-200 transition-all duration-300 ease-in-out hover:bg-green-100 hover:text-green-700 hover:-translate-y-0.5 after:absolute after:left-1/2 after:bottom-1.5 after:h-[2px] after:w-0 after:bg-current after:transition-all after:duration-300 after:-translate-x-1/2 hover:after:w-3/4 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 hover:cursor-pointer"
        >
          S'inscrire
        </button></NuxtLink
      >
    </div>
    <div
      v-else
      :style="{ backgroundColor: userStore.avatarColor!}"
      class="border-2 rounded-full w-19 h-19 flex items-center justify-center text-5xl absolute right-30 select-none"
    >
      <NuxtLink to="/myPage"> {{ firstLetter }} </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
const userStore = useUserStore();

const firstLetter = computed(() =>
  userStore.user?.firstname.substring(0, 1).toLocaleUpperCase()
);
</script>
