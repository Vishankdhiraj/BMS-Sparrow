<template>
  <CreateCustomer
    :CustomerCreate="CustomerCreate"
    @close="CustomerCreate = false"
    @save="addCustomer"
  />

  <EditCustomer
    :EditCustomer="EditCustomer"
    :UserData="UserData"
    @close="EditCustomer = false"
    @update="updateCustomer"
  />

  <DeleteCustomer
    :deleteCustomer="deleteCustomer"
    :UserData="UserData"
    @confirm="deleteCust"
    @close="deleteCustomer = false"
  />

  

 
  <v-row class="d-flex justify-center mt-15"   >
     <v-text-field
      v-model="search"
      variant="outlined"
      density="compact"
      rounded="lg"
      placeholder="Search..."
      prepend-inner-icon="mdi-magnify"
      class="text-black"
      base-color="#111827"
      
      elevation="10"
      max-width="300"
    />
    <v-btn color="#111827" variant="flat"  style="width: 100 ; margin-left: 50%;" @click="openCreate">
      <v-icon start icon="mdi-plus" />
      Add Customer
    </v-btn>

   
  </v-row>

  <v-data-table
    :headers="headers"
    :loading="loading"
    :items="customers"
    :search="search"
    item-key="customer_email_id"
    class="mt-15 ml-10 head"
    elevation="8"
  >
    <template #loading>
      <v-progress-linear indeterminate color="blue" height="4" class="mb-0" />
    </template>
    <!-- eslint-disable-next-line vue/valid-v-slot -->
    <template #item.product_purchased_on="{ item }">
      {{ formatTimestamp(item.product_purchased_on) }}
    </template>
    <!-- eslint-disable-next-line vue/valid-v-slot -->
    <template #item.actions="{ item }">
      <v-btn
        icon="mdi-pencil"
        size="small"
        color="green"
        class="mr-2"
        @click="openEdit(item)"
      />
      <v-btn
        icon="mdi-delete"
        size="small"
        color="red"
        @click="openDelete(item)"
      />
    </template>
  </v-data-table>
</template>

<script>
import CreateCustomer from "@/components/CreateCustomer.vue";
import EditCustomer from "@/components/EditCustomer.vue";
import DeleteCustomer from "@/components/DeleteCustomer.vue";

import { getCurrentUser } from "@aws-amplify/auth";
import { ListAllCustomers } from "@/mixins/Customers/ListAllCustomers";

export default {
  components: {
    CreateCustomer,
    EditCustomer,
    DeleteCustomer,
  },

  mixins: [ListAllCustomers],

  data() {
    return {
      search: "",
      CustomerCreate: false,
      EditCustomer: false,
      deleteCustomer: false,
      loading: false,
      customers: [],
      UserData: {},
      selectedProduct: null,

      headers: [
        { title: "Customer Name", key: "customer_name" },
        { title: "Product-Name", key: "product_name" },
        { title: "Product-Purcahse", key: "product_purchased_on" },
        { title: "Actions", key: "actions", sortable: false },
      ],
    };
  },

  async mounted() {
    try {
      await getCurrentUser();
      await this.getCurrentCustomerMethod();
    } catch (err) {
      console.error("User not authenticated:", err);
      this.$router.push("/");
    }
  },

  methods: {
    openCreate() {
      this.CustomerCreate = true;
    },
    formatTimestamp(ts) {
      if (!ts) return "_";
      return new Date(ts * 1000).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
    },

    addCustomer(customer) {
      this.customers.unshift(customer);
      this.CustomerCreate = false;
      this.getCurrentCustomerMethod();
    },

    openEdit(row) {
      this.UserData = { ...row };
      this.EditCustomer = true;
    },

    updateCustomer(updated) {
      const index = this.customers.findIndex(
        (c) => c.customer_email_id === updated.customer_email_id
      );
      if (index !== -1) this.customers[index] = updated;
      this.EditCustomer = false;
      this.getCurrentCustomerMethod();
    },

    openDelete(row) {
      this.UserData = { ...row };
      this.deleteCustomer = true;
    },

    deleteCust(user) {
      this.customers = this.customers.filter(
        (c) => c.customer_email_id !== user.customer_email_id
      );
      this.getCurrentCustomerMethod();
      this.deleteCustomer = false;
    },
  },
};
</script>

<style>
.head {
  width: 90%;
  position: relative;
 left: 5%;
}
.head th {
  background-color: #111827 !important;
  color: white !important;
}
.head .v-table__wrapper {
  border-radius: 20px;
  overflow: hidden;
}
.search {
  position: absolute;
  top: 1000px;
}
</style>
