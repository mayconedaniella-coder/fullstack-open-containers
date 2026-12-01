const express = require('express');
const { Todo } = require('../mongo');
const redis = require('../redis');
const router = express.Router();

/* GET todos listing. */
router.get('/', async (_, res) => {
  const todos = await Todo.find({});
  res.send(todos);
});

/* POST todo to listing. */
router.post('/', async (req, res) => {
  const todo = await Todo.create({
    text: req.body.text,
    done: Boolean(req.body.done),
  });

  const current = Number((await redis.get('added_todos')) || 0);
  await redis.set('added_todos', String(current + 1));

  res.send(todo);
});

const singleRouter = express.Router();

const findByIdMiddleware = async (req, res, next) => {
  const { id } = req.params;
  try {
    req.todo = await Todo.findById(id);
  } catch {
    return res.sendStatus(404);
  }
  if (!req.todo) return res.sendStatus(404);

  next();
};

/* DELETE todo. */
singleRouter.delete('/', async (req, res) => {
  await req.todo.deleteOne();
  res.sendStatus(200);
});

/* GET todo. */
singleRouter.get('/', async (req, res) => {
  res.send(req.todo);
});

/* PUT todo. */
singleRouter.put('/', async (req, res) => {
  if (req.body.text !== undefined) {
    req.todo.text = req.body.text;
  }
  if (req.body.done !== undefined) {
    req.todo.done = Boolean(req.body.done);
  }
  const updated = await req.todo.save();
  res.send(updated);
});

router.use('/:id', findByIdMiddleware, singleRouter);

module.exports = router;
