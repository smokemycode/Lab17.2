// Task routes: list, add, delete and tick tasks
import express from 'express';
import Task from '../models/task.js';

const router = express.Router();

router.get('/', (req, res) => {
  Task.find({})
    .then((tasks) => res.json(tasks))
    .catch((err) => res.status(500).json({ error: err.message }));
});

router.post('/add', (req, res) => {
  Task.create({ title: req.body.title })
    .then((task) => res.json(task))
    .catch((err) => res.status(500).json({ error: err.message }));
});

router.delete('/delete/:id', (req, res) => {
  Task.findByIdAndDelete(req.params.id)
    .then((task) => res.json(task))
    .catch((err) => res.status(500).json({ error: err.message }));
});

router.post('/update/:id', (req, res) => {
  Task.findByIdAndUpdate(req.params.id, { done: req.body.done })
    .then((task) => res.json(task))
    .catch((err) => res.status(500).json({ error: err.message }));
});

export default router;