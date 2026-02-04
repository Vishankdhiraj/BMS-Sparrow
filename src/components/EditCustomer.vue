<template>
  <div class="d-flex justify-center">
    <v-dialog :model-value="EditCustomer" width="420" persistent>
      <v-card>
        <!-- Title -->
        <v-card-title class="d-flex justify-space-between align-center">
          Edit Customer
          <v-btn icon @click="$emit('close')">
            <v-icon color="red">mdi-close</v-icon>
          </v-btn>
        </v-card-title>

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
            :rules="[(v)=> !!v ||'email required']"
                    
            />
        
            <v-select label="Product-Name" v-model="form.product_name" 
            :items="['Stichh','InstaPay']"/>

            
             <v-card-actions class="justify-end">
<v-btn
  color="green"
  :loading="loading"
  :disabled="loading"
  @click="saveCustomer"
>
  Save
</v-btn>
             </v-card-actions>
          </v-form>
        </v-card-text>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import { editCustomer } from "@/graphql/mutations";
import { generateClient } from "aws-amplify/api";

export default {
  props: {
    EditCustomer: Boolean,
    UserData: Object,
  },

  emits: ["close", "update"],

  data() {
    return {
      loading: false,
      form: {
        customer: "",
        email: "",
        product_name: "",
      },
    };
  },

  computed: {
    requesterEmail() {
      return this.$store.getters.get_user_email;
    },
  },

  watch: {
    UserData: {
      immediate: true,
      handler(val) {
        if (!val) return;

        this.form = {
          customer: val.customer_name || "",
          email: val.customer_email_id || "",
          product_name: val.product_name || "",
        };
      },
    },
  },

  methods: {
    async saveCustomer() {
     

      this.loading = true;
      try {
        const client = generateClient({ authMode: "userPool" });

        const result = await client.graphql({
          query: editCustomer,
          variables: {
            input: {
              customer_name: this.form.customer,
              customer_email_id: this.form.email,
              product_name: this.form.product_name,
              requester_email_id: this.requesterEmail,
            },
          },
        });
         
        console.log("Customer edited:", result);
       
        this.$emit("update", result.data.editCustomer);
        this.$emit("close");
      } catch (err) {
        console.error("Edit customer error:", err);
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

