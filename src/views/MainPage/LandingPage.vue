<template>
  <v-app style="background-color:white; color:black;">    

    <v-app-bar
      color="#111827"
      flat
      height="80"
      class="px-6"
    >
   
      <v-app-bar-title >
        <img src="/lo.png" alt="Logo" class="logo " />
      </v-app-bar-title>

   
      <v-spacer />

    
      <v-chip
        v-if="isLoggedIn"
        color="white"
        class="ma-2"
        text-color="black"
      >
        👤 {{ userEmail }}
      </v-chip>

 
      <v-btn
        icon
        variant="text"
        class="text-white"
        @click="logout"
      >
        <v-icon>mdi-logout</v-icon>
      </v-btn>
    </v-app-bar>


    <v-navigation-drawer
      permanent
      color="#111827"
    >
    <div>
      <v-list>
        <v-list-item
          title="About"
          to="/Landing/about"
          prepend-icon="mdi-information"
        />
        <v-list-item
          title="Customer"
          to="/Landing/CustomerPage"
          prepend-icon="mdi-account-group"
          class="mt-2"
        />
        <v-list-item
        title="Product"
        to="/Landing/ProductPage"
        prepend-icon="mdi-clipboard-list-outline"
        class="mt-2"
        />
      </v-list>
      </div>
    </v-navigation-drawer>


    <v-main>
      <router-view />
    </v-main>

  </v-app>
</template>


<script>
export default {
  name: "LandingPage",

  computed: {
    userEmail() {
      return this.$store.getters.get_user_email;
    },
    isLoggedIn() {
      return this.$store.getters.is_logged_in;
    },
  },

  methods: {
    logout() {
     this.$store.dispatch("clearUser");
  this.$router.push("/");
    },
  },
};
</script>
<style scoped>
.logo {
 position: relative;
 
 right: 100px;
}


</style>
