<template>
  <div class="d-flex justify-center">
    <v-dialog :model-value="CustomerCreate" width="420" persistent>
      <v-card>
        <v-card-title class="d-flex justify-space-between align-center mt-10">
          Create Customer
        </v-card-title>
        <v-btn icon @click="$emit('close')" class="btn">
          <v-icon color="red">mdi-close</v-icon>
        </v-btn>
        <v-card-text>
          <v-form ref="formRef">
            <v-text-field
              label="Customer-Name"
              :rules="[(v) => !!v || 'Name Required']"
              variant="outlined"
              class="mb-10"
              v-model="form.customer"
            />
            <v-text-field
              label="Customer-email"
              variant="outlined"
              v-model="form.email"
              class="mb-10"
            :rules="[(v)=> !!v || 'Email Required',
               (v) => /.+@.+\..+/.test(v) || 'Enter valid email'
            ]" />

            <v-select
              label="Product-Name"
              v-model="form.product_name"
              :items="['Stichh', 'InstaPay']"
            />

            <v-card-actions class="justify-end">
              <v-btn color="green"
  :loading="loading"
  :disabled="loading" @click="saveCustomer"> Save</v-btn>
            </v-card-actions>
          </v-form>
        </v-card-text>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import { createCustomer } from "@/graphql/mutations";
import { generateClient } from "aws-amplify/api";

export default {
  props: {
    CustomerCreate: Boolean,
  },
  emits: ["close", "save"],

  data() {
    return {
      loading: false,
      menu: false,
      form: {
        customer: "",
        product_name: "",
        email: "",
      },
    };
  },
computed: {
  requesterEmail() {
    return this.$store.getters.get_user_email;
  },
},
    
  methods: {
   async saveCustomer() {
  const { valid } = await this.$refs.formRef.validate();
  if (!valid) return;

  if (!this.requesterEmail) {
    console.error("Requester email missing from Vuex");
    return;
  }

  this.loading = true;
  try {
    const client = generateClient({ authMode: "userPool" });

    const result = await client.graphql({
      query: createCustomer,
      variables: {
        input: {
          customer_name: this.form.customer,
          customer_email_id: this.form.email,
          product_name: this.form.product_name,
          requester_email_id: this.requesterEmail, 
        },
      },
    });

    this.$emit("save", result.data.createCustomer);
    this.$emit("close");

    this.form = {
      customer: "",
      product_name: "",
      email: "",
    };
  alert("customer Created")
  } catch (err) {
    console.error("Create customer error:", err);
  } finally {
    this.loading = false;
  }
}

  },
};
</script>

<style>
.btn {
  position: relative;
  left: 80%;
  bottom: 40px;
}
</style>
