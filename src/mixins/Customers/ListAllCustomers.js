import { listAllCustomers } from "@/graphql/queries";
import { generateClient } from "aws-amplify/api";

export const ListAllCustomers = {
  data() {
    return {
      loading: false,
      customers: [],
    };
  },

  methods: {
    async getCurrentCustomerMethod() {
      this.loading = true;
      try {
        const client = generateClient({
          authMode: "userPool",
        });

        const result = await client.graphql({
          query: listAllCustomers,
        });

        let customersObj = JSON.parse(result.data.listAllCustomers);

        if (customersObj.Status === "SUCCESS") {
          this.customers = customersObj.Data;
        }
        this.loading = false;
      } catch (err) {
        console.error("GraphQL Error:", err);
        this.customers = [];
      } finally {
        this.loading = false;
      }
    },
  },
};
