import type { Request, Response, NextFunction } from "express";
export declare const addHistory: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const clearHistory: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=historyController.d.ts.map