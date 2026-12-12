import z from "zod";
export declare const LoginCredential: z.ZodObject<{
    email: z.ZodEmail;
}, z.core.$strip>;
export declare const OtpPayload: z.ZodObject<{
    requested_by: z.ZodEmail;
    otp: z.ZodString;
}, z.core.$strip>;
export type Otp = z.infer<typeof OtpPayload>;
export type User = z.infer<typeof LoginCredential> & {
    id: number;
    role: "user" | "admin" | "editor";
};
export declare const CreateProductSchema: z.ZodObject<{
    product_name: z.ZodString;
    price: z.ZodCoercedString<unknown>;
    stock: z.ZodCoercedNumber<unknown>;
    description: z.ZodString;
    category: z.ZodEnum<{
        accessories: "accessories";
        clothing: "clothing";
        shoes: "shoes";
    }>;
}, z.core.$strip>;
export declare const ParamIdSchema: z.ZodUUID;
export declare const FavoriteSchema: z.ZodObject<{
    product_id: z.ZodUUID;
}, z.core.$strip>;
export declare const HistorySchema: z.ZodObject<{
    product_id: z.ZodUUID;
}, z.core.$strip>;
export type Favorite = z.infer<typeof FavoriteSchema> & {
    id: number;
    added_by: string;
    created_at: Date | string | null;
    updated_at: Date | string | null;
};
export type History = z.infer<typeof HistorySchema> & {
    id: number;
    added_by: string;
    created_at: Date | string;
    updated_at: Date | string;
};
export declare const CartSchema: z.ZodObject<{
    product_id: z.ZodUUID;
    count: z.ZodCoercedNumber<unknown>;
    size: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type Cart = z.infer<typeof CartSchema> & {
    id: number;
    added_by: string;
    total_price: string;
    expires_at: Date | null;
};
//# sourceMappingURL=zod_types.d.ts.map