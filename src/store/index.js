import { createStore } from "vuex";
import createPersistedState from "vuex-persistedstate";

const getDefaultState = () => ({
  UserEmail: "",
});

export default createStore({
  state: getDefaultState(),

  getters: {
    get_user_email: (state) => state.UserEmail,
    is_logged_in: (state) => !!state.UserEmail,
  },

  mutations: {
    SET_USER_MAIL(state, email) {
      state.UserEmail = email;
    },

    RESET_STATE(state) {
      Object.assign(state, getDefaultState());
    },
  },

  actions: {
    clearUser({ commit }) {
      commit("RESET_STATE");
    },
  },

  plugins: [
    createPersistedState({
      paths: ["UserEmail"], 
    }),
  ],
});
