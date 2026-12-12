export async function up(knex) {
    await knex.schema.createTable("users", (table) => {
        table.increments("id").primary();
        table.string("email").unique().notNullable();
        table.timestamps(true, true);
        table.enum("role", ["user", "admin", "editor"]).defaultTo("user");
        table.index("email", "idx_email");
    });
}
export async function down(knex) {
    await knex.schema.dropTable("users");
}
//# sourceMappingURL=20261207182955_create_users_table.js.map