const express = require('express');
const authRoutes = require('./routes/auth.routes.js');
const todoRoutes = require('./routes/todo.routes.js');

const app = express();
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/todos', todoRoutes);

module.exports = app;