import type { Request, Response, NextFunction } from "express";
import type { User } from "../utils/zod_types.js";
type Action = "create" | "update" | "read" | "delete";
export declare const requirePermission: (collection: string, action: Action, role?: User["role"]) => (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
export {};
//# sourceMappingURL=requirePermission.d.ts.map