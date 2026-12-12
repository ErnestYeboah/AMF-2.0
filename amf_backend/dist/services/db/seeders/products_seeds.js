import { productData, productImages } from "./data/product_data.js";
export async function seed(knex) {
    // Deletes ALL existing entries
    await knex("products").del();
    await knex("product_images").del();
    // Inserts seed entries
    await knex("products").insert(productData);
    await knex("product_images").insert(productImages);
}
//# sourceMappingURL=products_seeds.js.map