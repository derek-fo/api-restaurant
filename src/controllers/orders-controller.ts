import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError";
import { knex } from "../database/knex";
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

const sessions = await knex<TablesSessionsRepository>("table_sessions")
        .where({ id: table_sessions_id })
        .first();

        if(!sessions) {
          throw new AppError("Session not found", 404);
        }

if(sessions.closed_at) {
  throw new AppError("Session already closed", 400);
}

      const product = await knex<OrderRepository>("products")
        .where({ id: product_id })
        .first();

if (!product) {
  throw new AppError("Product not found", 404);
}

      await knex<OrderRepository>("orders").insert({
        table_sessions_id,
        product_id,
        quantity,
        price: product.price * quantity,
      });

    } catch (error) {
      next(error);
    }
  }

  async index(req: Request, res: Response, next: NextFunction) {
    try {
      const orders = await knex<OrderRepository>("orders").select();

      return res.json(orders);
    } catch (error) {
      next(error);
    }
  }
}

export { OrdersController };
