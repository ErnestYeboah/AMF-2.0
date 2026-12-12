import z from "zod";
export const LoginCredential = z.object({
    email: z.email().toLowerCase(),
});
export const OtpPayload = z.object({
    requested_by: z.email().toLowerCase(),
    otp: z.string().min(6).max(6),
});
export const CreateProductSchema = z.object({
    product_name: z.string().trim(),
    price: z.coerce
        .string()
        .regex(/^\d+(\.\d{1,2})?$/, "Price must be a valid decimal number with up to 2 decimal places"),
    stock: z.coerce.number().min(0),
    description: z.string().trim().max(200),
    category: z.enum(["shoes", "clothing", "accessories"]),
});
const uuidErrorMessage = (key) => `Invalid UUID format for ${key} parameter`;
export const ParamIdSchema = z.uuid(uuidErrorMessage("id"));
export const FavoriteSchema = z.object({
    product_id: z.uuid(uuidErrorMessage("product_id")),
});
export const HistorySchema = FavoriteSchema;
export const CartSchema = z.object({
    product_id: z.uuid(uuidErrorMessage("product_id")),
    count: z.coerce.number().int().gt(0),
    size: z.string().optional(),
});
//# sourceMappingURL=zod_types.js.map