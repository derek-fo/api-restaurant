import { Router } from 'express';

import { productsRoutes } from './productsRoutes';
import { tablesRoutes } from './tablesRoutes';
import { tableSessionsRoutes } from './tableSessionsRoutes';
import { ordersRoutes } from './orders-routes';

const routes = Router();
routes.use('/products', productsRoutes);
routes.use('/tables', tablesRoutes);
routes.use('/table-sessions', tableSessionsRoutes);
routes.use('/orders', ordersRoutes);

export { routes };