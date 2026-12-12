export async function up(knex) {
    await knex.schema.createTable("sessions", (table) => {
        table.string("sid").primary();
        table.json("sess");
        table.timestamp("expire", { precision: 6 });
        table.index("expire", "idx_expire");
        table.timestamps(true, true);
    });
}
export async function down(knex) {
    await knex.schema.dropTable("sessions");
}
//# sourceMappingURL=20261211135916_create_sessions_table.js.map