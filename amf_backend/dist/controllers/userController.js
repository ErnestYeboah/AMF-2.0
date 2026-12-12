import knex from "../config/knexConfig.js";
export const getAllUsers = async (req, res, next) => {
    try {
        const users = await knex("users").select("email", "role");
        res.status(200).json({ users });
    }
    catch (e) {
        next(e);
    }
};
export const getMe = async (req, res, next) => {
    try {
        const { email } = req.authUser;
        const foundUser = await knex("users").where("email", email).first();
        if (!foundUser) {
            return res.status(404).json({ message: "User not found" });
        }
        return res.status(200).json({ user: foundUser });
    }
    catch (e) {
        next(e);
    }
};
export const deleteAccount = async (req, res, next) => {
    try {
        const { email } = req.authUser;
        const { own_only } = req.permissionScope;
        const userId = Number(req.params.id);
        if (own_only) {
            const accountToDelete = await knex("users")
                .where("email", email)
                .del();
            if (!accountToDelete) {
                return res.status(404).json({ message: "User not found" });
            }
        }
        if (userId && !own_only) {
            const userFound = await knex("users").where("id", userId).del();
            if (!userFound) {
                return res.status(404).json({ message: "User not found" });
            }
        }
        else {
            return res.status(403).json({ message: "You do not have permission" });
        }
        return res.status(200).json({ message: "Account deleted successfully" });
    }
    catch (e) {
        next(e);
    }
};
//# sourceMappingURL=userController.js.map