import { HistorySchema } from "../utils/zod_types.js";
import { fromZodError } from "zod-validation-error";
import knex from "../config/knexConfig.js";
export const addHistory = async (req, res, next) => {
    try {
        const { success, data, error } = HistorySchema.safeParse(req.body);
        const { email } = req.authUser;
        if (!success)
            return res.status(400).json({ message: fromZodError(error).message });
        const { product_id } = data;
        const newHistory = {
            added_by: email,
            product_id,
        };
        const [history] = await knex("history")
            .insert(newHistory)
            .returning("*");
        return res.status(201).json({ data: history });
    }
    catch (e) {
        next(e);
    }
};
export const clearHistory = async (req, res, next) => {
    try {
        await knex("history").del();
    }
    catch (e) {
        next(e);
    }
};
//# sourceMappingURL=historyController.js.map