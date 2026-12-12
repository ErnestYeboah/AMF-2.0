import type { Request, Response } from "express";
export declare const getAllUsers: (req: Request, res: Response, next: Function) => Promise<void>;
export declare const getMe: (req: Request, res: Response, next: Function) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const deleteAccount: (req: Request, res: Response, next: Function) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=userController.d.ts.map