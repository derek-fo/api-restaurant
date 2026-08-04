import { Router } from "express";

import { OrdersController } from "../controllers/orders-controller";

const ordersRoutes = Router();
const ordersController = new OrdersController();

ordersRoutes.post("/", ordersController.create);
ordersRoutes.get("/session-table/:id", ordersController.index);

export { ordersRoutes };