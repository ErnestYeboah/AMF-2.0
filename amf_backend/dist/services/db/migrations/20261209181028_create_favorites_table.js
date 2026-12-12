export async function up(knex) {
    await knex.schema.createTable("favorites", (table) => {
        table.increments("id").primary();
        table
            .string("added_by")
            .references("email")
            .inTable("users")
            .withKeyName("fk_favorites_added_by_users_email")
            .onDelete("CASCADE")
            .onUpdate("CASCADE")
            .notNullable();
        table
            .uuid("product_id")
            .references("id")
            .inTable("products")
            .withKeyName("fk_favorites_product_id_products_id")
            .onDelete("CASCADE")
            .onUpdate("CASCADE")
            .notNullable();
        table.timestamps(true, true);
        table.index(["added_by", "product_id"], "idx_favorites_added_by_product_id");
        table.unique(["added_by", "product_id"]);
    });
}
export async function down(knex) {
    await knex.schema.table("favorites", (table) => {
        table.dropForeign("added_by", "fk_favorites_added_by_users_email");
        table.dropForeign("product_id", "fk_favorites_product_id_products_id");
    });
    await knex.schema.dropTableIfExists("favorites");
}
//# sourceMappingURL=20261209181028_create_favorites_table.js.map