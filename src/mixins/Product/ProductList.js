import { listAllProducts } from "@/graphql/queries";
import { generateClient } from "aws-amplify/api";

export const getCurrentProduct = {
  data() {
    return {
      loading: false,
      products: [],
    };
  },
  methods: {
    async getCurrentProduct() {
      this.loading = true;
      try {
        const product = generateClient({
          authMode: "userPool",
        });
        const result = await product.graphql({
          query: listAllProducts,
        });
        let productObj = JSON.parse(result.data.listAllProducts);
        console.log(productObj)
        if (productObj.Status === "SUCCESS") {
          this.products = productObj.Products;
          console.log(this.products)
        }
        this.loading = false;
        return productObj;
      } catch (err) {
        console.log("GraphQL", err);
        this.products = [];
      } finally {
        this.loading = false;
      }
    },
  },
};
