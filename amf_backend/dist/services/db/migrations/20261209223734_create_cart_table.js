export async function up(knex) {
    await knex.schema.createTable("cart", (table) => {
        table.increments("id").primary();
        table.string("added_by");
        table
            .uuid("product_id")
            .references("id")
            .inTable("products")
            .withKeyName("fk_product_id")
            .onDelete("CASCADE")
            .onUpdate("CASCADE");
        table.integer("count").defaultTo(1);
        table.decimal("total_price", 10, 2);
        table.string("size").defaultTo("");
        table.timestamp("expires_at").nullable();
        table.timestamps(true, true);
        table.index(["added_by", "product_id", "expires_at"], "idx_added_by_product_id");
    });
}
export async function down(knex) {
    await knex.schema.table("cart", (table) => {
        table.dropForeign("product_id", "fk_product_id");
    });
    await knex.schema.dropTable("cart");
}
//# sourceMappingURL=20261209223734_create_cart_table.js.map