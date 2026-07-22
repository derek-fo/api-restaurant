import { Request, Response, NextFunction } from "express";
import { z } from "zod";

class OrdersController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const bodySchema = z.object({
        table_sessions_id: z.number(),
        product_id: z.number(),
        quantity: z.number(),
      });
      const { table_sessions_id, product_id, quantity } = bodySchema.parse(
        req.body,
      );
    } catch (error) {
      next(error);
    }
  }
}

export { OrdersController };
