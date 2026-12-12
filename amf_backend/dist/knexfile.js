import { env } from "./env.js";
function developmentConnection() {
    const { database, dbUser, dbPassword, dbHost, dbPort } = env;
    if (!database || !dbUser || !dbPassword || !dbHost || !dbPort) {
        throw new Error("Missing development database configuration");
    }
    return {
        database,
        user: dbUser,
        password: dbPassword,
        host: dbHost,
        port: Number(dbPort),
    };
}
export const config = {
    development: {
        client: "pg",
        connection: developmentConnection,
        pool: {
            min: 2,
            max: 10,
        },
        migrations: {
            tableName: "knex_migrations",
            directory: "./services/db/migrations",
            extension: "ts",
        },
        seeds: {
            directory: "./services/db/seeders",
            extension: "ts",
        },
    },
    production: {
        client: "pg",
        connection: env.databaseUrl,
        pool: {
            min: 2,
            max: 10,
        },
        migrations: {
            tableName: "knex_migrations",
            directory: "./services/db/migrations",
            extension: "js",
        },
        seeds: {
            directory: "./services/db/seeders",
            extension: "js",
        },
    },
};
export default config;
//# sourceMappingURL=knexfile.js.map