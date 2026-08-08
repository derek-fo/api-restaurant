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

      if (!sessions) {
        throw new AppError("Session not found", 404);
      }

      if (sessions.closed_at) {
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
      const { table_sessions_id } = req.params;

      const orders = await knex("orders")
        .select(
          "orders.id",
          "orders.table_sessions_id",
          "orders.product_id",
          "products.name",
          "orders.price",
          "orders.quantity",
          knex.raw("(orders.price * orders.quantity) as total"),
          "orders.created_at",
          "orders.updated_at",
        )
        .join("products", "orders.product_id", "products.id")
        .where({ table_sessions_id })
        .orderBy("orders.created_at", "desc");

      return res.json(orders);
    } catch (error) {
      next(error);
    }
  }

  async show(req: Request, res: Response, next: NextFunction) {
    try {
      const { table_session_id } = req.params;

const order = await knex("orders")
        .select(
          knex.raw("COLAESCE(SUM(orders.price * orders.quantity), 0) as total"),
          knex.raw("COLAESCE(SUM(orders.quantity), 0) as total"))
          .where({ table_session_id })
          .first();

    } catch (error) {
      next(error);
    }
  }
}

export { OrdersController };
