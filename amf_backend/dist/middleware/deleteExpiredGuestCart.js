import knex from "../config/knexConfig.js";
export const deleteExpiredGuestCart = async (req, res, next) => {
    try {
        //  delete all expired guest card
        await knex("cart")
            .andWhereNot("expires_at", null)
            .andWhere("expires_at", "<=", knex.fn.now())
            .del();
        next();
    }
    catch (e) {
        next(e);
    }
};
//# sourceMappingURL=deleteExpiredGuestCart.js.map