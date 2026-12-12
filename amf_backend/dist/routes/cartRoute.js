import { Router } from "express";
import { addItemToCart, getCartItems, removeItemFromCart, updateCartItemValues, } from "../controllers/cartController.js";
import { deleteExpiredGuestCart } from "../middleware/deleteExpiredGuestCart.js";
import { ensureGuestId } from "../middleware/ensureGuestId.js";
const cartRoute = Router();
cartRoute.use(ensureGuestId);
cartRoute.get("/cart", deleteExpiredGuestCart, getCartItems);
cartRoute.post("/cart", deleteExpiredGuestCart, addItemToCart);
cartRoute.put("/cart/:id", deleteExpiredGuestCart, updateCartItemValues);
cartRoute.delete("/cart/:id", deleteExpiredGuestCart, removeItemFromCart);
export default cartRoute;
//# sourceMappingURL=cartRoute.js.map