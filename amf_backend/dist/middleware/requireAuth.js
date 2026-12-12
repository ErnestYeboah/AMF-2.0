import knex from "../config/knexConfig.js";
import logger from "../config/pinoConfig.js";
export const requireAuth = async (req, res, next) => {
    try {
        const user = req.session.user;
        if (!user)
            return res.status(401).json({ message: "Unauthorized" });
        const foundUser = await knex("users").where("email", user).first();
        if (!foundUser) {
            return res.status(404).json({ message: "User does not exist" });
        }
        req.authUser = { email: user, role: foundUser.role };
        logger.info(`${user} authorization passed`);
        next();
    }
    catch (e) {
        logger.error({ message: "could not authorized user", e });
        next(e);
    }
};
//# sourceMappingURL=requireAuth.js.map