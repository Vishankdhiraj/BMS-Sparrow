<template>
 
   
  <div class="back">
    <img src="/back.png" alt="background" />
  </div>

  <div class="d-flex justify-center align-center login-wrapper">
    <v-card class="pa-10 card" rounded="xl" elevation="10">
      <v-card-title class="text-center">
        <img src="/newlogo.png" alt="logo" width="20%" class="logo" />
        <h2 class="mt-3 text">Welcome Back!</h2>
        <p class="text">Sign in to continue to Sparrow.</p>
      </v-card-title>

      <v-form ref="form">
        <v-text-field
          v-model="username"
          label="Username"
          type="email"
          variant="outlined"
          rounded="lg"
          class="mt-3"
          :rules="[
            (v) => !!v || 'Username is required',
            (v) => /.+@.+\..+/.test(v) || 'E-mail must be valid',
          ]"
        />

        <v-otp-input
          v-if="otpSent"
          v-model="userOtp"
          length="6"
          label="Enter OTP"
          class="mt-4"
        />

        <v-btn
          v-if="!otpSent"
          color="pink"
          class="w-100 mt-5"
          :loading="otploading"
          :disabled="otploading"
          @click="generateOtp"
        >
          Send OTP
        </v-btn>
      </v-form>

      <!-- Login Button -->
      <v-fade-transition>
        <v-btn
          v-if="otpSent"
          color="pink"
          class="w-100 mt-4"
          :loading="loading"
          :disabled="loading"
          @click="verifyOtp"
        >
          Login
        </v-btn>
      </v-fade-transition>
    </v-card>
  </div>
</template>

<script>
import {
  signIn,
  signOut,
  confirmSignIn,
  getCurrentUser,
} from "@aws-amplify/auth";

export default {
  name: "LoginPage",

  data() {
    return {
      username: "",
      userOtp: "",
      otpSent: false,
      otploading: false,
      loading: false,
    };
  },

  methods: {
    async generateOtp() {
      const { valid } = await this.$refs.form.validate();
      if (!valid) return;

      this.otploading = true;

      try {
        try {
          await getCurrentUser();
          await signOut({ global: true });
        } catch (_) {
          //
        }

        const response = await signIn({
          username: this.username.toLowerCase(),
          options: {
            authFlowType: "CUSTOM_WITHOUT_SRP",
          },
        });

        if (
          response.nextStep?.signInStep ===
          "CONFIRM_SIGN_IN_WITH_CUSTOM_CHALLENGE"
        ) {
          this.otpSent = true;
        }
      } catch (error) {
        alert(error.message);
      } finally {
        this.otploading = false;
      }
    },

  

    async verifyOtp() {
      this.loading = true;

      try {
        await confirmSignIn({
          challengeResponse: this.userOtp,
        });

        // 🔥 Force session creation
        const user = await getCurrentUser();
        console.log("Logged in user:", user);

        this.$store.commit("SET_USER_MAIL", this.username.toLowerCase());
        await this.$router.push("/Landing");
      } catch (error) {
        alert("Invalid OTP. Please try again.");
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style scoped>
.login-wrapper {
  min-height: 100vh;
}

.card {
  width: 100%;
  max-width: 700px;
}

.back img {
  position: absolute;
  width: 100%;
  height: 50vh;
  object-fit: fill;
  top: 0;
  left: 0;
}

h2 {
  font-size: 25px;
  margin-right: 70%;
}

p {
  font-size: 19px;
  font-weight: bolder;
  margin-right: 70%;
}
.logo {
  margin-right: 90%;
}
</style>
