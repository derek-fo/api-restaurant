import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError";
import { z } from "zod";
import { knex } from "../database/knex";

class TableSessionsController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const bodySchema = z.object({
        table_id: z.number(),
      });

      const { table_id } = bodySchema.parse(req.body);

      const session = await knex<TablesSessionsRepository>("table_sessions")
        .where({ table_id })
        .orderBy("opened_at", "desc")
        .first();

      if (session && !session.closed_at) {
        throw new AppError("Table is already in use", 400);
      }

      await knex<TablesSessionsRepository>("table_sessions")
        .insert({
            table_id,
            opened_at: knex.fn.now(),
        })

      return res.json();
    } catch (error) {
      next(error);
    }
  }
}

export { TableSessionsController };
