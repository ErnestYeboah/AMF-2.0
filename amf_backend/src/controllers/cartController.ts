import type { Request, Response, NextFunction } from "express";
import { CartSchema, type Cart } from "../utils/zod_types.js";
import { fromZodError } from "zod-validation-error";
import type { Product } from "../utils/types.js";
import knex from "../config/knexConfig.js";
import { SESSION_EXPIRED_TIME } from "../config/sessionStoreConfig.js";

const getCartOwner = (req: Request) =>
  req.session.user || req.session.guestId || req.session.id;

export const addItemToCart = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { data, success, error } = CartSchema.safeParse(req.body);
    const owner = getCartOwner(req);

    if (!success)
      return res.status(400).json({ message: fromZodError(error).message });

    const { count, product_id, size } = data;
    const product = await knex<Product>("products")
      .where("id", product_id)
      .first();
    if (!product) return res.status(404).json({ message: "Product not found" });

    const total_price = Number(product.price) * count;

    const newCartItem: Omit<Cart, "id"> = {
      added_by: owner,
      count,
      product_id,
      size: size ?? "",
      total_price: String(total_price),
      expires_at: req.session.user
        ? null
        : new Date(Date.now() + SESSION_EXPIRED_TIME),
    };

    const [cartItem] = await knex<Cart>("cart")
      .insert(newCartItem)
      .returning("*");
    return res.status(201).json({ data: cartItem });
  } catch (e) {
    next(e);
  }
};

export const getCartItems = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const owner = getCartOwner(req);
    const cart = await knex<Cart>("cart").where("added_by", owner).select("*");
    return res.status(200).json({ data: cart });
  } catch (e) {
    next(e);
  }
};

export const removeItemFromCart = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const owner = getCartOwner(req);
    const id = Number(req.params.id);

    const foundProduct = await knex<Cart>("cart")
      .where("id", id)
      .andWhere("added_by", owner)
      .del();

    if (!foundProduct)
      return res.status(404).json({ message: "Product not found" });
    return res.status(200).json({ message: "Product deleted" });
  } catch (e) {
    next(e);
  }
};

export const updateCartItemValues = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const owner = getCartOwner(req);
    const id = Number(req.params.id);

    const { data, success, error } = CartSchema.partial().safeParse(req.body);
    if (!success)
      return res.status(400).json({ message: fromZodError(error).message });

    if (data.count === undefined && data.size === undefined)
      return res.status(400).json({ message: "Please provide a field" });

    const existingItem = await knex<Cart>("cart")
      .where("id", id)
      .andWhere("added_by", owner)
      .first();

    if (!existingItem) {
      return res.status(404).json({ message: "Product not found" });
    }

    const count = data.count ?? existingItem.count;
    const size = data.size ?? existingItem.size ?? "";
    const updateValues: Partial<Cart> = { count, size };

    if (data.count !== undefined) {
      const product = await knex<Product>("products")
        .where("id", existingItem.product_id)
        .first();
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      updateValues.total_price = String(Number(product.price) * count);
    }

    const [productToEdit] = await knex<Cart>("cart")
      .where("id", id)
      .andWhere("added_by", owner)
      .update(updateValues)
      .returning("*");

    return res.status(200).json({ data: productToEdit });
  } catch (e) {
    next(e);
  }
};
