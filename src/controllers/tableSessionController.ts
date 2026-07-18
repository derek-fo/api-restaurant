import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError";
import { z } from "zod";
import { knex } from "../database/knex";

class TableSessionsController {
  async index(req: Request, res: Response, next: NextFunction) {
    try {
      const sessions = await knex<TablesSessionsRepository>("table_sessions")
        .orderBy("closed_at", "asc")
        .select();

      return res.json(sessions);
    } catch (error) {
      next(error);
    }
  }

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

      await knex<TablesSessionsRepository>("table_sessions").insert({
        table_id,
        opened_at: knex.fn.now(),
      });

      return res.json();
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = z
        .string()
        .transform((value) => Number(value))
        .refine((value) => !isNaN(value), { message: "Invalid ID" })
        .parse(req.params.id);

      const session = await knex<TablesSessionsRepository>("table_sessions")
        .where({ id })
        .first();
      if (!session) {
        throw new AppError("Session not found");
      }
      if (session.closed_at) {
        throw new AppError("Session already closed");
      }

      await knex<TablesSessionsRepository>("table_sessions")
        .update({ closed_at: knex.fn.now() })
        .where({ id });

      return res.json();
    } catch (error) {
      next(error);
    }
  }
}

export { TableSessionsController };
