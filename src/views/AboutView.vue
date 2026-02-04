<template>
  <!-- Intro Section -->
  <div class="d-flex justify-center align-center ">
    <v-card class="mt-15 pa-6 one" elevation="12" rounded="xl" max-width="90%">
      <v-card-title class="text-h3 text-center font-weight-bold mb-2">
        🚀 Welcome to Stichh Portal
      </v-card-title>

      <p class="text-h6 text-center px-6 mb-6">
        This is a beginner-friendly collaborative web application project
        built using modern technologies to deliver a clean, scalable,
        and user-focused experience.
      </p>

      <v-row class="mt-6 justify-start">
        <v-col cols="12" md="4">
          <v-card elevation="6" rounded="lg" class="pa-5 text-center">
            <v-icon size="40">mdi-monitor-dashboard</v-icon>
            <h3 class="mt-3">Front-End</h3>
            <p class="mt-2">
              Developed using <b>Vue.js</b> by <b>Vishank</b>,
              focusing on a responsive and user-friendly interface.
            </p>
          </v-card>
        </v-col>

        <v-col cols="12" md="4">
          <v-card elevation="6" rounded="lg" class="pa-5 text-center">
            <v-icon size="40" color="green">mdi-database-sync</v-icon>
            <h3 class="mt-3">Back-End</h3>
            <p class="mt-2">
              APIs integrated using <b>AWS AppSync</b> by <b>Nithyannanda</b>,
              ensuring secure and scalable communication.
            </p>

            
          </v-card>
        </v-col>

        <v-col cols="12" md="4">
          <v-card elevation="6" rounded="lg" class="pa-5 text-center">
            <v-icon size="40" color="orange">mdi-school</v-icon>
            <h3 class="mt-3">Guidance</h3>
            <p class="mt-2">
              Project developed under the guidance of
              <b>Lakshmi Kanth , Lavanya </b> and
              <br> <b>Adithya Srinivasan</b>.
            </p>
          </v-card>
        </v-col>
      </v-row>

      <v-card-title class="text-h5 mt-8">📘 Introduction</v-card-title>
      <p class="px-4 pb-4 text-h6">
        This application leverages modern web technologies to deliver a smooth
        and reliable user experience. <b>Vue.js</b> is used on the front end,
        while <b>AWS AppSync</b> handles API integration and real-time sync.
      </p>
    </v-card>
  </div>

<div style="width: 90%; margin-left: 5%">
  <v-card
    class="mt-15 pa-6 two"
    elevation="12"
    rounded="xl"
    max-width="2000"
  >
    <v-card-title class="text-h2 text-center">
      Components
    </v-card-title>

    <p class="text-h6 text-center px-6 mb-6">
      This web page has 2 main components shown below
    </p>

    <v-row justify="center" class="mt-4">
      <v-col cols="12" md="5">
        <v-card elevation="10" rounded="lg" class="pa-6 text-center">
          <v-icon size="40" color="red">mdi-information</v-icon>
          <h3 class="mt-3">About</h3>
          <p class="mt-2">
            Contains information about the project and contributors.
          </p>

          <v-btn
            color="red"
            variant="outlined"
            class="mt-3"
            to="/Landing/about"
          >
            View About
          </v-btn>
        </v-card>
      </v-col>

      <v-col cols="12" md="5">
        <v-card elevation="10" rounded="lg" class="pa-6 text-center">
          <v-icon size="40" color="blue">mdi-account-group</v-icon>
          <h3 class="mt-3">Customer</h3>
          <p class="mt-2">
            View customers who have purchased the product.
          </p>

          <v-btn
            color="blue"
            variant="outlined"
            class="mt-3"
            to="/Landing/CustomerPage"
          >
            View Customers
          </v-btn>
        </v-card>
      </v-col>
    </v-row>
  </v-card>
  <div style="width: 100%; margin-top: 6%;" class="" >
    <v-card elevation="10" height="50vh" class="three">
      <v-card-title class="text-h2 text-center">Products</v-card-title>
      <p class="text-h6 text-center px-6 mb-6">Sparrow as 2 products that are being used by customers </p>
  <v-row class="d-flex justify-center mt-15 ">
      <v-card elevation="10" width="500" height="27vh" >
        <v-card-title class="text-h5 text-center  stich">Stichh</v-card-title>
        <p class="text-h6 mt-10 ml-3">All Your Business Apps,Seamlessly Integrated in One Powerful Platform for effortless management
Simplify your workflow, boost productivity and manage everything in one place.</p>
      </v-card>
     
        <v-card elevation="10" width="500" height="27vh" class="ml-10">
        <v-card-title class="text-h5 text-center stich">InstaPay</v-card-title>
        <p class="text-h6 mt-8 ml-3">Instapay is a digital salary account designed for foreign workers in Malaysia. Every applicant receives a Mastercard, enabling easy remittance to their home country, mobile top-ups, worldwide shopping,
           utility bill payments, ATM cash withdrawals, and more — all in one secure, user-friendly app.</p>
      </v-card>

  </v-row>
     
    </v-card>
  </div>
</div>


</template>
<style scoped>
 .one {
  background: linear-gradient(to right, #E4DEFC,#111827);
  color: white;
}
.two{
   background: linear-gradient(to right, #E4DEFC,#111827);
  color: white;
}
.three{
   background: linear-gradient(to right, #E4DEFC,#111827);
  color: white;
}

.stich {
  background: linear-gradient(to right, #6366f1, #a855f7);
  color: white;
}

</style>