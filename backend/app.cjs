
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes.cjs');
const noteRoutes = require('./routes/noteRoutes.cjs');

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);

module.exports = app;
