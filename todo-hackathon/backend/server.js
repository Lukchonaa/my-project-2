const express = require('express');
const cors = require('cors');
const fs = require('fs-extra');
const { v4: uuidv4 } = require('uuid');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const DATA_PATH = path.join(__dirname, 'data', 'todos.json');

async function readTodos() {
  if (!await fs.pathExists(DATA_PATH)) await fs.writeJson(DATA_PATH, []);
  return await fs.readJson(DATA_PATH);
}

async function writeTodos(todos) {
  await fs.writeJson(DATA_PATH, todos, { spaces: 2 });
}

app.get('/api/todos', async (req, res) => {
  const todos = await readTodos();
  res.json(todos);
});

app.post('/api/todos', async (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: 'Title is required' });
  const todos = await readTodos();
  const newTodo = { id: uuidv4(), title, completed: false };
  todos.push(newTodo);
  await writeTodos(todos);
  res.status(201).json(newTodo);
});

app.put('/api/todos/:id', async (req, res) => {
  const { id } = req.params;
  const todos = await readTodos();
  const todo = todos.find(t => t.id === id);
  if (!todo) return res.status(404).json({ error: 'Todo not found' });
  todo.completed = !todo.completed;
  await writeTodos(todos);
  res.json(todo);
});

app.delete('/api/todos/:id', async (req, res) => {
  const { id } = req.params;
  let todos = await readTodos();
  todos = todos.filter(t => t.id !== id);
  await writeTodos(todos);
  res.json({ success: true });
});

app.listen(5000, () => console.log('Server running on port 5000'));
