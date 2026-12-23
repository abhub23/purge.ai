import { Router } from 'express';
import { handlePullDiff } from './review.controller.js';

const router = Router();

router.post('/diff', handlePullDiff);

export default router;
