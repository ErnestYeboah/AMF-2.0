import knex from "../config/knexConfig.js";
export const requirePermission = (collection, action, role) => {
    return async (req, res, next) => {
        try {
            const authUser = req.authUser;
            if (role && authUser.role !== role) {
                return res.status(403).json({ message: "You do not have permission" });
            }
            const foundPermissions = await knex("permissions")
                .where("role", authUser.role)
                .andWhereILike("collection", collection)
                .first();
            if (!foundPermissions || !foundPermissions[action]) {
                return res.status(403).json({ message: "You do not have permission" });
            }
            req.permissionScope = {
                own_only: foundPermissions.own_only,
                collection: foundPermissions.collection,
            };
            next();
        }
        catch (e) {
            next(e);
        }
    };
};
//# sourceMappingURL=requirePermission.js.map