const express = require('express');
const mongoose = require('mongoose');
const Todo = require('../models/Todo');

const router = express.Router();

// GET all todos
router.get('/', async (req, res) => {
  try {
    const todos = await Todo.find({}).sort({ createdAt: -1 });
    res.status(200).json(todos);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// POST a new todo
router.post('/', async (req, res) => {
  const { text } = req.body;
  try {
    const todo = await Todo.create({ text });
    res.status(201).json(todo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT update a todo
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: 'No such todo' });
  }

  try {
    const todo = await Todo.findOneAndUpdate({ _id: id }, {
      ...req.body
    }, { new: true });

    if (!todo) {
      return res.status(404).json({ error: 'No such todo' });
    }

    res.status(200).json(todo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE a todo
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: 'No such todo' });
  }

  try {
    const todo = await Todo.findOneAndDelete({ _id: id });

    if (!todo) {
      return res.status(404).json({ error: 'No such todo' });
    }

    res.status(200).json(todo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
