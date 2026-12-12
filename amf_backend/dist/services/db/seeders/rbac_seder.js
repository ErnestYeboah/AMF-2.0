import { roleData } from "./data/roles_data.js";
import { permissionData } from "./data/permissions_data.js";
export async function seed(knex) {
    // Deletes ALL existing entries
    await knex("roles").del();
    await knex("permissions").del();
    // Inserts seed entries
    await knex("roles").insert(roleData);
    await knex("permissions").insert(permissionData);
}
//# sourceMappingURL=rbac_seder.js.map