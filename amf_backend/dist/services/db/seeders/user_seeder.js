import { env } from "../../../env.js";
export async function seed(knex) {
    // Deletes ALL existing entries
    await knex("users").del();
    // Inserts seed entries
    await knex("users").insert([
        { email: env.adminEmail, role: env.adminRole },
    ]);
}
//# sourceMappingURL=user_seeder.js.map