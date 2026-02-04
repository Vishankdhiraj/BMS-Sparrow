import { createApp } from "vue";
import App from "./App.vue";
import vuetify from "./plugins/vuetify";
import { loadFonts } from "./plugins/webfontloader";
import router from "./router";
import store from "./store";
import { Amplify } from "aws-amplify";

loadFonts();
Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId: "us-east-1_zMZwUy6a7",
      userPoolClientId: "51h457784i9v41sfmddkor438q",
      signUpVerificationMethod: "code",
      loginWith: {
        email: true,
      },
    },
  },
  API: {
    GraphQL: {
      endpoint:
        "https://ntpdbvb7yvfnxafntealldiqky.appsync-api.us-east-1.amazonaws.com/graphql",
      region: "us-east-1",
      defaultAuthMode: "userPool",
    },
  },
});

createApp(App).use(store).use(router).use(vuetify).mount("#app");
