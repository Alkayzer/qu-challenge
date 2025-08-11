import { Router } from 'express';
import * as ctrl from '../controllers/jokes.controller';

const router = Router();

router.get('/', ctrl.listJokes);
router.get('/deleted', ctrl.listDeletedJokes);
router.get('/random', ctrl.getRandomJoke);
router.get('/:id', ctrl.getJoke);
router.post('/', ctrl.createJoke);
router.patch('/:id', ctrl.updateJoke);
router.delete('/:id', ctrl.deleteJoke);
router.post('/:id/restore', ctrl.restoreJoke);
router.get('/:id/rating', ctrl.getRating);
router.post('/:id/rating', ctrl.setRating);

export default router; 