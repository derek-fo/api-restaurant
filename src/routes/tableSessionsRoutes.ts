import { Router } from 'express';
import { TableSessionsController } from '../controllers/tableSessionController';

const tablesRoutes = Router();
const tableSessionsController = new TableSessionsController();

const tableSessionsRoutes = Router();

tableSessionsRoutes.post('/', tableSessionsController.create)
tableSessionsRoutes.put('/:id', tableSessionsController.update)
tableSessionsRoutes.delete('/:id', tableSessionsController.delete)




export { tableSessionsRoutes }