import type { Request, Response } from 'express';
import * as svc from '../services/jokes.service';

const ALLOWED_TYPES = new Set(['general', 'knock-knock', 'programming', 'dad']);

export function listJokes(req: Request, res: Response) {
  const includeDeleted = req.query.includeDeleted === 'true';
  res.json(svc.getAllJokes(includeDeleted));
}

export function listDeletedJokes(_req: Request, res: Response) {
  const all = svc.getAllJokes(true);
  res.json(all.filter(j => !!j.deleted_at));
}

export function getRandomJoke(_req: Request, res: Response) {
  const j = svc.randomJoke();
  res.json(j);
}

export function getJoke(req: Request, res: Response) {
  const id = Number(req.params.id);
  const j = svc.getJokeById(id);
  if (!j) return res.status(404).json({ type: 'error', message: 'joke not found' });
  res.json(j);
}

export function createJoke(req: Request, res: Response) {
  const { type, setup, punchline } = req.body || {};
  if (!type || !setup || !punchline) return res.status(400).json({ type: 'error', message: 'type, setup and punchline are required' });
  if (!ALLOWED_TYPES.has(type)) return res.status(400).json({ type: 'error', message: 'invalid type. Allowed: general, knock-knock, programming, dad' });
  const j = svc.createJoke({ type, setup, punchline });
  res.status(201).json(j);
}

export function updateJoke(req: Request, res: Response) {
  const id = Number(req.params.id);
  const patch = req.body || {};
  const exists = svc.getJokeById(id);
  if (!exists) return res.status(404).json({ type: 'error', message: 'joke not found' });
  res.json(svc.updateJoke(id, patch));
}

export function deleteJoke(req: Request, res: Response) {
  const id = Number(req.params.id);
  const exists = svc.getJokeById(id);
  if (!exists) return res.status(404).json({ type: 'error', message: 'joke not found' });
  const ts = svc.softDeleteJoke(id);
  res.json({ id, deleted_at: ts });
}

export function restoreJoke(req: Request, res: Response) {
  const id = Number(req.params.id);
  svc.restoreJoke(id);
  res.json({ id, restored: true });
}

export function getRating(req: Request, res: Response) {
  const id = Number(req.params.id);
  res.json({ id, rating: svc.getRating(id) });
}

export function setRating(req: Request, res: Response) {
  const id = Number(req.params.id);
  const { rating } = req.body || {};
  if (typeof rating !== 'number' || rating < 0 || rating > 5) return res.status(400).json({ type: 'error', message: 'rating must be 0-5' });
  res.json(svc.rateJoke(id, rating));
} 