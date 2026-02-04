<template>
    <v-dialog :model-value="deleteCustomer" max-width="500" persistent>
        <v-card>
            <v-card-title class="text-center"> Confirm Delete </v-card-title>
            <v-card-text class="text-center">Are you sure you want to delete This Customer <br></v-card-text>
             <v-card-actions class="justify-end">
        <v-btn color="grey" @click="$emit('close')">Cancel</v-btn>
        <v-btn color="red" @click="confirmDelete">Delete</v-btn>
      </v-card-actions>
        </v-card>
    </v-dialog>
</template>

<script>
import { deleteCustomer } from "@/graphql/mutations";
import { generateClient } from "aws-amplify/api";

export default {
  props: {
    deleteCustomer: Boolean,
    UserData: Object,
  },

  emits: ["close", "confirm"],

  data() {
    return {
      loading: false,
    };
  },

  computed: {
    requesterEmail() {
      return this.$store.getters.get_user_email;
    },
  },

  methods: {
    async confirmDelete() {
      if (!this.UserData?.customer_email_id) {
        console.error("Customer email missing");
        return;
      }

      if (!this.requesterEmail) {
        console.error("Requester email missing");
        return;
      }

      this.loading = true;
      try {
        const client = generateClient({ authMode: "userPool" });

        const result = await client.graphql({
          query: deleteCustomer,
          variables: {
            input: {
              customer_email_id: this.UserData.customer_email_id,
              requester_email_id: this.requesterEmail,
            },
          },
        });

        console.log("Customer deleted:", result);

        this.$emit("confirm", this.UserData);
        this.$emit("close");
      } catch (err) {
        console.error("Delete customer error:", err);
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>
