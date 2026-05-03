
const express = require('express');
const router = express.Router();

const {
    getNotes,
    addNote,
    deleteNote,
    toggleFavorite,
    getFavoriteNotes
} = require('../controllers/noteController.cjs');

const authMiddleware = require('../middleware/authMiddleware.cjs');

// Routes
router.get("/", authMiddleware, getNotes);
router.post("/", authMiddleware, addNote);
router.delete("/:id", authMiddleware, deleteNote);

// New routes for favorite feature


module.exports = router;
