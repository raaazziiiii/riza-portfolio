import { Router } from 'express';
import Project from '../models/Project.js';

const router = Router();

const adminOnly = (req, res, next) => {
  if (!process.env.ADMIN_KEY || req.header('x-admin-key') !== process.env.ADMIN_KEY) {
    return res.status(401).json({ error: 'Wrong or missing admin key' });
  }
  next();
};

router.get('/', async (req, res) => {
  try {
    const projects = await Project.find().sort({ category: 1, order: 1 }).lean();
    res.json(projects);
  } catch {
    res.status(500).json({ error: 'Could not load projects' });
  }
});

router.get('/:slug', async (req, res) => {
  const project = await Project.findOne({ slug: req.params.slug }).lean();
  if (!project) return res.status(404).json({ error: 'Project not found' });
  res.json(project);
});

router.post('/', adminOnly, async (req, res) => {
  try {
    res.status(201).json(await Project.create(req.body));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.put('/:slug', adminOnly, async (req, res) => {
  const updated = await Project.findOneAndUpdate({ slug: req.params.slug }, req.body, { new: true });
  if (!updated) return res.status(404).json({ error: 'Project not found' });
  res.json(updated);
});

router.delete('/:slug', adminOnly, async (req, res) => {
  await Project.deleteOne({ slug: req.params.slug });
  res.json({ ok: true });
});

export default router;
