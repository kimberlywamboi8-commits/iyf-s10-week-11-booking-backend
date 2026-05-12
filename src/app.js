const express = require('express');
const postsRoutes = require('./routes/posts');
const app = express();

app.use(express.json());
app.use('/api/posts', postsRoutes);

module.exports = app;