import { CreateProductSchema, ParamIdSchema } from "../utils/zod_types.js";
import { fromZodError } from "zod-validation-error";
import { v4 as uuid } from "uuid";
import { deleteFromCloudinary, uploadBufferToCloudinary, } from "../config/cloudinary.js";
import knex from "../config/knexConfig.js";
export const getProducts = async (req, res, next) => {
    try {
        const products = await knex("products").select("*");
        return res.status(200).json({ products });
    }
    catch (e) {
        next(e);
    }
};
export const getProductById = async (req, res, next) => {
    try {
        const { data: productId, success, error, } = ParamIdSchema.safeParse(req.params.id);
        if (!success)
            return res.status(400).json({ message: fromZodError(error).message });
        const product = await knex("products")
            .where("id", productId)
            .first();
        if (!product)
            return res.status(404).json({ message: "Product not found" });
        const productImages = await knex("product_images")
            .where("product_id", productId)
            .select("alt", "image_url", "id");
        return res
            .status(200)
            .json({ data: { ...product, images: productImages } });
    }
    catch (e) {
        next(e);
    }
};
export const addProduct = async (req, res, next) => {
    let uploadedPublicId;
    try {
        const { data, success, error } = CreateProductSchema.safeParse(req.body);
        if (!success)
            return res.status(400).json({ message: fromZodError(error).message });
        const { category, description, price, product_name, stock } = data;
        if (!req.file)
            return res.status(400).json({ message: "an image is not provided" });
        const uploaded = await uploadBufferToCloudinary(req.file.buffer, "samples/ecommerce");
        uploadedPublicId = uploaded.publicId;
        const id = uuid();
        const productImageId = uuid();
        const newProduct = {
            id,
            category,
            description,
            price,
            product_name,
            stock,
            image_url: uploaded.secureUrl,
        };
        await knex.transaction(async (trx) => {
            await trx("products").insert(newProduct).returning("*");
            await trx("product_images")
                .insert({
                id: productImageId,
                product_id: id,
                image_url: uploaded.secureUrl,
                alt: product_name,
            })
                .returning("*");
            return null;
        });
        return res
            .status(201)
            .json({ message: "Product added successfully", data: newProduct });
    }
    catch (e) {
        if (uploadedPublicId) {
            try {
                await deleteFromCloudinary(uploadedPublicId);
            }
            catch (cleanupErr) {
                console.error("Failed to clean up Cloudinary asset:", cleanupErr);
            }
        }
        next(e);
    }
};
export const removeProduct = async (req, res, next) => {
    try {
        const productId = String(req.params.id);
        const query = knex("products").where("id", productId);
        const foundProduct = await query.first();
        if (!foundProduct) {
            return res.status(404).json({ message: "Product not found" });
        }
        await query.del().returning("*");
        res.status(200).json({ message: "Product deleted successfully" });
    }
    catch (e) {
        next(e);
    }
};
export const updateProduct = async (req, res, next) => {
    try {
        const productId = req.params.id;
        const { category, description, price, product_name, stock } = req.body;
        const updates = {};
        if (category !== undefined) {
            if (!category) {
                return res.status(400).json({ message: "Category is required" });
            }
            Object.assign(updates, { category });
        }
        if (description !== undefined) {
            if (!description) {
                return res.status(400).json({ message: "Description is required" });
            }
            Object.assign(updates, { description });
        }
        if (price !== undefined) {
            if (!price) {
                return res.status(400).json({ message: "Price is required" });
            }
            Object.assign(updates, { price });
        }
        if (product_name !== undefined) {
            if (!product_name) {
                return res.status(400).json({ message: "Product name is required" });
            }
            Object.assign(updates, { product_name });
        }
        if (stock !== undefined) {
            if (stock < 0 || !stock) {
                return res
                    .status(400)
                    .json({ message: "Stock must be a non-negative number" });
            }
            Object.assign(updates, { stock });
        }
        if (Object.keys(updates).length === 0) {
            return res
                .status(400)
                .json({ message: "No valid fields provided for update" });
        }
        const query = knex("products").where("id", productId);
        const foundProduct = await query.first();
        if (!foundProduct) {
            return res.status(404).json({ message: "Product not found" });
        }
        const [updatedProduct] = await query.update(updates).returning("*");
        return res
            .status(200)
            .json({ message: "Product updated successfully", data: updatedProduct });
    }
    catch (e) {
        next(e);
    }
};
//# sourceMappingURL=productsController.js.map