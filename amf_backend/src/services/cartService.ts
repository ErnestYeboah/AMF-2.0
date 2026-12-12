import type { Knex } from "knex";
import type { Product } from "../utils/types.js";
import type { Cart } from "../utils/zod_types.js";

export const mergeGuestCart = async (
  trx: Knex.Transaction,
  guestId: string,
  email: string,
) => {
  const guestItems = await trx<Cart>("cart")
    .where("added_by", guestId)
    .whereNotNull("expires_at")
    .where("expires_at", ">", trx.fn.now())
    .forUpdate();

  for (const guestItem of guestItems) {
    const size = guestItem.size ?? "";
    const existingItem = await trx<Cart>("cart")
      .where("added_by", email)
      .andWhere("product_id", guestItem.product_id)
      .andWhere("size", size)
      .first()
      .forUpdate();

    if (existingItem) {
      const product = await trx<Product>("products")
        .where("id", guestItem.product_id)
        .first();

      if (!product) {
        await trx<Cart>("cart").where("id", guestItem.id).del();
        continue;
      }

      const count = existingItem.count + guestItem.count;
      await trx<Cart>("cart")
        .where("id", existingItem.id)
        .update({
          count,
          total_price: String(Number(product.price) * count),
        });
      await trx<Cart>("cart").where("id", guestItem.id).del();
      continue;
    }

    await trx<Cart>("cart").where("id", guestItem.id).update({
      added_by: email,
      expires_at: null,
    });
  }
};
