import { v2 as cloudinary } from "cloudinary";
import { env } from "../env.js";
const isProduction = env.nodeEnv === "production";
cloudinary.config({
    cloud_name: env.cloudinaryName,
    api_key: env.cloudinaryApiKey,
    api_secret: env.cloudinarySecret,
    secure: true,
});
export function uploadBufferToCloudinary(buffer, folder = "ecommerce/products") {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream({
            folder,
            resource_type: "image",
        }, (error, result) => {
            if (error || !result) {
                reject(error ?? new Error("Cloudinary upload returned no result"));
                return;
            }
            resolve({
                secureUrl: result.secure_url,
                publicId: result.public_id,
            });
        });
        stream.end(buffer);
    });
}
export async function deleteFromCloudinary(publicId) {
    await cloudinary.uploader.destroy(publicId, { resource_type: "image" });
}
//# sourceMappingURL=cloudinary.js.map