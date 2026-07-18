import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError";
import { z } from "zod";
import { knex } from "../database/knex";

class ProductsController {
  async index(req: Request, res: Response, next: NextFunction) {
    try {
      const { name } = req.query;

      const products = await knex<ProductRepository>("products")
        .select()
        .whereLike("name", `%${name}%`)
        .orderBy("name", "asc");

      return res.json({ message: "List of products" });
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const bodySchema = z.object({
        name: z.string().min(6, { message: "Name is required" }),
        price: z.number().gt(0, { message: "Price is required" }),
      });

      const { name, price } = bodySchema.parse(req.body);

      await knex("products").insert({
        name,
        price,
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

      const bodySchema = z.object({
        name: z.string().min(6, { message: "Name is required" }),
        price: z.number().gt(0, { message: "Price is required" }),
      });

      const { name, price } = bodySchema.parse(req.body);

      const product = await knex<ProductRepository>("products")
        .select()
        .where({ id })
        .first();

      if (!product) {
        throw new AppError("Product not found", 404);
      }

      await knex<ProductRepository>("products")
        .update({ name, price, updated_at:knex.fn.now() })
        .where({ id });

      return res.json();
    } catch (error) {
      next(error);
    }
  }
  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const id = z
        .string()
        .transform((value) => Number(value))
        .refine((value) => !isNaN(value), { message: "Invalid ID" })
        .parse(req.params.id);

      const bodySchema = z.object({
        name: z.string().min(6, { message: "Name is required" }),
        price: z.number().gt(0, { message: "Price is required" }),
      });

      const { name, price } = bodySchema.parse(req.body);

      const product = await knex<ProductRepository>("products")
        .select()
        .where({ id })
        .first();

      if (!product) {
        throw new AppError("Product not found", 404);
      }

      await knex<ProductRepository>("products").delete().where({ id });

      return res.json();
    } catch (error) {
      next(error);
    }
  }
}

export { ProductsController };
