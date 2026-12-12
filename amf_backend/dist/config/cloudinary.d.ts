export interface UploadedImage {
    secureUrl: string;
    publicId: string;
}
export declare function uploadBufferToCloudinary(buffer: Buffer, folder?: string): Promise<UploadedImage>;
export declare function deleteFromCloudinary(publicId: string): Promise<void>;
//# sourceMappingURL=cloudinary.d.ts.map