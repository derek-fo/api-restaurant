import { Router } from 'express';
import { TableSessionsController } from '../controllers/tableSessionController';

const tablesRoutes = Router();
const tableSessionsController = new TableSessionsController();

const tableSessionsRoutes = Router();

tableSessionsRoutes.post('/', tableSessionsController.create)
tableSessionsRoutes.get('/', tableSessionsController.index)
tableSessionsRoutes.patch('/:id', tableSessionsController.update)




export { tableSessionsRoutes }