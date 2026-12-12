import knex from "../config/knexConfig.js";
import { FavoriteSchema } from "../utils/zod_types.js";
import logger from "../config/pinoConfig.js";
import { fromZodError } from "zod-validation-error";
export const getFavorites = async (req, res, next) => {
    try {
        const authUser = req.authUser;
        const { own_only } = req.permissionScope;
        const query = knex("favorites").select("product_id", "created_at");
        if (own_only) {
            query.andWhere("added_by", authUser.email);
        }
        const foundProducts = await query;
        if (foundProducts.length === 0)
            return res.status(200).json({ data: [] });
    }
    catch (e) {
        logger.error({ message: "Could not get favorites", e });
        next(e);
    }
};
export const addFavorite = async (req, res, next) => {
    try {
        const authUser = req.authUser;
        const { data, success, error } = FavoriteSchema.safeParse(req.body);
        if (!success)
            return res.status(400).json({ message: fromZodError(error).message });
        const { product_id } = data;
        const [favorite] = await knex("favorites")
            .insert({ added_by: authUser.email, product_id })
            .returning("*");
        return res.status(201).json({ data: favorite });
    }
    catch (e) {
        next(e);
    }
};
export const removeFavoriteItem = async (req, res, next) => {
    try {
        const productId = Number(req.params.id);
        const { email } = req.authUser;
        const { own_only } = req.permissionScope;
        const query = knex("favorites").where("id", productId);
        if (own_only) {
            query.andWhere("added_by", email).first();
        }
        const foundProduct = await query.first();
        if (!foundProduct)
            return res.status(404).json({ message: "No product found" });
        await query.del();
        return res.status(200).json({ message: "Favorite has been deleted" });
    }
    catch (e) {
        next(e);
    }
};
//# sourceMappingURL=favoriteController.js.map