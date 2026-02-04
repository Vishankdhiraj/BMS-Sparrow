<template>
  <div class="d-flex justify-center">
    <v-data-table
      :headers="headers"
      :items="items"
      class="mt-10 mr-10"
      width="500"
    />
  </div>
</template>

<script>
import { getCurrentProduct } from "@/mixins/Product/ProductList.js";

export default {
  mixins: [getCurrentProduct],

  data() {
    return {
      headers: [
        {
          title: "Product Purchased",
          key: "product_name",
          align: "center",
        },
      ],
      items: [], 
    };
  },

  async mounted() {
    try {
      let res = await this.getCurrentProduct();
      this.items = res.Products;
      console.log(this.items)
     

    } catch (err) {
      console.error("User not Authenticated", err);
    }
  },
};
</script>
