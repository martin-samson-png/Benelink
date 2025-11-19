import { defineStore } from "pinia";
import type { User } from "~/types/user.model";

export const useUserStore = defineStore("user", {
  state: () => ({
    user: null as User | null,
    avatarColor: null as string | null,
  }),

  actions: {
    setUser(user: User) {
      this.user = user;
      this.avatarColor =
        "#" + Math.floor(Math.random() * 16777215).toString(16);
    },
    clearUser() {
      this.user = null;
      this.avatarColor = null;
    },
  },

  getters: {
    isLoggedIn: (state) => !!state.user,
  },
});
