export const mergeGuestCart = async (trx, guestId, email) => {
    const guestItems = await trx("cart")
        .where("added_by", guestId)
        .whereNotNull("expires_at")
        .where("expires_at", ">", trx.fn.now())
        .forUpdate();
    for (const guestItem of guestItems) {
        const size = guestItem.size ?? "";
        const existingItem = await trx("cart")
            .where("added_by", email)
            .andWhere("product_id", guestItem.product_id)
            .andWhere("size", size)
            .first()
            .forUpdate();
        if (existingItem) {
            const product = await trx("products")
                .where("id", guestItem.product_id)
                .first();
            if (!product) {
                await trx("cart").where("id", guestItem.id).del();
                continue;
            }
            const count = existingItem.count + guestItem.count;
            await trx("cart")
                .where("id", existingItem.id)
                .update({
                count,
                total_price: String(Number(product.price) * count),
            });
            await trx("cart").where("id", guestItem.id).del();
            continue;
        }
        await trx("cart").where("id", guestItem.id).update({
            added_by: email,
            expires_at: null,
        });
    }
};
//# sourceMappingURL=cartService.js.map