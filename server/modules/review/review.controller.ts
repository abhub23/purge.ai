import type { Request, Response } from 'express';
import { AppError } from '../../lib/errors.js';
import { reviewRequestSchema } from './review.schema.js';
import { parsePrUrl, getPullRequestDiff } from './review.service.js';

async function resolveReviewRef(req: Request, res: Response) {
  const parsed = reviewRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Send { "url": "<github pull request url>" }.' });
    return null;
  }

  const ref = parsePrUrl(parsed.data.url);
  if (!ref) {
    res.status(400).json({
      error: 'That is not a GitHub pull request URL. Expected something like https://github.com/owner/repo/pull/123.',
    });
    return null;
  }

  return ref;
}

export async function handlePullDiff(req: Request, res: Response) {
  const ref = await resolveReviewRef(req, res);
  if (!ref) return;

  try {
    const result = await getPullRequestDiff(ref);
    res.json(result);
  } catch (error) {
    if (error instanceof AppError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    console.error('Error in /api/review/diff:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    res.status(502).json({ error: `Could not load diff: ${message}` });
  }
}
